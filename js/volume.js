"use strict";

const inputCl = document.querySelector(
  ".container-convert-from .container-convert-input",
);
const btnConvert = document.querySelector(".container-convert-main-btn");

const conversionRates = {
  Milliliters: 0.001,
  Liters: 1,
  CubicMeters: 1000,
  CubicCentimeters: 0.001,
  Gallons: 3.78541,
  Cups: 0.236588,
};

btnConvert.addEventListener("click", function () {
  const toSelect = document.querySelector(".to-select");
  const fromSelect = document.querySelector(".from-select");
  const toValue = document.querySelector(".container-convert-to input");

  const fromRate = conversionRates[fromSelect.value];
  const toRate = conversionRates[toSelect.value];

  if (inputCl.value === "") {
    toValue.value = "";
    return;
  }

  const results = (inputCl.value * fromRate) / toRate;
  toValue.value = results;
});
