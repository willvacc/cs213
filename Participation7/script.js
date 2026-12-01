const PI = 3.14159;
const TAX_RATE = 0.0625;

// Rectangle
function showRectangle() {
    let width = Number(document.getElementById("width").value);
    let length = Number(document.getElementById("length").value);

    let perimeter = 2 * (width + length);
    let area = width * length;
3
    document.getElementById("perimeter").textContent = `The perimeter is: ${perimeter}`;
    document.getElementById("area").textContent = `The area is: ${area}`;
}

showRectangle();

// Circle
function showCircle() {
    let radius = Number(document.getElementById("radius").value);

    let circumference = 2 * PI * radius;
    let area = PI * radius * radius;

    document.getElementById("circumference").textContent = `The circumference is: ${circumference.toFixed(3)}`;
    document.getElementById("circle-area").textContent = `The area is: ${area.toFixed(3)}`;
}

showCircle();

// Subtract
function subtract(num1, num2) {
    return num1 - num2;
}

function showDifference() {
    let first = Number(document.getElementById("first").value);
    let second = Number(document.getElementById("second").value);

    let difference = subtract(first, second);

    document.getElementById("difference").textContent = `The first number ${first} minus the second number ${second} is ${difference}`;
}

showDifference();

// Sales Tax
function totalCost(items, price) {
    let subtotal = items * price;
    return subtotal * (1 + TAX_RATE);
}

function showTotal() {
    let items = Number(document.getElementById("items").value);
    let price = Number(document.getElementById("price").value);

    let total = totalCost(items, price);

    document.getElementById("total").textContent = `The amount you owe is $${total.toFixed(2)}`;
}

showTotal();