let amount = 6000;
let finalAmount;

if (amount > 5000) {
    finalAmount = amount - (amount * 20 / 100);
    console.log("20% Discount Applied");
} else if (amount > 2000) {
    finalAmount = amount - (amount * 10 / 100);
    console.log("10% Discount Applied");
} else {
    finalAmount = amount;
    console.log("No Discount");
}

console.log("Final Amount: ₹" + finalAmount);