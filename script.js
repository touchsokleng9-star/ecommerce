/* ═══════════════════════════════════════════════════════════
   IMAGE MAP — reads from #product-images in index.html
   To change a photo: edit the src in index.html only.
═══════════════════════════════════════════════════════════ */
const productImgMap = {};
document.querySelectorAll('#product-images img').forEach(img => {
  productImgMap[Number(img.dataset.productId)] = {
    src: img.getAttribute('src'),
    alt: img.alt
  };
});

/* ═══════════════════════════════════════════════════════════
   PRODUCT DATA — no img paths here, all managed in index.html
═══════════════════════════════════════════════════════════ */
const products = [
  { id:1,  name:'Hope Lip Gloss', desc:'Hydrating lip gloss with vitamin E for smooth, shiny lips.', price:18, cat:'lipstick', rating:5, badge:'BEST SELLER' },

  { id:2,  name:'Hair Care', desc:'Moisturizing shampoo that repairs dry and damaged hair.', price:15, cat:'haircare', rating:5, badge:'BEST SELLER' },

  { id:3,  name:'Perfume', desc:'Light floral fragrance with long-lasting fresh scent.', price:35, cat:'perfume', rating:5, badge:'BEST SELLER' },

  { id:4,  name:'Luna Cream', desc:'Hydrating face cream for soft and glowing skin.', price:22, cat:'skincare', rating:5, badge:'HOT' },

  { id:5,  name:'Cetaphil Cleanser', desc:'Gentle facial cleanser for sensitive skin.', price:14, cat:'skincare', rating:4, badge:'NEW' },

  { id:6,  name:'CeraVe Moisturizer', desc:'Daily moisturizer with ceramides for skin barrier repair.', price:20, cat:'others', rating:5, badge:'NEW' },

  { id:7,  name:'3CE Lipstick', desc:'Matte lipstick with rich color and smooth finish.', price:25, cat:'lipstick', rating:5, badge:'LUXE' },

  { id:8,  name:'Chanel Mist', desc:'Luxury body mist with elegant and soft fragrance.', price:60, cat:'perfume', rating:4, badge:'NEW' },

  { id:9,  name:'Dior Lip Palette', desc:'High-quality lipstick palette with long-lasting shades.', price:65, cat:'lipstick', rating:5, badge:'POPULAR' },

  { id:10, name:'Push Lash Mascara', desc:'Volumizing mascara for longer and fuller lashes.', price:16, cat:'others', rating:4, badge:'NEW' },

  { id:11, name:'Blush Powder', desc:'Soft powder blush for a natural rosy glow.', price:28, cat:'other', rating:5, badge:'BEST SELLER' },

  { id:12, name:'BB Cream', desc:'Lightweight BB cream with SPF for smooth skin coverage.', price:12, cat:'others', rating:4, badge:'NEW' },

  { id:13, name:'Olay Serum', desc:'Brightening serum with vitamin C for radiant skin.', price:25, cat:'skincare', rating:5, badge:'NEW' },

  { id:14, name:'Bloom Moisturizer', desc:'Hydrating cream that keeps skin soft all day.', price:18, cat:'skincare', rating:5, badge:'POPULAR' },

  { id:15, name:'Lotus Face Wash', desc:'Gentle face wash that removes dirt and oil.', price:10, cat:'skincare', rating:5, badge:'POPULAR' },

  { id:16, name:'Romand Lip Tint', desc:'Long-lasting lip tint with vibrant color.', price:13, cat:'lipstick', rating:5, badge:'HOT' },

  { id:17, name:'Kiko Lipstick', desc:'Creamy lipstick with smooth texture and rich pigment.', price:20, cat:'lipstick', rating:4, badge:'NEW' },

  { id:18, name:'Klorane Shampoo', desc:'Botanical shampoo for gentle daily hair care.', price:18, cat:'haircare', rating:5, badge:'NEW' },

  { id:19, name:'Pantene Conditioner', desc:'Nourishing conditioner for silky smooth hair.', price:12, cat:'haircare', rating:5, badge:'NEW' },

  { id:20, name:'Avalon Hair Oil', desc:'Natural hair oil for shine and frizz control.', price:14, cat:'haircare', rating:4, badge:'NEW' },

  { id:21, name:'Valentino Perfume', desc:'Luxury perfume with elegant floral notes.', price:85, cat:'perfume', rating:5, badge:'POPULAR' },

  { id:22, name:'Gucci Perfume', desc:'Premium fragrance with long-lasting scent.', price:95, cat:'perfume', rating:5, badge:'BEST SELLER' },

  { id:23, name:'Versace Perfume', desc:'Fresh and bold fragrance for daily wear.', price:90, cat:'perfume', rating:5, badge:'BEST SELLER' },

  { id:24, name:'CHI Hair Spray', desc:'Styling spray for strong hold and shine.', price:15, cat:'haircare', rating:4, badge:'NEW' },

  { id:25, name:'NARS Foundation', desc:'Full-coverage foundation with natural finish.', price:45, cat:'others', rating:5, badge:'POPULAR' },

  { id:26, name:'Sephora Serum', desc:'Hydrating serum that improves skin texture.', price:30, cat:'others', rating:5, badge:'BEST SELLER' },

  { id:27, name:'Tarte Concealer', desc:'High-coverage concealer for flawless skin.', price:32, cat:'others', rating:5, badge:'BEST SELLER' },

  { id:28, name:'Milk Primer', desc:'Face primer that smooths and prepares skin for makeup.', price:28, cat:'others', rating:4, badge:'NEW' },

  { id:29, name:'Avocado Mask', desc:'Natural face mask that nourishes and hydrates skin.', price:8, cat:'others', rating:4, badge:'NEW' }
];
  

let cart      = [];
let favorites = [];

/* ═══════════════════════════════════════════════════════════
   LAZY IMAGE LOADER — smooth fade-in via IntersectionObserver
═══════════════════════════════════════════════════════════ */
const imgObserver = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const img = entry.target;
    const src = img.dataset.src;
    if (src) {
      img.src = src;
      img.onload  = () => img.classList.add('img-loaded');
      img.onerror = () => {
        img.style.display = 'none';
        const ph = img.nextElementSibling;
        if (ph && ph.classList.contains('img-ph')) ph.style.display = 'flex';
      };
    }
    obs.unobserve(img);
  });
}, { rootMargin: '150px' });

function initLazyImages() {
  document.querySelectorAll('img.lazy-img:not([data-observed])').forEach(img => {
    img.dataset.observed = '1';
    imgObserver.observe(img);
  });
}

/* ═══════════════════════════════════════════════════════════
   NAVIGATION
═══════════════════════════════════════════════════════════ */
function toggleMenu() {
  const links = document.getElementById('nav-links');
  const icon  = document.getElementById('menu-icon');
  const open  = links.classList.toggle('open');
  icon.className = open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
}

function closeMobileMenu() {
  const links = document.getElementById('nav-links');
  const icon  = document.getElementById('menu-icon');
  links.classList.remove('open');
  icon.className = 'fa-solid fa-bars';
  document.getElementById('prod-dropdown').classList.remove('open');
}

function handleProductsNav(e) {
  if (window.innerWidth <= 768) {
    e.stopPropagation();
    document.getElementById('prod-dropdown').classList.toggle('open');
  } else {
    showPage('products');
  }
}

/* ═══════════════════════════════════════════════════════════
   PAGE SYSTEM
═══════════════════════════════════════════════════════════ */
function showPage(name) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const pageEl = document.getElementById('page-' + name);
  if (pageEl) pageEl.classList.add('active');

  document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
  const navEl = document.getElementById('nav-' + name);
  if (navEl) navEl.classList.add('active');

  window.scrollTo(0, 0);

  if (name === 'favorites') renderFavorites();
  if (name === 'products')  renderProducts('all');
}

function filterAndGo(cat) {
  showPage('products');
  setTimeout(() => filterProducts(cat, null), 60);
}

/* ═══════════════════════════════════════════════════════════
   PRODUCT CARD — image src comes from productImgMap (HTML)
═══════════════════════════════════════════════════════════ */
function productCard(p) {
  const isFav   = favorites.includes(p.id);
  const stars   = '★'.repeat(p.rating) + '☆'.repeat(5 - p.rating);
  const imgData = productImgMap[p.id] || {};
  const imgSrc  = imgData.src || '';
  const imgAlt  = imgData.alt || p.name;

  return `
  <div class="prod-card" data-id="${p.id}">
    <div class="prod-img">
      <img class="lazy-img"
           data-src="${imgSrc}"
           src=""
           alt="${imgAlt}">
      <div class="img-ph"${imgSrc ? ' style="display:none"' : ''}>
        <i class="fa-solid fa-image"></i>
        <span>Product Photo</span>
      </div>
      ${p.badge ? `<div class="prod-badge">${p.badge}</div>` : ''}
      <button class="prod-fav${isFav ? ' active' : ''}" onclick="toggleFav(${p.id},this)">
        <i class="fa-${isFav ? 'solid' : 'regular'} fa-heart"></i>
      </button>
    </div>
    <div class="prod-info">
      <div class="prod-name">${p.name}</div>
      <div class="prod-desc">${p.desc}</div>
      <div class="stars">${stars}</div>
      <div class="prod-bottom">
        <div class="prod-price">$${p.price}.00</div>
        <button class="btn-add" onclick="addToCart(${p.id})" title="Add to cart">
          <i class="fa-solid fa-plus"></i>
        </button>
      </div>
    </div>
  </div>`;
}

/* ═══════════════════════════════════════════════════════════
   RENDER GRIDS
═══════════════════════════════════════════════════════════ */
function renderBestSellers() {
  const g = document.getElementById('bestsellers-grid');
  if (!g) return;
  g.innerHTML = products.filter(p => p.badge === 'BEST SELLER').slice(0,4).map(productCard).join('');
  initLazyImages();
}

function renderProducts(cat) {
  const g = document.getElementById('products-full-grid');
  if (!g) return;
  const list = cat === 'all' ? products : products.filter(p => p.cat === cat);
  g.innerHTML = list.map(productCard).join('');
  initLazyImages();
}

function filterProducts(cat, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  if (btn) {
    btn.classList.add('active');
  } else {
    document.querySelectorAll('.filter-btn').forEach(b => {
      const t = b.textContent.trim().toLowerCase();
      if ((cat === 'all' && t.startsWith('all')) || (cat !== 'all' && t.includes(cat)))
        b.classList.add('active');
    });
  }
  renderProducts(cat);
}

function renderFavorites() {
  const g     = document.getElementById('favorites-grid');
  const empty = document.getElementById('favorites-empty');
  if (!g) return;
  if (!favorites.length) {
    g.innerHTML = '';
    g.style.display = 'none';
    empty.style.display = 'block';
  } else {
    g.style.display = 'grid';
    empty.style.display = 'none';
    g.innerHTML = products.filter(p => favorites.includes(p.id)).map(productCard).join('');
    initLazyImages();
  }
}

/* ═══════════════════════════════════════════════════════════
   CART
═══════════════════════════════════════════════════════════ */
function renderCart() {
  const bodyEl = document.getElementById('cart-items');
  const footEl = document.getElementById('cart-footer');

  if (!cart.length) {
    bodyEl.innerHTML = `
      <div class="cart-empty">
        <i class="fa-solid fa-bag-shopping"></i>
        <p>Your cart is empty</p>
        <button class="btn-primary" onclick="closeAll();showPage('products')" style="margin-top:16px">
          <i class="fa-solid fa-arrow-right"></i> Shop Now
        </button>
      </div>`;
    footEl.innerHTML = '';
    document.getElementById('cart-badge').textContent = '0';
    return;
  }

  let total = 0;
  bodyEl.innerHTML = cart.map(item => {
    const p       = products.find(x => x.id === item.id);
    const imgData = productImgMap[p.id] || {};
    total += p.price * item.qty;
    return `
      <div class="cart-item">
        <div class="cart-thumb">
          <img src="${imgData.src || ''}" alt="${p.name}"
               onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
          <div class="img-ph"><i class="fa-solid fa-camera"></i></div>
        </div>
        <div class="cart-info">
          <strong>${p.name}</strong>
          <span class="price">$${p.price}.00</span>
          <div class="qty-controls">
            <button onclick="changeQty(${p.id},-1)" class="qty-btn">−</button>
            <span class="qty-num">${item.qty}</span>
            <button onclick="changeQty(${p.id}, 1)" class="qty-btn">+</button>
          </div>
        </div>
        <button class="cart-rm" onclick="removeFromCart(${p.id})">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>`;
  }).join('');

  footEl.innerHTML = `
    <div class="cart-total">
      <span>Total</span>
      <span class="amt">$${total}.00</span>
    </div>
    <button class="btn-checkout" onclick="showToast('Order placed! Thank you 🌸')">
      <i class="fa-solid fa-credit-card"></i> Checkout
    </button>`;

  document.getElementById('cart-badge').textContent = cart.reduce((a, b) => a + b.qty, 0);
}

function changeQty(id, change) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += change;
  if (item.qty < 1) removeFromCart(id);
  else renderCart();
}

function addToCart(id) {
  const ex = cart.find(i => i.id === id);
  if (ex) ex.qty++;
  else cart.push({ id, qty: 1 });
  renderCart();
  showToast(products.find(x => x.id === id).name + ' added to cart!');
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  renderCart();
}

function toggleCart() {
  const panel   = document.getElementById('cart-panel');
  const overlay = document.getElementById('overlay');
  const was     = panel.classList.contains('open');
  closeAll();
  if (!was) {
    panel.classList.add('open');
    overlay.classList.add('open');
    renderCart();
  }
}

/* ═══════════════════════════════════════════════════════════
   LOGIN
═══════════════════════════════════════════════════════════ */
function toggleLogin() {
  const panel   = document.getElementById('login-panel');
  const overlay = document.getElementById('overlay');
  const was     = panel.classList.contains('open');
  closeAll();
  if (!was) {
    panel.classList.add('open');
    overlay.classList.add('open');
  }
}

function switchForm(type) {
  const s = type === 'signup';
  document.getElementById('login-fields').style.display  = s ? 'none'  : 'block';
  document.getElementById('signup-fields').style.display = s ? 'block' : 'none';
  document.getElementById('login-title').textContent = s ? 'Join the Club'                    : 'Welcome Back';
  document.getElementById('login-sub').textContent   = s ? 'Create your Violet Beauty account' : 'Sign in to your Violet Beauty account';
}

function handleLogin() {
  closeAll();
  showToast('Signed in successfully! Welcome back.');
}

function closeAll() {
  document.getElementById('cart-panel').classList.remove('open');
  document.getElementById('login-panel').classList.remove('open');
  document.getElementById('overlay').classList.remove('open');
}

/* ═══════════════════════════════════════════════════════════
   FAVOURITES
═══════════════════════════════════════════════════════════ */
function toggleFav(id, btn) {
  if (favorites.includes(id)) {
    favorites = favorites.filter(f => f !== id);
    btn.classList.remove('active');
    btn.innerHTML = '<i class="fa-regular fa-heart"></i>';
    showToast('Removed from favourites');
  } else {
    favorites.push(id);
    btn.classList.add('active');
    btn.innerHTML = '<i class="fa-solid fa-heart"></i>';
    showToast(products.find(x => x.id === id).name + ' saved to favourites!');
  }
  const badge   = document.getElementById('fav-badge');
  badge.style.display = favorites.length ? 'flex' : 'none';
  badge.textContent   = favorites.length;
  const navIcon = document.getElementById('fav-icon');
  if (navIcon) navIcon.className = favorites.length ? 'fa-solid fa-heart' : 'fa-regular fa-heart';
}

/* ═══════════════════════════════════════════════════════════
   SEARCH
═══════════════════════════════════════════════════════════ */
function handleSearch(val) {
  if (val.length < 2) return;
  showPage('products');
  setTimeout(() => {
    const g        = document.getElementById('products-full-grid');
    const q        = val.toLowerCase();
    const filtered = products.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.desc.toLowerCase().includes(q) ||
      p.cat.toLowerCase().includes(q)
    );
    g.innerHTML = filtered.length
      ? filtered.map(productCard).join('')
      : `<div style="grid-column:1/-1;text-align:center;padding:60px;color:var(--brown-mid)">
          <i class="fa-solid fa-magnifying-glass" style="font-size:44px;margin-bottom:14px;display:block;opacity:.25"></i>
          <p>No products found for "<strong>${val}</strong>"</p>
        </div>`;
    initLazyImages();
  }, 60);
}

/* ═══════════════════════════════════════════════════════════
   TOAST
═══════════════════════════════════════════════════════════ */
let toastTimer;
function showToast(msg) {
  document.getElementById('toast-msg').textContent = msg;
  const t = document.getElementById('toast');
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 3200);
}

/* ═══════════════════════════════════════════════════════════
   INIT
═══════════════════════════════════════════════════════════ */
renderBestSellers();
renderCart();
