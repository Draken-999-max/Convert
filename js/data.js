"use strict";

const inputCl = document.querySelector(
  ".container-convert-from .container-convert-input",
);
const btnConvert = document.querySelector(".container-convert-main-btn");

const conversionRates = {
  Bits: 0.125,
  Bytes: 1,
  Kilobytes: 1000,
  Megabytes: 1000000,
  Gigabytes: 1000000000,
  Terabytes: 1000000000000,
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
