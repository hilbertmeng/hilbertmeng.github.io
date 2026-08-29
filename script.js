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

const portrait = document.querySelector(".portrait-frame img");
portrait.addEventListener("error", () => {
  portrait.style.display = "none";
});
