/* Worship Team Charts: recording player with live key change (v2.71).
   Runs in an AudioWorklet. Holds the whole recording (16-bit stereo, or mono) and plays it
   pitch-shifted with the Signalsmith Stretch WASM engine (MIT, Signalsmith Audio):
   the main thread reads stretch.wasm and hands the bytes over by postMessage
   (iOS Safari blocks fetch() inside a worklet), and the engine is started here.
   If the WASM engine is missing or cannot start, it falls back to the original
   WSOLA engine: short overlapping grains are read at the pitch ratio and laid
   back at normal speed, each grain nudged to line up with the one before.
   The tempo never changes. At 0 semitones nothing is shifted. */

/* Signalsmith Stretch web runtime and WASM module (stretch.wasm), v1.3.2.
   MIT License, Copyright (c) 2022 Geraint Luff / Signalsmith Audio Ltd. (license text: stretch.LICENSE.txt)
   Taken from the official signalsmith-stretch@1.3.2 npm build (SignalsmithStretch.mjs),
   changed only to take the WASM bytes passed in from the main thread (moduleArg.wasmBinary)
   instead of a data: URI embedded in the script. */
const WtcStretchFactory = (function(moduleArg = {}) {
var Module=moduleArg;var readyPromiseResolve,readyPromiseReject;var readyPromise=new Promise((resolve,reject)=>{readyPromiseResolve=resolve;readyPromiseReject=reject});var ENVIRONMENT_IS_WEB=false;var ENVIRONMENT_IS_WORKER=false;var ENVIRONMENT_IS_NODE=false;var ENVIRONMENT_IS_SHELL=false;var crypto=globalThis?.crypto||{getRandomValues:array=>{for(var i=0;i<array.length;i++)array[i]=Math.random()*256|0}};var performance=globalThis?.performance||{now:_=>Date.now()};var moduleOverrides=Object.assign({},Module);var arguments_=[];var quit_=(status,toThrow)=>{throw toThrow};var scriptDirectory="";var readAsync,readBinary;if(ENVIRONMENT_IS_SHELL){readBinary=f=>{if(typeof readbuffer=="function"){return new Uint8Array(readbuffer(f))}let data=read(f,"binary");assert(typeof data=="object");return data};readAsync=f=>new Promise((resolve,reject)=>{setTimeout(()=>resolve(readBinary(f)))});globalThis.clearTimeout??=id=>{};globalThis.setTimeout??=f=>f();arguments_=globalThis.arguments||globalThis.scriptArgs;if(typeof quit=="function"){quit_=(status,toThrow)=>{setTimeout(()=>{if(!(toThrow instanceof ExitStatus)){let toLog=toThrow;if(toThrow&&typeof toThrow=="object"&&toThrow.stack){toLog=[toThrow,toThrow.stack]}err(`exiting due to exception: ${toLog}`)}quit(status)});throw toThrow}}if(typeof print!="undefined"){globalThis.console??={};console.log=print;console.warn=console.error=globalThis.printErr??print}}else if(ENVIRONMENT_IS_WEB||ENVIRONMENT_IS_WORKER){if(ENVIRONMENT_IS_WORKER){scriptDirectory=self.location.href}else if(typeof document!="undefined"&&document.currentScript){scriptDirectory=document.currentScript.src}if(_scriptName){scriptDirectory=_scriptName}if(scriptDirectory.startsWith("blob:")){scriptDirectory=""}else{scriptDirectory=scriptDirectory.substr(0,scriptDirectory.replace(/[?#].*/,"").lastIndexOf("/")+1)}{if(ENVIRONMENT_IS_WORKER){readBinary=url=>{var xhr=new XMLHttpRequest;xhr.open("GET",url,false);xhr.responseType="arraybuffer";xhr.send(null);return new Uint8Array(xhr.response)}}readAsync=url=>fetch(url,{credentials:"same-origin"}).then(response=>{if(response.ok){return response.arrayBuffer()}return Promise.reject(new Error(response.status+" : "+response.url))})}}else{}var out=console.log.bind(console);var err=console.error.bind(console);Object.assign(Module,moduleOverrides);moduleOverrides=null;var wasmBinary=Module["wasmBinary"];if(typeof atob=="undefined"){if(typeof global!="undefined"&&typeof globalThis=="undefined"){globalThis=global}globalThis.atob=function(input){var keyStr="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";var output="";var chr1,chr2,chr3;var enc1,enc2,enc3,enc4;var i=0;input=input.replace(/[^A-Za-z0-9\+\/\=]/g,"");do{enc1=keyStr.indexOf(input.charAt(i++));enc2=keyStr.indexOf(input.charAt(i++));enc3=keyStr.indexOf(input.charAt(i++));enc4=keyStr.indexOf(input.charAt(i++));chr1=enc1<<2|enc2>>4;chr2=(enc2&15)<<4|enc3>>2;chr3=(enc3&3)<<6|enc4;output=output+String.fromCharCode(chr1);if(enc3!==64){output=output+String.fromCharCode(chr2)}if(enc4!==64){output=output+String.fromCharCode(chr3)}}while(i<input.length);return output}}function intArrayFromBase64(s){var decoded=atob(s);var bytes=new Uint8Array(decoded.length);for(var i=0;i<decoded.length;++i){bytes[i]=decoded.charCodeAt(i)}return bytes}function tryParseAsDataURI(filename){if(!isDataURI(filename)){return}return intArrayFromBase64(filename.slice(dataURIPrefix.length))}var wasmMemory;var ABORT=false;var EXITSTATUS;var HEAP8,HEAPU8,HEAP16,HEAPU16,HEAP32,HEAPU32,HEAPF32,HEAPF64;function updateMemoryViews(){var b=wasmMemory.buffer;Module["HEAP8"]=HEAP8=new Int8Array(b);HEAP16=new Int16Array(b);HEAPU8=new Uint8Array(b);HEAPU16=new Uint16Array(b);HEAP32=new Int32Array(b);HEAPU32=new Uint32Array(b);HEAPF32=new Float32Array(b);HEAPF64=new Float64Array(b)}var __ATPRERUN__=[];var __ATINIT__=[];var __ATMAIN__=[];var __ATPOSTRUN__=[];var runtimeInitialized=false;function preRun(){callRuntimeCallbacks(__ATPRERUN__)}function initRuntime(){runtimeInitialized=true;callRuntimeCallbacks(__ATINIT__)}function preMain(){callRuntimeCallbacks(__ATMAIN__)}function postRun(){callRuntimeCallbacks(__ATPOSTRUN__)}function addOnInit(cb){__ATINIT__.unshift(cb)}var runDependencies=0;var runDependencyWatcher=null;var dependenciesFulfilled=null;function addRunDependency(id){runDependencies++}function removeRunDependency(id){runDependencies--;if(runDependencies==0){if(runDependencyWatcher!==null){clearInterval(runDependencyWatcher);runDependencyWatcher=null}if(dependenciesFulfilled){var callback=dependenciesFulfilled;dependenciesFulfilled=null;callback()}}}function abort(what){what="Aborted("+what+")";err(what);ABORT=true;what+=". Build with -sASSERTIONS for more info.";var e=new WebAssembly.RuntimeError(what);readyPromiseReject(e);throw e}var dataURIPrefix="data:application/octet-stream;base64,";var isDataURI=filename=>filename.startsWith(dataURIPrefix);function findWasmBinary(){return ""}var wasmBinaryFile;function getBinarySync(file){if(file==wasmBinaryFile&&wasmBinary){return new Uint8Array(wasmBinary)}var binary=tryParseAsDataURI(file);if(binary){return binary}if(readBinary){return readBinary(file)}throw"both async and sync fetching of the wasm failed"}function getBinaryPromise(binaryFile){return Promise.resolve().then(()=>getBinarySync(binaryFile))}function instantiateArrayBuffer(binaryFile,imports,receiver){return getBinaryPromise(binaryFile).then(binary=>WebAssembly.instantiate(binary,imports)).then(receiver,reason=>{err(`failed to asynchronously prepare wasm: ${reason}`);abort(reason)})}function instantiateAsync(binary,binaryFile,imports,callback){return instantiateArrayBuffer(binaryFile,imports,callback)}function getWasmImports(){return{a:wasmImports}}function createWasm(){function receiveInstance(instance,module){wasmExports=instance.exports;wasmMemory=wasmExports["e"];updateMemoryViews();addOnInit(wasmExports["f"]);removeRunDependency("wasm-instantiate");return wasmExports}addRunDependency("wasm-instantiate");function receiveInstantiationResult(result){receiveInstance(result["instance"])}var info=getWasmImports();wasmBinaryFile??=findWasmBinary();instantiateAsync(wasmBinary,wasmBinaryFile,info,receiveInstantiationResult).catch(readyPromiseReject);return{}}class ExitStatus{name="ExitStatus";constructor(status){this.message=`Program terminated with exit(${status})`;this.status=status}}var callRuntimeCallbacks=callbacks=>{while(callbacks.length>0){callbacks.shift()(Module)}};var __abort_js=()=>abort("");var __emscripten_memcpy_js=(dest,src,num)=>HEAPU8.copyWithin(dest,src,src+num);var getHeapMax=()=>2147483648;var alignMemory=(size,alignment)=>Math.ceil(size/alignment)*alignment;var abortOnCannotGrowMemory=requestedSize=>{abort("OOM")};var growMemory=size=>{var b=wasmMemory.buffer;var pages=(size-b.byteLength+65535)/65536|0;try{wasmMemory.grow(pages);updateMemoryViews();return 1}catch(e){}};var _emscripten_resize_heap=requestedSize=>{var oldSize=HEAPU8.length;requestedSize>>>=0;var maxHeapSize=getHeapMax();if(requestedSize>maxHeapSize){abortOnCannotGrowMemory(requestedSize)}for(var cutDown=1;cutDown<=4;cutDown*=2){var overGrownHeapSize=oldSize*(1+.5/cutDown);overGrownHeapSize=Math.min(overGrownHeapSize,requestedSize+100663296);var newSize=Math.min(maxHeapSize,alignMemory(Math.max(requestedSize,overGrownHeapSize),65536));var replacement=growMemory(newSize);if(replacement){return true}}abortOnCannotGrowMemory(requestedSize)};var initRandomFill=()=>{if(typeof crypto=="object"&&typeof crypto["getRandomValues"]=="function"){return view=>crypto.getRandomValues(view)}else abort("initRandomDevice")};var randomFill=view=>(randomFill=initRandomFill())(view);var _random_get=(buffer,size)=>{randomFill(HEAPU8.subarray(buffer,buffer+size));return 0};var keepRuntimeAlive=()=>true;var _proc_exit=code=>{EXITSTATUS=code;if(!keepRuntimeAlive()){ABORT=true}quit_(code,new ExitStatus(code))};var exitJS=(status,implicit)=>{EXITSTATUS=status;_proc_exit(status)};var handleException=e=>{if(e instanceof ExitStatus||e=="unwind"){return EXITSTATUS}quit_(1,e)};var UTF8Decoder=typeof TextDecoder!="undefined"?new TextDecoder:undefined;var UTF8ArrayToString=(heapOrArray,idx=0,maxBytesToRead=NaN)=>{var endIdx=idx+maxBytesToRead;var endPtr=idx;while(heapOrArray[endPtr]&&!(endPtr>=endIdx))++endPtr;if(endPtr-idx>16&&heapOrArray.buffer&&UTF8Decoder){return UTF8Decoder.decode(heapOrArray.subarray(idx,endPtr))}var str="";while(idx<endPtr){var u0=heapOrArray[idx++];if(!(u0&128)){str+=String.fromCharCode(u0);continue}var u1=heapOrArray[idx++]&63;if((u0&224)==192){str+=String.fromCharCode((u0&31)<<6|u1);continue}var u2=heapOrArray[idx++]&63;if((u0&240)==224){u0=(u0&15)<<12|u1<<6|u2}else{u0=(u0&7)<<18|u1<<12|u2<<6|heapOrArray[idx++]&63}if(u0<65536){str+=String.fromCharCode(u0)}else{var ch=u0-65536;str+=String.fromCharCode(55296|ch>>10,56320|ch&1023)}}return str};var UTF8ToString=(ptr,maxBytesToRead)=>ptr?UTF8ArrayToString(HEAPU8,ptr,maxBytesToRead):"";var wasmImports={d:__abort_js,c:__emscripten_memcpy_js,b:_emscripten_resize_heap,a:_random_get};var wasmExports=createWasm();var ___wasm_call_ctors=()=>(___wasm_call_ctors=wasmExports["f"])();var _setBuffers=Module["_setBuffers"]=(a0,a1)=>(_setBuffers=Module["_setBuffers"]=wasmExports["h"])(a0,a1);var _blockSamples=Module["_blockSamples"]=()=>(_blockSamples=Module["_blockSamples"]=wasmExports["i"])();var _intervalSamples=Module["_intervalSamples"]=()=>(_intervalSamples=Module["_intervalSamples"]=wasmExports["j"])();var _inputLatency=Module["_inputLatency"]=()=>(_inputLatency=Module["_inputLatency"]=wasmExports["k"])();var _outputLatency=Module["_outputLatency"]=()=>(_outputLatency=Module["_outputLatency"]=wasmExports["l"])();var _reset=Module["_reset"]=()=>(_reset=Module["_reset"]=wasmExports["m"])();var _presetDefault=Module["_presetDefault"]=(a0,a1)=>(_presetDefault=Module["_presetDefault"]=wasmExports["n"])(a0,a1);var _presetCheaper=Module["_presetCheaper"]=(a0,a1)=>(_presetCheaper=Module["_presetCheaper"]=wasmExports["o"])(a0,a1);var _configure=Module["_configure"]=(a0,a1,a2,a3)=>(_configure=Module["_configure"]=wasmExports["p"])(a0,a1,a2,a3);var _setTransposeFactor=Module["_setTransposeFactor"]=(a0,a1)=>(_setTransposeFactor=Module["_setTransposeFactor"]=wasmExports["q"])(a0,a1);var _setTransposeSemitones=Module["_setTransposeSemitones"]=(a0,a1)=>(_setTransposeSemitones=Module["_setTransposeSemitones"]=wasmExports["r"])(a0,a1);var _setFormantFactor=Module["_setFormantFactor"]=(a0,a1)=>(_setFormantFactor=Module["_setFormantFactor"]=wasmExports["s"])(a0,a1);var _setFormantSemitones=Module["_setFormantSemitones"]=(a0,a1)=>(_setFormantSemitones=Module["_setFormantSemitones"]=wasmExports["t"])(a0,a1);var _setFormantBase=Module["_setFormantBase"]=a0=>(_setFormantBase=Module["_setFormantBase"]=wasmExports["u"])(a0);var _seek=Module["_seek"]=(a0,a1)=>(_seek=Module["_seek"]=wasmExports["v"])(a0,a1);var _process=Module["_process"]=(a0,a1)=>(_process=Module["_process"]=wasmExports["w"])(a0,a1);var _flush=Module["_flush"]=a0=>(_flush=Module["_flush"]=wasmExports["x"])(a0);var _main=Module["_main"]=(a0,a1)=>(_main=Module["_main"]=wasmExports["y"])(a0,a1);Module["UTF8ToString"]=UTF8ToString;var calledRun;dependenciesFulfilled=function runCaller(){if(!calledRun)run();if(!calledRun)dependenciesFulfilled=runCaller};function callMain(){var entryFunction=_main;var argc=0;var argv=0;try{var ret=entryFunction(argc,argv);exitJS(ret,true);return ret}catch(e){return handleException(e)}}function run(){if(runDependencies>0){return}preRun();if(runDependencies>0){return}function doRun(){if(calledRun)return;calledRun=true;Module["calledRun"]=true;if(ABORT)return;initRuntime();preMain();readyPromiseResolve(Module);if(shouldRunNow)callMain();postRun()}{doRun()}}var shouldRunNow=true;run();moduleRtn=readyPromise;
  return moduleRtn;
});

class WtcPitch extends AudioWorkletProcessor {
  constructor(){
    super();
    // --- WSOLA engine (fallback) ---
    this.N = 2048; this.H = 1024;            // grain length, hop (50% overlap)
    this.SEARCH = 384;                         // how far a grain may move to line up (samples)
    this.CMP = 512;                            // samples compared when lining up
    this.win = new Float32Array(this.N);
    for (let i = 0; i < this.N; i++) this.win[i] = 0.5 - 0.5 * Math.cos(2 * Math.PI * i / this.N); // periodic Hann: overlaps sum to 1
    this.ch = null; this.len = 0; this.sr = sampleRate;
    this.ratio = 1; this.semitones = 0; this.playing = false;
    this.t = 0;              // output position, in recording samples (time in the song)
    this.prev = null;        // where the last grain started reading
    this.acc = null; this.accN = 0; this.accPos = 0; // overlap-add buffer
    this.vol = 1; this.stopping = false; this.ended = false; this.lastTick = 0;
    // --- Signalsmith Stretch engine (v2.7: continuous streaming) ---
    this.ss = null; this.stretchReady = false; this.stretchTried = false;
    this.bl = 0; this.ssCh = 0; this.inPtr = []; this.outPtr = [];
    this.inLatSec = 0; this.outLatSec = 0;
    this.mem = null; this.inV = null; this.outV = null; this.outN = 0;
    this.needSeek = true;     // v2.7: seek the engine once after load/seekTo, then stream continuously
    this.inCursor = 0;        // v2.7: next recording position to feed the engine (fractional samples)
    this.ssSemi = NaN;        // v2.7: last semitone value sent to the engine
    this.fadeFrom = [0, 0];   // v2.7: last output samples (L, R) held while fading in after a jump (no click)
    this.lastOut = [0, 0];    // v2.7: last output samples (L, R) written
    this.port.onmessage = e => this.msg(e.data);
  }
  msg(d){
    if (!d) return;
    if (d.type === 'wasm') { this.initStretch(d.bytes); return; } // v2.6: WASM bytes from the main thread
    if (d.type === 'load') {
      this.ch = d.ch; this.len = d.len; this.sr = d.sr || sampleRate;
      this.acc = this.ch.map(() => new Float32Array(this.N * 2));
      this.seekTo(0); this.ended = false;
    } else if (d.type === 'ratio') { this.ratio = d.ratio; this.semitones = d.ratio > 0 ? 12 * Math.log(d.ratio) / Math.LN2 : 0; }
    else if (d.type === 'play') { if (this.t >= this.len) this.seekTo(0); else if (!this.playing || this.stopping) { this.vol = 0; this.fadeFrom = [0, 0]; } this.playing = true; this.stopping = false; this.ended = false; }
    else if (d.type === 'pause') { if (this.playing) this.stopping = true; } // fade out, then stop (no click)
    else if (d.type === 'seek') { this.seekTo(Math.max(0, Math.min(this.len, Math.round(d.sec * this.sr)))); }
    else if (d.type === 'unload') { this.ch = null; this.len = 0; this.acc = null; this.playing = false; this.stopping = false; this.lastOut = [0, 0]; this.fadeFrom = [0, 0]; }
  }
  async initStretch(bytes){
    if (this.stretchTried || !bytes) return;
    this.stretchTried = true;
    try {
      const SS = await WtcStretchFactory({wasmBinary: bytes});
      SS._main();
      // v2.71: the node outputs stereo and the engine is configured for 2 channels
      // (presetDefault calls configure(ch=2, sampleRate) inside the WASM build); a mono recording is copied to both channels in fillIn
      const ch = 2;
      SS._presetDefault(ch, sampleRate);
      const BL = SS._inputLatency() + SS._outputLatency();
      if (!(BL > 0)) throw new Error('engine latency');
      const ptr = SS._setBuffers(ch, BL);
      if (!ptr) throw new Error('engine buffers');
      this.ss = SS; this.ssCh = ch; this.bl = BL;
      this.inPtr = []; this.outPtr = [];
      for (let c = 0; c < ch; c++) { this.inPtr.push(ptr + BL * 4 * c); this.outPtr.push(ptr + BL * 4 * (c + ch)); }
      this.inLatSec = SS._inputLatency() / sampleRate;
      this.outLatSec = SS._outputLatency() / sampleRate;
      this.mem = null; this.inV = null; this.outV = null;
      this.needSeek = true; this.inCursor = 0; this.ssSemi = NaN;
      this.stretchReady = true;
      this.port.postMessage({type: 'engine', mode: 'stretch'});
    } catch (e) {
      this.ss = null; this.stretchReady = false;
      this.port.postMessage({type: 'engine', mode: 'wsola'});
    }
  }
  views(n){
    const SS = this.ss, buf = SS.HEAP8.buffer;
    if (this.mem !== buf || this.outN !== n) {
      this.mem = buf; this.outN = n;
      this.inV = this.inPtr.map(p => new Float32Array(buf, p, this.bl));
      this.outV = this.outPtr.map(p => new Float32Array(buf, p, n));
    }
  }
  seekTo(s){
    this.t = s; this.prev = null; this.accPos = 0; this.accN = 0;
    if (this.acc) this.acc.forEach(a => a.fill(0));
    this.needSeek = true; // v2.7: jump the Signalsmith engine on the next quantum
    this.inCursor = 0;
    this.fadeFrom = [this.lastOut[0] || 0, this.lastOut[1] || 0]; // v2.7: fade in from the last samples that were heard, so a jump does not click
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
  // v2.71: fill count engine-input samples per channel from the recording, starting at fractional
  // recording position startRec and stepping rr recording samples per engine sample.
  // Left (ch[0] -> inV[0]) and right (ch[1] -> inV[1]) stay independent; a mono recording is copied to both.
  fillIn(startRec, count, rr){
    const len = this.len, nch = this.ch.length, nv = this.inV.length;
    for (let c = 0; c < nv; c++) {
      const src = this.ch[Math.min(c, nch - 1)], v = this.inV[c];
      if (rr === 1) {
        const s = Math.round(startRec);
        for (let k = 0; k < count; k++) { const p = s + k; v[k] = (p >= 0 && p < len) ? src[p] / 32768 : 0; }
      } else {
        for (let k = 0; k < count; k++) {
          const p = startRec + k * rr, i = Math.floor(p), f = p - i;
          let val = 0;
          if (i >= 0 && i < len) { val = src[i] / 32768; if (i + 1 < len) val += (src[i + 1] / 32768 - val) * f; }
          v[k] = val;
        }
      }
    }
  }
  // v2.7: Signalsmith Stretch engine for one 128-sample quantum.
  // The engine is seeked once after a load or jump, with a BL-sample pre-roll window
  // [t, t + BL*rr) that ends at the engine latency ahead of the playhead. After that it is
  // fed only the next n input samples each quantum (continuous streaming), so its STFT
  // phase and overlap-add state carry on across quanta instead of being re-seeked every block.
  stretchBlock(out, n){
    if (this.t >= this.len) {
      for (const o of out) o.fill(0);
      this.lastOut = [0, 0];
      if (!this.ended) { this.ended = true; this.playing = false; this.port.postMessage({type: 'ended'}); }
      return true;
    }
    const SS = this.ss, BL = this.bl, sr = this.sr, rate = sampleRate;
    if (this.mem !== SS.HEAP8.buffer || this.outN !== n) this.views(n);
    const rr = sr / rate; // recording samples per engine sample
    if (this.ssSemi !== this.semitones) { SS._setTransposeSemitones(this.semitones, 8000 / rate); this.ssSemi = this.semitones; }
    if (this.needSeek) {
      // jump: pre-roll the whole BL-sample window ending at playhead + engine latency, seek once
      this.fillIn(this.t, BL, rr);
      SS._seek(BL, 1);
      this.inCursor = this.t + BL * rr;
      this.needSeek = false;
      SS._process(0, n);
    } else {
      // continuous playback: append just the next n input samples after the last fed position
      this.fillIn(this.inCursor, n, rr);
      this.inCursor += n * rr;
      SS._process(n, n);
    }
    if (this.mem !== SS.HEAP8.buffer) this.views(n); // memory may have grown
    const o0 = this.outV[0], o1 = this.outV.length > 1 ? this.outV[1] : o0;
    const oc = out.length, stepT = sr / rate;
    const fin = 1 / (0.03 * rate), fout = 1 / (0.025 * rate);
    for (let i = 0; i < n; i++) {
      if (this.t >= this.len) {
        for (let k = i; k < n; k++) for (let c = 0; c < oc; c++) out[c][k] = 0;
        this.lastOut = [0, 0];
        if (!this.ended) { this.ended = true; this.playing = false; this.port.postMessage({type: 'ended'}); }
        break;
      }
      if (this.stopping) {
        this.vol -= fout;
        if (this.vol <= 0) {
          this.vol = 0; this.playing = false; this.stopping = false; this.fadeFrom = [0, 0]; this.lastOut = [0, 0];
          for (let k = i; k < n; k++) for (let c = 0; c < oc; c++) out[c][k] = 0;
          break;
        }
      } else if (this.vol < 1) this.vol = Math.min(1, this.vol + fin);
      const keep = this.stopping ? 0 : (1 - this.vol);
      // v2.71: each output channel follows its own engine output (left -> left, right -> right)
      out[0][i] = o0[i] * this.vol + this.fadeFrom[0] * keep;
      if (oc > 1) out[1][i] = o1[i] * this.vol + this.fadeFrom[1] * keep;
      for (let c = 2; c < oc; c++) out[c][i] = o0[i] * this.vol + this.fadeFrom[0] * keep;
      this.lastOut[0] = out[0][i]; if (oc > 1) this.lastOut[1] = out[1][i];
      this.t += stepT;
    }
    if (currentTime - this.lastTick > 0.2) { this.lastTick = currentTime; this.port.postMessage({type: 'time', sec: this.t / this.sr}); }
    return true;
  }
  process(inputs, outputs){
    const out = outputs[0], n = out[0].length;
    if (!this.ch || !this.playing) { for (const o of out) o.fill(0); return true; }
    if (this.stretchReady && this.ss) return this.stretchBlock(out, n);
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
