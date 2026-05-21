/* ==========================================================================
   SAJIO LUXE PREMIUM e-COMMERCE LOGIC ENGINE
   ========================================================================== */

// 1. COMPREHENSIVE MOCK PRODUCT DATABASE
const PRODUCT_CATALOG = [
  {
    id: "prod-1",
    brand: "ARMANI LUXE",
    name: "Classic Slim-Fit Premium Linen Shirt",
    department: "men",
    mrp: 3499,
    discount: 40, // 40% OFF
    rating: 4.6,
    ratingCount: 184,
    images: [
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1621072156002-e2fcc103e86e?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600&auto=format&fit=crop&q=80"
    ],
    sizes: ["S", "M", "L", "XL"],
    specs: {
      "Fabric": "100% Belgian Linen",
      "Fit": "Slim Fit",
      "Pattern": "Solid Classic",
      "Collar": "Spread Collar",
      "Sleeve": "Full Sleeves",
      "Wash Care": "Hand wash cold recommended"
    }
  },
  {
    id: "prod-2",
    brand: "DIOR BEAUTY",
    name: "Graceful Silk Pleated Floral Midi Dress",
    department: "women",
    mrp: 4999,
    discount: 50, // 50% OFF
    rating: 4.8,
    ratingCount: 215,
    images: [
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1618932260643-eee4a2f652a6?w=600&auto=format&fit=crop&q=80"
    ],
    sizes: ["S", "M", "L"],
    specs: {
      "Fabric": "Pure Mulberry Silk",
      "Style": "Pleated A-line",
      "Neckline": "V-neck style",
      "Hemline": "Midi Length",
      "Print": "Chic Floral Bloom",
      "Care": "Dry clean only"
    }
  },
  {
    id: "prod-3",
    brand: "KAPRA INDIE",
    name: "Handwoven Hand-block Printed Ikat Saree",
    department: "indie",
    mrp: 6999,
    discount: 30, // 30% OFF
    rating: 4.9,
    ratingCount: 92,
    images: [
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?w=600&auto=format&fit=crop&q=80"
    ],
    sizes: ["FS"], // Free Size
    specs: {
      "Craft": "Pochampally Ikat Handloom",
      "Material": "Pure Mercerized Cotton Silk",
      "Blouse Piece": "Included (80cm)",
      "Origin": "Telangana, India",
      "Length": "5.5 meters",
      "Artisans": "Handmade by community weavers"
    }
  },
  {
    id: "prod-4",
    brand: "PUMA LUXE",
    name: "Ignite Premium Cushioning Running Shoes",
    department: "men",
    mrp: 7999,
    discount: 35,
    rating: 4.4,
    ratingCount: 312,
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&auto=format&fit=crop&q=80"
    ],
    sizes: ["7", "8", "9", "10"],
    specs: {
      "Type": "Performance Running Shoes",
      "Sole Material": "Ignite Foam & Rubber",
      "Fastening": "Lace-ups",
      "Upper": "Engineered Breathable Mesh",
      "Pronation": "Neutral cushioning"
    }
  },
  {
    id: "prod-5",
    brand: "KIDS EDIT",
    name: "Classic Organic Denim Dungaree Set",
    department: "kids",
    mrp: 1999,
    discount: 50,
    rating: 4.5,
    ratingCount: 68,
    images: [
      "https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600&auto=format&fit=crop&q=80"
    ],
    sizes: ["2-3Y", "4-5Y", "6-7Y"],
    specs: {
      "Fabric": "100% Certified Organic Denim",
      "Wash": "Muted Stone Wash",
      "Pack Contains": "1 Dungaree + 1 White Tee",
      "Flexibility": "Stretchable Comfort Fit"
    }
  },
  {
    id: "prod-6",
    brand: "CASA LUXE",
    name: "Textured Minimalist Ceramic Vase Set",
    department: "home",
    mrp: 2499,
    discount: 40,
    rating: 4.7,
    ratingCount: 147,
    images: [
      "https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=600&auto=format&fit=crop&q=80"
    ],
    sizes: ["Standard"],
    specs: {
      "Material": "Textured Matte Ceramic",
      "Finish": "Sandstone Speckled",
      "Quantity": "Set of 2 Vases",
      "Care": "Wipe with damp cloth"
    }
  },
  {
    id: "prod-7",
    brand: "GUCCI FASHION",
    name: "Luxury Oversized Double-Breasted Trench Coat",
    department: "women",
    mrp: 14999,
    discount: 60, // Massive 60% OFF
    rating: 4.9,
    ratingCount: 54,
    images: [
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?w=600&auto=format&fit=crop&q=80"
    ],
    sizes: ["S", "M", "L", "XL"],
    specs: {
      "Fabric": "Heavy Egyptian Cotton Twill",
      "Lining": "Satin monogram lining",
      "Belt": "Detachable self-tie belt",
      "Details": "Storm flaps, horn buttons",
      "Care": "Dry clean only"
    }
  },
  {
    id: "prod-8",
    brand: "INDIE KRAFT",
    name: "Pure Khadi Hand-Spun Nehru Jacket",
    department: "indie",
    mrp: 2999,
    discount: 45,
    rating: 4.6,
    ratingCount: 112,
    images: [
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1618244972963-dbee1a7edc95?w=600&auto=format&fit=crop&q=80"
    ],
    sizes: ["M", "L", "XL", "XXL"],
    specs: {
      "Fabric": "100% Hand-spun Khadi Cotton",
      "Pockets": "3 Welt Pockets",
      "Cut": "Sleek Nehru Collar Mandarin Cut",
      "Origin": "Khadi Gramodyog weavers cluster"
    }
  },
  {
    id: "prod-9",
    brand: "NIKE SPORTS",
    name: "Therma-FIT Tech Premium Fleece Hoodie",
    department: "men",
    mrp: 5999,
    discount: 30,
    rating: 4.7,
    ratingCount: 420,
    images: [
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600&auto=format&fit=crop&q=80"
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    specs: {
      "Technology": "Therma-FIT thermal insulation",
      "Fabric": "80% Organic Cotton, 20% Polyester",
      "Kangaroo Pocket": "Zippered secure compartments",
      "Hood": "Adjustable drawstring pull"
    }
  },
  {
    id: "prod-10",
    brand: "RALPH LAUREN",
    name: "Sleek Tailored Fit Suede Bomber Jacket",
    department: "men",
    mrp: 12999,
    discount: 50,
    rating: 4.8,
    ratingCount: 88,
    images: [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1495105787522-5334e3ffa0ef?w=600&auto=format&fit=crop&q=80"
    ],
    sizes: ["M", "L", "XL"],
    specs: {
      "Material": "100% Genuine Goat Suede Leather",
      "Lining": "Silky twill weave",
      "Trim": "Ribbed collar, cuffs and hem",
      "Zip": "Heavy-duty brass zipper"
    }
  },
  {
    id: "prod-11",
    brand: "SABYASACHI ART",
    name: "Heritage Block-Printed Georgette Anarkali Kurta",
    department: "indie",
    mrp: 8999,
    discount: 35,
    rating: 4.9,
    ratingCount: 73,
    images: [
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1608748010899-18f300247112?w=600&auto=format&fit=crop&q=80"
    ],
    sizes: ["S", "M", "L", "XL"],
    specs: {
      "Craft": "Hand Block Ajrakh Print",
      "Fabric": "Pure Viscose Georgette",
      "Embroidery": "Intricate Gota Patti neckline border",
      "Origin": "Rajasthan, India"
    }
  },
  {
    id: "prod-12",
    brand: "CASA LUXE",
    name: "300 TC Premium Egyptian Cotton Bedding Set",
    department: "home",
    mrp: 4500,
    discount: 50,
    rating: 4.5,
    ratingCount: 195,
    images: [
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600&auto=format&fit=crop&q=80"
    ],
    sizes: ["King"],
    specs: {
      "Thread Count": "300 TC Long-Staple Egyptian Cotton",
      "Set Includes": "1 King Bed Sheet + 2 Pillow Covers",
      "Aesthetics": "Satin Striped Jacquard Weave",
      "Breathability": "Cool, silky premium sleeping touch"
    }
  }
];

// 2. ACTIVE PROMOTIONAL COUPONS
const APPLICABLE_COUPONS = [
  {
    code: "SAJIOMANIA",
    type: "percentage",
    value: 20, // 20% OFF
    maxDiscount: 500,
    minCartValue: 0,
    description: "20% OFF up to ₹500 on all orders! No minimum shopping limit required."
  },
  {
    code: "LUXE500",
    type: "flat",
    value: 500, // ₹500 flat off
    maxDiscount: 500,
    minCartValue: 1999,
    description: "Save flat ₹500 on premium luxury styles. Minimum order ₹1,999 required."
  },
  {
    code: "FIRSTBUY",
    type: "percentage",
    value: 25, // 25% OFF
    maxDiscount: 1000,
    minCartValue: 999,
    description: "Welcome offer! Get 25% off up to ₹1,000. Minimum bag value ₹999."
  }
];

// 3. HOMEPAGE PROMOTIONAL SLIDER IMAGES
const HERO_SLIDES = [
  {
    badge: "SEASON BREAKOUT OUTLET",
    title: "VIBRANT HANDLOOMS & INDIE DESIGNS",
    desc: "Celebrate legacy designs with heritage weaves. Flat 40% discount applied automatically.",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=1600&auto=format&fit=crop&q=80",
    category: "indie"
  },
  {
    badge: "HIGH STREET FASHION",
    title: "PREMIUM MENS LUXURY APPAREL",
    desc: "Elevate your look with fine tailored linen shirts and Italian coats. Up to 50% discount.",
    image: "https://images.unsplash.com/photo-1495105787522-5334e3ffa0ef?w=1600&auto=format&fit=crop&q=80",
    category: "men"
  },
  {
    badge: "COUTURE COLLECTION",
    title: "THE ULTIMATE DRESS DESTINATION",
    desc: "Drape yourself in luxurious mulberry silk floral midi dresses. High fashion redefined.",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=1600&auto=format&fit=crop&q=80",
    category: "women"
  }
];

// 4. LOOKBOOK CURATED CATEGORIES
const CURATED_LOOKBOOKS = [
  {
    title: "Heritage Weaves",
    tag: "Artisan Indie Handlooms",
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=400&auto=format&fit=crop&q=80",
    category: "indie"
  },
  {
    title: "Sleek Linens & Blazers",
    tag: "Sharp Men's Tailoring",
    image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=400&auto=format&fit=crop&q=80",
    category: "men"
  },
  {
    title: "Mulberry Silk Styles",
    tag: "Gorgeous Women's Couture",
    image: "https://images.unsplash.com/photo-1618932260643-eee4a2f652a6?w=400&auto=format&fit=crop&q=80",
    category: "women"
  },
  {
    title: "Minimalist Decor",
    tag: "Chic Luxury Ceramics",
    image: "https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?w=400&auto=format&fit=crop&q=80",
    category: "home"
  }
];

// ==========================================================================
// APPLICATION CENTRAL STATE MANAGEMENT
// ==========================================================================
const AppState = {
  currentView: "homepage", // "homepage" or "catalog"
  activeCategory: "all", // "all", "men", "women", "kids", "indie", "home"
  searchQuery: "",
  filters: {
    departments: [], // Array of checked departments
    brands: [], // Array of checked brand strings
    priceMin: null,
    priceMax: null,
    discountMin: 0
  },
  sortBy: "relevance",
  cart: [], // Array of { id, size, quantity }
  wishlist: [], // Array of product ids
  selectedProduct: null, // Product object currently open in PDP modal
  appliedCoupon: null, // Coupon object currently applied at checkout
  carouselIndex: 0,
  carouselTimer: null,
  activePDPImageIndex: 0
};

// ==========================================================================
// INITIALIZER SYSTEM
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
  initApp();
});

function initApp() {
  // Bind Header Categories
  const navLinks = document.querySelectorAll(".nav-link");
  navLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      navLinks.forEach(l => l.classList.remove("active"));
      link.classList.add("active");
      
      const category = link.getAttribute("data-category");
      switchViewToCatalog(category);
    });
  });

  // Logo Reset click
  document.getElementById("btn-logo").addEventListener("click", () => {
    switchViewToHomepage();
  });

  // Search input listeners
  const searchInput = document.getElementById("search-input");
  const searchClear = document.getElementById("search-clear");
  
  searchInput.addEventListener("input", (e) => {
    const val = e.target.value;
    AppState.searchQuery = val.trim();
    if (val.trim().length > 0) {
      searchClear.style.display = "block";
    } else {
      searchClear.style.display = "none";
    }
    
    // Automatically switch to catalog view to filter search
    if (AppState.currentView !== "catalog") {
      switchViewToCatalog("all");
    } else {
      applyFiltersAndRenderCatalog();
    }
  });

  searchClear.addEventListener("click", () => {
    searchInput.value = "";
    AppState.searchQuery = "";
    searchClear.style.display = "none";
    applyFiltersAndRenderCatalog();
  });

  // Banners Action Explore button
  document.getElementById("btn-explore-deals").addEventListener("click", () => {
    switchViewToCatalog("all");
    // Auto check SAJIOMANIA coupon by applying it in cart
    applyCouponCode("SAJIOMANIA");
    showToast("Coupon SAJIOMANIA applied! Check your Shopping Bag.", "success");
  });

  // Reset Filters button empty state
  document.getElementById("btn-reset-filters-empty").addEventListener("click", () => {
    clearAllFilters();
  });
  
  document.getElementById("btn-clear-filters").addEventListener("click", () => {
    clearAllFilters();
  });

  // Modal Closures binds
  document.getElementById("pdp-close").addEventListener("click", closePDPModal);
  document.getElementById("bag-close").addEventListener("click", toggleBagDrawer);
  document.getElementById("checkout-close").addEventListener("click", closeCheckoutModal);
  
  // Custom Size Chart controls
  document.getElementById("btn-size-chart").addEventListener("click", () => {
    document.getElementById("size-chart-modal").style.display = "flex";
  });
  document.getElementById("size-chart-close").addEventListener("click", () => {
    document.getElementById("size-chart-modal").style.display = "none";
  });

  // Wishlist and Bag click bindings
  document.getElementById("btn-wishlist").addEventListener("click", () => {
    switchViewToCatalog("all");
    showWishlistItemsOnly();
  });
  document.getElementById("btn-bag").addEventListener("click", toggleBagDrawer);
  document.getElementById("btn-bag-explore").addEventListener("click", () => {
    toggleBagDrawer();
    switchViewToCatalog("all");
  });

  // Carousel controls
  document.getElementById("carousel-prev").addEventListener("click", () => moveCarousel(-1));
  document.getElementById("carousel-next").addEventListener("click", () => moveCarousel(1));

  // Dynamic filter elements inputs changes
  bindFilterInputs();

  // Dynamically populate filters panel options (brands list)
  populateBrandFilters();

  // Render initial static segments
  renderHeroCarousel();
  renderLookbooks();
  renderTrendingShowcase();

  // Bag controls bindings
  document.getElementById("btn-apply-coupon").addEventListener("click", () => {
    const code = document.getElementById("bag-coupon-input").value.trim().toUpperCase();
    if (applyCouponCode(code)) {
      showToast(`Coupon "${code}" applied successfully!`, "success");
    } else {
      showToast(`Invalid coupon code or minimum purchase amount not met!`, "error");
    }
  });

  document.getElementById("btn-place-order").addEventListener("click", openCheckoutModal);

  // Start Banners Auto Slider
  startCarouselAutoPlay();

  // Initialize Icons
  lucide.createIcons();
}

// ==========================================================================
// NAVIGATION & ROUTING
// ==========================================================================
function switchViewToHomepage() {
  AppState.currentView = "homepage";
  document.getElementById("view-homepage").style.display = "block";
  document.getElementById("view-catalog").style.display = "none";
  
  // Reset active link on header navigation
  const navLinks = document.querySelectorAll(".nav-link");
  navLinks.forEach(link => {
    if (link.getAttribute("data-category") === "all") {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
  
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function switchViewToCatalog(category) {
  AppState.currentView = "catalog";
  AppState.activeCategory = category;
  
  document.getElementById("view-homepage").style.display = "none";
  document.getElementById("view-catalog").style.display = "block";
  
  // Set filters checkboxes
  const dptCheckboxes = document.querySelectorAll('input[name="department"]');
  dptCheckboxes.forEach(cb => {
    if (category === "all") {
      cb.checked = false;
    } else {
      cb.checked = cb.value === category;
    }
  });

  updateFilterStateFromInputs();
  applyFiltersAndRenderCatalog();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ==========================================================================
// HERO AUTOMATED CAROUSEL SLIDER ENGINE
// ==========================================================================
function renderHeroCarousel() {
  const track = document.getElementById("carousel-track");
  const indicators = document.getElementById("carousel-indicators");
  track.innerHTML = "";
  indicators.innerHTML = "";

  HERO_SLIDES.forEach((slide, idx) => {
    // Generate Slide HTML
    const slideDiv = document.createElement("div");
    slideDiv.className = `carousel-slide ${idx === 0 ? "active" : ""}`;
    slideDiv.innerHTML = `
      <div class="slide-image-wrapper">
        <img src="${slide.image}" alt="${slide.title}">
      </div>
      <div class="slide-overlay"></div>
      <div class="slide-content">
        <span class="slide-badge">${slide.badge}</span>
        <h1 class="slide-title">${slide.title}</h1>
        <p class="slide-desc">${slide.desc}</p>
        <button class="btn-primary slide-btn" onclick="switchViewToCatalog('${slide.category}')">
          <span>DISCOVER STYLES</span>
          <i data-lucide="arrow-right"></i>
        </button>
      </div>
    `;
    track.appendChild(slideDiv);

    // Indicator bubble
    const ind = document.createElement("button");
    ind.className = `indicator ${idx === 0 ? "active" : ""}`;
    ind.setAttribute("aria-label", `Slide ${idx + 1}`);
    ind.addEventListener("click", () => jumpToCarouselSlide(idx));
    indicators.appendChild(ind);
  });
  
  lucide.createIcons();
}

function startCarouselAutoPlay() {
  if (AppState.carouselTimer) clearInterval(AppState.carouselTimer);
  AppState.carouselTimer = setInterval(() => {
    moveCarousel(1);
  }, 6000);
}

function moveCarousel(direction) {
  const track = document.getElementById("carousel-track");
  const indicators = document.querySelectorAll(".carousel-indicators .indicator");
  const slides = document.querySelectorAll(".carousel-slide");
  if (slides.length === 0) return;

  slides[AppState.carouselIndex].classList.remove("active");
  indicators[AppState.carouselIndex].classList.remove("active");

  AppState.carouselIndex = (AppState.carouselIndex + direction + slides.length) % slides.length;

  slides[AppState.carouselIndex].classList.add("active");
  indicators[AppState.carouselIndex].classList.add("active");

  // Move slide container track
  track.style.transform = `translateX(-${AppState.carouselIndex * 100}%)`;
}

function jumpToCarouselSlide(index) {
  const track = document.getElementById("carousel-track");
  const indicators = document.querySelectorAll(".carousel-indicators .indicator");
  const slides = document.querySelectorAll(".carousel-slide");

  slides[AppState.carouselIndex].classList.remove("active");
  indicators[AppState.carouselIndex].classList.remove("active");

  AppState.carouselIndex = index;

  slides[AppState.carouselIndex].classList.add("active");
  indicators[AppState.carouselIndex].classList.add("active");

  track.style.transform = `translateX(-${AppState.carouselIndex * 100}%)`;
  startCarouselAutoPlay(); // Restart timer
}

// Curated lookbook grids rendering
function renderLookbooks() {
  const grid = document.getElementById("curated-grid");
  grid.innerHTML = "";

  CURATED_LOOKBOOKS.forEach(look => {
    const card = document.createElement("div");
    card.className = "curated-card";
    card.addEventListener("click", () => switchViewToCatalog(look.category));
    card.innerHTML = `
      <img src="${look.image}" alt="${look.title}">
      <div class="curated-overlay">
        <span class="curated-tag">${look.tag}</span>
        <h3 class="curated-title">${look.title}</h3>
      </div>
    `;
    grid.appendChild(card);
  });
}

// Render trending grid showcase on homepage
function renderTrendingShowcase() {
  const container = document.getElementById("homepage-trending-grid");
  container.innerHTML = "";
  
  // Show top 4 highly-rated items
  const sorted = [...PRODUCT_CATALOG].sort((a,b) => b.rating - a.rating).slice(0, 4);
  sorted.forEach(prod => {
    const card = createProductCardElement(prod);
    container.appendChild(card);
  });
  lucide.createIcons();
}

// ==========================================================================
// DYNAMIC PRODUCTS CARDS GENERATOR
// ==========================================================================
function createProductCardElement(prod) {
  const isWishlisted = AppState.wishlist.includes(prod.id);
  const card = document.createElement("div");
  card.className = "product-card";
  
  // Calculate discount price
  const sellingPrice = Math.round(prod.mrp * (1 - prod.discount / 100));

  // Sizes overlay row
  let sizesHtml = "";
  prod.sizes.forEach(sz => {
    sizesHtml += `<button class="quick-size-btn" onclick="event.stopPropagation(); quickAddProductToBag('${prod.id}', '${sz}')">${sz}</button>`;
  });

  card.innerHTML = `
    <div class="card-image-wrapper" onclick="openPDPModal('${prod.id}')">
      <img src="${prod.images[0]}" alt="${prod.name}">
      <span class="card-badge-discount">${prod.discount}% OFF</span>
      <button class="btn-wishlist-card ${isWishlisted ? "active" : ""}" 
              onclick="event.stopPropagation(); toggleWishlistProduct('${prod.id}')"
              title="${isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}">
        <i data-lucide="heart" style="${isWishlisted ? 'fill: #ef4444; stroke: #ef4444' : ''}"></i>
      </button>
      <div class="quick-add-sizes">
        <div class="quick-add-title">Quick Add Size</div>
        <div class="quick-sizes-row">${sizesHtml}</div>
      </div>
    </div>
    <div class="card-details" onclick="openPDPModal('${prod.id}')">
      <div class="card-brand">${prod.brand}</div>
      <h3 class="card-title" title="${prod.name}">${prod.name}</h3>
      <div class="card-rating">
        <div class="star-rating">
          ${getStarIcons(prod.rating)}
        </div>
        <span class="rating-score">${prod.rating}</span>
      </div>
      <div class="card-pricing">
        <span class="selling-price">₹${formatCurrency(sellingPrice)}</span>
        <span class="original-mrp">₹${formatCurrency(prod.mrp)}</span>
        <span class="discount-tag">(${prod.discount}% OFF)</span>
      </div>
    </div>
  `;
  return card;
}

function getStarIcons(rating) {
  let stars = "";
  const fullStars = Math.floor(rating);
  for (let i = 0; i < 5; i++) {
    if (i < fullStars) {
      stars += `<i data-lucide="star" style="fill: currentColor;"></i>`;
    } else {
      stars += `<i data-lucide="star"></i>`;
    }
  }
  return stars;
}

// ==========================================================================
// CATALOG PAGE LISTING ENGINE (FILTERS, SORTS & SEARCH)
// ==========================================================================
function populateBrandFilters() {
  const container = document.getElementById("filter-options-brand");
  container.innerHTML = "";
  
  // Extract unique brands list
  const brands = [...new Set(PRODUCT_CATALOG.map(p => p.brand))].sort();
  brands.forEach(brand => {
    const label = document.createElement("label");
    label.className = "filter-checkbox-label";
    label.innerHTML = `
      <input type="checkbox" name="brand" value="${brand}" class="filter-checkbox">
      <span>${brand}</span>
    `;
    container.appendChild(label);
  });
}

function bindFilterInputs() {
  const inputs = document.querySelectorAll(
    'input[name="department"], input[name="brand"], input[name="discount"], #price-min, #price-max'
  );
  inputs.forEach(input => {
    input.addEventListener("change", () => {
      updateFilterStateFromInputs();
      applyFiltersAndRenderCatalog();
    });
  });

  const sortSelect = document.getElementById("sort-select");
  sortSelect.addEventListener("change", (e) => {
    AppState.sortBy = e.target.value;
    applyFiltersAndRenderCatalog();
  });
}

function updateFilterStateFromInputs() {
  // 1. Departments checkboxes
  const checkedDpts = document.querySelectorAll('input[name="department"]:checked');
  AppState.filters.departments = Array.from(checkedDpts).map(cb => cb.value);

  // 2. Brands checkboxes
  const checkedBrands = document.querySelectorAll('input[name="brand"]:checked');
  AppState.filters.brands = Array.from(checkedBrands).map(cb => cb.value);

  // 3. Price inputs
  const minVal = document.getElementById("price-min").value;
  const maxVal = document.getElementById("price-max").value;
  AppState.filters.priceMin = minVal ? parseInt(minVal) : null;
  AppState.filters.priceMax = maxVal ? parseInt(maxVal) : null;

  // 4. Discount Radio
  const checkedDisc = document.querySelector('input[name="discount"]:checked');
  AppState.filters.discountMin = checkedDisc ? parseInt(checkedDisc.value) : 0;
}

function clearAllFilters() {
  // Clear checkboxes
  const checkboxes = document.querySelectorAll('.filter-checkbox');
  checkboxes.forEach(cb => cb.checked = false);

  // Reset inputs
  document.getElementById("price-min").value = "";
  document.getElementById("price-max").value = "";
  
  // Set default discount radio
  document.querySelector('input[name="discount"][value="0"]').checked = true;

  // Reset AppState filters
  AppState.filters = {
    departments: [],
    brands: [],
    priceMin: null,
    priceMax: null,
    discountMin: 0
  };
  AppState.searchQuery = "";
  document.getElementById("search-input").value = "";
  document.getElementById("search-clear").style.display = "none";
  AppState.activeCategory = "all";

  // Reset active Header links
  const navLinks = document.querySelectorAll(".nav-link");
  navLinks.forEach(link => {
    if (link.getAttribute("data-category") === "all") {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });

  applyFiltersAndRenderCatalog();
}

function applyFiltersAndRenderCatalog() {
  const container = document.getElementById("catalog-products-grid");
  const emptyState = document.getElementById("empty-catalog-state");
  container.innerHTML = "";

  // 1. Core Filtration logic
  let filtered = PRODUCT_CATALOG.filter(prod => {
    
    // Dept/Category filter
    if (AppState.filters.departments.length > 0) {
      if (!AppState.filters.departments.includes(prod.department)) return false;
    }

    // Brands filter
    if (AppState.filters.brands.length > 0) {
      if (!AppState.filters.brands.includes(prod.brand)) return false;
    }

    // Price range filter
    const sellingPrice = Math.round(prod.mrp * (1 - prod.discount / 100));
    if (AppState.filters.priceMin !== null && sellingPrice < AppState.filters.priceMin) return false;
    if (AppState.filters.priceMax !== null && sellingPrice > AppState.filters.priceMax) return false;

    // Minimum Discount percentage filter
    if (prod.discount < AppState.filters.discountMin) return false;

    // Text Query search bar matching
    if (AppState.searchQuery) {
      const q = AppState.searchQuery.toLowerCase();
      const matchBrand = prod.brand.toLowerCase().includes(q);
      const matchName = prod.name.toLowerCase().includes(q);
      const matchDept = prod.department.toLowerCase().includes(q);
      if (!matchBrand && !matchName && !matchDept) return false;
    }

    return true;
  });

  // 2. Sort results
  if (AppState.sortBy === "price-low") {
    filtered.sort((a,b) => {
      const pA = Math.round(a.mrp * (1 - a.discount / 100));
      const pB = Math.round(b.mrp * (1 - b.discount / 100));
      return pA - pB;
    });
  } else if (AppState.sortBy === "price-high") {
    filtered.sort((a,b) => {
      const pA = Math.round(a.mrp * (1 - a.discount / 100));
      const pB = Math.round(b.mrp * (1 - b.discount / 100));
      return pB - pA;
    });
  } else if (AppState.sortBy === "discount") {
    filtered.sort((a,b) => b.discount - a.discount);
  } else if (AppState.sortBy === "rating") {
    filtered.sort((a,b) => b.rating - a.rating);
  }

  // 3. Render Cards
  if (filtered.length === 0) {
    container.style.display = "none";
    emptyState.style.display = "block";
    document.getElementById("results-count").textContent = `Showing 0 products`;
  } else {
    container.style.display = "grid";
    emptyState.style.display = "none";
    document.getElementById("results-count").textContent = `Showing ${filtered.length} products`;
    
    filtered.forEach(prod => {
      const card = createProductCardElement(prod);
      container.appendChild(card);
    });
  }

  // Render Filter Pill Badges in layout toolbar
  renderFilterPills();
  lucide.createIcons();
}

function renderFilterPills() {
  const container = document.getElementById("active-filter-pills");
  container.innerHTML = "";

  // 1. Departments pills
  AppState.filters.departments.forEach(dpt => {
    createPillElement(container, `Dept: ${dpt}`, () => {
      document.querySelector(`input[name="department"][value="${dpt}"]`).checked = false;
      updateFilterStateFromInputs();
      applyFiltersAndRenderCatalog();
    });
  });

  // 2. Brands pills
  AppState.filters.brands.forEach(brd => {
    createPillElement(container, `Brand: ${brd}`, () => {
      document.querySelector(`input[name="brand"][value="${brd}"]`).checked = false;
      updateFilterStateFromInputs();
      applyFiltersAndRenderCatalog();
    });
  });

  // 3. Pricing pills
  if (AppState.filters.priceMin !== null || AppState.filters.priceMax !== null) {
    const label = `Price: ₹${AppState.filters.priceMin || 0} - ₹${AppState.filters.priceMax || "9999+"}`;
    createPillElement(container, label, () => {
      document.getElementById("price-min").value = "";
      document.getElementById("price-max").value = "";
      updateFilterStateFromInputs();
      applyFiltersAndRenderCatalog();
    });
  }

  // 4. Discount pills
  if (AppState.filters.discountMin > 0) {
    createPillElement(container, `Min Discount: ${AppState.filters.discountMin}%`, () => {
      document.querySelector('input[name="discount"][value="0"]').checked = true;
      updateFilterStateFromInputs();
      applyFiltersAndRenderCatalog();
    });
  }
}

function createPillElement(parent, text, onRemove) {
  const pill = document.createElement("div");
  pill.className = "filter-pill";
  pill.innerHTML = `
    <span>${text}</span>
    <button aria-label="Remove filter"><i data-lucide="x" style="width: 12px; height: 12px;"></i></button>
  `;
  pill.querySelector("button").addEventListener("click", onRemove);
  parent.appendChild(pill);
}

function showWishlistItemsOnly() {
  const container = document.getElementById("catalog-products-grid");
  const emptyState = document.getElementById("empty-catalog-state");
  container.innerHTML = "";

  let filtered = PRODUCT_CATALOG.filter(p => AppState.wishlist.includes(p.id));
  document.getElementById("results-count").textContent = `My Loved Styles (${filtered.length})`;

  if (filtered.length === 0) {
    container.style.display = "none";
    emptyState.style.display = "block";
    emptyState.querySelector("h3").textContent = "Your Wishlist is Empty";
    emptyState.querySelector("p").textContent = "Tap on the heart icon on any style card to add it here.";
  } else {
    container.style.display = "grid";
    emptyState.style.display = "none";
    
    filtered.forEach(prod => {
      const card = createProductCardElement(prod);
      container.appendChild(card);
    });
  }
  lucide.createIcons();
}

// ==========================================================================
// WISHLIST & TOASTS SYSTEM
// ==========================================================================
function toggleWishlistProduct(prodId) {
  const idx = AppState.wishlist.indexOf(prodId);
  const prod = PRODUCT_CATALOG.find(p => p.id === prodId);

  if (idx > -1) {
    AppState.wishlist.splice(idx, 1);
    showToast(`Removed "${prod.name}" from Wishlist.`, "success");
  } else {
    AppState.wishlist.push(prodId);
    showToast(`Added "${prod.name}" to Wishlist!`, "success");
  }

  // Update badges & cards
  updateHeaderBadges();
  
  if (AppState.currentView === "catalog") {
    // Re-render catalog or loved items view
    const isShowingLoved = document.getElementById("results-count").textContent.includes("Loved Styles");
    if (isShowingLoved) {
      showWishlistItemsOnly();
    } else {
      applyFiltersAndRenderCatalog();
    }
  } else {
    renderTrendingShowcase();
  }
}

function updateHeaderBadges() {
  const wishBadge = document.getElementById("wishlist-badge");
  const bagBadge = document.getElementById("bag-badge");

  if (AppState.wishlist.length > 0) {
    wishBadge.style.display = "flex";
    wishBadge.textContent = AppState.wishlist.length;
  } else {
    wishBadge.style.display = "none";
  }

  const bagCount = AppState.cart.reduce((sum, item) => sum + item.quantity, 0);
  if (bagCount > 0) {
    bagBadge.style.display = "flex";
    bagBadge.textContent = bagCount;
    document.getElementById("bag-count-title").textContent = `${bagCount} Item${bagCount > 1 ? "s" : ""}`;
  } else {
    bagBadge.style.display = "none";
    document.getElementById("bag-count-title").textContent = "0 Items";
  }
}

function showToast(message, type = "info") {
  const container = document.getElementById("toast-container");
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <i data-lucide="${type === 'success' ? 'check-circle' : type === 'error' ? 'alert-triangle' : 'info'}"></i>
    <span>${message}</span>
  `;
  container.appendChild(toast);
  
  lucide.createIcons();

  // Automatic cleanup
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(10px)";
    toast.style.transition = "all 0.3s ease";
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

// ==========================================================================
// DETAILED PRODUCT MODAL ENGINE (PDP)
// ==========================================================================
let currentSelectedSize = null;

function openPDPModal(prodId) {
  const prod = PRODUCT_CATALOG.find(p => p.id === prodId);
  AppState.selectedProduct = prod;
  AppState.activePDPImageIndex = 0;
  currentSelectedSize = null;

  const modal = document.getElementById("pdp-modal");
  
  // Set images & variables
  const mainImg = document.getElementById("pdp-main-img");
  mainImg.src = prod.images[0];
  
  document.getElementById("pdp-badge-discount").textContent = `${prod.discount}% OFF`;
  document.getElementById("pdp-brand").textContent = prod.brand;
  document.getElementById("pdp-title").textContent = prod.name;
  document.getElementById("pdp-stars").innerHTML = getStarIcons(prod.rating);
  document.getElementById("pdp-rating-count").textContent = `(${prod.ratingCount} Customer reviews)`;
  
  // Prices calculations
  const sellingPrice = Math.round(prod.mrp * (1 - prod.discount / 100));
  document.getElementById("pdp-price").textContent = `₹${formatCurrency(sellingPrice)}`;
  document.getElementById("pdp-mrp").textContent = `MRP ₹${formatCurrency(prod.mrp)}`;
  document.getElementById("pdp-discount-tag").textContent = `(${prod.discount}% OFF)`;

  // Thumbnails render
  const thumbsContainer = document.getElementById("pdp-thumbnails");
  thumbsContainer.innerHTML = "";
  prod.images.forEach((img, idx) => {
    const thumb = document.createElement("button");
    thumb.className = `pdp-thumb ${idx === 0 ? "active" : ""}`;
    thumb.innerHTML = `<img src="${img}" alt="thumbnail ${idx}">`;
    thumb.addEventListener("click", () => {
      document.querySelectorAll(".pdp-thumb").forEach(t => t.classList.remove("active"));
      thumb.classList.add("active");
      mainImg.src = img;
      AppState.activePDPImageIndex = idx;
    });
    thumbsContainer.appendChild(thumb);
  });

  // Sizing buttons render
  const sizesContainer = document.getElementById("pdp-sizes-container");
  sizesContainer.innerHTML = "";
  const standardSizes = ["S", "M", "L", "XL", "XXL"];
  
  // If product is a saree (Indie) or ceramic vase (Home) it has dynamic size lists
  const availableSizes = prod.sizes;
  const isOneSize = availableSizes.length === 1 && (availableSizes[0] === "FS" || availableSizes[0] === "Standard");

  if (isOneSize) {
    const sizeBox = document.createElement("button");
    sizeBox.className = "size-box selected";
    sizeBox.textContent = availableSizes[0];
    currentSelectedSize = availableSizes[0];
    sizesContainer.appendChild(sizeBox);
  } else {
    standardSizes.forEach(size => {
      const isAvailable = availableSizes.includes(size);
      const sizeBox = document.createElement("button");
      sizeBox.className = `size-box ${!isAvailable ? "disabled" : ""}`;
      sizeBox.textContent = size;
      sizeBox.disabled = !isAvailable;
      
      sizeBox.addEventListener("click", () => {
        document.querySelectorAll(".size-box").forEach(b => b.classList.remove("selected"));
        sizeBox.classList.add("selected");
        currentSelectedSize = size;
        document.getElementById("pdp-size-error").style.display = "none";
      });
      sizesContainer.appendChild(sizeBox);
    });
  }

  // Applicable Coupons Render
  const couponsContainer = document.getElementById("pdp-coupons-slider");
  couponsContainer.innerHTML = "";
  
  APPLICABLE_COUPONS.forEach(coupon => {
    const card = document.createElement("div");
    card.className = `coupon-card ${AppState.appliedCoupon && AppState.appliedCoupon.code === coupon.code ? "applied" : ""}`;
    
    // Check if product qualifies (min cart value warning shown dynamically)
    card.innerHTML = `
      <div class="coupon-code">${coupon.code}</div>
      <div class="coupon-desc">${coupon.description}</div>
    `;
    
    card.addEventListener("click", () => {
      if (applyCouponCode(coupon.code)) {
        document.querySelectorAll(".coupon-card").forEach(c => c.classList.remove("applied"));
        card.classList.add("applied");
        
        // Show success coupon tag
        const alert = document.getElementById("pdp-coupon-alert");
        alert.style.display = "block";
        const savings = calculateSingleProductCouponSavings(prod, coupon);
        alert.textContent = `Promo code "${coupon.code}" applied! Additional ₹${savings} savings applied instantly.`;
      } else {
        showToast(`Coupon requires minimum bag value of ₹${coupon.minCartValue}!`, "error");
      }
    });
    couponsContainer.appendChild(card);
  });
  document.getElementById("pdp-coupon-alert").style.display = "none";

  // Product Specs accordion render
  const specsContainer = document.getElementById("pdp-specs");
  specsContainer.innerHTML = "";
  const specList = document.createElement("div");
  specList.className = "spec-list";
  
  for (const [label, val] of Object.entries(prod.specs)) {
    specList.innerHTML += `
      <div class="spec-item">
        <span class="spec-label">${label}</span>
        <span class="spec-value">${val}</span>
      </div>
    `;
  }
  specsContainer.appendChild(specList);

  // Interactive details modal elements bindings
  const pdpBagBtn = document.getElementById("pdp-add-to-bag");
  // Reset actions buttons click handlers
  pdpBagBtn.replaceWith(pdpBagBtn.cloneNode(true));
  document.getElementById("pdp-add-to-bag").addEventListener("click", () => {
    if (!currentSelectedSize) {
      document.getElementById("pdp-size-error").style.display = "block";
      return;
    }
    addProductToBag(prod.id, currentSelectedSize);
    closePDPModal();
  });

  const pdpWishBtn = document.getElementById("pdp-add-to-wishlist");
  pdpWishBtn.replaceWith(pdpWishBtn.cloneNode(true));
  const newPdpWishBtn = document.getElementById("pdp-add-to-wishlist");
  
  // Set wishlist button active style inside PDP
  if (AppState.wishlist.includes(prod.id)) {
    newPdpWishBtn.querySelector("span").textContent = "SAVED IN WISHLIST";
    newPdpWishBtn.classList.add("active");
  } else {
    newPdpWishBtn.querySelector("span").textContent = "SAVE TO WISHLIST";
    newPdpWishBtn.classList.remove("active");
  }

  newPdpWishBtn.addEventListener("click", () => {
    toggleWishlistProduct(prod.id);
    if (AppState.wishlist.includes(prod.id)) {
      newPdpWishBtn.querySelector("span").textContent = "SAVED IN WISHLIST";
      newPdpWishBtn.classList.add("active");
    } else {
      newPdpWishBtn.querySelector("span").textContent = "SAVE TO WISHLIST";
      newPdpWishBtn.classList.remove("active");
    }
  });

  // Manage accordion toggle clicks
  const accHeaders = document.querySelectorAll(".accordion-header");
  accHeaders.forEach(h => {
    h.addEventListener("click", () => {
      const item = h.parentElement;
      const isActive = item.classList.contains("active");
      
      document.querySelectorAll(".accordion-item").forEach(i => i.classList.remove("active"));
      if (!isActive) {
        item.classList.add("active");
      }
    });
  });

  document.getElementById("pdp-size-error").style.display = "none";
  modal.style.display = "flex";
  
  lucide.createIcons();
}

function closePDPModal() {
  document.getElementById("pdp-modal").style.display = "none";
}

function calculateSingleProductCouponSavings(prod, coupon) {
  const price = Math.round(prod.mrp * (1 - prod.discount / 100));
  if (coupon.type === "flat") {
    return Math.min(coupon.value, price);
  } else {
    return Math.min(Math.round(price * (coupon.value / 100)), coupon.maxDiscount);
  }
}

// ==========================================================================
// SHOPPING BAG DYNAMIC ENGINE
// ==========================================================================
function toggleBagDrawer() {
  const drawer = document.getElementById("bag-drawer");
  if (drawer.style.display === "none") {
    renderBagItems();
    drawer.style.display = "flex";
  } else {
    drawer.style.display = "none";
  }
}

function quickAddProductToBag(prodId, size) {
  addProductToBag(prodId, size);
  showToast(`Added size "${size}" to Shopping Bag!`, "success");
}

function addProductToBag(prodId, size) {
  // Check if item of size is already in bag
  const existing = AppState.cart.find(item => item.id === prodId && item.size === size);
  const prod = PRODUCT_CATALOG.find(p => p.id === prodId);
  
  if (existing) {
    existing.quantity += 1;
  } else {
    AppState.cart.push({ id: prodId, size: size, quantity: 1 });
  }

  showToast(`Added "${prod.name}" (${size}) to Shopping Bag!`, "success");
  updateHeaderBadges();
  renderBagItems();
}

function removeProductFromBag(prodId, size) {
  const idx = AppState.cart.findIndex(item => item.id === prodId && item.size === size);
  if (idx > -1) {
    const prod = PRODUCT_CATALOG.find(p => p.id === prodId);
    AppState.cart.splice(idx, 1);
    showToast(`Removed "${prod.name}" from Shopping Bag.`, "success");
    
    updateHeaderBadges();
    renderBagItems();
  }
}

function updateBagItemQty(prodId, size, qty) {
  const item = AppState.cart.find(i => i.id === prodId && i.size === size);
  if (item) {
    item.quantity = parseInt(qty);
    updateHeaderBadges();
    renderBagItems();
  }
}

function updateBagItemSize(prodId, oldSize, newSize) {
  // If item of newSize already exists, combine them
  const existingNew = AppState.cart.find(i => i.id === prodId && i.size === newSize);
  const oldItem = AppState.cart.find(i => i.id === prodId && i.size === oldSize);

  if (oldItem) {
    if (existingNew) {
      existingNew.quantity += oldItem.quantity;
      // remove oldItem
      const oldIdx = AppState.cart.indexOf(oldItem);
      AppState.cart.splice(oldIdx, 1);
    } else {
      oldItem.size = newSize;
    }
    renderBagItems();
  }
}

function renderBagItems() {
  const itemsContainer = document.getElementById("bag-items-container");
  const emptyState = document.getElementById("empty-bag-state");
  const footer = document.getElementById("bag-footer");

  itemsContainer.innerHTML = "";

  if (AppState.cart.length === 0) {
    itemsContainer.style.display = "none";
    footer.style.display = "none";
    emptyState.style.display = "flex";
    return;
  }

  itemsContainer.style.display = "flex";
  footer.style.display = "block";
  emptyState.style.display = "none";

  AppState.cart.forEach(item => {
    const prod = PRODUCT_CATALOG.find(p => p.id === item.id);
    const sellingPrice = Math.round(prod.mrp * (1 - prod.discount / 100));

    const itemDiv = document.createElement("div");
    itemDiv.className = "bag-item";
    
    // Create sizing option selection dropdown
    let sizeOptionsHtml = "";
    prod.sizes.forEach(sz => {
      sizeOptionsHtml += `<option value="${sz}" ${sz === item.size ? 'selected' : ''}>${sz}</option>`;
    });

    // Create quantity options dropdown
    let qtyOptionsHtml = "";
    for (let q = 1; q <= 5; q++) {
      qtyOptionsHtml += `<option value="${q}" ${q === item.quantity ? 'selected' : ''}>${q}</option>`;
    }

    itemDiv.innerHTML = `
      <div class="bag-item-img">
        <img src="${prod.images[0]}" alt="${prod.name}">
      </div>
      <div class="bag-item-details">
        <span class="bag-item-brand">${prod.brand}</span>
        <h3 class="bag-item-title" title="${prod.name}">${prod.name}</h3>
        
        <div class="bag-item-selectors">
          <div class="selector-box">
            <span>Size:</span>
            <select onchange="updateBagItemSize('${prod.id}', '${item.size}', this.value)">
              ${sizeOptionsHtml}
            </select>
          </div>
          <div class="selector-box">
            <span>Qty:</span>
            <select onchange="updateBagItemQty('${prod.id}', '${item.size}', this.value)">
              ${qtyOptionsHtml}
            </select>
          </div>
        </div>

        <div class="bag-item-prices">
          <span class="bag-item-selling">₹${formatCurrency(sellingPrice * item.quantity)}</span>
          <span class="bag-item-mrp">₹${formatCurrency(prod.mrp * item.quantity)}</span>
        </div>
      </div>
      <button class="btn-remove-item" onclick="removeProductFromBag('${prod.id}', '${item.size}')" title="Remove item">
        <i data-lucide="trash-2"></i>
      </button>
    `;
    itemsContainer.appendChild(itemDiv);
  });

  // Calculate pricing invoices
  recalculateCartPrices();
  renderBagSuggestedCoupons();
  lucide.createIcons();
}

function recalculateCartPrices() {
  let subtotalMRP = 0;
  let totalProductDiscount = 0;

  AppState.cart.forEach(item => {
    const prod = PRODUCT_CATALOG.find(p => p.id === item.id);
    const sellingPrice = Math.round(prod.mrp * (1 - prod.discount / 100));
    
    subtotalMRP += prod.mrp * item.quantity;
    totalProductDiscount += (prod.mrp - sellingPrice) * item.quantity;
  });

  const cartSellingValue = subtotalMRP - totalProductDiscount;

  // Coupon calculations
  let couponDiscount = 0;
  if (AppState.appliedCoupon) {
    const cop = AppState.appliedCoupon;
    
    // Check validation of applied coupon
    if (cartSellingValue >= cop.minCartValue) {
      if (cop.type === "flat") {
        couponDiscount = Math.min(cop.value, cartSellingValue);
      } else {
        couponDiscount = Math.min(Math.round(cartSellingValue * (cop.value / 100)), cop.maxDiscount);
      }
      
      document.getElementById("invoice-coupon-row").style.display = "flex";
      document.getElementById("invoice-coupon-label").textContent = `Coupon Applied (${cop.code})`;
      document.getElementById("invoice-coupon").textContent = `-₹${formatCurrency(couponDiscount)}`;
      document.getElementById("coupon-status-msg").className = "coupon-status-msg success";
      document.getElementById("coupon-status-msg").textContent = `Coupon "${cop.code}" applied! Additional ₹${couponDiscount} saved.`;
      document.getElementById("coupon-status-msg").style.display = "block";
    } else {
      // Discard coupon if cart value dropped below minimum limit
      AppState.appliedCoupon = null;
      document.getElementById("invoice-coupon-row").style.display = "none";
      document.getElementById("coupon-status-msg").className = "coupon-status-msg error";
      document.getElementById("coupon-status-msg").textContent = `Coupon dropped. Requires minimum buy of ₹${cop.minCartValue}`;
      document.getElementById("coupon-status-msg").style.display = "block";
    }
  } else {
    document.getElementById("invoice-coupon-row").style.display = "none";
    document.getElementById("coupon-status-msg").style.display = "none";
  }

  // Delivery calculations
  const payableAmount = cartSellingValue - couponDiscount;
  const isFreeDelivery = payableAmount >= 999;
  const deliveryFee = isFreeDelivery ? 0 : 99;

  document.getElementById("invoice-mrp").textContent = `₹${formatCurrency(subtotalMRP)}`;
  document.getElementById("invoice-discount").textContent = `-₹${formatCurrency(totalProductDiscount)}`;
  document.getElementById("invoice-delivery").textContent = deliveryFee === 0 ? "Free" : `₹${deliveryFee}`;
  
  const finalAmount = payableAmount + deliveryFee;
  document.getElementById("invoice-total").textContent = `₹${formatCurrency(finalAmount)}`;

  // Show savings tag banner
  const savings = totalProductDiscount + couponDiscount;
  document.getElementById("invoice-savings-val").textContent = formatCurrency(savings);

  // Store final invoice total for payment inputs
  AppState.checkoutFinalAmount = finalAmount;
}

function applyCouponCode(code) {
  const coupon = APPLICABLE_COUPONS.find(c => c.code.toUpperCase() === code.toUpperCase());
  if (!coupon) return false;

  let subtotalMRP = 0;
  let totalProductDiscount = 0;

  AppState.cart.forEach(item => {
    const prod = PRODUCT_CATALOG.find(p => p.id === item.id);
    const sellingPrice = Math.round(prod.mrp * (1 - prod.discount / 100));
    
    subtotalMRP += prod.mrp * item.quantity;
    totalProductDiscount += (prod.mrp - sellingPrice) * item.quantity;
  });

  const cartSellingValue = subtotalMRP - totalProductDiscount;

  if (cartSellingValue >= coupon.minCartValue) {
    AppState.appliedCoupon = coupon;
    document.getElementById("bag-coupon-input").value = coupon.code;
    recalculateCartPrices();
    return true;
  }
  return false;
}

function renderBagSuggestedCoupons() {
  const container = document.getElementById("bag-suggested-coupons");
  container.innerHTML = "";

  APPLICABLE_COUPONS.forEach(coupon => {
    const btn = document.createElement("button");
    btn.className = "btn-quick-coupon";
    btn.textContent = coupon.code;
    btn.addEventListener("click", () => {
      if (applyCouponCode(coupon.code)) {
        showToast(`Promo code ${coupon.code} applied!`, "success");
      } else {
        showToast(`Add more items to unlock code ${coupon.code}!`, "error");
      }
    });
    container.appendChild(btn);
  });
}

// ==========================================================================
// SECURE CHECKOUT & MOCK PAYMENT SYSTEM
// ==========================================================================
function openCheckoutModal() {
  toggleBagDrawer();
  
  // Set amounts
  const amountStr = `₹${formatCurrency(AppState.checkoutFinalAmount)}`;
  document.getElementById("checkout-final-amount").textContent = amountStr;
  document.getElementById("checkout-final-upi").textContent = amountStr;
  document.getElementById("checkout-final-cod").textContent = amountStr;

  // Reset steps views
  document.getElementById("panel-address").style.display = "block";
  document.getElementById("panel-payment").style.display = "none";
  document.getElementById("step-node-address").className = "step active";
  document.getElementById("step-node-payment").className = "step";

  document.getElementById("checkout-modal").style.display = "flex";

  // Bind Next address click
  const addrForm = document.getElementById("form-address");
  addrForm.replaceWith(addrForm.cloneNode(true));
  
  document.getElementById("form-address").addEventListener("submit", (e) => {
    e.preventDefault();
    proceedToPaymentStep();
  });

  // Bind payment navigation
  bindPaymentTabControls();
}

function closeCheckoutModal() {
  document.getElementById("checkout-modal").style.display = "none";
}

function proceedToPaymentStep() {
  document.getElementById("panel-address").style.display = "none";
  document.getElementById("panel-payment").style.display = "block";
  
  document.getElementById("step-node-address").className = "step";
  document.getElementById("step-node-payment").className = "step active";

  // Retrieve holder name for visual preview card
  const nameInput = document.getElementById("addr-name").value;
  document.getElementById("cc-preview-name").textContent = nameInput.substring(0, 20).toUpperCase() || "CARD HOLDER";

  // Setup Visa Form hooks
  setupCreditCardInputListeners();
}

function bindPaymentTabControls() {
  const tabs = document.querySelectorAll(".payment-tab");
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");

      const method = tab.getAttribute("data-method");
      document.getElementById("pay-details-card").style.display = method === "card" ? "block" : "none";
      document.getElementById("pay-details-upi").style.display = method === "upi" ? "block" : "none";
      document.getElementById("pay-details-cod").style.display = method === "cod" ? "block" : "none";
    });
  });

  // Bind back buttons
  document.getElementById("btn-back-address").addEventListener("click", () => {
    document.getElementById("panel-address").style.display = "block";
    document.getElementById("panel-payment").style.display = "none";
    document.getElementById("step-node-address").className = "step active";
    document.getElementById("step-node-payment").className = "step";
  });
  document.getElementById("btn-back-address-upi").addEventListener("click", () => {
    document.getElementById("btn-back-address").click();
  });
  document.getElementById("btn-back-address-cod").addEventListener("click", () => {
    document.getElementById("btn-back-address").click();
  });

  // Bind payments completions forms
  const cardForm = document.getElementById("form-payment-card");
  cardForm.replaceWith(cardForm.cloneNode(true));
  document.getElementById("form-payment-card").addEventListener("submit", (e) => {
    e.preventDefault();
    triggerOrderSuccess();
  });

  const upiBtn = document.getElementById("btn-submit-upi");
  upiBtn.replaceWith(upiBtn.cloneNode(true));
  document.getElementById("btn-submit-upi").addEventListener("click", () => {
    const upiId = document.getElementById("upi-id").value.trim();
    if (!upiId || !upiId.includes("@")) {
      showToast("Please enter a valid UPI ID (e.g. user@paytm)", "error");
      return;
    }
    triggerOrderSuccess();
  });

  const codBtn = document.getElementById("btn-submit-cod");
  codBtn.replaceWith(codBtn.cloneNode(true));
  document.getElementById("btn-submit-cod").addEventListener("click", () => {
    triggerOrderSuccess();
  });
}

function setupCreditCardInputListeners() {
  const ccNum = document.getElementById("card-num");
  const ccName = document.getElementById("card-name");
  const ccExp = document.getElementById("card-expiry");

  // Load name
  ccName.value = document.getElementById("addr-name").value;

  ccNum.addEventListener("input", (e) => {
    // Format card input blocks: 0000 0000 0000 0000
    let val = e.target.value.replace(/\D/g, "");
    let blocks = [];
    for (let i = 0; i < val.length; i += 4) {
      blocks.push(val.substring(i, i + 4));
    }
    e.target.value = blocks.join(" ");
    
    document.getElementById("cc-preview-number").textContent = e.target.value || "•••• •••• •••• ••••";
  });

  ccName.addEventListener("input", (e) => {
    document.getElementById("cc-preview-name").textContent = e.target.value.toUpperCase() || "CARD HOLDER";
  });

  ccExp.addEventListener("input", (e) => {
    let val = e.target.value.replace(/\D/g, "");
    if (val.length >= 2) {
      e.target.value = val.substring(0, 2) + "/" + val.substring(2, 4);
    } else {
      e.target.value = val;
    }
    document.getElementById("cc-preview-exp").textContent = e.target.value || "MM/YY";
  });
}

function triggerOrderSuccess() {
  closeCheckoutModal();

  // Load details into success screen modal
  const finalPriceStr = `₹${formatCurrency(AppState.checkoutFinalAmount)}`;
  const orderCount = AppState.cart.reduce((sum, item) => sum + item.quantity, 0);
  
  document.getElementById("succ-order-id").textContent = `SAJLUX-${Math.floor(100000 + Math.random() * 900000)}`;
  document.getElementById("succ-order-count").textContent = `${orderCount} Item${orderCount > 1 ? 's' : ''}`;
  document.getElementById("succ-order-total").textContent = finalPriceStr;

  // Add delivery date: Current local date + 3 days
  const delDate = new Date();
  delDate.setDate(delDate.getDate() + 3);
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  document.getElementById("succ-order-date").textContent = delDate.toLocaleDateString('en-US', options);

  // Trigger Dynamic Celebration Confetti particles!
  createCSSConfettiCelebration();

  // Reset Cart state
  AppState.cart = [];
  AppState.appliedCoupon = null;
  updateHeaderBadges();

  document.getElementById("success-modal").style.display = "flex";

  // Bind success closing explore
  const dismissBtn = document.getElementById("btn-success-dismiss");
  dismissBtn.replaceWith(dismissBtn.cloneNode(true));
  document.getElementById("btn-success-dismiss").addEventListener("click", () => {
    document.getElementById("success-modal").style.display = "none";
    switchViewToHomepage();
  });
  
  lucide.createIcons();
}

// ==========================================================================
// CUSTOM CSS CONFETTI PHYSICS CELEBRATION
// ==========================================================================
function createCSSConfettiCelebration() {
  const colors = ["#c5a85c", "#10b981", "#3b82f6", "#ef4444", "#a855f7", "#f59e0b"];
  const particleCount = 120;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement("div");
    particle.className = "confetti-particle";
    
    // Choose random starting coordinates (bottom center / random screen coordinates)
    const xStart = 50 + (Math.random() - 0.5) * 15; // middle percentage
    const yStart = 100; // bottom of viewport
    
    // Target landing coordinates
    const xEnd = (Math.random() - 0.5) * 1200; // wide dispersion
    const color = colors[Math.floor(Math.random() * colors.length)];
    const size = 5 + Math.random() * 10;
    
    // Apply styling properties
    particle.style.setProperty("--x-start", `${xStart}vw`);
    particle.style.setProperty("--y-start", `${yStart}vh`);
    particle.style.setProperty("--x-end", `${xEnd}px`);
    particle.style.backgroundColor = color;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    
    // Random shapes (square, circle, triangle)
    if (Math.random() > 0.5) {
      particle.style.borderRadius = "50%";
    } else if (Math.random() > 0.5) {
      particle.style.clipPath = "polygon(50% 0%, 0% 100%, 100% 100%)";
    }

    // Apply staggered delays
    particle.style.animationDelay = `${Math.random() * 0.5}s`;
    
    document.body.appendChild(particle);

    // Cleanup particles when animation completes
    setTimeout(() => {
      particle.remove();
    }, 4000);
  }
}

// ==========================================================================
// CONVENIENCE UTILITY FUNCTIONS
// ==========================================================================
function formatCurrency(num) {
  return new Intl.NumberFormat('en-IN').format(num);
}
