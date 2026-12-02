"use strict";

const inputCl = document.querySelector(".container-convert-input");
const fromDropdown = document.querySelector(".container-convert-from-dropdown");
const toDropdown = document.querySelector(".container-convert-to-dropdown");
const btnConvert = document.querySelector(".container-convert-main-btn");

const conversionRates = {
  MetersPerSecond: 1,
  KilometersPerHour: 3.6,
  MilesPerHour: 2.23694,
  FeetPerSecond: 3.28084,
  Knots: 1.94384,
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
});
