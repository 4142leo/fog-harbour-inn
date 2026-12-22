{
const $ = (s, r = document) => r.querySelector(s), app = $("#app"), dlg = $("#dlg"), KEY = "foginn-4", LKEY = "foginn-lang";
// 介面文字：中文寫在這裡，英文在 en.js（EN.ui），兩邊的鍵要一樣
const ZH = {
  room: {n: "一般房", s: "面海房", x: "請離開"}, ask: {bag: "看行李", hand: "看手", where: "從哪來", why: "來做什麼"},
  reply: {n: "你遞出一般房的鑰匙。", s: "你遞出面海房的鑰匙。", x: "你把簿子闔上。"},
  night: n => `第 ${n} 夜`, nightWord: n => `第${"零一二三四五六七"[n]}夜`, sep: "，", title: "霧港旅店",
  rules: "店規", rulesFoot: m => `規則衝突時，後面的比前面的大。<br>每晚至少讓 ${m} 位住下。`, back: "回櫃台",
  tide: "潮汐表：每晚的滿潮時間", tideSub: "封面寫著諾亞・克雷恩。每一頁的邊上都有鉛筆寫的小數字。", tonight: "（今晚）", tideBtn: "潮汐表",
  book: "登記簿舊頁", bookEmpty: "今天還沒有人登記。再前面那幾頁被撕掉了。", bookBtn: "翻舊頁",
  introAlt: "雨夜，有人站在旅店門口", introTop: "你今天第一天上夜班。前一個值班的沒來交接，只在櫃台留了一張紙。",
  introHow: (o, d) => `每晚六位客人。簿子和長相可以免費看；<b>看行李、看手、問話，各燒掉一格燈油</b>。油剩 ${d} 格時燈會變暗，長相就看不清楚了。`,
  introSmall: (m, f) => `燈暗只會讓你看不見，不會騙你。送錯房間扣 2 點信譽，錯趕走客人扣 1 點，歸零就不用再來了。住不滿 ${m} 位再扣 1 點，整晚沒錯加 1 點。${f ? `新的一晚開始時，信譽至少補回 ${f} 點。` : ""}`,
  start: "開始第一夜", eveAlt: "雨夜的旅店門口", lift: r => `信譽補回到 ${r} 點。`, open: "開門",
  oilAria: o => `燈油剩 ${o} 格`, oil: o => `油 ${o}`, mute: "靜音", unmute: "開聲音", soundAria: "聲音開關",
  guestAlt: "櫃台前的客人", dark: "燈太暗了，看不清楚。", name: "姓名", from: "來自", note: "備註",
  match: k => `還有 ${k} 根火柴：下一次查看不用燒油。`, left: k => `剩 ${k} 間`, bossRoom: "最裡面那間",
  mornAlt: "第二天早上的旅店", morning: n => `第 ${n} 夜過後的早上`, rep: (a, b) => `信譽 ${a} → <b>${b}</b>`,
  bonus: "。整晚沒有出錯，加 1 點。", short: h => `。只住了 ${h} 位，扣 1 點。`, lose: p => `扣 ${p} 點。`,
  kind: "店規寫得很清楚。你還是給了他鑰匙。", full: "店規第 9 條：面海房已經住滿，海裡來的要請對方明天再來。",
  why: (r, t, c) => `店規第 ${r} 條，應該${t === "x" ? "請對方離開" : "給" + ZH.room[t]}：${c}。`,
  dead: "老闆你一次都沒見過。今天早上，你的外套摺好放在櫃台上，上面壓著一張單程車票。", retry: "這一夜重來",
  next: n => `準備${ZH.nightWord(n)}`, handover: "交班",
  sideKind: "你為了一束乾掉的花破了店規。簿子上你的名字旁邊，有人畫了一條小小的波浪。",
  sideAll: k => `海裡來的${"零一二三四五六七八九十"[k] || k}位客人都住到了面海房。門口多了一桶魚，沒有寫是誰送的。`,
  sideNone: "海裡來的客人，沒有一位住到面海房。今天的潮水特別高，淹到門口第二階。",
  sideSome: "海裡來的客人，有的住到了面海房，有的沒有。今天來送魚的人說，不送你們這家了。",
  endTitle: n => n === 2 ? "兩夜結束" : `${ZH.nightWord(n)}結束`, ending: e => `結局：${e}`,
  score: (a, b, r, m) => `判斷正確 <b>${a}／${b}</b>，信譽 <b>${r}</b>，大約 ${m} 分鐘。`,
  demo: "試玩版到這裡。第三夜的紙條已經貼好了：<b>「影子比人多，先不要趕。看簿子，人數寫對的就是一家人。」</b>你看了兩遍，那是你自己的字。",
  again: "你想玩第三夜嗎？", yes: "想", no: "不想", wip: "製作中的版本：後面的晚上還在做。",
  postcard: "那年秋天，湯瑪斯・洛寄來一張明信片，上面只寫了一句：「她到了。」郵戳是海邊的，日期是空白的。",
  endHint: "你給老闆的房間，決定了這個結局。另外兩個答案，是另外兩種結局。",
  together: "那年秋天，街尾那間屋子空了。鄰居說，湯瑪斯・洛搬去了海邊，窗邊放了兩張椅子。",
  copy: "複製試玩結果", local: "結果只存在這台裝置，不會自動傳出去。", copied: "複製好了，可以貼給做遊戲的人。", replay: "從頭再玩",
  copyText: (e, a, b, r, f, m, o, again, w) => `霧港旅店${e ? "（結局：" + e + "）" : "試玩"}：對 ${a}/${b}，信譽 ${r}，重來 ${f} 次，約 ${m} 分鐘，剩油 ${o}，${again === null ? "" : `想玩第三夜：${again || "沒選"}，`}判錯：${w || "無"}`,
  lang: "English"
};
const LANG = (() => { try { return localStorage.getItem(LKEY) || (/^zh/i.test(navigator.language) ? "zh" : "en"); } catch { return "zh"; } })();
const EN_ON = LANG === "en" && !!window.EN;
const T = EN_ON ? EN.ui : ZH;
if (EN_ON) { // 英文：把資料裡的文字換成 en.js 的版本，答案和規則不動
  DATA.rules.forEach((r, i) => { r.t = EN.rules[i]; }); Object.assign(DATA.eve, EN.eve); Object.assign(DATA.tide, EN.tide); Object.assign(DATA.special, EN.special);
  for (const k of "nsx") Object.assign(DATA.ending[k], EN.ending[k]);
  DATA.guests.forEach(g => { const e = EN.guests[g.id]; if (!e) return; const clues = g.clues.map((c, i) => [c[0], e.clues ? e.clues[i] : c[1]]); Object.assign(g, e); g.clues = clues; });
  document.documentElement.lang = "en"; document.title = T.title;
}
const LAST = window.INN_LAST || Math.max(...DATA.guests.map(g => g.night)), DEMO = LAST === 2;
const fresh = () => ({v: 1, page: "intro", night: 1, i: 0, oil: CFG.oil, rep: CFG.rep, start: CFG.rep, match: 0, asked: [], picks: {}, oilLeft: {}, t0: 0, ms: 0, fails: 0, again: ""});
let S = fresh(), busy = false;
try { const o = JSON.parse(localStorage.getItem(KEY)); if (o && o.v === 1) S = o; } catch {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
const list = n => DATA.guests.filter(g => g.night === n), cur = () => list(S.night)[S.i];
const pic = n => `img/${n}.jpg`;
// 音效在 sfx.js（瀏覽器即時合成）；沒載到也不影響遊戲
const sfx = (k, ...a) => { try { window.SFX && SFX[k](...a); } catch {} }, sndOn = () => !window.SFX || SFX.on;
const bell = () => sfx("bell");
const rulesHtml = n => `<div class="note"><b>${T.rules}</b><ol>${DATA.rules.filter(r => r.night <= n).map(r => `<li class="${r.night === n && n > 1 ? "new" : ""}">${r.t}</li>`).join("")}</ol><p style="margin-top:10px">${T.rulesFoot(CFG.min)}</p></div>`;
function open(html) { sfx("page"); dlg.innerHTML = `${html}<div style="padding:0 20px 20px"><button type="button" id="cl">${T.back}</button></div>`; dlg.showModal(); $("#cl").onclick = () => dlg.close(); }
function tideTable() {
  open(`<div class="note"><b>${T.tide}</b><p class="small">${T.tideSub}</p><table>${Object.keys(DATA.tide).map(n => `<tr${+n === S.night ? ' class="now"' : ""}><td>${T.night(n)}${+n === S.night ? T.tonight : ""}</td><td>${DATA.tide[n]}</td></tr>`).join("")}</table></div>`);
}
const helloOf = g => (g.ref && g.helloBy && g.helloBy[S.picks[g.ref]]) || g.hello;
function startNight() { const c = cfgOf(S.night); S.i = 0; S.oil = c.oil; S.match = c.match; S.asked = []; }
function book() {
  const rows = DATA.guests.filter(g => g.night < S.night || (g.night === S.night && list(S.night).indexOf(g) < S.i));
  open(`<div class="note"><b>${T.book}</b>${rows.length ? `<table>${rows.map(g => `<tr><td>${T.night(g.night)}</td><td><b>${g.name}</b><br>${g.from}</td><td>${T.room[S.picks[g.id]] || ""}</td></tr>`).join("")}</table>` : `<p>${T.bookEmpty}</p>`}</div>`);
}
function set(html) { app.innerHTML = html; }
const top = () => scrollTo(0, 0);

const P = {
  intro() {
    set(`<main class="sheet"><img class="top" src="${pic("inn_key")}" alt="${T.introAlt}"><h1>${T.title}</h1>
    <p>${T.introTop}</p>${rulesHtml(1)}
    <p>${T.introHow(CFG.oil, CFG.dim)}</p>
    <p class="small">${T.introSmall(CFG.min, DEMO ? 0 : CFG.floor)}</p>
    <button class="go" id="go">${T.start}</button>${window.EN ? `<button type="button" id="lg" class="lang">${T.lang}</button>` : ""}</main>`);
    $("#go").onclick = () => { S.page = "desk"; S.t0 = Date.now(); sfx("door"); sfx("night", 1); setTimeout(bell, 600); go(); };
    if ($("#lg")) $("#lg").onclick = () => { try { localStorage.setItem(LKEY, EN_ON ? "zh" : "en"); } catch {} location.reload(); };
  },
  eve() {
    set(`<main class="sheet"><img class="top" src="${pic("inn_key")}" alt="${T.eveAlt}"><h2>${T.night(S.night)}</h2><p>${DATA.eve[S.night] || ""}</p>${S.lift ? `<p class="small">${T.lift(S.rep)}</p>` : ""}${rulesHtml(S.night)}<button class="go" id="go">${T.open}</button></main>`);
    $("#go").onclick = () => { S.page = "desk"; sfx("door"); sfx("night", S.night); setTimeout(bell, 600); go(); };
  },
  desk() {
    const g = cur(), dim = S.oil <= CFG.dim, n = list(S.night).length, C = cfgOf(S.night), left = C.cap ? C.cap - seaUsed(g, S.picks) : 0;
    app.className = S.oil === 0 ? "dark" : dim ? "dim" : ""; sfx("night", S.night);
    const label = c => c === "s" && C.cap ? `${T.room.s}<small>${g.boss ? T.bossRoom : T.left(Math.max(0, left))}</small>` : T.room[c];
    set(`<div class="bar"><b>${T.night(S.night)}　${S.i + 1}／${n}</b><div class="oil" role="img" aria-label="${T.oilAria(S.oil)}">${Array.from({length: C.oil}, (_, i) => `<i class="${i < S.oil ? "" : "off"}"></i>`).join("")}</div><span class="num">${T.oil(S.oil)}</span><button type="button" id="ru">${T.rules}</button><button type="button" id="so" aria-label="${T.soundAria}">${sndOn() ? T.mute : T.unmute}</button></div>
    <main class="desk"><div class="face"><img src="${pic(g.img)}" alt="${T.guestAlt}"><p>${dim ? T.dark : g.look}</p></div>
    <div class="book"><span>${T.name}</span><b>${g.name}</b><span>${T.from}</span><div>${g.from}</div><span>${T.note}</span><div>${g.note}</div><div class="bk"><button type="button" id="bk">${T.bookBtn}</button>${S.night >= 4 ? `<button type="button" id="td">${T.tideBtn}</button>` : ""}</div></div>
    ${S.match ? `<p class="match">${T.match(S.match)}</p>` : ""}<div class="ask">${ASK.map(k => `<button type="button" data-k="${k}" ${S.asked.includes(k) || (S.oil < 1 && !S.match) ? "disabled" : ""}>${T.ask[k]}</button>`).join("")}</div>
    <div class="log" aria-live="polite">${[...S.asked].reverse().map(k => `<p><em>${T.ask[k]}</em>${g[k]}</p>`).join("")}<p>${helloOf(g)}</p></div>
    <div class="give">${["n", "s", "x"].map(c => `<button type="button" class="${c}" data-c="${c}" ${c === "s" && C.cap && left <= 0 && !g.boss ? "disabled" : ""}>${label(c)}</button>`).join("")}</div>
    <div class="side">${rulesHtml(S.night)}</div></main>`);
    $("#ru").onclick = () => open(rulesHtml(S.night)); $("#bk").onclick = book; if ($("#td")) $("#td").onclick = tideTable;
    $("#so").onclick = e => { const on = window.SFX ? SFX.toggle() : true; e.target.textContent = on ? T.mute : T.unmute; if (on) sfx("night", S.night); };
    app.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { if (busy || (S.oil < 1 && !S.match)) return; if (S.match) { S.match--; sfx("match"); } else { S.oil--; sfx(S.oil === CFG.dim ? "dim" : "oil"); } S.asked.push(b.dataset.k); save(); P.desk(); });
    app.querySelectorAll("[data-c]").forEach(b => b.onclick = () => {
      if (busy) return; busy = true; S.picks[g.id] = b.dataset.c;
      $(".face").insertAdjacentHTML("beforeend", `<div class="stamp">${T.room[b.dataset.c]}</div>`); $(".log").innerHTML = `<p>${T.reply[b.dataset.c]}</p>`;
      sfx(b.dataset.c === "x" ? "shut" : "key"); $(".face").scrollIntoView({block: "nearest"});
      S.i++; S.asked = [];
      if (S.i >= list(S.night).length) { S.oilLeft[S.night] = S.oil; S.start = S.rep; const r = result(); S.rep = Math.max(0, Math.min(CFG.rep + 1, S.rep + r.net)); S.page = "morning"; }
      save(); setTimeout(() => { busy = false; if (S.page === "desk") bell(); go(); }, 950);
    });
  },
  morning() {
    app.className = ""; const L = list(S.night), r = result(), dead = S.rep <= 0;
    const img = morningPic(L, S.picks);
    sfx("morning", L.some(g => penalty(g, S.picks[g.id], S.picks)));
    const why = g => truthIn(g, S.picks) !== g.truth ? T.full : T.why(g.rule, g.truth, g.clues.map(c => c[1]).join(T.sep));
    set(`<main class="sheet"><img class="top" src="${pic(img)}" alt="${T.mornAlt}"><h2>${T.morning(S.night)}</h2>
    <p>${T.rep(S.start, S.rep)}${r.bonus ? T.bonus : ""}${r.short ? T.short(r.housed) : ""}</p>
    <div class="day">${L.map(g => { const p = penalty(g, S.picks[g.id], S.picks); const o = outcome(g, S.picks), kind = g.id === "husband" && S.picks.husband === "s"; return `<div class="${p ? "bad" : ""}"><p><b>${g.name}</b>　${T.room[S.picks[g.id]]}</p><p>${o}</p>${p ? `<small>${T.lose(p)}${kind ? T.kind : why(g)}</small>` : ""}</div>`; }).join("")}</div>
    ${dead ? `<p>${T.dead}</p><button class="go" id="go">${T.retry}</button>` : `<button class="go" id="go">${S.night < LAST ? T.next(S.night + 1) : T.handover}</button>`}</main>`);
    $("#go").onclick = () => {
      if (dead) { S.fails++; S.rep = S.start; L.forEach(g => delete S.picks[g.id]); S.page = S.night > 1 ? "eve" : "desk"; } else if (S.night < LAST) { S.night++; S.lift = S.rep < CFG.floor; S.rep = Math.max(S.rep, CFG.floor); S.page = "eve"; } else { S.page = "end"; S.ms = Date.now() - S.t0; }
      startNight(); go();
    };
  },
  end() {
    const G = DATA.guests.filter(g => g.night <= LAST && !g.boss), total = G.length, wrong = G.filter(g => penalty(g, S.picks[g.id], S.picks)), sea = G.filter(g => g.truth === "s" && truthIn(g, S.picks) === "s"), kept = sea.filter(g => S.picks[g.id] === "s").length;
    const E = LAST === 7 && S.picks.boss ? DATA.ending[S.picks.boss] : null, all = kept === sea.length, none = kept === 0, min = Math.max(1, Math.round(S.ms / 60000));
    sfx(E ? "ending" : "morning", false);
    const side = S.picks.husband === "s" ? T.sideKind : all ? T.sideAll(sea.length) : none ? T.sideNone : T.sideSome;
    const body = E ? `<p>${E.t}</p><p>${all ? E.all : none ? E.none : E.some}</p>${S.picks.husband === "s" ? `<p>${T.postcard}</p>` : S.picks.gloves === "s" && S.picks.gloves5 === "s" ? `<p>${T.together}</p>` : ""}<p class="small">${T.endHint}</p>` : `<p>${side}</p>`;
    set(`<main class="sheet"><img class="top" src="${pic(E ? E.img : "m_dawn")}" alt="${E ? T.ending(E.name) : T.mornAlt}"><h2>${DEMO ? T.endTitle(2) : E ? T.ending(E.name) : T.endTitle(LAST)}</h2>${body}<p>${T.score(total - wrong.length, total, S.rep, min)}</p>
    ${DEMO ? `<p>${T.demo}</p><p>${T.again}</p><div class="two"><button type="button" data-a="${T.yes}">${T.yes}</button><button type="button" data-a="${T.no}">${T.no}</button></div>` : E ? "" : `<p class="small">${T.wip}</p>`}
    <button type="button" id="cp">${T.copy}</button><p class="small" id="ms">${T.local}</p><button class="go" id="re">${T.replay}</button></main>`);
    const mark = () => app.querySelectorAll("[data-a]").forEach(b => b.classList.toggle("on", b.dataset.a === S.again)); mark();
    app.querySelectorAll("[data-a]").forEach(b => b.onclick = () => { S.again = b.dataset.a; mark(); save(); });
    $("#cp").onclick = async () => { const t = T.copyText(E && E.name, total - wrong.length, total, S.rep, S.fails, min, Object.values(S.oilLeft).join("/"), DEMO ? S.again : null, wrong.map(g => g.name + "→" + T.room[S.picks[g.id]]).join(T.sep)); try { await navigator.clipboard.writeText(t); $("#ms").textContent = T.copied; } catch { $("#ms").textContent = t; } };
    $("#re").onclick = () => { S = fresh(); go(); };
  }
};
function result() { const L = list(S.night); return nightScore(L, L.map(g => S.picks[g.id])); }
function go() { save(); P[S.page](); top(); }
// 網路不穩時，圖片最多重試 3 次
addEventListener("error", e => { const i = e.target; if (i.tagName !== "IMG") return; const n = +(i.dataset.n || 0); if (n < 3) { i.dataset.n = n + 1; setTimeout(() => { i.src = i.src.split("?")[0] + "?r" + (n + 1); }, 600 * (n + 1)); } }, true);
window.__inn = {get S() { return S; }, go};
[...new Set(DATA.guests.map(g => g.img))].forEach(n => { new Image().src = pic(n); });
go();
}
