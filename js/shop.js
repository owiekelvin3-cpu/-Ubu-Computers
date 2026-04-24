document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const catParam = params.get('cat');
  const searchParam = params.get('search');

  // Pre-check filters from URL
  if (catParam) {
    document.querySelectorAll(`input[name="cat"][value="${catParam}"]`).forEach(el => el.checked = true);
  }

  applyFilters();
});

function applyFilters() {
  const params = new URLSearchParams(window.location.search);
  const searchParam = params.get('search');

  const brands = [...document.querySelectorAll('input[name="brand"]:checked')].map(e => e.value);
  const rams = [...document.querySelectorAll('input[name="ram"]:checked')].map(e => e.value);
  const cats = [...document.querySelectorAll('input[name="cat"]:checked')].map(e => e.value);
  const priceEl = document.querySelector('input[name="price"]:checked');
  const sort = document.getElementById('sortSelect').value;

  let filtered = [...products];

  if (searchParam) {
    const q = searchParam.toLowerCase();
    filtered = filtered.filter(p => p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q));
  }
  if (brands.length) filtered = filtered.filter(p => brands.includes(p.brand));
  if (cats.length) filtered = filtered.filter(p => cats.includes(p.category));
  if (rams.length) filtered = filtered.filter(p => rams.includes(p.specs.ram));
  if (priceEl) {
    const [min, max] = priceEl.value.split('-').map(Number);
    filtered = filtered.filter(p => p.price >= min && p.price <= max);
  }

  if (sort === 'price-asc') filtered.sort((a, b) => a.price - b.price);
  else if (sort === 'price-desc') filtered.sort((a, b) => b.price - a.price);
  else if (sort === 'name-asc') filtered.sort((a, b) => a.name.localeCompare(b.name));

  const grid = document.getElementById('shopGrid');
  const count = document.getElementById('resultsCount');

  if (!filtered.length) {
    grid.innerHTML = '<div class="empty-state"><i class="fas fa-search"></i><p>No laptops found. Try adjusting your filters.</p></div>';
  } else {
    grid.innerHTML = filtered.map(productCard).join('');
  }

  count.textContent = `Showing ${filtered.length} product${filtered.length !== 1 ? 's' : ''}`;
}

function clearFilters() {
  document.querySelectorAll('input[name="brand"], input[name="ram"], input[name="cat"], input[name="price"]').forEach(el => el.checked = false);
  document.getElementById('sortSelect').value = 'default';
  applyFilters();
}

function toggleSidebar() {
  document.getElementById('shopSidebar').classList.toggle('open');
}
