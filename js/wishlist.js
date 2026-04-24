document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('wishlistGrid');
  const ids = getWishlist();

  if (!ids.length) {
    grid.innerHTML = `
      <div class="empty-state full-width">
        <i class="fas fa-heart"></i>
        <p>Your wishlist is empty.</p>
        <a href="shop.html" class="btn btn-primary">Browse Laptops</a>
      </div>`;
    return;
  }

  const items = ids.map(id => products.find(p => p.id === id)).filter(Boolean);
  grid.innerHTML = items.map(productCard).join('');
});
