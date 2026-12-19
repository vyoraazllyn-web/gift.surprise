// ===== GATE + 3 MISI + KADO =====
const gate = document.getElementById("welcomeGate");
const gateSteps = document.querySelectorAll(".gate-step");
let audioCtx = null;

document.body.classList.add("gate-open");

function showStep(n) {
  gateSteps.forEach(s => {
    const isActive = String(s.dataset.step) === String(n);
    s.hidden = !isActive;
    if (isActive) {
      s.classList.remove("step-in");
      void s.offsetWidth;
      s.classList.add("step-in");
    }
  });
  playSfx("step");
}

function ensureAudio() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  audioCtx.resume();
  return audioCtx;
}

function tone(freq, start, dur, type = "sine", vol = 0.05) {
  const o = audioCtx.createOscillator(), g = audioCtx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, start);
  g.gain.setValueAtTime(0.0001, start);
  g.gain.exponentialRampToValueAtTime(vol, start + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
  o.connect(g); g.connect(audioCtx.destination);
  o.start(start); o.stop(start + dur + 0.05);
}

function playSfx(kind) {
  try {
    ensureAudio();
    const t = audioCtx.currentTime;
    switch (kind) {
      case "step":
        tone(659.25, t, 0.18, "sine", 0.04);
        tone(783.99, t + 0.08, 0.18, "sine", 0.035);
        break;
      case "pop":
        tone(880, t, 0.12, "triangle", 0.06);
        tone(1318.5, t + 0.06, 0.15, "sine", 0.04);
        break;
      case "bear":
        tone(523.25, t, 0.12, "square", 0.03);
        tone(659.25, t + 0.08, 0.12, "square", 0.03);
        tone(783.99, t + 0.16, 0.2, "sine", 0.05);
        break;
      case "love":
        tone(1046.5, t, 0.12, "sine", 0.05);
        tone(1318.5, t + 0.07, 0.16, "sine", 0.045);
        break;
      case "type":
        tone(1200 + Math.random() * 200, t, 0.05, "sine", 0.02);
        break;
      case "ready":
        tone(783.99, t, 0.12, "triangle", 0.04);
        tone(1046.5, t + 0.08, 0.18, "triangle", 0.045);
        break;
      case "party":
        [523.25, 659.25, 783.99, 1046.5, 1318.5, 1568].forEach((f, i) =>
          tone(f, t + i * 0.09, 0.28, "triangle", 0.06)
        );
        break;
      case "chime":
        [523.25, 659.25, 783.99].forEach((f, i) =>
          tone(f, t + i * 0.15, 0.32, "sine", 0.04)
        );
        break;
      case "page":
        tone(440, t, 0.08, "triangle", 0.05);
        tone(587.33, t + 0.06, 0.14, "sine", 0.04);
        break;
    }
  } catch (e) {}
}

const bearSticker = document.getElementById("bearSticker");
const bearHint = document.getElementById("bearHint");
bearSticker.addEventListener("click", () => {
  bearSticker.classList.add("bear-bounce");
  bearHint.textContent = "yeay! kamu nemu beruangnya ♡";
  playSfx("bear");
  setTimeout(() => showStep(2), 650);
});

const loveHint = document.getElementById("loveHint");
const loveNames = { pink: "💗 pink love", sparkle: "💖 sparkle love", bow: "🎀 ribbon love" };
document.querySelectorAll(".love-choice").forEach(btn => {
  btn.addEventListener("click", () => {
    const chosen = btn.dataset.love;
    document.querySelectorAll(".love-choice").forEach(b => b.classList.remove("chosen"));
    btn.classList.add("chosen");
    loveHint.textContent = `kamu pilih ${loveNames[chosen]} — pilihan yang manis ♡`;
    playSfx("love");
    setTimeout(() => showStep(3), 750);
  });
});

const sweetInput = document.getElementById("sweetInput");
const sweetSubmit = document.getElementById("sweetSubmit");
const sweetHint = document.getElementById("sweetHint");

sweetInput.addEventListener("input", () => {
  const val = sweetInput.value.trim();
  const wasDisabled = sweetSubmit.disabled;
  sweetSubmit.disabled = val.length < 2;
  sweetHint.textContent = val.length >= 2
    ? `"${val}" — kata yang manis ✿`
    : "tulis dulu ya, baru tombolnya nyala ♡";
  playSfx("type");
  if (wasDisabled && !sweetSubmit.disabled) playSfx("ready");
});

sweetSubmit.addEventListener("click", () => {
  const val = sweetInput.value.trim();
  if (val.length < 2) return;
  document.getElementById("finalGateCopy").textContent =
    `Pintunya udah kebuka. Makasih udah nulis "${val}" — sekarang selamat masuk ke little universe kalian ♡`;
  playSfx("pop");
  showStep(4);
});

document.querySelector('[data-next="1"]').addEventListener("click", () => {
  playSfx("pop");
  showStep(1);
});

const giftBox = document.getElementById("giftBox");
const giftHint = document.getElementById("giftHint");
const giftCopy = document.getElementById("giftCopy");
const giftConfetti = document.getElementById("giftConfetti");
const giftBurst = document.getElementById("giftBurst");
const confettiColors = ["#ff9ecb", "#ffd6e8", "#ffe08a", "#8fc4ff", "#c9a9d0", "#fff6d6", "#ff7aa8", "#7ee0ff", "#b6ffb0"];

function burstConfetti() {
  const count = 70;
  for (let i = 0; i < count; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.5;
    const dist = 90 + Math.random() * 180;
    const tx = Math.cos(angle) * dist;
    const ty = Math.sin(angle) * dist - 60;
    const rot = (Math.random() * 720 - 360) + "deg";
    piece.style.setProperty("--tx", tx + "px");
    piece.style.setProperty("--ty", ty + "px");
    piece.style.setProperty("--rot", rot);
    piece.style.background = confettiColors[i % confettiColors.length];
    const size = 6 + Math.random() * 12;
    piece.style.width = size + "px";
    piece.style.height = size + "px";
    if (Math.random() > 0.55) piece.style.borderRadius = "2px";
    if (Math.random() > 0.75) piece.style.height = (size * 1.8) + "px";
    giftConfetti.appendChild(piece);
    setTimeout(() => piece.remove(), 1600);
  }

  const ring = document.createElement("span");
  ring.className = "gift-ring";
  giftBurst.appendChild(ring);
  setTimeout(() => ring.remove(), 900);

  const emojis = ["✦", "✧", "♡", "💗", "✨", "🎀", "⭐"];
  for (let i = 0; i < 22; i++) {
    const em = document.createElement("span");
    em.className = "burst-emoji";
    em.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    const angle = Math.random() * Math.PI * 2;
    const dist = 80 + Math.random() * 170;
    em.style.setProperty("--tx", Math.cos(angle) * dist + "px");
    em.style.setProperty("--ty", Math.sin(angle) * dist - 70 + "px");
    em.style.setProperty("--rot", (Math.random() * 360 - 180) + "deg");
    em.style.fontSize = (14 + Math.random() * 20) + "px";
    em.style.left = "50%";
    em.style.top = "50%";
    giftConfetti.appendChild(em);
    setTimeout(() => em.remove(), 1600);
  }
}

if (giftBox) {
  giftBox.addEventListener("click", () => {
    if (giftBox.classList.contains("open")) return;
    giftBox.classList.add("open");
    burstConfetti();
    playSfx("party");
    giftHint.textContent = "SURPRISE!! 🎉♡";
    giftCopy.textContent = "Yeay! kadonya kebuka — semoga harimu semeriah ini ✨";
    setTimeout(() => showStep(5), 1800);
  });
}

const introMusic = document.getElementById("introMusic");
const senoMusic = document.getElementById("senoMusic");
const nonikMusic = document.getElementById("nonikMusic");

let introOn = false;
const playerState = {
  seno: { playing: false },
  nonik: { playing: false }
};

function startIntro() {
  if (!introMusic) return;
  introMusic.volume = 0.55;
  introMusic.play().catch(() => {});
  introOn = true;
  document.getElementById("musicBtn").innerHTML = '♫ <span>sound on</span>';
}
function stopIntro() {
  if (!introMusic) return;
  introMusic.pause();
  introMusic.currentTime = 0;
  introOn = false;
  document.getElementById("musicBtn").innerHTML = '♫ <span>sound off</span>';
}
document.getElementById("musicBtn").addEventListener("click", () => {
  if (introOn) stopIntro();
  else startIntro();
});

document.getElementById("gateEnter").addEventListener("click", () => {
  gate.classList.add("hide");
  gate.setAttribute("aria-hidden", "true");
  document.body.classList.remove("gate-open");
  startIntro();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

const playerAudio = { seno: senoMusic, nonik: nonikMusic };

document.querySelectorAll(".player-play").forEach(btn => {
  btn.addEventListener("click", () => {
    const person = btn.dataset.person;
    const st = playerState[person];
    const audio = playerAudio[person];
    st.playing = !st.playing;

    if (st.playing) {
      audio.volume = 0.55;
      audio.play().catch(() => {});
      btn.textContent = "❚❚";
      btn.classList.add("playing");
      playSfx("pop");

      const other = person === "seno" ? "nonik" : "seno";
      if (playerState[other].playing) {
        playerState[other].playing = false;
        playerAudio[other].pause();
        const otherBtn = document.querySelector(`.player-play[data-person="${other}"]`);
        if (otherBtn) { otherBtn.textContent = "▶"; otherBtn.classList.remove("playing"); }
      }
    } else {
      audio.pause();
      btn.textContent = "▶";
      btn.classList.remove("playing");
    }
  });
});

document.querySelectorAll(".track-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const person = btn.dataset.person;
    const playBtn = document.querySelector(`.player-play[data-person="${person}"]`);
    if (playBtn) playBtn.click();
  });
});

document.querySelectorAll(".volume-slider").forEach(slider => {
  slider.addEventListener("input", () => {
    const person = slider.dataset.person;
    const audio = playerAudio[person];
    if (audio) audio.volume = parseFloat(slider.value);
  });
});

const todayEl = document.getElementById("todayDate");
if (todayEl) {
  const d = new Date();
  const days = ["Minggu","Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"];
  const months = ["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];
  const jam = String(d.getHours()).padStart(2,"0");
  const menit = String(d.getMinutes()).padStart(2,"0");
  todayEl.textContent = `Hari ini: ${days[d.getDay()]}, ${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()} · ${jam}.${menit} ✦`;
}

const revealEls = document.querySelectorAll(".reveal-scale, .reveal-line, .chapter-divider");
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("in-view");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach(el => revealObserver.observe(el));

let lastPetal = 0;
window.addEventListener("scroll", () => {
  const y = window.scrollY;
  document.querySelectorAll(".star").forEach((el, i) => {
    const speed = 0.04 + (i % 3) * 0.025;
    el.style.transform = `translateY(${y * speed}px) rotate(${y * 0.06 + i * 30}deg)`;
  });

  const now = Date.now();
  if (now - lastPetal > 350) {
    lastPetal = now;
    const petal = document.createElement("span");
    petal.className = "falling-petal";
    petal.textContent = ["🌸","💗","✿","♡"][Math.floor(Math.random()*4)];
    petal.style.left = (Math.random() * 100) + "vw";
    document.body.appendChild(petal);
    setTimeout(() => petal.remove(), 4000);
  }
}, { passive: true });

const people = {
  seno: {
    name: "Seno", eyebrow: "the handsome one", tag: "cool energy · soft heart · certified bestie",
    description: "Seno, si paling berisik suka spamm stc! Semoga hari-harimu selalu dipenuhi hal baik, tawa yang banyak, dan orang-orang yang sayang sama kamu. Jangan lupa kalau kamu itu berharga banget, ya. Keep shining in your own way! ♡",
    photos: ["assets/seno-1.webp", "assets/seno-2.webp"],
    page3Title: "buat Seno ♡",
    page3Desc: "Satu halaman lagi buat kamu — karena kamu pantas dapat semua hal baik.",
    page3Note: "\"Jangan lupa istirahat, Seno. love youu. ✦\""
  },
  nonik: {
    name: "Nonik", eyebrow: "the lovely one", tag: "sunshine energy · pretty soul · certified bestie",
    description: "Nonik, si cinta bertepuk sebelah tangan! Semoga kamu selalu punya alasan buat bahagia, punya keberanian buat mengejar hal-hal yang kamu mau, dan nggak pernah lupa betapa spesialnya kamu. Stay lovely, always! ♡",
    photos: ["assets/nonik-1.webp", "assets/nonik-2.webp"],
    page3Title: "buat Nonik ♡",
    page3Desc: "Satu halaman lagi buat kamu — karena senyum kamu bikin dunia lebih cerah.",
    page3Note: "\"Tetap jadi Nonik yang suka buat emosi ya. Noni, love you. 💗\""
  }
};

const modal = document.getElementById("personModal");
const scrapbook = document.getElementById("scrapbook");
const bookCover = document.getElementById("bookCover");
const coverTitle = document.getElementById("coverTitle");
const coverOpenBtn = document.getElementById("coverOpenBtn");
const bookBackBtn = document.getElementById("bookBackBtn");
const closeBookBtn = document.getElementById("closeBookBtn");

const pageSlides = document.querySelectorAll(".page-slide");
const pagePrev = document.getElementById("pagePrev");
const pageNext = document.getElementById("pageNext");
const pageDots = document.getElementById("pageDots");

let currentPage = 0;
const totalPages = 3;
let isMobile = window.matchMedia("(max-width: 700px)").matches;

function renderPageDots() {
  if (!pageDots) return;
  pageDots.innerHTML = "";
  for (let i = 0; i < totalPages; i++) {
    const dot = document.createElement("span");
    dot.className = "page-dot" + (i === currentPage ? " active" : "");
    dot.addEventListener("click", () => goToPage(i));
    pageDots.appendChild(dot);
  }
}

function goToPage(idx) {
  currentPage = Math.max(0, Math.min(totalPages - 1, idx));
  pageSlides.forEach((p, i) => {
    p.classList.toggle("active", i === currentPage);
  });
  if (pagePrev) pagePrev.disabled = currentPage === 0;
  if (pageNext) pageNext.disabled = currentPage === totalPages - 1;
  renderPageDots();
  playSfx("page");
}

function openPerson(id) {
  const p = people[id];
  document.getElementById("modalName").textContent = p.name + " ♡";
  document.getElementById("modalEyebrow").textContent = p.eyebrow;
  document.getElementById("modalDescription").textContent = p.description;
  document.getElementById("modalTag").textContent = p.tag;

  const mainPhoto = document.getElementById("sbPhotoMain");
  const page2Photo = document.getElementById("sbPhotoPage2");
  const caption = document.getElementById("sbPhotoCaption");

  mainPhoto.src = p.photos[0];
  mainPhoto.alt = "Foto " + p.name;
  page2Photo.src = p.photos[1] || p.photos[0];
  page2Photo.alt = "Foto " + p.name + " 2";
  caption.textContent = id === "seno" ? "seno's little moment ✦" : "nonik's little moment ✦";

  document.getElementById("page3Title").textContent = p.page3Title;
  document.getElementById("page3Desc").textContent = p.page3Desc;
  document.getElementById("page3Note").textContent = p.page3Note;

  coverTitle.textContent = p.name;

  scrapbook.classList.remove("open");
  currentPage = 0;
  goToPage(0);
  if (pagePrev) pagePrev.disabled = true;
  if (pageNext) pageNext.disabled = false;

  if (isMobile) {
    scrapbook.classList.add("open");
    bookCover.style.display = "none";
  } else {
    bookCover.style.display = "";
  }

  document.getElementById("modalSurprise").dataset.person = id;
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
  playSfx("chime");
}

function openBook() {
  scrapbook.classList.add("open");
  playSfx("page");
  goToPage(0);
}

function closeBook() {
  scrapbook.classList.remove("open");
  playSfx("pop");
}

function closeModal() {
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
  scrapbook.classList.remove("open");
}

coverOpenBtn.addEventListener("click", openBook);
bookCover.addEventListener("click", (e) => {
  if (e.target === coverOpenBtn) return;
  openBook();
});
bookBackBtn.addEventListener("click", () => {
  if (isMobile) closeModal();
  else closeBook();
});
closeBookBtn.addEventListener("click", closeModal);

pagePrev.addEventListener("click", () => goToPage(currentPage - 1));
pageNext.addEventListener("click", () => goToPage(currentPage + 1));

document.querySelectorAll("[data-person]").forEach(el => {
  if (el.classList.contains("player-play") || el.classList.contains("track-btn")) return;
  el.addEventListener("click", () => openPerson(el.dataset.person));
});
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", e => {
  if (e.key === "Escape") { closeModal(); closeBoo(); closeYora(); }
  if (e.key === "ArrowLeft" && modal.classList.contains("show")) goToPage(currentPage - 1);
  if (e.key === "ArrowRight" && modal.classList.contains("show")) goToPage(currentPage + 1);
});
document.getElementById("modalSurprise").addEventListener("click", e => {
  closeModal();
  showSurprise("compliment", e.currentTarget.dataset.person);
});

window.addEventListener("resize", () => {
  isMobile = window.matchMedia("(max-width: 700px)").matches;
  if (isMobile) {
    bookCover.style.display = "none";
  } else if (!scrapbook.classList.contains("open")) {
    bookCover.style.display = "";
  }
});

const surpriseMessages = {
  compliment: [
    "Kamu itu asik seru ngeselin si kadang tapi gue sayang sm lo dikit si, soalnya sayang ku cmn buat juhoon ajah mks.",
    "Kamu itu asik seru ngeselin si kadang tapi gue sayang sm lo dikit si, soalnya sayang ku cmn buat juhoon ajah mks.",
    "Kalau jadi manusia itu karya seni, kamu termasuk limited edition yang nggak ada duanya. eaa"
  ]
};
function showSurprise(type, person) {
  const options = surpriseMessages[type] || surpriseMessages.compliment;
  const msg = options[Math.floor(Math.random() * options.length)];
  playSfx("pop");
  alert(`${person ? people[person].name + ":\n\n" : ""}${msg}`);
}

const yoraOverlay = document.getElementById("yoraOverlay");
document.getElementById("yoraBtn").addEventListener("click", () => {
  yoraOverlay.classList.add("show");
  yoraOverlay.setAttribute("aria-hidden", "false");
  playSfx("chime");
});
function closeYora() {
  yoraOverlay.classList.remove("show");
  yoraOverlay.setAttribute("aria-hidden", "true");
}
document.getElementById("yoraClose").addEventListener("click", closeYora);
yoraOverlay.addEventListener("click", e => { if (e.target === yoraOverlay) closeYora(); });

function closeBoo() {
  const b = document.getElementById("booOverlay");
  b.classList.remove("show");
  b.setAttribute("aria-hidden", "true");
}
document.getElementById("booClose").addEventListener("click", closeBoo);
document.getElementById("booOverlay").addEventListener("click", e => { if (e.target.id === "booOverlay") closeBoo(); });

const miniNotes = {
  seno: "Seno, makasih udah jadi teman yora temen yang seruk, walaupun kadang' suka buat darting. Semoga harimu penuh hal baik, tawa, dan orang-orang yang sayang sama kamu. Kamu harus bahagia selalu, ya!, love! ♡",
  nonik: "Nonik, makasih udah jadi temen yora yang asik kadang juga buat esmosi. Semoga kamu selalu punya alasan buat bahagia dan berani ngejar hal yang kamu mau. love! ♡"
};
const miniGifts = {
  seno: [
    "Seno, makasih lagi wkwk, ga nyangka si bakal jadi deket dan asik! sehat selalu ya! jangan pernah bosen ya berteman sama yora ✨",
    "Semoga harimu semanis senyuman ku yac, Seno. ♡",
    "Kalau butuh temapat curhat, ingat ya: kamu nggak sendirian. Ada yora yang siap denegrin cerita kamu jgn sunggkan loh ya. 💙"
  ],
  nonik: [
    "Nonik, aku juga gatau tiba tiba bisa deket banget sama kamu awalnya cuman balas note yg gajelas itu wkwk! makasih udah mau jadi temen yora 💗",
    "Semoga semua hal baik yang kamu tunggu segera datang. ✨",
    "Nonik, kalau butuh tempat buat cerita jangan sungkan ya cerita ke yora, yora siap dengerin kok ♡"
  ]
};

document.querySelectorAll(".mini-note").forEach(btn => {
  const who = btn.dataset.note;
  const textEl = document.getElementById(who === "seno" ? "noteSeno" : "noteNonik");
  if (textEl) textEl.textContent = miniNotes[who] || "";
  btn.addEventListener("click", () => {
    btn.classList.toggle("open");
    if (textEl) textEl.classList.toggle("show");
    playSfx("pop");
  });
});

document.querySelectorAll(".mini-envelope").forEach(btn => {
  btn.addEventListener("click", () => {
    const who = btn.dataset.gift;
    const arr = miniGifts[who] || [];
    const msg = arr[Math.floor(Math.random() * arr.length)];
    const resultEl = document.getElementById(who === "seno" ? "giftSenoResult" : "giftNonikResult");
    if (resultEl) {
      resultEl.textContent = msg;
      resultEl.classList.add("show");
    }
    playSfx("love");
  });
});

document.querySelectorAll(".love-tap").forEach(btn => {
  btn.addEventListener("click", () => {
    const rect = btn.getBoundingClientRect();
    for (let i = 0; i < 6; i++) {
      const h = document.createElement("span");
      h.className = "floating-heart";
      h.textContent = ["💗","💖","♡","💕"][Math.floor(Math.random()*4)];
      h.style.left = (rect.left + rect.width/2 + (Math.random()*60-30)) + "px";
      h.style.top  = (rect.top + rect.height/2) + "px";
      h.style.animationDelay = (i * 0.06) + "s";
      document.body.appendChild(h);
      setTimeout(() => h.remove(), 1200);
    }
    playSfx("love");
  });
});

renderPageDots();