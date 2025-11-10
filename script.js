const number = document.querySelector("#number");
const convertBtn = document.querySelector("#convert-btn");
const output = document.querySelector("#output");

function convertToRoman(num) {
  let roman = [];
  while (num > 0) {
    if (num >= 1000) {
      num -= 1000;
      roman.push("M");
    } else if (num >= 900) {
      num -= 900;
      roman.push("CM");
    } else if (num >= 500) {
      num -= 500;
      roman.push("D");
    } else if (num >= 400) {
      num -= 400;
      roman.push("CD");
    } else if (num >= 100) {
      num -= 100;
      roman.push("C");
    } else if (num >= 90) {
      num -= 90;
      roman.push("XC");
    } else if (num >= 50) {
      num -= 50;
      roman.push("L");
    } else if (num >= 40) {
      num -= 40;
      roman.push("XL");
    } else if (num >= 10) {
      num -= 10;
      roman.push("X");
    } else if (num >= 9) {
      num -= 9;
      roman.push("IX");
    } else if (num >= 5) {
      num -= 5;
      roman.push("V");
    } else if (num >= 4) {
      num -= 4;
      roman.push("IV");
    } else if (num >= 1) {
      num -= 1;
      roman.push("I");
    }
  }
  return roman.join("");
}

convertBtn.addEventListener("click", () => {
  console.log(number.value);
  if (number.value === "") {
    output.innerHTML = "Please enter a valid number.";
  } else if (Number(number.value) <= 0) {
    output.innerHTML = "Please enter a number greater than or equal to 1";
  } else if (Number(number.value) >= 4000) {
    output.innerHTML = "Please enter a number less than or equal to 3999";
  } else {
    const final = convertToRoman(number.value);
    output.innerHTML = final;
    number.value = "";
  }
});
