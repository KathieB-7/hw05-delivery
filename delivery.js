
// delivery.js - Calculates delivery cost for an order
// Rules: Delivery is free for members or orders of 50 GEL and more.
// Otherwise, delivery costs 3 GEL + 0.5 GEL per kilometer.

// data
const orderTotal = 42;
const distanceKm = 6;
const isMember = false;

// calculation
const deliveryFee = 3 + 0.5 * distanceKm;

// decision
let isFreeDelivery;
// decision
if (isMember || orderTotal >= 50) {
  isFreeDelivery = true;
} else {
  isFreeDelivery = false;
}

// result
if (isFreeDelivery) {
  console.log(`შეკვეთა: ${orderTotal} ლარი. მიტანა უფასოა.`);
} else {
  console.log(`შეკვეთა: ${orderTotal} ლარი. მიტანის საფასური: ${deliveryFee} ლარი.`);
}