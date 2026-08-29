import { convertToRoman, parseConvertibleNumber } from "./convert-to-roman.js";

const numberInput = document.querySelector("#number-input");
const convertBtn = document.querySelector("#convert-button");
const statusMessage = document.querySelector("#status-message");
const output = document.querySelector("#output");

function showError(message) {
  statusMessage.textContent = message;
  statusMessage.classList.add("status-message--error");
  output.textContent = "-";
}

function showResult(roman) {
  statusMessage.textContent = "Conversion complete.";
  statusMessage.classList.remove("status-message--error");
  output.textContent = roman;
}

function handleConvert() {
  const parsed = parseConvertibleNumber(numberInput.value);

  if (!parsed.valid) {
    showError(parsed.message);
    return;
  }

  showResult(convertToRoman(parsed.value));
  numberInput.value = "";
}

convertBtn.addEventListener("click", handleConvert);
numberInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") handleConvert();
});
