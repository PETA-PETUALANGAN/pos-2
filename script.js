// 🔊 Audio setup 
const bgMusic = document.getElementById("bg-music");
const soundCorrect = document.getElementById("sound-correct");
const soundWrong = document.getElementById("sound-wrong");
const soundClick = document.getElementById("sound-click");
const musicToggle = document.getElementById("musicToggle");

let musicPlaying = false;

// 🎮 UI Elements
const slides = document.querySelectorAll(".slide");
const startBtn = document.getElementById("startBtn");
const questionEl = document.getElementById("question");
const answerEl = document.getElementById("answer");
const submitBtn = document.getElementById("submitBtn");
const hintBtn = document.getElementById("hintBtn");
const feedbackEl = document.getElementById("feedback");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");
const livesEl = document.getElementById("lives");
const hintsEl = document.getElementById("hints");
const scoreEl = document.getElementById("score");
const resultText = document.getElementById("resultText");
const restartBtn = document.getElementById("restartBtn");

let score = 0, lives = 3, hints = 3, index = 0, remedial = false;

// 🧩 MAIN QUESTIONS (dengan hint)
const MAIN = [
  {
    q: "Kamu menemukan 10 stroberi liar. Modal Rp1.500/buah, dijual Rp2.000. Berapa total keuntunganmu?",
    answers: ["5000","5.000","5000rp"],
    explain: "Untung per buah = 500. Total = 500 × 10 = 5.000.",
    hint: "Kurangi harga jual dengan modal untuk cari untung per buah, lalu kalikan jumlah buah.",
    remedial: {
      q: "Kalau hanya 5 stroberi yang terjual, berapa keuntungannya?",
      answers: ["2500","2.500"],
      explain: "Untung per buah 500 × 5 = 2.500.",
      hint: "Kalikan untung per buah (500) dengan jumlah yang terjual."
    }
  },
  {
    q: "Kamu menjual 5 botol minuman, modal Rp4.000, dijual Rp3.500. Berapa total kerugianmu?",
    answers: ["2500","2.500"],
    explain: "Rugi per botol = 500. Total = 500 × 5 = 2.500.",
    hint: "Hitung rugi per botol (modal - harga jual), lalu kalikan 5.",
    remedial: {
      q: "Kalau hanya 3 botol yang terjual, berapa ruginya?",
      answers: ["1500","1.500"],
      explain: "Rugi 500 × 3 = 1.500.",
      hint: "Gunakan rugi per botol (500) lalu kalikan jumlahnya."
    }
  }
];

// 🧠 Functions
function showSlide(i) {
  slides.forEach(s => s.classList.remove("active"));
  slides[i].classList.add("active");
}

startBtn.onclick = () => {
  soundClick.play();
  bgMusic.load();
  bgMusic.volume = 0.4;
  bgMusic.play().then(() => {
    musicPlaying = true;
    musicToggle.textContent = "🔊";
  }).catch(() => console.log("Klik tombol musik untuk mulai suara 🎶"));
  showSlide(1);
  loadQuestion();
};

musicToggle.onclick = () => {
  if (musicPlaying) {
    bgMusic.pause();
    musicToggle.textContent = "🔇";
  } else {
    bgMusic.play();
    musicToggle.textContent = "🔊";
  }
  musicPlaying = !musicPlaying;
};

function loadQuestion() {
  const qset = remedial ? MAIN[index].remedial : MAIN[index];
  questionEl.textContent = qset.q;
  feedbackEl.textContent = "";
  answerEl.value = "";
  nextBtn.style.display = "none";
}

hintBtn.onclick = () => {
  if (hints > 0) {
    hints--;
    hintsEl.textContent = hints;
    const qset = remedial ? MAIN[index].remedial : MAIN[index];
    alert(`💡 Hint: ${qset.hint}`);
  } else {
    alert("Hint kamu sudah habis!");
  }
};

submitBtn.onclick = () => {
  const input = answerEl.value.trim().replace(/\s|\.|,/g, "").toLowerCase();
  const qset = remedial ? MAIN[index].remedial : MAIN[index];
  const correct = qset.answers.some(a => a.replace(/\s|\.|,/g, "").toLowerCase() === input);

  if (correct) {
    soundCorrect.play();
    feedbackEl.innerHTML = `✅ Benar! ${qset.explain}`;
    score += remedial ? 5 : 20;
    scoreEl.textContent = score;
    remedial = false;
    nextBtn.style.display = "inline-block";
  } else {
    soundWrong.play();
    if (!remedial) {
      lives--;
      livesEl.textContent = lives;
      feedbackEl.textContent = "❌ Salah! Coba satu soal tambahan...";
      remedial = true;
      setTimeout(loadQuestion, 2000);
    } else {
      feedbackEl.innerHTML = `😅 Salah lagi! ${qset.explain}`;
      remedial = false;
      nextBtn.style.display = "inline-block";
    }
  }
};

nextBtn.onclick = () => {
  if (index < MAIN.length - 1) {
    index++;
    loadQuestion();
  } else {
    showResult();
  }
};

prevBtn.onclick = () => {
  if (index > 0) {
    index--;
    remedial = false;
    loadQuestion();
  } else {
    alert("Kamu sudah di soal pertama!");
  }
};

function showResult() {
  localStorage.setItem("pos2Score", score);
  resultText.textContent = `Keren! Kamu menaklukkan Pos 2 dengan skor ${score} poin! 🔥`;
  showSlide(2);
}

restartBtn.onclick = () => location.reload();
