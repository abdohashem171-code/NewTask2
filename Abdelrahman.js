let Name = prompt("Enter your name:");
let ProductName = prompt("Enter the product name:");
let paymentStatus = prompt("Enter the payment status (Paid/Unpaid):");
let Price = Number(prompt("Enter the price of the product:"));
let Quantity = parseInt(prompt("Enter the Quantity of the product:"));


console.log(Name,ProductName,paymentStatus,Price,Quantity);

let Tprice = Price * Quantity;

if(Quantity>3)
    {
        Tprice = Tprice - 10;
    }

console.log(typeof Name);
console.log(typeof ProductName);
console.log(typeof Quantity);
console.log(typeof Price);
function processButton() {
    alert("Order is being processed!");
}