const passwordBox = document.getElementById("password");
const length = 12;

let generatePassBtn = document.querySelector(".generate");
let copyPass = document.querySelector("#copy-img");

// We will add the diff characters that are allowed in the password
const upperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerCase = "abcdefghijklmnopqrstuvwxyz";
const number = "0123456789";
const symbol = "@#$%^&*()_+~|}{[]></-=";

const allChars = upperCase + lowerCase + number + symbol;

// We will create a function that will generate the random function
function createPassword() {
  let password = "";
  password += upperCase[Math.floor(Math.random() * upperCase.length)]; // random fnx will generate a random number from 0-25
  password += lowerCase[Math.floor(Math.random() * lowerCase.length)];
  password += number[Math.floor(Math.random() * number.length)];
  password += symbol[Math.floor(Math.random() * symbol.length)];

  // when 12 > length of password ,Then we will add some other chars
  while (length > password.length) {
    password += allChars[Math.floor(Math.random() * allChars.length)];
    // so it will continue adding the allchars untill the password length is 12, and when it complete then we will display it
  }
  passwordBox.value = password;
}

function copyPassword() {
  passwordBox.select();
  document.execCommand("copy");
}

generatePassBtn.addEventListener("click", createPassword);
copyPass.addEventListener("click", copyPassword);
