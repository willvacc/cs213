function multiply() {
  const first = Number(document.getElementById("first").value);
  const second = Number(document.getElementById("second").value);
  const product = first * second;

  document.getElementById("multResult").textContent = product.toFixed(2);
}

function divide() {
  const first = Number(document.getElementById("first").value);
  const second = Number(document.getElementById("second").value);
  const quotient = first / second;

  document.getElementById("divResult").textContent = quotient.toFixed(2);
}
