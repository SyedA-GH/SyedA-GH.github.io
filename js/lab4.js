alert("Welcome to Syed's Store!");

let customerName = prompt("What is your name?");
let itemName = prompt("What item would you like to order?");
let quantity = Number(prompt("How many would you like? Enter a number from 1 to 99."));

while (isNaN(quantity) || quantity < 1 || quantity > 99 || quantity % 1 !== 0) {
    quantity = Number(prompt("Please enter a whole number from 1 to 99."));
}

let orderDate = new Date();
let hour = orderDate.getHours();
let greeting;

if (hour < 12) {
    greeting = "Good Morning";
} else if (hour < 18) {
    greeting = "Good Afternoon";
} else {
    greeting = "Good Evening";
}

let arrivalDate = new Date(orderDate);
arrivalDate.setDate(arrivalDate.getDate() + 7);

document.getElementById("greeting").textContent = greeting + " " + customerName + ", thank you for ordering!";
document.getElementById("customer").textContent = "Customer: " + customerName;
document.getElementById("item").textContent = "Item ordered: " + itemName;
document.getElementById("quantity").textContent = "Quantity: " + quantity;
document.getElementById("arrival").textContent = "Expected arrival date: " + arrivalDate.toLocaleDateString();
