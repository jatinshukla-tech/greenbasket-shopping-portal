const test = require("node:test");
const assert = require("node:assert/strict");
const { productAmount, cartTotal, finalPayable } = require("../business-logic.js");

test("TC-01: apples ₹120 × quantity 2 = ₹240", () => {
  assert.equal(productAmount(120, 2), 240);
});
test("TC-02: cart amounts ₹240 + ₹60 + ₹120 = ₹420", () => {
  assert.equal(cartTotal([240, 60, 120]), 420);
});
test("TC-03: an empty cart has a total of ₹0", () => {
  assert.equal(cartTotal([]), 0);
});
test("TC-04: ₹600 subtotal receives 10% discount; final payable is ₹540", () => {
  assert.equal(finalPayable(600), 540);
});