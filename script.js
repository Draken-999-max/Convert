document
  .querySelector(".header-dark-mode")
  .addEventListener("click", function () {
    document.querySelector(".header-dark-mode").classList.toggle("active");
    document.querySelector(".header-light-mode").classList.toggle("active");
  });
document
  .querySelector(".header-light-mode")
  .addEventListener("click", function () {
    document.querySelector(".header-light-mode").classList.toggle("active");
    document.querySelector(".header-dark-mode").classList.toggle("active");
  });
