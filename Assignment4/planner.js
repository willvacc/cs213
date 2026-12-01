// movie theater planner - inputs, calculations, and display
const TAX_RATE = 0.0625;

console.log("===== Movie Planner =====");
let userName = prompt("Enter your name, please:");
console.log(`Enter your name, please: ${userName}`);
console.log(`Welcome ${userName}!`);
console.log("");

console.log("===== Input Movie Costs =====");
let movieName = prompt("Movie Name:");
console.log(`Movie Name: ${movieName}`);

// prompt gives back a string so we use Number() before doing math
let ticketInput = prompt("Enter ticket price:");
console.log(`Enter ticket price: $${ticketInput}`);
let ticketPrice = Number(ticketInput);

let snackInput = prompt("Enter snack combo price:");
console.log(`Enter snack combo price: $${snackInput}`);
let snackPrice = Number(snackInput);

let peopleInput = prompt("Number of people:");
console.log(`Number of people: ${peopleInput}`);
let peopleCount = Number(peopleInput);

let budgetInput = prompt("Entertainment budget:");
console.log(`Entertainment budget: $${budgetInput}`);
let budget = Number(budgetInput);

// totals for the whole group
let ticketTotal = ticketPrice * peopleCount;
let snackTotal = snackPrice * peopleCount;
let subtotal = ticketTotal + snackTotal;

// tax is on tickets and snacks together
let taxAmount = subtotal * TAX_RATE;
let totalWithTax = subtotal + taxAmount;
let costPerPerson = totalWithTax / peopleCount;

// round down since you can't bring part of a person
let maxPeople = Math.floor(budget / ticketPrice);
let moneyLeft = budget - totalWithTax;

console.log("========= Results ===========");
console.log(`Movie: ${movieName}`);
console.log(`Number of People: ${peopleCount}`);
console.log(`Ticket Price: $${ticketPrice.toFixed(2)}`);
console.log(`Snack Combo Price: $${snackPrice.toFixed(2)}`);
console.log(`Ticket Total: $${ticketTotal.toFixed(2)}`);
console.log(`Snack Total: $${snackTotal.toFixed(2)}`);
console.log(`Subtotal: $${subtotal.toFixed(2)}`);
console.log(`Tax Amount: $${taxAmount.toFixed(2)}`);
console.log(`Total with Tax: $${totalWithTax.toFixed(2)}`);
console.log(`Cost Per Person with Tax: $${costPerPerson.toFixed(2)}`);
console.log(`Maximum People Without Snacks: ${maxPeople}`);
console.log(`Money Left: $${moneyLeft.toFixed(2)}`);