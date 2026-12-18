/* Worship Team Charts: recording player with live key change.
   Runs in an AudioWorklet. Holds the whole recording (16-bit, per channel) and plays it
   pitch-shifted by WSOLA: short overlapping grains are read at the pitch ratio and laid
   back at normal speed, each grain nudged to line up with the one before. The tempo never changes.
   At 0 semitones each grain lines up exactly, so the recording plays untouched. */
class WtcPitch extends AudioWorkletProcessor {
  constructor(){
    super();
    this.N = 2048; this.H = 1024;            // grain length, hop (50% overlap)
    this.SEARCH = 384;                         // how far a grain may move to line up (samples)
    this.CMP = 512;                            // samples compared when lining up
    this.win = new Float32Array(this.N);
    for (let i = 0; i < this.N; i++) this.win[i] = 0.5 - 0.5 * Math.cos(2 * Math.PI * i / this.N); // periodic Hann: overlaps sum to 1
    this.ch = null; this.len = 0; this.sr = sampleRate;
    this.ratio = 1; this.playing = false;
    this.t = 0;              // output position, in recording samples (time in the song)
    this.prev = null;        // where the last grain started reading
    this.acc = null; this.accN = 0; this.accPos = 0; // overlap-add buffer
    this.vol = 1; this.stopping = false; this.ended = false; this.lastTick = 0;
    this.port.onmessage = e => this.msg(e.data);
  }
  msg(d){
    if (d.type === 'load') {
      this.ch = d.ch; this.len = d.len; this.sr = d.sr || sampleRate;
      this.acc = this.ch.map(() => new Float32Array(this.N * 2));
      this.seekTo(0); this.ended = false;
    } else if (d.type === 'ratio') { this.ratio = d.ratio; }
    else if (d.type === 'play') { if (this.t >= this.len) this.seekTo(0); else if (!this.playing || this.stopping) this.vol = 0; this.playing = true; this.stopping = false; this.ended = false; }
    else if (d.type === 'pause') { if (this.playing) this.stopping = true; } // fade out, then stop (no click)
    else if (d.type === 'seek') { this.seekTo(Math.max(0, Math.min(this.len, Math.round(d.sec * this.sr)))); }
    else if (d.type === 'unload') { this.ch = null; this.len = 0; this.acc = null; this.playing = false; this.stopping = false; }
  }
  seekTo(s){
    this.t = s; this.prev = null; this.accPos = 0; this.accN = 0;
    if (this.acc) this.acc.forEach(a => a.fill(0));
    this.vol = 0; // fade in after a jump, so there is no click
  }
  // one sample of channel c at a fractional position (cubic), 0 outside the recording
  at(c, p){
    const a = this.ch[c], i = Math.floor(p), f = p - i, n = this.len;
    if (i < 1 || i + 2 >= n) return (i >= 0 && i < n) ? a[i] / 32768 : 0;
    const y0 = a[i - 1], y1 = a[i], y2 = a[i + 1], y3 = a[i + 2];
    return (y1 + 0.5 * f * (y2 - y0 + f * (2 * y0 - 5 * y1 + 4 * y2 - y3 + f * (3 * (y1 - y2) + y3 - y0)))) / 32768;
  }
  // quick mono value for lining up grains (linear)
  mono(p){
    const i = Math.floor(p), f = p - i; if (i < 0 || i + 1 >= this.len) return 0;
    let s = 0; for (let c = 0; c < this.ch.length; c++) { const a = this.ch[c]; s += a[i] + f * (a[i + 1] - a[i]); }
    return s / 32768;
  }
  // choose where the next grain reads from
  place(){
    const r = this.ratio, N = this.N;
    const nominal = this.t + N / 2 - N * r / 2; // grain centre sits at the song time t + N/2
    if (this.prev === null || Math.abs(r - 1) < 1e-6 && Math.abs(this.prev + this.H * r - nominal) < 0.5) return nominal;
    const want = this.prev + this.H * r;        // the natural continuation of the last grain
    const S = this.SEARCH, M = this.CMP, step = 8;
    // reference: the last grain's continuation
    const ref = new Float32Array(M / step);
    let re = 0;
    for (let j = 0; j < ref.length; j++) { const v = this.mono(want + j * step * r); ref[j] = v; re += v * v; }
    if (re < 1e-9) return nominal;
    let best = 0, bestScore = -Infinity;
    const score = off => {
      let xy = 0, xx = 0;
      for (let j = 0; j < ref.length; j++) { const v = this.mono(nominal + off + j * step * r); xy += v * ref[j]; xx += v * v; }
      return (xx < 1e-9 ? -1 : xy / Math.sqrt(xx * re)) - 0.06 * Math.abs(off) / S; // prefer staying near the song time
    };
    for (let off = -S; off <= S; off += 4) { const sc = score(off); if (sc > bestScore) { bestScore = sc; best = off; } }
    for (let off = best - 3; off <= best + 3; off++) { if (off === best) continue; const sc = score(off); if (sc > bestScore) { bestScore = sc; best = off; } }
    return nominal + best;
  }
  grain(){
    const start = this.place(), r = this.ratio, N = this.N, w = this.win;
    for (let c = 0; c < this.ch.length; c++) {
      const acc = this.acc[c];
      for (let j = 0; j < N; j++) acc[(this.accPos + j) % acc.length] += w[j] * this.at(c, start + j * r);
    }
    this.prev = start; this.accN = N;
  }
  process(inputs, outputs){
    const out = outputs[0], n = out[0].length;
    if (!this.ch || !this.playing) { for (const o of out) o.fill(0); return true; }
    const nc = this.ch.length, L = this.acc[0].length;
    for (let i = 0; i < n; i++) {
      if (this.t >= this.len) { for (const o of out) o[i] = 0; if (!this.ended) { this.ended = true; this.playing = false; this.port.postMessage({type: 'ended'}); } continue; }
      if (this.accN <= this.N - this.H) this.grain(); // time for the next grain
      if (this.stopping) { this.vol -= 1 / (0.025 * sampleRate); if (this.vol <= 0) { this.vol = 0; this.playing = false; this.stopping = false; for (const o of out) o.fill(0, i); break; } }
      else if (this.vol < 1) this.vol = Math.min(1, this.vol + 1 / (0.03 * sampleRate));
      for (let k = 0; k < out.length; k++) {
        const acc = this.acc[Math.min(k, nc - 1)];
        out[k][i] = acc[this.accPos] * this.vol;
      }
      for (let c = 0; c < nc; c++) this.acc[c][this.accPos] = 0;
      this.accPos = (this.accPos + 1) % L; this.accN--; this.t += this.sr / sampleRate;
    }
    if (currentTime - this.lastTick > 0.2) { this.lastTick = currentTime; this.port.postMessage({type: 'time', sec: this.t / this.sr}); }
    return true;
  }
}
registerProcessor('wtc-pitch', WtcPitch);
