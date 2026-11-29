const CONFIG = {
  heartText: "С днём рождения,\nМарточка!",  // текст на сердечке (\n — перенос строки)
  footer: "",
  music: "",                               // например "music/song.mp3" (пусто — без музыки)
};

// 11 друзей (по порядку: слева направо, потом ниже).
//   name  — имя на кнопке
//   wish  — текст поздравления
//   video — путь к видео (только у кого есть)
const FRIENDS = [
  // слева                                    // справа
  { name: "Илюха",      wish: "Мариночка, любимая, родная, с 18-ым днём рождения тебя, пусть все твои мечты сбываются и каждый день был лучше придедущего. Не выгорц так сильно, ведь когда ты не уставшая ты светишься сильнее ёлки на старомаке, отдыхай побольше и почаще ты этого заслуживаешь, счастья и здоровья по базе тоже пожелаю))) Ну и очевидно денег шекелей и чешских крон что бы сумка лопалась и цифр в банковском приложении было больше чем звёзд на небе, ведь ты светишься сильнее их всех, и заряжает меня тем же, спасибо тебе большое за то что ты существуешь, меня постоянно поддерживаешь, радуешь, веселишь и со мной и в плохие и в хорошие моменты, очень сильно тебя люблю, моя дефффочка💖💖💖" },
  { name: "Митяй",      wish: "Мартиинии, с днём рождения!! я очень рад, что мы познакомились и что ты стала важной частью моей жизни, оставайся такой же невероятной, никогда не теряй себя и продолжай быть именно той Марточкой, которую мы все так любим. желаю тебе побольше счастья, улыбок и всего самого прекрасного, ты этого безумно заслуживаешь ❤️" },

  { name: "Рурентий",   wish: "Марта! Сегодня знаменательный день, ты в курсе? В этот самый день весь мир не иначе как ЛИКУЕТ. Ведь когда еще можно отпраздновать всемирный день буквы Ё? Только сегодняшняя дата дарит людям возможность прожить «День счастливого человека». Исключительно сегодня люди поздравляют своих мам с их личным днем в году. И представь себе, помимо всего этого, тебе 18 ЛЕТ! Открываются новые возможности, начинаний становится только больше, а идеи и мечты являются в твоей ясной голове все чаще и масштабней. Желаю лишь чтоб они все сбылись, в самом их лучшем представлении. Береги близких рядом с тобой, а они будут беречь тебя в этой прекрасной в своих трудностях жизни. С праздником!" },
  { name: "Олежа",      wish: "Дорогая Марта, мы с тобой не так долго знакомы, но я очень рад видеть тебя в своём окружении. Радостно понимать, что тебе тут нравится и очень комфортно. С уважением и честью желаю тебе хорошо провести свой день рождения и не забывать нас всех с праздником тебя" },

  { name: "Евочка",     wish: "Марточка поздравляю тебя с днем рождения! Желаю тебе всегда быть такой же прекрасной и самой крутой какая ты есть!! и что бы каждый год вокруг тебя были всегда самые любимые и родные люди❤️❤️❤️" },
  { name: "Серега",     wish: "В этот прекрасный день я хочу тебе пожелать, чтобы твоя улыбка никогда не спадала, ибо такой веселой и жизнерадостной девушки я никогда не встречал. И запомни твоя красивая улыбка делает мир лучше)" },

  { name: "Аня(толий)", wish: "родная, поздравляю тебя с днём рождения, всего тебе самого наилучшего, ты вообще огромная умничка, оч сильно тебя люблю 💗💗💗" },
  { name: "Хесус",      wish: "Мартуся с твоим прекрасным днем рождения, желаю тебе всего самого наилучшего, денюжу как ни как, чтобы в жизни у тебя всё было хорошо, чтобы не болела, да и не была бабкой варяащей, а так я все уже сказал рости большой и хорошей бро❤️" },

  { name: "Владоска",   wish: "марфушоо вот тебе и 18!!! мы этава дождалиись, ты просто куколка! все тебя бесконечно любят и ценят помни это и никогда не забывай, именно ты заменяешь солнце в пасмурную погоду :3🤍 с днём рождения!!" },
  {
    name: "Максончик",
    wish: "מזל טוב! מאחל לך את כל הטוב שבעולם, וחיים מאושרים! הרבה כסף",
    translation: "С днём рождения! Желаю тебе всего самого лучшего в мире и счастливой жизни! Много денег",
  },

  { name: "Артуриттос", wish: "😮‍💨", video: "video.mp4" },
];
// =====================================================


const $ = (s) => document.querySelector(s);
const TINTS = ["#ffe1ec", "#efe2ff", "#ffe6d9", "#fff3d6", "#dff5ec", "#ffdbe8"];

// ---------- Тексты ----------
$("#heartText").textContent = CONFIG.heartText;
$("#footer").textContent = CONFIG.footer;

// ---------- Переключение страниц ----------
function showPage(id) {
  document.querySelectorAll(".page").forEach((p) => p.classList.toggle("active", p.id === id));
  window.scrollTo(0, 0);
}

// ---------- Сердечко ----------
let opening = false;
$("#heartBtn").addEventListener("click", () => {
  if (opening) return;
  opening = true;
  $("#heartBtn").classList.add("pop");
  confettiBurst();
  startMusic();
  setTimeout(() => {
    showPage("pageFriends");
    $("#heartBtn").classList.remove("pop");
    opening = false;
  }, 700);
});
$("#backBtn").addEventListener("click", () => showPage("pageHeart"));

// ---------- Список друзей ----------
FRIENDS.forEach((f, i) => {
  const btn = document.createElement("button");
  btn.className = "friend";
  btn.style.setProperty("--tint", TINTS[i % TINTS.length]);
  btn.style.animationDelay = i * 60 + "ms";
  btn.innerHTML = `
    <span class="friend-name"></span>
`;
  btn.querySelector(".friend-name").textContent = f.name;
  btn.addEventListener("click", () => openModal(f));
  $("#friends").appendChild(btn);
});

// ---------- Окно с поздравлением ----------
const video = $("#modalVideo");

function setTab(name) {
  document.querySelectorAll(".tab").forEach((t) => t.classList.toggle("active", t.dataset.tab === name));
  $("#panelText").classList.toggle("active", name === "text");
  $("#panelVideo").classList.toggle("active", name === "video");
  if (name !== "video") video.pause();
}
document.querySelectorAll(".tab").forEach((t) => t.addEventListener("click", () => setTab(t.dataset.tab)));

function openModal(f) {
  $("#modalName").textContent = f.name;

  const wishEl = $("#modalWish");
  wishEl.textContent = f.wish;
  if (f.translation) {
    const tr = document.createElement("span");
    tr.textContent = ` (${f.translation})`;
    tr.style.color = "#888";
    tr.style.fontStyle = "italic";
    wishEl.appendChild(tr);
  }

  $("#tabs").classList.toggle("hidden", !f.video);
  if (f.video) video.src = f.video;
  else video.removeAttribute("src");
  setTab("text");

  $("#modal").classList.add("open");
  document.body.style.overflow = "hidden";
  confettiBurst(40);
}

function closeModal() {
  video.pause();
  $("#modal").classList.remove("open");
  document.body.style.overflow = "";
}
$("#modalClose").addEventListener("click", closeModal);
$("#modal").addEventListener("click", (e) => { if (e.target.id === "modal") closeModal(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

// ---------- Музыка ----------
const music = $("#music");
function startMusic() {
  if (!CONFIG.music) return;
  if (!music.src) { music.src = CONFIG.music; $("#musicBtn").classList.remove("hidden"); }
  music.volume = 0.5;
  music.play().then(() => $("#musicBtn").classList.add("playing")).catch(() => {});
}
$("#musicBtn").addEventListener("click", () => {
  if (music.paused) startMusic();
  else { music.pause(); $("#musicBtn").classList.remove("playing"); }
});

// ---------- Летающие сердечки на фоне ----------
const FLOAT_ITEMS = ["\u2665\uFE0E"]; // ♥ обычным символом, не эмодзи
setInterval(() => {
  const el = document.createElement("span");
  el.className = "floater";
  el.textContent = FLOAT_ITEMS[Math.floor(Math.random() * FLOAT_ITEMS.length)];
  el.style.left = Math.random() * 100 + "vw";
  el.style.fontSize = 14 + Math.random() * 18 + "px";
  el.style.animationDuration = 8 + Math.random() * 8 + "s";
  el.style.setProperty("--drift", Math.random() * 100 - 50 + "px");
  $("#floaters").appendChild(el);
  el.addEventListener("animationend", () => el.remove());
}, 800);

// ---------- Конфетти ----------
const canvas = $("#confetti");
const ctx = canvas.getContext("2d");
const COLORS = ["#ffb6cf", "#f06292", "#ffd1e1", "#ecdcff", "#ffe1d6", "#ffffff"];
let pieces = [];
let animating = false;

function resize() {
  const dpr = window.devicePixelRatio || 1;
  canvas.width = innerWidth * dpr;
  canvas.height = innerHeight * dpr;
  canvas.style.width = innerWidth + "px";
  canvas.style.height = innerHeight + "px";
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
resize();
addEventListener("resize", resize);

function confettiBurst(count = 140) {
  for (let i = 0; i < count; i++) {
    pieces.push({
      x: innerWidth / 2, y: innerHeight / 2,
      vx: (Math.random() - 0.5) * 14, vy: -Math.random() * 13 - 4,
      size: 6 + Math.random() * 7,
      color: COLORS[i % COLORS.length],
      rot: Math.random() * 360, vr: (Math.random() - 0.5) * 12,
      heart: false,
    });
  }
  if (!animating) loop();
}

function loop() {
  animating = true;
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  pieces.forEach((p) => {
    p.vy += 0.35; p.vx *= 0.99;
    p.x += p.vx; p.y += p.vy; p.rot += p.vr;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate((p.rot * Math.PI) / 180);
    if (p.heart) {
      ctx.font = p.size * 2 + "px serif";
      ctx.fillText("💗", 0, 0);
    } else {
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
    }
    ctx.restore();
  });
  pieces = pieces.filter((p) => p.y < innerHeight + 50);
  if (pieces.length) requestAnimationFrame(loop);
  else { animating = false; ctx.clearRect(0, 0, innerWidth, innerHeight); }
}
