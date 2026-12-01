// Assignment 5
// Theme Park Adventure Planner

const TAX_RATE = 0.0625;

// menu object
// each holds the item name and unit price
const menu = {
    G: { name: "General Admission", price: 65 },
    F: { name: "Fast Pass", price: 40 },
    W: { name: "Water Park Pass", price: 25 },
    M: { name: "Meal Package", price: 30 },
    C: { name: "Souvenir Cup", price: 15 },
    P: { name: "Parking Pass", price: 20 },
    A: { name: "Arcade Card", price: 10 },
    V: { name: "VIP Tour", price: 75 },
};

// arrays
let codes = [];
let quantities = [];
let lineTotals = [];

// display menu when page load
let menuText = `${"Code".padEnd(6)}${"Item".padEnd(20)}${"Unit Price".padStart(10)}<br>`;

for (let code in menu) {
    let price = `$${menu[code].price.toFixed(2)}`;
    menuText += `${code.padEnd(6)}${menu[code].name.padEnd(20)}${price.padStart(10)}<br>`;
}

document.getElementById("menu").innerHTML = menuText;

// builds receipt from the arrays and shows it
function showReceipt() {
    let receipt = `${"=".repeat(14)} Theme Park Receipt ${"=".repeat(15)}<br>`;
    receipt += `${"Item".padEnd(20)}${"Qty".padStart(5)}${"Unit Price".padStart(12)}${"Line Total".padStart(12)}<br>`;

    let subtotal = 0;

    for (let i = 0; i < codes.length; i++) {
        let name = menu[codes[i]].name;
        let qty = String(quantities[i]);
        let price = `$${menu[codes[i]].price.toFixed(2)}`;
        let lineTotal = `$${lineTotals[i].toFixed(2)}`;

        receipt += `${name.padEnd(20)}${qty.padStart(5)}${price.padStart(12)}${lineTotal.padStart(12)}<br>`;
        subtotal += lineTotals[i];
    }

    // round the tax to cents before adding it
    let tax = Math.round(subtotal * TAX_RATE * 100) / 100;
    let totalCost = subtotal + tax;

    let subtotalText = `$${subtotal.toFixed(2)}`;
    let taxText = `$${tax.toFixed(2)}`;
    let totalText = `$${totalCost.toFixed(2)}`;

    receipt += `${"-".repeat(49)}<br>`;
    receipt += `${"Subtotal".padEnd(37)}${subtotalText.padStart(12)}<br>`;
    receipt += `${"Sales Tax".padEnd(37)}${taxText.padStart(12)}<br>`;
    receipt += `${"Total Cost".padEnd(37)}${totalText.padStart(12)}<br>`;

    document.getElementById("receipt").innerHTML = receipt;
}

const orderForm = document.getElementById("orderForm");

orderForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const message = document.getElementById("message");
    let code = document.getElementById("itemCode").value.trim().toUpperCase();
    let quantity = Number(document.getElementById("quantity").value.trim());

    // validate
    if (!Object.hasOwn(menu, code)) {
        message.textContent = "Invalid item code. Please try again.";
    } else if (!Number.isInteger(quantity) || quantity <= 0) {
        message.textContent = "Invalid quantity. Please try again.";
    } else {
        // check if in order
        let index = -1;

        for (let i = 0; i < codes.length; i++) {
            if (codes[i] === code) {
                index = i;
            }
        }

        if (index === -1) {
            codes.push(code);
            quantities.push(quantity);
            lineTotals.push(quantity * menu[code].price);
        } else {
            quantities[index] += quantity;
            lineTotals[index] = quantities[index] * menu[code].price;
        }

        message.textContent = `Added ${quantity} x ${menu[code].name}.`;
        document.getElementById("itemCode").value = "";
        document.getElementById("quantity").value = "";

        showReceipt();
    }
});