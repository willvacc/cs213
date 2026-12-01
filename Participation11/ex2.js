function showPrice() {
  const flavor = document.getElementById("flavor").value;
  let price = 0;

  if (flavor === "Chocolate") {
    price = 6.5;
  } else if (flavor === "Vanilla") {
    price = 5.5;
  } else if (flavor === "Mocha") {
    price = 7.5;
  }

  if (flavor === "") {
    document.getElementById("selected").textContent = "";
    document.getElementById("price").textContent = "";
  } else {
    document.getElementById("selected").textContent = `You selected: ${flavor}`;
    document.getElementById("price").textContent = `The price of your cake is $${price.toFixed(2)}`;
  }
}
