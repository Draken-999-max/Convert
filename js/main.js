"use strict";

const darkMode = document.querySelector(".header-dark-mode");
const lightMode = document.querySelector(".header-light-mode");

function setDarkMode(isDark) {
  document.body.classList.toggle("dark-theme", isDark);

  darkMode.classList.toggle("active", isDark);
  lightMode.classList.toggle("active", !isDark);

  localStorage.setItem("darkMode", isDark);
}

setDarkMode(localStorage.getItem("darkMode") === "true");

darkMode.addEventListener("click", function () {
  setDarkMode(true);
});

lightMode.addEventListener("click", function () {
  setDarkMode(false);
});
document.querySelector();
