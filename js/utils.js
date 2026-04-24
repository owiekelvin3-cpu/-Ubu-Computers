// ── THEME ──────────────────────────────────────────────────────────────────
function toggleTheme() {
  const html = document.documentElement;
  const isDark = html.getAttribute('data-theme') === 'dark';
  html.setAttribute('data-theme', isDark ? 'light' : 'dark');
  localStorage.setItem('theme', isDark ? 'light' : 'dark');
  document.getElementById('themeIcon').className = isDark ? 'fas fa-moon' : 'fas fa-sun';
}

function initTheme() {
  const saved = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
  const icon = document.getElementById('themeIcon');
  if (icon) icon.className = saved === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
}

// ── CART ───────────────────────────────────────────────────────────────────
function getCart() { return JSON.parse(localStorage.getItem('ubu_cart') || '[]'); }
function saveCart(cart) { localStorage.setItem('ubu_cart', JSON.stringify(cart)); updateBadges(); }

function addToCart(id) {
  const cart = getCart();
  const existing = cart.find(i => i.id === id);
  if (existing) { existing.qty += 1; }
  else { cart.push({ id, qty: 1 }); }
  saveCart(cart);
  showToast('Added to cart!', 'success');
}

function removeFromCart(id) {
  saveCart(getCart().filter(i => i.id !== id));
}

function updateQty(id, delta) {
  const cart = getCart();
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveCart(cart);
}

function cartTotal() {
  return getCart().reduce((sum, item) => {
    const p = products.find(p => p.id === item.id);
    return sum + (p ? p.price * item.qty : 0);
  }, 0);
}

// ── WISHLIST ───────────────────────────────────────────────────────────────
function getWishlist() { return JSON.parse(localStorage.getItem('ubu_wishlist') || '[]'); }
function saveWishlist(w) { localStorage.setItem('ubu_wishlist', JSON.stringify(w)); updateBadges(); }

function toggleWishlist(id) {
  const w = getWishlist();
  const idx = w.indexOf(id);
  if (idx === -1) { w.push(id); showToast('Added to wishlist!', 'success'); }
  else { w.splice(idx, 1); showToast('Removed from wishlist', 'info'); }
  saveWishlist(w);
  // refresh heart icons on page
  document.querySelectorAll(`.wish-btn[data-id="${id}"]`).forEach(btn => {
    btn.classList.toggle('active', w.includes(id));
  });
}

function isWishlisted(id) { return getWishlist().includes(id); }

// ── RECENTLY VIEWED ────────────────────────────────────────────────────────
function addRecentlyViewed(id) {
  let rv = JSON.parse(localStorage.getItem('ubu_recent') || '[]');
  rv = rv.filter(i => i !== id);
  rv.unshift(id);
  rv = rv.slice(0, 6);
  localStorage.setItem('ubu_recent', JSON.stringify(rv));
}

// ── BADGES ─────────────────────────────────────────────────────────────────
function updateBadges() {
  const cartCount = getCart().reduce((s, i) => s + i.qty, 0);
  const wishCount = getWishlist().length;
  document.querySelectorAll('#cartBadge').forEach(el => el.textContent = cartCount);
  document.querySelectorAll('#wishlistBadge').forEach(el => el.textContent = wishCount);
}

// ── FORMAT PRICE ───────────────────────────────────────────────────────────
function fmt(n) { return '₦' + n.toLocaleString('en-NG'); }

// ── TOAST ──────────────────────────────────────────────────────────────────
function showToast(msg, type = 'success') {
  let container = document.getElementById('toastContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toastContainer';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.textContent = msg;
  container.appendChild(toast);
  setTimeout(() => toast.classList.add('show'), 10);
  setTimeout(() => { toast.classList.remove('show'); setTimeout(() => toast.remove(), 300); }, 2500);
}

// ── BRAND FALLBACK IMAGES ──────────────────────────────────────────────────
const brandFallback = {
  apple:  'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/macbook-air-silver-select-201810?wid=904&hei=840&fmt=jpeg&qlt=90',
  lenovo: 'https://images.unsplash.com/photo-1588702547919-26089e690ecc?w=700&q=80',
  hp:     'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=700&q=80',
  dell:   'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=700&q=80',
};
function imgFallback(brand) {
  return brandFallback[brand] || 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=700&q=80';
}

// ── PRODUCT CARD ───────────────────────────────────────────────────────────
function productCard(p) {
  const wishlisted = isWishlisted(p.id);
  const discount = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : null;
  const fb = imgFallback(p.brand);
  return `
    <div class="product-card" data-id="${p.id}">
      <a href="product.html?id=${p.id}" class="card-img-wrap">
        <img src="${p.images[0]}" alt="${p.name}" loading="lazy" onerror="this.onerror=null;this.src='${fb}'" />
        ${p.images[1] ? `<img src="${p.images[1]}" alt="${p.name}" class="hover-img" loading="lazy" onerror="this.onerror=null;this.src='${fb}'" />` : ''}
        ${discount ? `<span class="badge-discount">-${discount}%</span>` : ''}
        ${!p.stock ? `<span class="badge-out">Out of Stock</span>` : ''}
        ${p.flashDeal ? `<span class="badge-flash">⚡ Deal</span>` : ''}
      </a>
      <div class="card-body">
        <div class="card-brand">${p.brand.toUpperCase()}</div>
        <a href="product.html?id=${p.id}" class="card-name">${p.name}</a>
        <div class="card-specs">${p.specs.processor} · ${p.specs.ram} · ${p.specs.storage}</div>
        <div class="card-rating">${'★'.repeat(Math.round(p.rating))}${'☆'.repeat(5 - Math.round(p.rating))} <span>(${p.reviews})</span></div>
        <div class="card-price">
          <span class="price-main">${fmt(p.price)}</span>
          ${p.oldPrice ? `<span class="price-old">${fmt(p.oldPrice)}</span>` : ''}
        </div>
        <div class="card-actions">
          <button class="btn btn-primary btn-sm" onclick="addToCart(${p.id})" ${!p.stock ? 'disabled' : ''} aria-label="Add ${p.name} to cart">
            <i class="fas fa-cart-plus"></i><span class="btn-label"> Add to Cart</span>
          </button>
          <button class="wish-btn ${wishlisted ? 'active' : ''}" data-id="${p.id}" onclick="toggleWishlist(${p.id})" aria-label="${wishlisted ? 'Remove from' : 'Add to'} wishlist">
            <i class="fas fa-heart"></i>
          </button>
        </div>
      </div>
    </div>`;
}

// ── SEARCH ─────────────────────────────────────────────────────────────────
function performSearch() {
  const q = document.getElementById('searchInput').value.trim().toLowerCase();
  if (!q) return;
  window.location.href = `shop.html?search=${encodeURIComponent(q)}`;
}

function initSearch() {
  const input = document.getElementById('searchInput');
  const dropdown = document.getElementById('searchDropdown');
  if (!input) return;
  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    if (!q) { dropdown.innerHTML = ''; dropdown.classList.remove('open'); return; }
    const results = products.filter(p => p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q)).slice(0, 6);
    if (!results.length) { dropdown.innerHTML = '<div class="sd-item">No results found</div>'; dropdown.classList.add('open'); return; }
    dropdown.innerHTML = results.map(p => `
      <a class="sd-item" href="product.html?id=${p.id}">
        <img src="${p.images[0]}" alt="${p.name}" onerror="this.src='https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=60&q=60'" />
        <div><div class="sd-name">${p.name}</div><div class="sd-price">${fmt(p.price)}</div></div>
      </a>`).join('');
    dropdown.classList.add('open');
  });
  document.addEventListener('click', e => {
    if (!input.contains(e.target) && !dropdown.contains(e.target)) dropdown.classList.remove('open');
  });
  input.addEventListener('keydown', e => { if (e.key === 'Enter') performSearch(); });
}

// ── NAVBAR SCROLL ──────────────────────────────────────────────────────────
function initNavbar() {
  window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 50);
  });
}

// ── MOBILE MENU ────────────────────────────────────────────────────────────
function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('open');
  document.getElementById('hamburger').classList.toggle('open');
}

// ── INIT ───────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  updateBadges();
  initSearch();
  initNavbar();
});

// ── COUNTDOWN ──────────────────────────────────────────────────────────────
function startCountdown() {
  const el = document.getElementById('countdown');
  if (!el) return;
  let end = localStorage.getItem('ubu_flash_end');
  if (!end || Date.now() > parseInt(end)) {
    end = Date.now() + 8 * 3600 * 1000;
    localStorage.setItem('ubu_flash_end', end);
  }
  setInterval(() => {
    const diff = parseInt(end) - Date.now();
    if (diff <= 0) { el.textContent = 'Deals expired!'; return; }
    const h = Math.floor(diff / 3600000).toString().padStart(2, '0');
    const m = Math.floor((diff % 3600000) / 60000).toString().padStart(2, '0');
    const s = Math.floor((diff % 60000) / 1000).toString().padStart(2, '0');
    el.innerHTML = '<span>Ends in:</span> <b>' + h + '</b>:<b>' + m + '</b>:<b>' + s + '</b>';
  }, 1000);
}
