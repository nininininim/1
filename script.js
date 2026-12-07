const langToggle = document.getElementById("langToggle");
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
let currentLang = "ko";

langToggle.addEventListener("click", () => {
  currentLang = currentLang === "ko" ? "en" : "ko";
  document.documentElement.lang = currentLang;
  document.querySelectorAll("[data-ko][data-en]").forEach((element) => {
    element.innerHTML = element.dataset[currentLang];
  });
  langToggle.textContent = currentLang === "ko" ? "EN" : "KO";
});

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
