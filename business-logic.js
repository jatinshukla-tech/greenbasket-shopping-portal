(function (root, factory) {
  const logic = factory();
  if (typeof module === "object" && module.exports) module.exports = logic;
  if (root) root.GreenBasketLogic = logic;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  function productAmount(price, quantity) {
    if (!Number.isFinite(price) || price < 0) throw new Error("Price must be a non-negative number");
    if (!Number.isInteger(quantity) || quantity < 1) throw new Error("Quantity must be a positive whole number");
    return price * quantity;
  }
  function cartTotal(amounts) {
    if (!Array.isArray(amounts)) throw new Error("Cart amounts must be an array");
    return amounts.reduce((total, amount) => {
      if (!Number.isFinite(amount) || amount < 0) throw new Error("Cart amounts must be non-negative numbers");
      return total + amount;
    }, 0);
  }
  function discountAmount(subtotal) {
    if (!Number.isFinite(subtotal) || subtotal < 0) throw new Error("Subtotal must be a non-negative number");
    return subtotal >= 500 ? subtotal * 0.10 : 0;
  }
  function finalPayable(subtotal) {
    return subtotal - discountAmount(subtotal);
  }
  return { productAmount, cartTotal, discountAmount, finalPayable };
});