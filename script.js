const slides = document.querySelectorAll(".slide");
const loginBtn = document.getElementById("loginBtn");
const userInput = document.getElementById("user");
const passInput = document.getElementById("pass");

let current = 0;
let autoSlide = setInterval(nextSlide, 5000);
let inactivityTimer;
let userInteracted = false;

// 🔄 SLIDES AUTOMÁTICOS
function nextSlide() {
  slides[current].classList.remove("active");
  current++;

  // llegar al login (posición 5)
  if (current === 5) {
    slides[current].classList.add("active");
    clearInterval(autoSlide);
    startInactivityTimer();
    return;
  }

  slides[current].classList.add("active");
}

// ⏱ SI NO HACE NADA → RESULTADO B
function startInactivityTimer() {
  inactivityTimer = setTimeout(() => {
    if (!userInteracted) {
      showSlide("resultB");
    }
  }, 500000);
}

// detectar escritura
[userInput, passInput].forEach(input => {
  input.addEventListener("input", () => {
    userInteracted = true;
    clearTimeout(inactivityTimer);
  });
});

// LOGIN
loginBtn.addEventListener("click", handleLogin);

// ENTER
document.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    handleLogin();
  }
});

function handleLogin() {
  const user = userInput.value.trim();
  const pass = passInput.value.trim();

  clearTimeout(inactivityTimer);

  if (user !== "" && pass !== "") {
    showSlide("resultA"); // ✅
  } else {
    showSlide("resultB"); // ❌
  }
}

// 🔥 CAMBIAR SLIDE MANUALMENTE
function showSlide(id) {
  slides.forEach(slide => slide.classList.remove("active"));

  const target = document.getElementById(id);
  target.classList.add("active");
}