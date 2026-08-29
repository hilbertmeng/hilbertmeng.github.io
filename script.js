const themeToggle = document.querySelector(".theme-toggle");
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark");
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
});

document.querySelector("#year").textContent = new Date().getFullYear();

const portrait = document.querySelector(".profile-photo img");
portrait.addEventListener("error", () => {
  portrait.style.display = "none";
});

const progress = document.querySelector(".scroll-progress span");
const updateProgress = () => {
  const distance = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = distance > 0 ? `${(window.scrollY / distance) * 100}%` : "0%";
};

window.addEventListener("scroll", updateProgress, { passive: true });
window.addEventListener("resize", updateProgress);
updateProgress();
