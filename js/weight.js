"use strict";

const inputCl = document.querySelector(
  ".container-convert-from .container-convert-input",
);
const btnConvert = document.querySelector(".container-convert-main-btn");

const conversionRates = {
  Milligrams: 0.001,
  Grams: 1,
  Kilograms: 1000,
  MetricTons: 1000000,
  Ounces: 28.3495,
  Pounds: 453.592,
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
