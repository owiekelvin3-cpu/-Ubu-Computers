document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get('id'));
  const product = products.find(p => p.id === id);
  const page = document.getElementById('productPage');

  if (!product) {
    page.innerHTML = '<div class="empty-state"><i class="fas fa-exclamation-circle"></i><p>Product not found. <a href="shop.html">Back to Shop</a></p></div>';
    return;
  }

  addRecentlyViewed(id);
  document.title = `${product.name} — Ubu Computers`;

  const wishlisted = isWishlisted(id);
  const discount = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : null;

  page.innerHTML = `
    <div class="breadcrumb">
      <a href="index.html">Home</a> / <a href="shop.html">Shop</a> / <span>${product.name}</span>
    </div>
    <div class="product-detail">
      <div class="product-gallery">
        <div class="main-img-wrap">
          <img id="mainImg" src="${product.images[0]}" alt="${product.name}" />
        </div>
        <div class="thumb-row">
          ${product.images.map((img, i) => `
            <img src="${img}" alt="${product.name}" class="thumb ${i === 0 ? 'active' : ''}"
              onclick="switchImg('${img}', this)" onerror="this.style.display='none'" />
          `).join('')}
        </div>
      </div>
      <div class="product-info">
        <div class="product-brand">${product.brand.toUpperCase()}</div>
        <h1 class="product-name">${product.name}</h1>
        <div class="product-rating">
          ${'★'.repeat(Math.round(product.rating))}${'☆'.repeat(5 - Math.round(product.rating))}
          <span>${product.rating} (${product.reviews} reviews)</span>
        </div>
        <div class="product-price-block">
          <span class="product-price">${fmt(product.price)}</span>
          ${product.oldPrice ? `<span class="product-old-price">${fmt(product.oldPrice)}</span>` : ''}
          ${discount ? `<span class="product-discount">-${discount}%</span>` : ''}
        </div>
        <div class="product-stock ${product.stock ? 'in-stock' : 'out-stock'}">
          <i class="fas fa-${product.stock ? 'check-circle' : 'times-circle'}"></i>
          ${product.stock ? 'In Stock — Ready to Ship' : 'Out of Stock'}
        </div>
        <div class="product-specs-table">
          <h3>Specifications</h3>
          <table>
            <tr><td>Processor</td><td>${product.specs.processor}</td></tr>
            <tr><td>RAM</td><td>${product.specs.ram}</td></tr>
            <tr><td>Storage</td><td>${product.specs.storage}</td></tr>
            <tr><td>GPU</td><td>${product.specs.gpu}</td></tr>
            ${product.specs.display ? `<tr><td>Display</td><td>${product.specs.display}</td></tr>` : ''}
            <tr><td>Category</td><td>${product.category.charAt(0).toUpperCase() + product.category.slice(1)}</td></tr>
          </table>
        </div>
        <div class="product-actions">
          <div class="qty-row">
            <button onclick="changeQty(-1)">−</button>
            <span id="qtyDisplay">1</span>
            <button onclick="changeQty(1)">+</button>
          </div>
          <button class="btn btn-primary" onclick="addToCartFromPage(${product.id})" ${!product.stock ? 'disabled' : ''}>
            <i class="fas fa-cart-plus"></i> Add to Cart
          </button>
          <button class="btn btn-buy" onclick="buyNow(${product.id})" ${!product.stock ? 'disabled' : ''}>
            <i class="fas fa-bolt"></i> Buy Now
          </button>
          <button class="wish-btn-lg ${wishlisted ? 'active' : ''}" id="wishBtn" onclick="toggleWishlistPage(${product.id})">
            <i class="fas fa-heart"></i>
          </button>
        </div>
        <div class="trust-badges">
          <span><i class="fas fa-shield-alt"></i> 100% Original</span>
          <span><i class="fas fa-truck"></i> Nationwide Delivery</span>
          <span><i class="fas fa-undo"></i> 7-Day Returns</span>
        </div>
      </div>
    </div>`;

  // Related products
  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
  document.getElementById('relatedProducts').innerHTML = related.map(productCard).join('');
});

let currentQty = 1;
function changeQty(delta) {
  currentQty = Math.max(1, currentQty + delta);
  document.getElementById('qtyDisplay').textContent = currentQty;
}

function addToCartFromPage(id) {
  const cart = getCart();
  const existing = cart.find(i => i.id === id);
  if (existing) existing.qty += currentQty;
  else cart.push({ id, qty: currentQty });
  saveCart(cart);
  showToast(`${currentQty} item(s) added to cart!`, 'success');
}

function buyNow(id) {
  addToCartFromPage(id);
  window.location.href = 'cart.html';
}

function switchImg(src, el) {
  document.getElementById('mainImg').src = src;
  document.querySelectorAll('.thumb').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
}

function toggleWishlistPage(id) {
  toggleWishlist(id);
  const btn = document.getElementById('wishBtn');
  if (btn) btn.classList.toggle('active', isWishlisted(id));
}
