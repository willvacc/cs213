function square() {
  const number = Number(document.getElementById("number").value);
  document.getElementById("squared").textContent = `The number squared is ${number * number}`;
}

function half() {
  const number = Number(document.getElementById("number").value);
  document.getElementById("halved").textContent = `The number halved is ${number / 2}`;
}

function squareRoot() {
  const number = Number(document.getElementById("number").value);
  document.getElementById("root").textContent = `The square root of the number is ${Math.sqrt(number)}`;
}

const calculate = document.getElementById("calculate");

calculate.addEventListener("click", square);
calculate.addEventListener("click", half);
calculate.addEventListener("click", squareRoot);
