// Crooked Line in a browser: watch a drawing appear line by line and point at the line that does not belong.
// Two kinds of link, both only in the hash (nothing is sent to a server):
//   #c57                                  case 57 of the bank (drawing * 3 + fake)
//   #1.<drawing>.<place>.<base64url>      a line hidden by a friend: 4 to 160 bytes, x y x y ... in 0..255
const PENS = ["#1f6bed", "#0d994a", "#8c40db", "#fa7a00", "#009ea3", "#e03d9e", "#8c592b", "#21308c", "#6ea100", "#667080", "#21adf2", "#6b1a66"];
const T = {
  en: ["{n} people drew this, one line each. One of them had no idea what it was.", "A friend hid one line in this drawing. Find it.", "Which line is crooked?", "Accuse line {n}", "Line {n} is honest. One try left.", "Caught!", "It got away", "Everyone was drawing: {w}", "Another one", "Get the game", "Play it alone, hide a line for a friend, or pass the phone around the room.", "This link is cut short. Here is another drawing instead.", "The drawing did not load. Check the connection and open the link again."],
  es: ["{n} personas han dibujado esto, una línea cada una. Una no tenía ni idea de qué era.", "Alguien ha escondido una línea en este dibujo. Encuéntrala.", "¿Qué línea es la impostora?", "Acusar a la línea {n}", "La línea {n} es de fiar. Queda un intento.", "¡Atrapada!", "Se ha escapado", "Todos dibujaban: {w}", "Otro más", "Consigue el juego", "Juega solo, escóndele una línea a alguien o pasa el teléfono por toda la sala.", "El enlace está incompleto. Aquí tienes otro dibujo.", "El dibujo no se ha cargado. Revisa la conexión y abre el enlace otra vez."],
  pt: ["{n} pessoas desenharam isto, uma linha cada. Uma delas não fazia ideia do que era.", "Alguém escondeu uma linha neste desenho. Encontre-a.", "Qual linha é a impostora?", "Acusar a linha {n}", "A linha {n} é honesta. Resta uma tentativa.", "Pegou!", "Ela escapou", "Todos desenhavam: {w}", "Mais um", "Baixar o jogo", "Jogue sozinho, esconda uma linha para alguém ou passe o celular pela sala.", "O link está incompleto. Aqui vai outro desenho.", "O desenho não carregou. Verifique a conexão e abra o link de novo."],
  fr: ["{n} personnes ont dessiné ceci, un trait chacune. L'une d'elles ne savait pas ce que c'était.", "Quelqu'un a caché un trait dans ce dessin. Trouve-le.", "Quel trait est l'imposteur ?", "Accuser le trait {n}", "Le trait {n} est honnête. Encore un essai.", "Attrapé !", "Il s'est échappé", "Tout le monde dessinait : {w}", "Encore un", "Télécharger le jeu", "Joue en solo, cache un trait pour un ami ou fais tourner le téléphone.", "Le lien est incomplet. Voici un autre dessin.", "Le dessin ne s'est pas chargé. Vérifie la connexion et rouvre le lien."],
  de: ["{n} Leute haben das gezeichnet, jeder eine Linie. Einer hatte keine Ahnung, was es ist.", "Jemand hat in dieser Zeichnung eine Linie versteckt. Finde sie.", "Welche Linie ist falsch?", "Linie {n} beschuldigen", "Linie {n} ist ehrlich. Noch ein Versuch.", "Erwischt!", "Entkommen", "Alle zeichneten: {w}", "Noch eine", "Spiel holen", "Spiel allein, versteck eine Linie für jemanden oder gib das Handy herum.", "Der Link ist unvollständig. Hier ist eine andere Zeichnung.", "Die Zeichnung wurde nicht geladen. Prüfe die Verbindung und öffne den Link noch einmal."],
  ja: ["{n}人が1本ずつ線を描きました。1人だけ、何の絵か知りません。", "友だちがこの絵に線を1本隠しました。見つけて。", "あやしい線はどれ？", "{n}番の線を告発", "{n}番はシロ。あと1回。", "つかまえた！", "逃げられた", "みんなが描いていたのは：{w}", "もう1問", "ゲームを入手", "ひとりで、ふたりで線を隠して、またはみんなでスマホを回して遊べます。", "リンクが途中で切れています。代わりに別の絵をどうぞ。", "絵を読み込めませんでした。通信を確認して、もう一度リンクを開いてください。"],
  ru: ["Это рисовали {n} человек, каждый по одной линии. Один не знал, что рисует.", "Кто-то спрятал линию в этом рисунке. Найди её.", "Какая линия лишняя?", "Обвинить линию {n}", "Линия {n} честная. Осталась одна попытка.", "Попалась!", "Ушла", "Все рисовали: {w}", "Ещё один рисунок", "Скачать игру", "Играй в одиночку, прячь линию для друга или передавай телефон по кругу.", "Ссылка неполная. Вот другой рисунок.", "Рисунок не загрузился. Проверь соединение и открой ссылку ещё раз."],
  zh: ["{n}个人每人画了一笔，其中一个人根本不知道在画什么。", "朋友在这幅画里藏了一笔，找出来吧。", "哪一笔是假的？", "指认第{n}笔", "第{n}笔是清白的，还剩一次机会。", "抓到了！", "让它溜了", "大家画的是：{w}", "再来一题", "下载游戏", "可以一个人玩，给朋友藏一笔，或者大家传着手机一起玩。", "链接不完整，先看看另一幅画吧。", "画没有加载出来。请检查网络，再打开一次链接。"],
  vi: ["{n} người vẽ bức này, mỗi người một nét. Có một người không biết đang vẽ gì.", "Bạn của bạn đã giấu một nét trong bức vẽ này. Tìm đi.", "Nét nào là giả?", "Buộc tội nét {n}", "Nét {n} vô tội. Còn một lượt.", "Bắt được rồi!", "Nó thoát rồi", "Mọi người đang vẽ: {w}", "Bức khác", "Tải trò chơi", "Chơi một mình, giấu một nét cho bạn bè hoặc chuyền điện thoại quanh phòng.", "Liên kết bị thiếu. Đây là một bức khác.", "Bức vẽ chưa tải được. Hãy kiểm tra kết nối rồi mở lại liên kết."],
  ar: ["رسم هذا {n} أشخاص، خطًا واحدًا لكل منهم. أحدهم لم يكن يعرف ما هو.", "أخفى صديق خطًا في هذا الرسم. اعثر عليه.", "أي خط هو المزيّف؟", "اتهم الخط {n}", "الخط {n} بريء. بقيت محاولة واحدة.", "أمسكت به!", "لقد هرب", "كان الجميع يرسم: {w}", "واحد آخر", "احصل على اللعبة", "العب وحدك، أو أخفِ خطًا لصديق، أو مرّر الهاتف في الغرفة.", "الرابط غير مكتمل. إليك رسمة أخرى.", "لم تُحمَّل الرسمة. تحقق من الاتصال وافتح الرابط مرة أخرى."],
  ko: ["{n}명이 선 하나씩 그어 만든 그림이에요. 그중 한 명은 뭘 그리는지 전혀 몰랐어요.", "친구가 이 그림에 선 하나를 숨겼어요. 찾아보세요.", "어느 선이 가짜일까요?", "{n}번 선 지목하기", "{n}번 선은 진짜예요. 기회는 한 번 남았어요.", "딱 걸렸어요!", "놓쳤어요", "다들 그린 것: {w}", "하나 더", "게임 받기", "혼자 풀거나, 선을 숨겨 친구에게 문제를 내거나, 폰을 돌려 가며 다 같이 즐겨요.", "링크가 중간에 잘렸어요. 대신 다른 그림을 보여 드릴게요.", "그림을 불러오지 못했어요. 인터넷 연결을 확인하고 링크를 다시 열어 주세요."],
  "zh-Hant": ["這幅畫是 {n} 個人畫的，一人一筆，其中一個人根本不知道在畫什麼。", "朋友在這幅畫裡藏了一筆，找出來吧。", "哪一筆是假的？", "指認第 {n} 筆", "第 {n} 筆是清白的，還有一次機會。", "抓到了！", "讓它溜了", "大家畫的是：{w}", "再來一題", "下載遊戲", "可以自己玩、藏一筆給朋友找，或是大家傳著手機一起玩。", "這個連結不完整，先看看另一幅畫吧。", "畫沒有載入成功。請檢查網路，再打開一次連結。"],
};
const wants = typeof location === "undefined" ? "en" : new URLSearchParams(location.search).get("hl") || navigator.language || "en";
const lang = /^zh-(tw|hk|mo|hant)/i.test(wants) ? "zh-Hant" : wants.slice(0, 2).toLowerCase();
const t = (i, v = {}) => (T[lang] || T.en)[i].replace(/\{(\w)\}/g, (_, k) => v[k]);
const STORE = typeof window === "undefined" ? "" : window.STORE_URL || "";
const $ = id => document.getElementById(id);

const place = (id, honest) => 1 + (id * 7 + 3) % honest;   // the same rule as LineUp.place in the app
const pts = flat => { const o = []; for (let i = 0; i + 1 < flat.length; i += 2) o.push([flat[i] / 1000, flat[i + 1] / 1000]); return o; };

function read(hash, bank) {
  const h = hash.replace(/^#/, "");   // a good link has nothing to decode, and decoding half a %xx throws
  let m = h.match(/^c(\d{1,5})$/);
  if (m && +m[1] < bank.d.length * 3) return fromCase(+m[1], bank);
  m = h.match(/^1\.(\d{1,4})\.(\d{1,2})\.([\w-]{6,220})$/);
  if (!m) return null;
  const d = bank.d[+m[1]];
  if (!d || +m[2] > d.s.length) return null;
  let raw;
  try { raw = atob(m[3].replace(/-/g, "+").replace(/_/g, "/")); } catch { return null; }
  if (raw.length < 4 || raw.length > 160 || raw.length % 2) return null;
  const line = [];
  for (let i = 0; i < raw.length; i += 2) line.push([raw.charCodeAt(i) / 255, raw.charCodeAt(i + 1) / 255]);
  return make(d, line, +m[2], true);
}
function fromCase(id, bank) { const d = bank.d[Math.floor(id / 3)]; return make(d, pts(d.f[id % 3].p), place(id, d.s.length), false); }
function make(d, fake, at, friend) { const lines = d.s.map(pts); lines.splice(at, 0, fake); return { word: d.w, lines, crooked: at, friend }; }

if (typeof module !== "undefined") module.exports = { read, fromCase, place, T };
else fetch("/doodles.json").then(r => { if (!r.ok) throw Error(r.status); return r.json(); }).then(bank => {
  document.documentElement.lang = T[lang] ? lang : "en";
  if (lang === "ar") document.documentElement.dir = "rtl";
  const cv = $("sheet"), cx = cv.getContext("2d"), M = 0.06, PER = 550, still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let u, picked, cleared, over, t0, words = {};
  fetch("/words.json").then(r => r.ok ? r.json() : null).then(w => { if (w) words = w.l10n[Object.keys(w.l10n).find(k => k === lang || k.slice(0, 2) === lang)] || {}; }).catch(() => {});

  const start = next => { u = next; picked = null; cleared = new Set(); over = false; t0 = performance.now(); $("msg").textContent = u.friend ? t(1) : t(0, { n: u.lines.length }); $("after").hidden = true; $("go").hidden = false;
    $("row").textContent = "";   // the buttons are made once per drawing: made again at each touch, the focus of a keyboard or a screen reader is lost
    $("row").append(...u.lines.map((_, i) => { const b = document.createElement("button"); b.textContent = i + 1; b.onclick = () => pick(i); return b; }));
    row(); requestAnimationFrame(tick); };
  const random = () => fromCase(bank.o[Math.floor(Math.random() * 69)], bank);
  const down = now => still ? 99 : (now - t0) / PER;
  function tick(now) { paint(down(now)); if (down(now) < u.lines.length + 0.2) requestAnimationFrame(tick); else row(); }
  function ink(i) { if (over) return i === u.crooked ? "#e82b21" : "#141414"; if (picked !== null) return PENS[i % 12] + (i === picked ? "" : "47"); return cleared.has(i) ? "#14141433" : PENS[i % 12]; }
  function paint(at) {
    const s = cv.width; cx.fillStyle = "#fff"; cx.fillRect(0, 0, s, s); cx.lineCap = cx.lineJoin = "round";
    const P = p => [(M + p[0] * (1 - 2 * M)) * s, (M + p[1] * (1 - 2 * M)) * s];
    u.lines.forEach((l, i) => {
      if (i >= at) return;
      const part = Math.min(1, (at - i) / 0.85), n = Math.max(2, Math.ceil(l.length * part));
      cx.strokeStyle = ink(i); cx.lineWidth = s * 0.016 * (i === picked || over && i === u.crooked ? 1.7 : 1);
      cx.beginPath(); cx.moveTo(...P(l[0]));
      for (let k = 1; k < n; k++) { const a = P(l[k]), b = l[k + 1] && k + 1 < n ? P(l[k + 1]) : null; b ? cx.quadraticCurveTo(...a, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2) : cx.lineTo(...a); }
      cx.stroke();
    });
  }
  function row() {
    const ready = down(performance.now()) >= u.lines.length;
    [...$("row").children].forEach((b, i) => { b.style.background = cleared.has(i) ? "#14141440" : PENS[i % 12]; b.disabled = !ready || over || cleared.has(i); b.setAttribute("aria-pressed", picked === i); });
    $("go").disabled = picked === null || over; $("go").textContent = picked === null ? t(2) : t(3, { n: picked + 1 });
  }
  function pick(i) { picked = picked === i ? null : i; paint(99); row(); }
  cv.onclick = e => {
    if (over || down(performance.now()) < u.lines.length) return;
    const r = cv.getBoundingClientRect(), x = ((e.clientX - r.left) / r.width - M) / (1 - 2 * M), y = ((e.clientY - r.top) / r.height - M) / (1 - 2 * M);
    let best = [0.07, null];
    u.lines.forEach((l, i) => { for (let k = 1; k < l.length; k++) { const [ax, ay] = l[k - 1], dx = l[k][0] - ax, dy = l[k][1] - ay, q = dx * dx + dy * dy, f = q ? Math.min(1, Math.max(0, ((x - ax) * dx + (y - ay) * dy) / q)) : 0, d = Math.hypot(ax + f * dx - x, ay + f * dy - y); if (d < best[0]) best = [d, i]; } });
    if (best[1] !== null && !cleared.has(best[1])) pick(best[1]);
  };
  $("go").onclick = () => {
    if (picked === null || over) return;
    if (picked !== u.crooked) { cleared.add(picked); $("msg").textContent = t(4, { n: picked + 1 }); picked = null; if (cleared.size < 2) { paint(99); return row(); } }
    const won = picked === u.crooked; picked = null; over = true; paint(99); row();
    $("go").hidden = true; $("after").hidden = false; $("won").textContent = won ? t(5) : t(6); $("msg").textContent = t(7, { w: words[u.word] || u.word });
  };
  $("again").textContent = t(8); $("again").onclick = () => { history.replaceState(null, "", location.pathname + location.search); start(random()); };
  $("get").textContent = t(9); $("why").textContent = t(10);
  if (STORE) $("get").href = STORE; else $("get").hidden = true;
  const open = () => { const u = read(location.hash, bank); start(u || random()); if (!u && location.hash.length > 1) $("msg").textContent = t(11); };
  addEventListener("hashchange", open); open();
}).catch(e => { console.error(e); $("msg").textContent = t(12); });
