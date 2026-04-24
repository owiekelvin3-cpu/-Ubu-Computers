document.addEventListener('DOMContentLoaded', () => {
  // Flash deals
  const flashEl = document.getElementById('flashDeals');
  if (flashEl) {
    const deals = products.filter(p => p.flashDeal).slice(0, 4);
    flashEl.innerHTML = deals.map(productCard).join('');
    startCountdown();
  }

  // Featured products
  const featuredEl = document.getElementById('featuredProducts');
  if (featuredEl) {
    const featured = products.filter(p => p.featured).slice(0, 8);
    featuredEl.innerHTML = featured.map(productCard).join('');
  }
});
