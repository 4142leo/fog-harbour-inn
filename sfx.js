// 霧港旅店的音效：全部用瀏覽器即時合成（Web Audio），沒有外部音檔，所以沒有授權問題、也不佔下載大小。
// game.js 只呼叫 SFX.xxx()；這個檔不存在時遊戲照樣能玩，只是沒聲音。
(() => {
  let ac, out, noiseBuf, amb = null, on = true;
  try { on = localStorage.getItem("foginn-snd") !== "0"; } catch {}

  function ctx() {
    if (!ac) {
      ac = new (window.AudioContext || window.webkitAudioContext)();
      out = ac.createGain(); out.gain.value = on ? 1 : 0; out.connect(ac.destination);
      // 2 秒白噪音，雨、浪、紙、劃火柴都從這裡濾出來
      noiseBuf = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate);
      const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    if (ac.state === "suspended") ac.resume();
    return ac;
  }
  const safe = f => (...a) => { if (!on) return; try { ctx(); f(...a); } catch {} };

  // 一個音：頻率、長度、音量、波形、延遲
  function tone(f, d, v = .1, type = "sine", at = 0) {
    const t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.value = f;
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .008); g.gain.exponentialRampToValueAtTime(.0001, t + d);
    o.connect(g).connect(out); o.start(t); o.stop(t + d + .05);
  }
  // 一段濾過的噪音：濾波種類、中心頻率、長度、音量、延遲、頻率滑到哪
  function hiss(type, f, d, v = .1, at = 0, f2) {
    const t = ac.currentTime + at, s = ac.createBufferSource(), fl = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = noiseBuf; s.loop = true; fl.type = type; fl.frequency.setValueAtTime(f, t); if (f2) fl.frequency.exponentialRampToValueAtTime(f2, t + d);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + Math.min(.02, d / 4)); g.gain.exponentialRampToValueAtTime(.0001, t + d);
    s.connect(fl).connect(g).connect(out); s.start(t, Math.random()); s.stop(t + d + .05);
  }

  // 背景：雨聲＋慢慢起伏的浪。level 0～1，越後面的夜晚浪越大
  function ambStart(level) {
    if (amb) { amb.set(level); return; }
    const mk = (type, f, q) => { const s = ac.createBufferSource(), fl = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noiseBuf; s.loop = true; fl.type = type; fl.frequency.value = f; fl.Q.value = q; g.gain.value = 0; s.connect(fl).connect(g).connect(out); s.start(); return {s, g}; };
    const rain = mk("highpass", 2500, .3), sea = mk("lowpass", 420, .7);
    const lfo = ac.createOscillator(), depth = ac.createGain(); lfo.frequency.value = .09; lfo.connect(depth).connect(sea.g.gain); lfo.start();
    amb = {
      set(l) { const t = ac.currentTime; rain.g.gain.setTargetAtTime(.018, t, 1.5); sea.g.gain.setTargetAtTime(.03 + .05 * l, t, 2); depth.gain.setTargetAtTime(.025 + .05 * l, t, 2); },
      stop() { const t = ac.currentTime; [rain, sea].forEach(x => x.g.gain.cancelScheduledValues(t)); depth.gain.setTargetAtTime(0, t, .5); rain.g.gain.setTargetAtTime(0, t, .8); sea.g.gain.setTargetAtTime(0, t, .8); const a = amb; amb = null; setTimeout(() => { try { [rain.s, sea.s, lfo].forEach(n => n.stop()); } catch {} }, 4000); void a; }
    };
    amb.set(level);
  }

  window.SFX = {
    get on() { return on; },
    toggle() { on = !on; try { localStorage.setItem("foginn-snd", on ? "1" : "0"); } catch {} if (ac) out.gain.setTargetAtTime(on ? 1 : 0, ac.currentTime, .05); return on; },
    // 櫃台的銅鈴：客人到了
    bell: safe(() => { [[1568, 1.6, .09], [2350, 1.1, .035], [3920, .6, .02], [784, 1.2, .02]].forEach(([f, d, v]) => tone(f, d, v)); }),
    // 開門：木門吱一聲＋外面的雨一下子變大
    door: safe(() => { const t = ac.currentTime, o = ac.createOscillator(), fl = ac.createBiquadFilter(), g = ac.createGain(); o.type = "sawtooth"; o.frequency.setValueAtTime(95, t); o.frequency.linearRampToValueAtTime(140, t + .5); o.frequency.linearRampToValueAtTime(80, t + .8); fl.type = "bandpass"; fl.frequency.value = 900; fl.Q.value = 6; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.05, t + .1); g.gain.exponentialRampToValueAtTime(.0001, t + .85); o.connect(fl).connect(g).connect(out); o.start(t); o.stop(t + .9); hiss("highpass", 3000, 1.4, .05, .1); }),
    // 燒一格燈油：火苗呼一聲
    oil: safe(() => { hiss("lowpass", 600, .45, .09, 0, 200); tone(110, .3, .03, "triangle"); }),
    // 用掉火柴：劃一下、冒火
    match: safe(() => { hiss("bandpass", 2500, .12, .14, 0, 5000); hiss("lowpass", 900, .7, .07, .1, 300); }),
    // 燈變暗：火苗抖兩下
    dim: safe(() => { hiss("lowpass", 400, .25, .07); hiss("lowpass", 300, .35, .05, .3); }),
    // 翻簿子、翻潮汐表、看店規：紙頁
    page: safe(() => { hiss("bandpass", 1800, .22, .08, 0, 4000); hiss("bandpass", 2600, .12, .04, .16, 1500); }),
    // 遞出鑰匙：幾聲金屬碰撞
    key: safe(() => { [0, .07, .16].forEach((at, i) => { tone(2900 + i * 430, .18, .035, "triangle", at); tone(4700 - i * 300, .09, .018, "sine", at); }); hiss("highpass", 6000, .1, .02, .02); }),
    // 請離開：把登記簿闔上
    shut: safe(() => { hiss("lowpass", 260, .35, .25); tone(70, .4, .12, "sine"); }),
    // 早上：背景淡出、遠方一聲海鷗似的哨音；有錯就低一點
    morning: safe(bad => { if (amb) amb.stop(); const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain(); o.type = "sine"; o.frequency.setValueAtTime(1400, t + .4); o.frequency.exponentialRampToValueAtTime(900, t + .9); g.gain.setValueAtTime(.0001, t + .4); g.gain.exponentialRampToValueAtTime(.025, t + .45); g.gain.exponentialRampToValueAtTime(.0001, t + 1); o.connect(g).connect(out); o.start(t + .4); o.stop(t + 1.1); (bad ? [220, 261.6] : [392, 493.9, 587.3]).forEach((f, i) => tone(f, 2.4, .035, "sine", .9 + i * .12)); }),
    // 結局：一道長浪＋一聲很低的鐘
    ending: safe(() => { if (amb) amb.stop(); hiss("lowpass", 300, 5, .12, 0, 900); tone(98, 5, .06); tone(196.7, 4, .025); tone(293.7, 3, .012); }),
    // 晚上開始：背景聲音，level 跟著夜數變大
    night: safe(n => ambStart(Math.min(1, Math.max(0, (n - 1) / 6)))),
    stopAmb: () => { try { if (amb) amb.stop(); } catch {} }
  };
})();
