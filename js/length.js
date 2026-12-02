/*document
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
  });*/
"use strict";

const inputCl = document.querySelector(".container-convert-input");
const fromDropdown = document.querySelector(".container-convert-from-dropdown");
const toDropdown = document.querySelector(".container-convert-to-dropdown");
const btnConvert = document.querySelector(".container-convert-main-btn");
const conversionRates = {
  Meters: 1,
  Feet: 3.28084,
  Kilometers: 0.001,
  Centimeters: 100,
  Millimeters: 1000,
  Miles: 0.000621,
};
btnConvert.addEventListener("click", function () {
  const toSelect = document.querySelector(".to-select");
  const fromSelect = document.querySelector(".from-select");
  const toValue = document.querySelector(".container-convert-to input");
  const fromRates = conversionRates[fromSelect.value];
  const toRates = conversionRates[toSelect.value];
  if (inputCl.value === "") {
    toValue.value = "";
    return;
  }
  const results = (inputCl.value / fromRates) * toRates;
  toValue.value = results;
  /* if (fromSelect.value === "Meters (m)" && toSelect.value === "Feet (ft)") {
    const Mm = Number(inputCl.value) * 3.28084;
    toValue.value = Number(Mm);
  } else if (
    fromSelect.value === "Kilometers (km)" &&
    toSelect.value === "Meters (m)"
  ) {
    const Nm = Number(inputCl.value) * 1000;
    toValue.value = Number(Nm);
  } */
});
