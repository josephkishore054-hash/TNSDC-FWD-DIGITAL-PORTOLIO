// ---------- Smooth Scroll ----------
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

// ---------- Contact Form ----------
function submitForm(event) {
  event.preventDefault();
  const name = event.target[0].value;
  const email = event.target[1].value;
  const message = event.target[2].value;

  if (name && email && message) {
    alert(`Thank you ${name}! Your message has been sent.`);
    event.target.reset();
  } else {
    alert("Please fill all fields.");
  }
}

// ---------- Dark Mode Toggle ----------
const body = document.body;
const toggleBtn = document.createElement("button");
toggleBtn.innerText = "🌙 Dark Mode";
toggleBtn.style.position = "fixed";
toggleBtn.style.bottom = "20px";
toggleBtn.style.right = "20px";
toggleBtn.style.padding = "10px 15px";
toggleBtn.style.border = "none";
toggleBtn.style.borderRadius = "8px";
toggleBtn.style.cursor = "pointer";
toggleBtn.style.background = "#00adb5";
toggleBtn.style.color = "white";
document.body.appendChild(toggleBtn);

let dark = false;
toggleBtn.addEventListener("click", () => {
  dark = !dark;
  if (dark) {
    body.style.background = "#121212";
    body.style.color = "#f4f4f9";
    toggleBtn.innerText = "☀️ Light Mode";
  } else {
    body.style.background = "#f4f4f9";
    body.style.color = "#333";
    toggleBtn.innerText = "🌙 Dark Mode";
  }
});

// ---------- Typing Effect in Hero Section ----------
const text = "Front-End Developer | Designer | Creator";
let index = 0;
function typeEffect() {
  const heroText = document.querySelector(".hero p");
  if (index < text.length) {
    heroText.innerHTML += text.charAt(index);
    index++;
    setTimeout(typeEffect, 80);
  }
}
window.onload = () => {
  document.querySelector(".hero p").innerHTML = "";
  typeEffect();
};

// ---------- Project Card Animation ----------
const cards = document.querySelectorAll(".card");
cards.forEach(card => {
  card.addEventListener("mouseover", () => {
    card.style.transform = "scale(1.05)";
    card.style.transition = "0.3s";
  });
  card.addEventListener("mouseout", () => {
    card.style.transform = "scale(1)";
  });
});