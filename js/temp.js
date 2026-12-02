"use strict";

const inputCl = document.querySelector(
  ".container-convert-from .container-convert-input",
);
const btnConvert = document.querySelector(".container-convert-main-btn");

btnConvert.addEventListener("click", function () {
  const toSelect = document.querySelector(".to-select");
  const fromSelect = document.querySelector(".from-select");
  const toValue = document.querySelector(".container-convert-to input");

  let value = Number(inputCl.value);

  if (inputCl.value === "") {
    toValue.value = "";
    return;
  }

  let celsius;

  if (fromSelect.value === "Celsius") {
    celsius = value;
  } else if (fromSelect.value === "Fahrenheit") {
    celsius = ((value - 32) * 5) / 9;
  } else if (fromSelect.value === "Kelvin") {
    celsius = value - 273.15;
  }

  let result;

  if (toSelect.value === "Celsius") {
    result = celsius;
  } else if (toSelect.value === "Fahrenheit") {
    result = (celsius * 9) / 5 + 32;
  } else if (toSelect.value === "Kelvin") {
    result = celsius + 273.15;
  }

  toValue.value = result;
});
