// delivery.js - calculates the delivery fee for an order
// Rules: free for members or orders of 70 and more, otherwise 2+1 per km

// data
const orderTotal = 42;
const distanceKm = 6;
const isMember = true;

//calculation
const paidFee = 2 + 1 * distanceKm;

//decision
let fee;
if (isMember || orderTotal >=70) {fee = 0}
else {fee = paidFee}

//results
console.log(`order total : ${orderTotal}, distance : ${distanceKm} km, delivery fee : ${fee}`);