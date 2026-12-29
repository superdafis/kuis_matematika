const tmblMulai = document.querySelectorAll("#item-quiz .card .card-body a");
const containerKuis = document.getElementById("quiz");
const judulKuis = document.querySelector("#quiz .container h4");
const soalKuis = document.querySelector("#quiz form label");
const inputKuis = document.getElementsByClassName("input-Quiz")[0];
const jwbKuis = document.querySelector("#quiz form .answer");

const judKu = ["Penjumlahan", "Pengurangan", "Perkalian", "Pembagian"];
const simbolOp = ["+", "-", "x", ":"];

const sessJudku = sessionStorage.getItem("judul_kuis");
const sessQuiz = sessionStorage.getItem("form_kuis");
const sessSoal = sessionStorage.getItem("soal_kuis");
const sessInput = sessionStorage.getItem("jawaban_kuis");
const sessIndex = sessionStorage.getItem("index_kuis");
const sessKunci = sessionStorage.getItem("kunci_jawaban");

function buatSoalBaru(index) {
  let a;
  let b;
  let kunciBenar;

  if (index === 3) {
    kunciBenar = Math.floor(Math.random() * 20) + 1;
    b = Math.floor(Math.random() * 10) + 1;
    a = kunciBenar * b;
  } else {
    a = Math.floor(Math.random() * 100) + 1;
    b = Math.floor(Math.random() * 10) + 1;

    if (index === 0) kunciBenar = a + b;
    else if (index === 1) kunciBenar = a - b;
    else kunciBenar = a * b;
  }

  const teksSoal = `${a} ${simbolOp[index]} ${b} = `;

  soalKuis.textContent = teksSoal;
  sessionStorage.setItem("soal_kuis", teksSoal);
  sessionStorage.setItem("kunci_jawaban", String(kunciBenar));
}

function kondisiSoal(operasi, index) {
  const jawabanAngka = Number(inputKuis.value);
  const kunciAktif =
    sessionStorage.getItem("kunci_jawaban") !== null
      ? Number(sessionStorage.getItem("kunci_jawaban"))
      : Number(sessKunci);

  if (soalKuis.textContent.includes(operasi)) {
    if (jawabanAngka === kunciAktif) {
      jwbKuis.textContent = "";
      inputKuis.value = "";
      sessionStorage.removeItem("jawaban_kuis");
      buatSoalBaru(index);
    } else {
      jwbKuis.textContent = "salah!";
      sessionStorage.setItem("jawaban_kuis", "salah!");
      inputKuis.value = "";
      inputKuis.focus();
    }
  }
}

if (sessJudku) {
  judulKuis.textContent = sessJudku;
}

if (sessQuiz) {
  containerKuis.style.display = sessQuiz;
} else {
  containerKuis.style.display = "none";
}

if (sessSoal) {
  soalKuis.textContent = sessSoal;
}

if (sessInput) {
  jwbKuis.textContent = sessInput;
}

tmblMulai.forEach((tombol, index) => {
  tombol.addEventListener("click", () => {
    sessionStorage.setItem("form_kuis", "block");
    sessionStorage.setItem("index_kuis", String(index));
    sessionStorage.setItem("judul_kuis", judKu[index]);
    sessionStorage.removeItem("jawaban_kuis");

    containerKuis.style.display = "block";
    judulKuis.textContent = judKu[index];
    jwbKuis.textContent = "";
    inputKuis.value = "";
    buatSoalBaru(index);
  });
});

inputKuis.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    const indexAktif = Number(
      sessionStorage.getItem("index_kuis") ?? sessIndex ?? 0,
    );
    kondisiSoal(simbolOp[indexAktif], indexAktif);
  }
});

const body = document.body;
const darkMode = document.querySelector("header .dark-mode");
const lightMode = document.querySelector("header .light-mode");
const localDark = localStorage.getItem("dark-mode");
const localLight = localStorage.getItem("light-mode");

function bodyMode(keyColorMode1, bgColor, keyColorMode2, textColor) {
  localStorage.setItem(keyColorMode1, bgColor);
  localStorage.removeItem(keyColorMode2);
  body.style.backgroundColor = bgColor;
  body.style.color = textColor;
}

if (localDark) {
  body.style.backgroundColor = localDark;
  body.style.color = "#f1f1f1";
} else {
  body.style.backgroundColor = localLight;
  body.style.color = "#151515";
}

darkMode.addEventListener("click", () => {
  bodyMode("dark-mode", "#151515", "light-mode", "#f1f1f1");
});

lightMode.addEventListener("click", () => {
  bodyMode("light-mode", "#f1f1f1", "dark-mode", "#151515");
});
