document.addEventListener('DOMContentLoaded', renderCart);

function renderCart() {
  const cart = getCart();
  const layout = document.getElementById('cartLayout');

  if (!cart.length) {
    layout.innerHTML = `
      <div class="empty-state full-width">
        <i class="fas fa-shopping-cart"></i>
        <p>Your cart is empty.</p>
        <a href="shop.html" class="btn btn-primary">Start Shopping</a>
      </div>`;
    return;
  }

  const items = cart.map(item => {
    const p = products.find(pr => pr.id === item.id);
    if (!p) return '';
    return `
      <div class="cart-item" id="cart-item-${p.id}">
        <a href="product.html?id=${p.id}">
          <img src="${p.images[0]}" alt="${p.name}" onerror="this.src='https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=120&q=60'" />
        </a>
        <div class="cart-item-info">
          <a href="product.html?id=${p.id}" class="cart-item-name">${p.name}</a>
          <div class="cart-item-specs">${p.specs.processor} · ${p.specs.ram}</div>
          <div class="cart-item-price">${fmt(p.price)}</div>
        </div>
        <div class="cart-item-qty">
          <button onclick="cartQtyChange(${p.id}, -1)">−</button>
          <span id="qty-${p.id}">${item.qty}</span>
          <button onclick="cartQtyChange(${p.id}, 1)">+</button>
        </div>
        <div class="cart-item-total" id="total-${p.id}">${fmt(p.price * item.qty)}</div>
        <button class="cart-remove" onclick="cartRemove(${p.id})"><i class="fas fa-trash"></i></button>
      </div>`;
  }).join('');

  const total = cartTotal();

  layout.innerHTML = `
    <div class="cart-items">${items}</div>
    <div class="cart-summary">
      <h3>Order Summary</h3>
      <div class="summary-row"><span>Subtotal</span><span id="summaryTotal">${fmt(total)}</span></div>
      <div class="summary-row"><span>Delivery</span><span>Calculated at checkout</span></div>
      <div class="summary-row total-row"><span>Total</span><span id="summaryGrand">${fmt(total)}</span></div>
      <button class="btn btn-primary full-btn" onclick="showCheckout()">Proceed to Checkout</button>
      <a href="shop.html" class="btn btn-outline full-btn" style="margin-top:10px;text-align:center">Continue Shopping</a>
    </div>

    <!-- CHECKOUT MODAL -->
    <div class="modal-overlay" id="checkoutModal" style="display:none">
      <div class="modal">
        <button class="modal-close" onclick="closeCheckout()"><i class="fas fa-times"></i></button>
        <h2>Checkout</h2>
        <div id="checkoutForm">
          <div class="form-group">
            <label>Full Name</label>
            <input type="text" id="co_name" placeholder="e.g. Chidi Okonkwo" />
          </div>
          <div class="form-group">
            <label>Phone Number</label>
            <input type="tel" id="co_phone" placeholder="e.g. 08012345678" />
          </div>
          <div class="form-group">
            <label>Delivery Address</label>
            <textarea id="co_address" placeholder="Full address including city and state"></textarea>
          </div>
          <div class="form-group">
            <label>Payment Method</label>
            <select id="co_payment">
              <option>Bank Transfer</option>
              <option>Pay on Delivery (Lagos & Abuja only)</option>
              <option>Card Payment</option>
            </select>
          </div>
          <div class="order-total-preview">Order Total: <strong>${fmt(total)}</strong></div>
          <button class="btn btn-primary full-btn" onclick="placeOrder()">Place Order</button>
        </div>
        <div id="orderSuccess" style="display:none" class="order-success">
          <div class="success-icon"><i class="fas fa-check-circle"></i></div>
          <h3>Order Placed Successfully!</h3>
          <p>Thank you for your order. Our team will contact you shortly to confirm delivery details.</p>
          <p>📞 Expect a call from <strong>+234 800 UBU COMP</strong></p>
          <a href="shop.html" class="btn btn-primary" style="margin-top:20px">Continue Shopping</a>
        </div>
      </div>
    </div>`;
}

function cartQtyChange(id, delta) {
  updateQty(id, delta);
  const cart = getCart();
  const item = cart.find(i => i.id === id);
  const p = products.find(pr => pr.id === id);
  if (!item || !p) return;
  document.getElementById(`qty-${id}`).textContent = item.qty;
  document.getElementById(`total-${id}`).textContent = fmt(p.price * item.qty);
  const t = cartTotal();
  document.getElementById('summaryTotal').textContent = fmt(t);
  document.getElementById('summaryGrand').textContent = fmt(t);
}

function cartRemove(id) {
  removeFromCart(id);
  const el = document.getElementById(`cart-item-${id}`);
  if (el) { el.style.opacity = '0'; el.style.transform = 'translateX(30px)'; setTimeout(() => renderCart(), 300); }
}

function showCheckout() {
  document.getElementById('checkoutModal').style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function closeCheckout() {
  document.getElementById('checkoutModal').style.display = 'none';
  document.body.style.overflow = '';
}

function placeOrder() {
  const name = document.getElementById('co_name').value.trim();
  const phone = document.getElementById('co_phone').value.trim();
  const address = document.getElementById('co_address').value.trim();
  if (!name || !phone || !address) { showToast('Please fill in all fields', 'error'); return; }
  document.getElementById('checkoutForm').style.display = 'none';
  document.getElementById('orderSuccess').style.display = 'block';
  saveCart([]);
  updateBadges();
}
