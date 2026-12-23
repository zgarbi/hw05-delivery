// delivery.js - Calculates delivery fee and checks if an order qualifies for free delivery.
// Rules: Free delivery for members or orders of 100 GEL and above; otherwise 4 GEL base fee + 0.7 GEL per km.

// data
const orderTotal = 102;
const distanceKm = 6;
const isMember = false;

// calculation
const baseFee = 4;
const perKmRate = 0.7;
const standardFee = baseFee + distanceKm * perKmRate;

// decision
let deliveryFee;
let deliveryNote;

if (isMember || orderTotal >= 100) {
  deliveryFee = 0;
  deliveryNote = "free delivery applied";
} else {
  deliveryFee = standardFee;
  deliveryNote = `delivery fee is ${deliveryFee} GEL`;
}

const finalTotal = orderTotal + deliveryFee;

// result
console.log(`For a ${orderTotal} GEL order over ${distanceKm} km (member: ${isMember}), ${deliveryNote}, making the final total ${finalTotal} GEL.`);