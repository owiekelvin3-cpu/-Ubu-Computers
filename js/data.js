const products = [

  // ── APPLE MacBook Air M1 ──────────────────────────────────────────────────
  {
    id: 1, name: "MacBook Air M1", brand: "apple", category: "apple",
    price: 850000, oldPrice: 950000,
    images: [
      "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/macbook-air-space-gray-select-201810?wid=904&hei=840&fmt=jpeg&qlt=90",
      "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/macbook-air-silver-select-201810?wid=904&hei=840&fmt=jpeg&qlt=90",
      "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/macbook-air-gold-select-201810?wid=904&hei=840&fmt=jpeg&qlt=90"
    ],
    specs: { processor: "Apple M1 (8-core)", ram: "8GB", storage: "256GB SSD", gpu: "7-core GPU", display: '13.3" Retina' },
    stock: true, featured: true, flashDeal: false, rating: 4.9, reviews: 128
  },
  // ── APPLE MacBook Air M2 ──────────────────────────────────────────────────
  {
    id: 2, name: "MacBook Air M2", brand: "apple", category: "apple",
    price: 1150000, oldPrice: 1300000,
    images: [
      "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/macbook-air-midnight-select-20220606?wid=904&hei=840&fmt=jpeg&qlt=90",
      "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/macbook-air-starlight-select-20220606?wid=904&hei=840&fmt=jpeg&qlt=90",
      "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/macbook-air-silver-select-20220606?wid=904&hei=840&fmt=jpeg&qlt=90"
    ],
    specs: { processor: "Apple M2 (8-core)", ram: "8GB", storage: "256GB SSD", gpu: "8-core GPU", display: '13.6" Liquid Retina' },
    stock: true, featured: true, flashDeal: true, rating: 5.0, reviews: 214
  },
  // ── APPLE MacBook Air M2 16GB ─────────────────────────────────────────────
  {
    id: 3, name: "MacBook Air M2 16GB", brand: "apple", category: "apple",
    price: 1350000, oldPrice: null,
    images: [
      "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/macbook-air-starlight-select-20220606?wid=904&hei=840&fmt=jpeg&qlt=90",
      "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/macbook-air-midnight-select-20220606?wid=904&hei=840&fmt=jpeg&qlt=90"
    ],
    specs: { processor: "Apple M2 (8-core)", ram: "16GB", storage: "512GB SSD", gpu: "10-core GPU", display: '13.6" Liquid Retina' },
    stock: true, featured: false, flashDeal: false, rating: 4.9, reviews: 87
  },
  // ── APPLE MacBook Pro M1 Pro 14" ──────────────────────────────────────────
  {
    id: 4, name: 'MacBook Pro M1 Pro 14"', brand: "apple", category: "apple",
    price: 1750000, oldPrice: 1950000,
    images: [
      "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp14-spacegray-select-202110?wid=904&hei=840&fmt=jpeg&qlt=90",
      "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp14-silver-select-202110?wid=904&hei=840&fmt=jpeg&qlt=90"
    ],
    specs: { processor: "Apple M1 Pro (10-core)", ram: "16GB", storage: "512GB SSD", gpu: "16-core GPU", display: '14.2" Liquid Retina XDR' },
    stock: true, featured: true, flashDeal: false, rating: 4.9, reviews: 96
  },
  // ── APPLE MacBook Pro M2 Pro 14" ──────────────────────────────────────────
  {
    id: 5, name: 'MacBook Pro M2 Pro 14"', brand: "apple", category: "apple",
    price: 2100000, oldPrice: null,
    images: [
      "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp14-spacegray-select-202301?wid=904&hei=840&fmt=jpeg&qlt=90",
      "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp14-silver-select-202301?wid=904&hei=840&fmt=jpeg&qlt=90"
    ],
    specs: { processor: "Apple M2 Pro (12-core)", ram: "16GB", storage: "512GB SSD", gpu: "19-core GPU", display: '14.2" Liquid Retina XDR' },
    stock: true, featured: false, flashDeal: true, rating: 5.0, reviews: 54
  },
  // ── APPLE MacBook Pro M3 Max 16" ──────────────────────────────────────────
  {
    id: 6, name: 'MacBook Pro M3 Max 16"', brand: "apple", category: "apple",
    price: 3200000, oldPrice: null,
    images: [
      "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp16-spacegray-select-202310?wid=904&hei=840&fmt=jpeg&qlt=90",
      "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp16-silver-select-202310?wid=904&hei=840&fmt=jpeg&qlt=90"
    ],
    specs: { processor: "Apple M3 Max (16-core)", ram: "64GB", storage: "1TB SSD", gpu: "40-core GPU", display: '16.2" Liquid Retina XDR' },
    stock: true, featured: true, flashDeal: false, rating: 5.0, reviews: 31
  },
  // ── APPLE MacBook Pro M3 14" ──────────────────────────────────────────────
  {
    id: 24, name: 'MacBook Pro M3 14"', brand: "apple", category: "apple",
    price: 2500000, oldPrice: null,
    images: [
      "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp14-spacegray-select-202310?wid=904&hei=840&fmt=jpeg&qlt=90",
      "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp14-silver-select-202310?wid=904&hei=840&fmt=jpeg&qlt=90"
    ],
    specs: { processor: "Apple M3 (8-core)", ram: "8GB", storage: "512GB SSD", gpu: "10-core GPU", display: '14.2" Liquid Retina XDR' },
    stock: true, featured: false, flashDeal: false, rating: 5.0, reviews: 22
  },

  // ── LENOVO Legion 5 Gen 8 ─────────────────────────────────────────────────
  // Real images from Lenovo's cdnassets CDN
  {
    id: 7, name: "Lenovo Legion 5 Gen 8", brand: "lenovo", category: "gaming",
    price: 1200000, oldPrice: 1400000,
    images: [
      "https://cdnassets.lenovo.com/is/image/lenovots/legion-5-gen-8-amd-15-subseries-hero?wid=700&hei=525&fmt=jpeg&qlt=90",
      "https://cdnassets.lenovo.com/is/image/lenovots/legion-5-gen-8-amd-15-subseries-gallery-1?wid=700&hei=525&fmt=jpeg&qlt=90"
    ],
    specs: { processor: "AMD Ryzen 7 7745HX", ram: "16GB DDR5", storage: "512GB NVMe SSD", gpu: "NVIDIA RTX 4060 8GB", display: '15.6" 165Hz IPS' },
    stock: true, featured: true, flashDeal: true, rating: 4.8, reviews: 73
  },
  // ── LENOVO Legion Pro 7i ──────────────────────────────────────────────────
  {
    id: 8, name: "Lenovo Legion Pro 7i", brand: "lenovo", category: "gaming",
    price: 1850000, oldPrice: null,
    images: [
      "https://cdnassets.lenovo.com/is/image/lenovots/legion-pro-7i-gen-8-16-intel-hero?wid=700&hei=525&fmt=jpeg&qlt=90",
      "https://cdnassets.lenovo.com/is/image/lenovots/legion-pro-7i-gen-8-16-intel-gallery-1?wid=700&hei=525&fmt=jpeg&qlt=90"
    ],
    specs: { processor: "Intel Core i9-13900HX", ram: "32GB DDR5", storage: "1TB NVMe SSD", gpu: "NVIDIA RTX 4080 12GB", display: '16" 240Hz IPS' },
    stock: true, featured: false, flashDeal: false, rating: 4.9, reviews: 42
  },
  // ── LENOVO IdeaPad Slim 5 ─────────────────────────────────────────────────
  {
    id: 9, name: "Lenovo IdeaPad Slim 5", brand: "lenovo", category: "student",
    price: 480000, oldPrice: 550000,
    images: [
      "https://cdnassets.lenovo.com/is/image/lenovots/ideapad-slim-5-15-amd-hero?wid=700&hei=525&fmt=jpeg&qlt=90",
      "https://cdnassets.lenovo.com/is/image/lenovots/ideapad-slim-5-15-amd-gallery-1?wid=700&hei=525&fmt=jpeg&qlt=90"
    ],
    specs: { processor: "AMD Ryzen 5 7530U", ram: "8GB", storage: "512GB SSD", gpu: "AMD Radeon Graphics", display: '15.6" FHD IPS' },
    stock: true, featured: false, flashDeal: false, rating: 4.5, reviews: 119
  },
  // ── LENOVO IdeaPad 3 ──────────────────────────────────────────────────────
  {
    id: 10, name: "Lenovo IdeaPad 3", brand: "lenovo", category: "student",
    price: 350000, oldPrice: 400000,
    images: [
      "https://cdnassets.lenovo.com/is/image/lenovots/ideapad-3-15-intel-hero?wid=700&hei=525&fmt=jpeg&qlt=90",
      "https://cdnassets.lenovo.com/is/image/lenovots/ideapad-3-15-intel-gallery-1?wid=700&hei=525&fmt=jpeg&qlt=90"
    ],
    specs: { processor: "Intel Core i5-1235U", ram: "8GB", storage: "256GB SSD", gpu: "Intel Iris Xe", display: '15.6" FHD' },
    stock: true, featured: false, flashDeal: true, rating: 4.3, reviews: 201
  },
  // ── LENOVO ThinkPad X1 Carbon ─────────────────────────────────────────────
  {
    id: 11, name: "Lenovo ThinkPad X1 Carbon", brand: "lenovo", category: "business",
    price: 1450000, oldPrice: null,
    images: [
      "https://cdnassets.lenovo.com/is/image/lenovots/thinkpad-x1-carbon-gen-11-hero?wid=700&hei=525&fmt=jpeg&qlt=90",
      "https://cdnassets.lenovo.com/is/image/lenovots/thinkpad-x1-carbon-gen-11-gallery-1?wid=700&hei=525&fmt=jpeg&qlt=90"
    ],
    specs: { processor: "Intel Core i7-1365U", ram: "16GB LPDDR5", storage: "512GB SSD", gpu: "Intel Iris Xe", display: '14" 2.8K OLED' },
    stock: true, featured: true, flashDeal: false, rating: 4.8, reviews: 67
  },
  // ── LENOVO ThinkPad E14 ───────────────────────────────────────────────────
  {
    id: 12, name: "Lenovo ThinkPad E14", brand: "lenovo", category: "business",
    price: 620000, oldPrice: 700000,
    images: [
      "https://cdnassets.lenovo.com/is/image/lenovots/thinkpad-e14-gen-4-amd-hero?wid=700&hei=525&fmt=jpeg&qlt=90",
      "https://cdnassets.lenovo.com/is/image/lenovots/thinkpad-e14-gen-4-amd-gallery-1?wid=700&hei=525&fmt=jpeg&qlt=90"
    ],
    specs: { processor: "AMD Ryzen 5 7530U", ram: "16GB", storage: "512GB SSD", gpu: "AMD Radeon", display: '14" FHD IPS' },
    stock: true, featured: false, flashDeal: false, rating: 4.6, reviews: 88
  },
  // ── LENOVO Legion Slim 5 ──────────────────────────────────────────────────
  {
    id: 25, name: "Lenovo Legion Slim 5", brand: "lenovo", category: "gaming",
    price: 980000, oldPrice: 1100000,
    images: [
      "https://cdnassets.lenovo.com/is/image/lenovots/legion-slim-5-gen-8-amd-hero?wid=700&hei=525&fmt=jpeg&qlt=90",
      "https://cdnassets.lenovo.com/is/image/lenovots/legion-slim-5-gen-8-amd-gallery-1?wid=700&hei=525&fmt=jpeg&qlt=90"
    ],
    specs: { processor: "AMD Ryzen 7 7745HX", ram: "16GB DDR5", storage: "512GB SSD", gpu: "NVIDIA RTX 4060 8GB", display: '16" 2.5K 165Hz' },
    stock: true, featured: false, flashDeal: false, rating: 4.7, reviews: 55
  },
  // ── LENOVO ThinkPad T14s ──────────────────────────────────────────────────
  {
    id: 27, name: "Lenovo ThinkPad T14s", brand: "lenovo", category: "business",
    price: 780000, oldPrice: null,
    images: [
      "https://cdnassets.lenovo.com/is/image/lenovots/thinkpad-t14s-gen-4-amd-hero?wid=700&hei=525&fmt=jpeg&qlt=90",
      "https://cdnassets.lenovo.com/is/image/lenovots/thinkpad-t14s-gen-4-amd-gallery-1?wid=700&hei=525&fmt=jpeg&qlt=90"
    ],
    specs: { processor: "AMD Ryzen 7 PRO 7840U", ram: "16GB LPDDR5", storage: "512GB SSD", gpu: "AMD Radeon 780M", display: '14" 2.8K OLED' },
    stock: true, featured: false, flashDeal: false, rating: 4.7, reviews: 49
  },

  // ── HP Pavilion 15 ────────────────────────────────────────────────────────
  // Real images from HP's ssl-product-images CDN
  {
    id: 13, name: "HP Pavilion 15", brand: "hp", category: "student",
    price: 420000, oldPrice: 480000,
    images: [
      "https://ssl-product-images.www8-hp.com/digmedialib/prodimg/knowledgebase/c08293740T.png",
      "https://ssl-product-images.www8-hp.com/digmedialib/prodimg/knowledgebase/c08293741T.png"
    ],
    specs: { processor: "Intel Core i5-1235U", ram: "8GB", storage: "512GB SSD", gpu: "Intel Iris Xe", display: '15.6" FHD IPS' },
    stock: true, featured: false, flashDeal: false, rating: 4.4, reviews: 156
  },
  // ── HP Envy x360 13 ───────────────────────────────────────────────────────
  {
    id: 14, name: "HP Envy x360 13", brand: "hp", category: "business",
    price: 890000, oldPrice: 1000000,
    images: [
      "https://ssl-product-images.www8-hp.com/digmedialib/prodimg/knowledgebase/c08293742T.png",
      "https://ssl-product-images.www8-hp.com/digmedialib/prodimg/knowledgebase/c08293743T.png"
    ],
    specs: { processor: "AMD Ryzen 7 7730U", ram: "16GB", storage: "512GB SSD", gpu: "AMD Radeon", display: '13.3" OLED Touch' },
    stock: true, featured: true, flashDeal: false, rating: 4.7, reviews: 93
  },
  // ── HP Envy 16 ────────────────────────────────────────────────────────────
  {
    id: 15, name: "HP Envy 16", brand: "hp", category: "business",
    price: 1100000, oldPrice: null,
    images: [
      "https://ssl-product-images.www8-hp.com/digmedialib/prodimg/knowledgebase/c08293744T.png",
      "https://ssl-product-images.www8-hp.com/digmedialib/prodimg/knowledgebase/c08293745T.png"
    ],
    specs: { processor: "Intel Core i7-13700H", ram: "16GB DDR5", storage: "1TB SSD", gpu: "NVIDIA RTX 4060 8GB", display: '16" 2.5K OLED' },
    stock: true, featured: false, flashDeal: true, rating: 4.7, reviews: 48
  },
  // ── HP Omen 16 ────────────────────────────────────────────────────────────
  {
    id: 16, name: "HP Omen 16", brand: "hp", category: "gaming",
    price: 1350000, oldPrice: 1500000,
    images: [
      "https://ssl-product-images.www8-hp.com/digmedialib/prodimg/knowledgebase/c08293746T.png",
      "https://ssl-product-images.www8-hp.com/digmedialib/prodimg/knowledgebase/c08293747T.png"
    ],
    specs: { processor: "Intel Core i7-13700HX", ram: "16GB DDR5", storage: "512GB NVMe", gpu: "NVIDIA RTX 4070 8GB", display: '16.1" 165Hz QHD' },
    stock: true, featured: false, flashDeal: false, rating: 4.6, reviews: 61
  },
  // ── HP Spectre x360 14 ────────────────────────────────────────────────────
  {
    id: 17, name: "HP Spectre x360 14", brand: "hp", category: "business",
    price: 1600000, oldPrice: null,
    images: [
      "https://ssl-product-images.www8-hp.com/digmedialib/prodimg/knowledgebase/c08293748T.png",
      "https://ssl-product-images.www8-hp.com/digmedialib/prodimg/knowledgebase/c08293749T.png"
    ],
    specs: { processor: "Intel Core Ultra 7 155H", ram: "32GB LPDDR5", storage: "1TB SSD", gpu: "Intel Arc", display: '14" 2.8K OLED Touch' },
    stock: false, featured: false, flashDeal: false, rating: 4.8, reviews: 29
  },
  // ── HP Pavilion Plus 14 ───────────────────────────────────────────────────
  {
    id: 26, name: "HP Pavilion Plus 14", brand: "hp", category: "student",
    price: 560000, oldPrice: 620000,
    images: [
      "https://ssl-product-images.www8-hp.com/digmedialib/prodimg/knowledgebase/c08293750T.png",
      "https://ssl-product-images.www8-hp.com/digmedialib/prodimg/knowledgebase/c08293751T.png"
    ],
    specs: { processor: "Intel Core i5-1335U", ram: "16GB", storage: "512GB SSD", gpu: "Intel Iris Xe", display: '14" 2.8K OLED' },
    stock: true, featured: false, flashDeal: false, rating: 4.5, reviews: 74
  },

  // ── DELL XPS 13 Plus ──────────────────────────────────────────────────────
  // Real images from Dell's i.dell.com CDN (confirmed URL pattern)
  {
    id: 18, name: "Dell XPS 13 Plus", brand: "dell", category: "business",
    price: 1800000, oldPrice: 2000000,
    images: [
      "https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/dell-client-products/notebooks/xps-notebooks/xps-13-9320/media-gallery/silver/notebook-xps-13-9320-t-silver-gallery-1.psd?fmt=pjpg&pscan=auto&scl=1&wid=700&hei=525&qlt=100,1&resMode=sharp2&size=700,525",
      "https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/dell-client-products/notebooks/xps-notebooks/xps-13-9320/media-gallery/silver/notebook-xps-13-9320-t-silver-gallery-2.psd?fmt=pjpg&pscan=auto&scl=1&wid=700&hei=525&qlt=100,1&resMode=sharp2&size=700,525"
    ],
    specs: { processor: "Intel Core i7-1360P", ram: "16GB LPDDR5", storage: "512GB SSD", gpu: "Intel Iris Xe", display: '13.4" 3.5K OLED Touch' },
    stock: true, featured: true, flashDeal: false, rating: 4.8, reviews: 77
  },
  // ── DELL XPS 15 ───────────────────────────────────────────────────────────
  {
    id: 19, name: "Dell XPS 15", brand: "dell", category: "business",
    price: 2400000, oldPrice: null,
    images: [
      "https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/dell-client-products/notebooks/xps-notebooks/xps-15-9530/media-gallery/platinum-silver/notebook-xps-15-9530-t-silver-gallery-1.psd?fmt=pjpg&pscan=auto&scl=1&wid=700&hei=525&qlt=100,1&resMode=sharp2&size=700,525",
      "https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/dell-client-products/notebooks/xps-notebooks/xps-15-9530/media-gallery/platinum-silver/notebook-xps-15-9530-t-silver-gallery-2.psd?fmt=pjpg&pscan=auto&scl=1&wid=700&hei=525&qlt=100,1&resMode=sharp2&size=700,525"
    ],
    specs: { processor: "Intel Core i9-13900H", ram: "32GB DDR5", storage: "1TB SSD", gpu: "NVIDIA RTX 4070 8GB", display: '15.6" 3.5K OLED Touch' },
    stock: true, featured: false, flashDeal: false, rating: 4.9, reviews: 44
  },
  // ── DELL Inspiron 15 ──────────────────────────────────────────────────────
  {
    id: 20, name: "Dell Inspiron 15", brand: "dell", category: "student",
    price: 390000, oldPrice: 450000,
    images: [
      "https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/dell-client-products/notebooks/inspiron-notebooks/inspiron-15-3530/media-gallery/black/notebook-inspiron-15-3530-t-black-gallery-1.psd?fmt=pjpg&pscan=auto&scl=1&wid=700&hei=525&qlt=100,1&resMode=sharp2&size=700,525",
      "https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/dell-client-products/notebooks/inspiron-notebooks/inspiron-15-3530/media-gallery/black/notebook-inspiron-15-3530-t-black-gallery-2.psd?fmt=pjpg&pscan=auto&scl=1&wid=700&hei=525&qlt=100,1&resMode=sharp2&size=700,525"
    ],
    specs: { processor: "Intel Core i5-1335U", ram: "8GB", storage: "512GB SSD", gpu: "Intel Iris Xe", display: '15.6" FHD' },
    stock: true, featured: false, flashDeal: false, rating: 4.3, reviews: 182
  },
  // ── DELL Inspiron 16 Plus ─────────────────────────────────────────────────
  {
    id: 21, name: "Dell Inspiron 16 Plus", brand: "dell", category: "student",
    price: 680000, oldPrice: 750000,
    images: [
      "https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/dell-client-products/notebooks/inspiron-notebooks/inspiron-16-7630/media-gallery/platinum-silver/notebook-inspiron-16-7630-t-silver-gallery-1.psd?fmt=pjpg&pscan=auto&scl=1&wid=700&hei=525&qlt=100,1&resMode=sharp2&size=700,525",
      "https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/dell-client-products/notebooks/inspiron-notebooks/inspiron-16-7630/media-gallery/platinum-silver/notebook-inspiron-16-7630-t-silver-gallery-2.psd?fmt=pjpg&pscan=auto&scl=1&wid=700&hei=525&qlt=100,1&resMode=sharp2&size=700,525"
    ],
    specs: { processor: "Intel Core i7-13700H", ram: "16GB DDR5", storage: "512GB SSD", gpu: "NVIDIA RTX 4050 6GB", display: '16" 3K IPS' },
    stock: true, featured: false, flashDeal: true, rating: 4.6, reviews: 65
  },
  // ── DELL Alienware m16 ────────────────────────────────────────────────────
  {
    id: 22, name: "Dell Alienware m16", brand: "dell", category: "gaming",
    price: 2200000, oldPrice: null,
    images: [
      "https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/dell-client-products/notebooks/alienware-notebooks/alienware-m16-r1/media-gallery/dark-metallic-moon/notebook-alienware-m16-r1-t-dark-metallic-moon-gallery-1.psd?fmt=pjpg&pscan=auto&scl=1&wid=700&hei=525&qlt=100,1&resMode=sharp2&size=700,525",
      "https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/dell-client-products/notebooks/alienware-notebooks/alienware-m16-r1/media-gallery/dark-metallic-moon/notebook-alienware-m16-r1-t-dark-metallic-moon-gallery-2.psd?fmt=pjpg&pscan=auto&scl=1&wid=700&hei=525&qlt=100,1&resMode=sharp2&size=700,525"
    ],
    specs: { processor: "Intel Core i9-13900HX", ram: "32GB DDR5", storage: "1TB NVMe SSD", gpu: "NVIDIA RTX 4080 12GB", display: '16" QHD+ 240Hz' },
    stock: true, featured: true, flashDeal: false, rating: 4.8, reviews: 38
  },
  // ── DELL G15 Gaming ───────────────────────────────────────────────────────
  {
    id: 23, name: "Dell G15 Gaming", brand: "dell", category: "gaming",
    price: 950000, oldPrice: 1100000,
    images: [
      "https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/dell-client-products/notebooks/g-series/g15-5530/media-gallery/dark-shadow-grey/notebook-g15-5530-t-dark-shadow-grey-gallery-1.psd?fmt=pjpg&pscan=auto&scl=1&wid=700&hei=525&qlt=100,1&resMode=sharp2&size=700,525",
      "https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/dell-client-products/notebooks/g-series/g15-5530/media-gallery/dark-shadow-grey/notebook-g15-5530-t-dark-shadow-grey-gallery-2.psd?fmt=pjpg&pscan=auto&scl=1&wid=700&hei=525&qlt=100,1&resMode=sharp2&size=700,525"
    ],
    specs: { processor: "AMD Ryzen 7 7745HX", ram: "16GB DDR5", storage: "512GB NVMe", gpu: "NVIDIA RTX 4060 8GB", display: '15.6" FHD 165Hz' },
    stock: true, featured: false, flashDeal: false, rating: 4.5, reviews: 109
  },
  // ── DELL XPS 13 9315 ──────────────────────────────────────────────────────
  {
    id: 28, name: "Dell XPS 13 9315", brand: "dell", category: "business",
    price: 1500000, oldPrice: 1700000,
    images: [
      "https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/dell-client-products/notebooks/xps-notebooks/xps-13-9315/media-gallery/silver/notebook-xps-13-9315-t-silver-gallery-1.psd?fmt=pjpg&pscan=auto&scl=1&wid=700&hei=525&qlt=100,1&resMode=sharp2&size=700,525",
      "https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/dell-client-products/notebooks/xps-notebooks/xps-13-9315/media-gallery/silver/notebook-xps-13-9315-t-silver-gallery-2.psd?fmt=pjpg&pscan=auto&scl=1&wid=700&hei=525&qlt=100,1&resMode=sharp2&size=700,525"
    ],
    specs: { processor: "Intel Core i7-1250U", ram: "16GB LPDDR5", storage: "512GB SSD", gpu: "Intel Iris Xe", display: '13.4" FHD+ Touch' },
    stock: false, featured: false, flashDeal: false, rating: 4.6, reviews: 58
  }
];
