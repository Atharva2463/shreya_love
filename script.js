// ===== ELEMENTS =====
const pages = document.querySelectorAll(".page");
const bgMusic = document.getElementById("voh");     // background song
const voiceAudio = document.getElementById("voice"); // personal audio
const video = document.getElementById("love");       // video

// ===== INITIAL STATE =====
let currentPage = 0;
pages[currentPage].classList.add("active");

// Default background music volume
bgMusic.volume = 0.3;

// ===== PAGE NAVIGATION =====
function goToPage(pageIndex) {
  pages[currentPage].classList.remove("active");
  currentPage = pageIndex;
  pages[currentPage].classList.add("active");
}

// ===== START MUSIC ON FIRST CLICK (AUTOPLAY FIX) =====
document.addEventListener(
  "click",
  () => {
    if (bgMusic.paused) {
      bgMusic.play().catch(() => {});
    }
  },
  { once: true }
);

// ===== PAGE 1 → PAGE 2 BUTTON =====
setTimeout(() => {
  const btn1 = document.getElementById("toPage2");
  if (btn1) btn1.style.display = "block";
}, 2000);

// ===== PAGE 2 (COLLAGE → CAPTION → BUTTON) =====
const caption = document.getElementById("collageCaption");
const btn2 = document.getElementById("toPage3");

if (caption && btn2) {
  setTimeout(() => {
    caption.style.opacity = "1";
  }, 2000);

  setTimeout(() => {
    btn2.style.display = "block";
  }, 4000);
}

// ===== PAGE 3 (VOICE AUDIO) =====
if (voiceAudio) {
  voiceAudio.addEventListener("play", () => {
    bgMusic.volume = 0.05; // almost silent
  });

  voiceAudio.addEventListener("ended", () => {
    bgMusic.volume = 0.3;
    const btn3 = document.getElementById("toPage4");
    if (btn3) btn3.style.display = "block";
  });
}

// ===== PAGE 4 (VIDEO) =====
if (video) {
  video.addEventListener("play", () => {
    bgMusic.volume = 0.03; // VERY VERY LOW during video
  });

  video.addEventListener("pause", () => {
    bgMusic.volume = 0.15;
  });

  video.addEventListener("ended", () => {
    bgMusic.volume = 0.15;
    const btn4 = document.getElementById("toPage5");
    if (btn4) btn4.style.display = "block";
  });
}
