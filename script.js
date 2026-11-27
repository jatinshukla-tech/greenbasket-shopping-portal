(() => {
  const products = [
    { id: "apples", name: "Apples", price: 120, unit: "kg", emoji: "🍎" },
    { id: "bananas", name: "Bananas", price: 60, unit: "dozen", emoji: "🍌" },
    { id: "tomatoes", name: "Tomatoes", price: 40, unit: "kg", emoji: "🍅" },
    { id: "carrots", name: "Carrots", price: 50, unit: "kg", emoji: "🥕" },
    { id: "spinach", name: "Spinach", price: 30, unit: "bunch", emoji: "🥬" },
    { id: "oranges", name: "Oranges", price: 80, unit: "kg", emoji: "🍊" }
  ];
  const money = value => `₹${value.toFixed(2).replace(/\.00$/, "")}`;
  const getCart = () => {
    try { return JSON.parse(localStorage.getItem("greenbasket-cart") || "{}"); }
    catch { return {}; }
  };
  const saveCart = cart => {
    localStorage.setItem("greenbasket-cart", JSON.stringify(cart));
    updateCount();
  };
  function updateCount() {
    const count = Object.values(getCart()).reduce((sum, qty) => sum + qty, 0);
    document.querySelectorAll("[data-cart-count]").forEach(el => el.textContent = count);
  }
  function toast(message) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = message; el.classList.add("show");
    window.setTimeout(() => el.classList.remove("show"), 1800);
  }
  document.querySelectorAll("[data-add]").forEach(button => {
    button.addEventListener("click", () => {
      const cart = getCart(), id = button.dataset.add;
      cart[id] = (cart[id] || 0) + 1;
      saveCart(cart); toast("Added to your basket! 💚");
    });
  });
  function renderCart() {
    const container = document.getElementById("cart-content");
    if (!container) return;
    const cart = getCart();
    const chosen = products.filter(p => (cart[p.id] || 0) > 0);
    if (!chosen.length) {
      container.innerHTML = `<div class="empty-cart"><div class="empty-illustration">🧺</div><h2>Your basket is waiting for goodies!</h2><p>It looks a little empty in here. Let's find something fresh.</p><a class="button button-primary" href="products.html">Explore fresh picks →</a></div>`;
      return;
    }
    const rows = chosen.map(p => {
      const qty = cart[p.id], amount = GreenBasketLogic.productAmount(p.price, qty);
      return `<div class="cart-row"><div class="cart-product"><span class="cart-emoji">${p.emoji}</span><span>${p.name}</span></div><span class="cart-price">${money(p.price)}</span><label><span class="sr-only">Quantity for ${p.name}</span><input class="quantity-input" type="number" min="1" step="1" value="${qty}" data-qty="${p.id}"></label><span class="cart-amount">${money(amount)}</span><button class="remove-button" data-remove="${p.id}" aria-label="Remove ${p.name}">×</button></div>`;
    }).join("");
    const subtotal = GreenBasketLogic.cartTotal(chosen.map(p => GreenBasketLogic.productAmount(p.price, cart[p.id])));
    const discount = GreenBasketLogic.discountAmount(subtotal);
    const total = GreenBasketLogic.finalPayable(subtotal);
    container.innerHTML = `<div class="cart-panel"><section class="cart-items"><h2>Your goodies (${chosen.length})</h2><div class="cart-row cart-head"><b>Product</b><b>Price</b><b>Quantity</b><b>Amount</b><span></span></div>${rows}<p class="muted">Tip: change a quantity to update your bill.</p></section><aside class="summary-card"><h2>Order summary</h2><div class="summary-line"><span>Subtotal</span><strong>${money(subtotal)}</strong></div><div class="summary-line"><span>10% savings</span><strong>− ${money(discount)}</strong></div><div class="discount-note">${subtotal >= 500 ? "🎉 Lovely! Your 10% discount has been applied." : `Add ${money(500 - subtotal)} more to unlock 10% off.`}<br><b>Discount starts at ₹500.</b></div><div class="summary-line summary-total"><span>You'll pay</span><strong>${money(total)}</strong></div><button class="button button-primary" id="continue-shopping" style="width:100%;margin-top:12px">Continue shopping →</button></aside></div>`;
    container.querySelectorAll("[data-qty]").forEach(input => input.addEventListener("change", () => {
      const value = Number(input.value);
      if (!Number.isInteger(value) || value < 1) { input.value = cart[input.dataset.qty]; toast("Please enter a whole number above zero."); return; }
      cart[input.dataset.qty] = value; saveCart(cart); renderCart();
    }));
    container.querySelectorAll("[data-remove]").forEach(button => button.addEventListener("click", () => {
      delete cart[button.dataset.remove]; saveCart(cart); renderCart();
    }));
    document.getElementById("continue-shopping").addEventListener("click", () => { window.location.href = "products.html"; });
  }
  updateCount(); renderCart();
})();