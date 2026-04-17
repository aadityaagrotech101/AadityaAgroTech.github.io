/* ============================================================
   AADITYA AGRO TECH - Complete Website JavaScript
   ============================================================ */

// ===== STATE =====
const APP = {
  currentUser: null,
  isAdmin: false,
  currentFilter: 'all',
  currentOrderFilter: 'all',
  productImages: [], // temp images during add/edit
  adminSettings: {
    username: 'AadityaAgroTech',
    password: 'Aaditya@123',
    contactPhone: '9209289281',
    contactEmail: 'adityaagrotech2@gmail.com',
    contactAddress: 'Gut No.181, Plot No.8, Gangapur Jahangir, Shendra MIDC, Chh Sambhajinagar – 431007 (MH)'
  },
  paymentSettings: {
    upiId: '',
    upiName: '',
    upiScanner: '',
    codEnabled: true
  }
};

// ===== STORAGE HELPERS =====
function getData(key, def = []) {
  try { const v = localStorage.getItem('aat_' + key); return v ? JSON.parse(v) : def; }
  catch(e) { return def; }
}
function setData(key, val) {
  try {
    localStorage.setItem('aat_' + key, JSON.stringify(val));
    return true;
  } catch(e) {
    if (e.name === 'QuotaExceededError' || e.code === 22) {
      showToast('Storage full! Please remove some images first.', 'error');
    }
    return false;
  }
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  loadSettings();
  checkAuthState();
  renderProducts();
  renderSamples();
  renderGallery();
  initScrollAnimations();
  initNavScroll();
  updateCartBadge();
  loadDefaultSamples();
  loadDefaultProducts();
});

function loadSettings() {
  const saved = getData('adminSettings', null);
  if (saved) APP.adminSettings = saved;
  const pay = getData('paymentSettings', null);
  if (pay) APP.paymentSettings = pay;
}

// ===== DEFAULT DATA =====
function loadDefaultProducts() {
  const existing = getData('products', []);
  if (existing.length > 0) return;

  const defaults = [
    { id: uid(), name: 'Microfert NPK 19:19:19', category: 'microfert', desc: '100% water soluble fertilizer with balanced N, P, K ratio', composition: 'Nitrogen, Phosphorus, Potassium in 19:19:19 ratio', usage: 'Ideal for drip and foliar spray application. Starter grade fertilizer. Suitable for all crops.', dosage: '7-8 kg per acre', packaging: '1 kg, 5 kg, 25 kg', images: [] },
    { id: uid(), name: 'Microfert NPK 12:61:00', category: 'microfert', desc: 'High phosphorus NPK for rooting and early growth', composition: 'Nitrogen 12%, Phosphorus 61%', usage: 'Best for drip and foliar application. Starter grade. Promotes strong root development.', dosage: '7-8 kg per acre', packaging: '1 kg, 5 kg, 25 kg', images: [] },
    { id: uid(), name: 'Microfert NPK 13:40:13', category: 'microfert', desc: 'Balanced NPK for flowering and fruit development', composition: 'Nitrogen 13%, Phosphorus 40%, Potassium 13%', usage: 'Water soluble fertilizer for fruiting stage. Improves fruit quality, weight, color and shelf life.', dosage: '7-8 kg per acre', packaging: '1 kg, 5 kg, 25 kg', images: [] },
    { id: uid(), name: 'Microfert NPK 00:52:34', category: 'microfert', desc: 'MKP - Mono Potassium Phosphate for fruiting crops', composition: 'Mono Potassium Phosphate (MKP) 00:52:34', usage: '100% water soluble. Ideal for fruit bearing crops. Provides potassium and phosphorus to enhance sugar content.', dosage: '7-8 kg per acre', packaging: '1 kg, 5 kg, 25 kg', images: [] },
    { id: uid(), name: 'Microfert NPK 13:00:45', category: 'microfert', desc: 'Potassium Nitrate - keeps crops green at high temperature', composition: 'Potassium Nitrate 13:00:45', usage: 'Keeps crops green in high temperatures. Enhances fruit size, sugar content. Prevents premature fruit drop.', dosage: '7-8 kg per acre', packaging: '1 kg, 5 kg, 25 kg', images: [] },
    { id: uid(), name: 'Microfert NPK 00:00:50', category: 'microfert', desc: 'SOP - Sulphate of Potash for chloride-sensitive crops', composition: 'Sulphate of Potash (SOP) 00:00:50', usage: 'Full cycle potassium source. Free from chloride, sodium and heavy metals. Improves taste and disease resistance.', dosage: '7-8 kg per acre', packaging: '1 kg, 5 kg, 25 kg', images: [] },
    { id: uid(), name: 'Microfert NPK 14:48:00', category: 'microfert', desc: 'MAP - Mono Ammonium Phosphate for new plantations', composition: 'Mono Ammonium Phosphate (MAP) 14:48:00', usage: 'Pure starter fertilizer. Accelerates early growth and root development. Highly soluble in water.', dosage: '7-8 kg per acre', packaging: '1 kg, 2.5 kg, 5 kg, 25 kg', images: [] },
    { id: uid(), name: 'Microfert NPK 17:44:00', category: 'microfert', desc: 'High phosphorus MAP for flowering and early fruiting', composition: 'Mono Ammonium Phosphate (MAP) 17:44:00', usage: 'Completely soluble fertilizer. Supports early flower and fruit formation. Improves crop yield.', dosage: '7-8 kg per acre', packaging: '1 kg, 2.5 kg, 5 kg, 25 kg', images: [] },
    { id: uid(), name: 'Microfert NPK 10:54:10', category: 'microfert', desc: 'High phosphorus NPK for flowering and fruit set', composition: 'Nitrogen 10%, Phosphorus 54%, Potassium 10%', usage: 'Promotes flower formation, fruit set and strong root development. Suitable for all fruiting crops.', dosage: '9-8 kg per acre', packaging: '1 kg, 2.5 kg, 5 kg, 25 kg', images: [] },
    { id: uid(), name: 'Microfert NPK 00:42:47', category: 'microfert', desc: 'MKP variant for fruit quality improvement', composition: 'Mono Potassium Phosphate 00:42:47', usage: 'Enhances fruit quality and sugar content. Suitable for all fruit crops.', dosage: '7-8 kg per acre', packaging: '1 kg, 2.5 kg, 5 kg, 25 kg', images: [] },
    { id: uid(), name: 'Microfert NPK 40:40:20', category: 'microfert', desc: 'High concentration balanced NPK for all crops', composition: 'Nitrogen, Phosphorus, Potassium 40:40:20', usage: 'Starter grade fertilizer for drip and foliar spray. Contains N in ammonical, amide and nitrate forms.', dosage: '7-8 kg per acre', packaging: '1 kg, 2.5 kg, 5 kg, 25 kg', images: [] },
    { id: uid(), name: 'Microfert NPK 20:20:20', category: 'microfert', desc: 'Universal balanced NPK for all growth stages', composition: 'Nitrogen, Phosphorus, Potassium equal ratio 20:20:20', usage: 'Water soluble for drip and foliar application. Suitable for all crops at all growth stages.', dosage: '7-8 kg per acre', packaging: '1 kg, 2.5 kg, 5 kg, 25 kg', images: [] },
    { id: uid(), name: 'Microfert NPK 15:25:15', category: 'microfert', desc: 'Balanced NPK for vegetative and flowering stage', composition: 'Mono Potassium Phosphate 15:25:15 with Potassium 15%', usage: 'Balanced NPK for all stages of plant growth. Suitable for all crops.', dosage: '7-8 kg per acre', packaging: '1 kg, 2.5 kg, 5 kg, 25 kg', images: [] },
    { id: uid(), name: 'Microfert NPK 00:44:44', category: 'microfert', desc: 'High PK for fruit development and quality', composition: 'Phosphorus 44%, Potassium 44%', usage: 'Used at fruiting stage. Enhances fruit quality, color and shelf life. Free from nitrogen.', dosage: '7-8 kg per acre', packaging: '1 kg, 2.5 kg, 5 kg, 25 kg', images: [] },
    { id: uid(), name: 'Microfert Magnesium Sulphate', category: 'microfert', desc: 'Magnesium Sulphate 9.6% for chlorophyll and photosynthesis', composition: 'Magnesium Sulphate 9.6%', usage: 'Prevents pale leaves, improves photosynthesis. Strengthens crops and improves overall growth.', dosage: '25 kg per acre', packaging: '25 kg', images: [] },
    { id: uid(), name: 'Microfert Calcium Nitrate', category: 'microfert', desc: 'Calcium Nitrate (CaNO3) for cell wall strength', composition: 'Calcium Nitrate (CaNo3)', usage: 'Improves fruit quality, shelf life and cell wall strength. Helps prevent blossom end rot.', dosage: '7-8 kg per acre', packaging: '1 kg, 5 kg, 25 kg', images: [] },
    { id: uid(), name: 'Microfert Potassium Schoenite', category: 'microfert', desc: 'Dual sulphate of potassium and magnesium', composition: 'Potassium Schoenite with 22.38% Potassium Oxide and 10% Magnesium Oxide', usage: 'Unique source of potassium for plant nutrition. Promotes healthy root growth. Effective on all soil types.', dosage: '7-8 kg per acre', packaging: 'Standard', images: [] },
    { id: uid(), name: 'Microfert Chelated Mix Combi (G-2)', category: 'aadifert', desc: '100% chelated mix of Fe, Mn, Zn, Cu, Mo, B', composition: 'Zinc Fe 2.5, Mn 1, Zn 3, Cu 1, Mo 0.1, B 0.5', usage: 'Combi Powder provides all micronutrients in 100% chelated form. Improves disease resistance and crop quality.', dosage: '1-2 gram per 1 liter water', packaging: 'Powder form', images: [] },
    { id: uid(), name: 'Microfert Zinc (Zinc 12%)', category: 'aadifert', desc: 'Chelated EDTA Zinc 12% for zinc deficiency', composition: 'Chelated (EDTA) Zinc 12%', usage: 'Corrects zinc deficiency in soil and crops. Promotes chlorophyll and photosynthesis activity.', dosage: '0.5-1 gram per 1 liter water', packaging: 'Standard', images: [] },
    { id: uid(), name: 'Microfert Boron (BO 20%)', category: 'aadifert', desc: 'Di-sodium octaborate tetrahydrate Boron 20%', composition: 'Di-sodium Octa Borate Tetra Hydrate (DioT) Boron 20%', usage: 'Helps in flower and fruit set. Essential for pollen germination and seed formation.', dosage: '0.5-1 gram per 1 liter water', packaging: 'Standard', images: [] },
    { id: uid(), name: 'Microfert Iron (Fe 12%)', category: 'aadifert', desc: 'Ferrous Iron 12% Micronutrient EDTA Chelated', composition: 'Ferrous Iron 12% in Micronutrient Chelated (EDTA) form', usage: 'Corrects iron deficiency. Fills chlorophyll in leaves and promotes photosynthesis.', dosage: '0.5-1 gram per 1 liter water', packaging: 'Standard', images: [] },
    { id: uid(), name: 'Microfert EDDHA Fe 6%', category: 'aadifert', desc: 'EDDHA Fe 6% most effective chelated iron', composition: 'EDDHA Fe 6% Chelated', usage: 'Most effective chelated iron. Stable at pH 4-11. Provides iron at all soil conditions.', dosage: '500 gram per acre drip', packaging: 'Standard', images: [] },
    { id: uid(), name: 'Microfert Calcium (Ca 10%)', category: 'aadifert', desc: 'Calcium 10% EDTA Chelated for calcium deficiency', composition: 'Calcium 10% Chelated (EDTA)', usage: 'Removes calcium deficiency. Secures photosynthesis. Helps flower and fruit formation. Improves production.', dosage: '0.5-1 gram per 1 liter water', packaging: 'Standard', images: [] },
    { id: uid(), name: 'Microfert Magnesium (Mg 6%)', category: 'aadifert', desc: 'Magnesium 6% EDTA Chelated for enzyme activity', composition: 'Magnesium (Mg 6%) Chelated (EDTA)', usage: 'Completes magnesium deficiency. Activates enzyme processes. Improves disease resistance and growth.', dosage: '0.5-1 gram per 1 liter water', packaging: 'Standard', images: [] },
    { id: uid(), name: 'Super Power DF (Aadiorga)', category: 'organic', desc: 'Bio-organic product with Trichoderma and beneficial microbes', composition: 'Organic carbon >20%, Trichoderma, Phytobacteria and beneficial microorganism mixture with humic acid, fulvic acid, quinic acid', usage: 'Improves soil organic carbon. Beneficial microbes promote plant growth. Controls root diseases.', dosage: '100-200 kg per acre', packaging: '1 kg, 2.5 kg, 5 kg, 25 kg', images: [] },
    { id: uid(), name: 'Super Power DF (Liquid Micronutrients)', category: 'other', desc: 'Combi Liquid micronutrients - Fe, Mn, Zn, Cu, Mo, B', composition: 'Fe 2.5, Mn 1, Zn 3, Cu 1, Mo 0.1, B 0.5', usage: 'Provides 6 types of micronutrients. Improves disease resistance and overall crop performance.', dosage: '1-2 ml per 1 liter water', packaging: 'Liquid bottle', images: [] },
    { id: uid(), name: 'Plant Booster DF', category: 'other', desc: 'Combi Liquid micronutrient booster for all crops', composition: 'Fe 2.5, Mn 1, Zn 3, Cu 1, Mo 0.1, B 0.5', usage: 'Adds 6 types of micronutrients to soil. Improves crop disease resistance and nutrient absorption.', dosage: '1-2 ml per 1 liter water', packaging: 'Liquid can', images: [] }
  ];

  setData('products', defaults);
}

function loadDefaultSamples() {
  const existing = getData('fertilizerSamples', []);
  if (existing.length > 0) return;

  const defaults = [
    { id: uid(), name: 'NPK 13:40:13', desc: 'Yellow crystalline powder fertilizer', image: 'nutrients_chart.jpg', isFile: true },
    { id: uid(), name: 'NPK 20:20:20', desc: 'Green powder balanced fertilizer', image: '', isFile: false },
    { id: uid(), name: 'Ferrous Sulphate', desc: 'Green crystalline iron compound', image: '', isFile: false },
    { id: uid(), name: 'Zinc Sulphate', desc: 'White powder zinc fertilizer', image: '', isFile: false },
    { id: uid(), name: 'Potassium Nitrate', desc: 'White crystalline potassium compound', image: '', isFile: false }
  ];
  setData('fertilizerSamples', defaults);
}

// ===== UTILITIES =====
function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }

function showToast(msg, type = 'success') {
  const toast = document.getElementById('toast');
  const icon = document.getElementById('toast-icon');
  const msgEl = document.getElementById('toast-msg');
  toast.className = 'toast ' + type;
  icon.className = type === 'success' ? 'fas fa-check-circle' : type === 'error' ? 'fas fa-times-circle' : 'fas fa-info-circle';
  msgEl.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3500);
}

function openModal(id) {
  document.getElementById(id).classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal(id) {
  document.getElementById(id).classList.remove('active');
  document.body.style.overflow = '';
}

// Close modal on overlay click
document.querySelectorAll('.modal-overlay').forEach(el => {
  el.addEventListener('click', (e) => {
    if (e.target === el) closeModal(el.id);
  });
});

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

// ===== NAVBAR =====
function initNavScroll() {
  window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (window.scrollY > 50) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');

    // Active nav link
    const sections = ['home', 'about', 'products', 'fertilizer-samples', 'nutrients', 'gallery', 'vision', 'team', 'contact'];
    let current = '';
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= 100) current = id;
    });
    document.querySelectorAll('.nav-links a').forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
  });
}

function toggleMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  menu.classList.toggle('open');
}

function closeMobileMenu() {
  document.getElementById('mobile-menu').classList.remove('open');
}

// ===== SCROLL ANIMATIONS =====
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.1 });
  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

// ===== AUTH =====
function checkAuthState() {
  const savedUser = getData('currentUser', null);
  if (savedUser) {
    APP.currentUser = savedUser;
    updateAuthUI();
  }
}

function openLoginModal() {
  if (APP.currentUser) {
    // Show logout option
    if (confirm('You are logged in as ' + APP.currentUser.fullName + '. Do you want to logout?')) {
      doLogout();
    }
    return;
  }
  openModal('login-modal');
}

function openAdminLogin() {
  openModal('admin-login-modal');
}

function switchToRegister() {
  closeModal('login-modal');
  openModal('register-modal');
}

function switchToLogin() {
  closeModal('register-modal');
  openModal('login-modal');
}

function doLogin() {
  const mobile = document.getElementById('login-mobile').value.trim();
  const password = document.getElementById('login-password').value;

  if (!mobile || !password) { showToast('Please fill all fields', 'error'); return; }

  const users = getData('users', []);
  const user = users.find(u => u.mobile === mobile && u.password === password);

  if (!user) { showToast('Invalid mobile or password', 'error'); return; }

  APP.currentUser = user;
  setData('currentUser', user);
  updateAuthUI();
  closeModal('login-modal');
  showToast('Welcome back, ' + user.fullName + '! 🌿', 'success');
}

function doRegister() {
  const name = document.getElementById('reg-name').value.trim();
  const mobile = document.getElementById('reg-mobile').value.trim();
  const dob = document.getElementById('reg-dob').value;
  const district = document.getElementById('reg-district').value.trim();
  const taluka = document.getElementById('reg-taluka').value.trim();
  const village = document.getElementById('reg-village').value.trim();
  const pincode = document.getElementById('reg-pincode').value.trim();
  const address = document.getElementById('reg-address').value.trim();
  const password = document.getElementById('reg-password').value;
  const confirm = document.getElementById('reg-confirm').value;

  if (!name || !mobile || !dob || !district || !taluka || !village || !pincode || !address || !password) {
    showToast('Please fill all required fields', 'error'); return;
  }
  if (mobile.length !== 10 || !/^\d+$/.test(mobile)) {
    showToast('Please enter a valid 10-digit mobile number', 'error'); return;
  }
  if (password !== confirm) {
    showToast('Passwords do not match', 'error'); return;
  }
  if (password.length < 6) {
    showToast('Password must be at least 6 characters', 'error'); return;
  }

  const users = getData('users', []);
  if (users.find(u => u.mobile === mobile)) {
    showToast('This mobile number is already registered', 'error'); return;
  }

  const newUser = { id: uid(), fullName: name, mobile, dob, district, taluka, village, pincode, address, password, registeredAt: new Date().toISOString() };
  users.push(newUser);
  setData('users', users);

  APP.currentUser = newUser;
  setData('currentUser', newUser);
  updateAuthUI();
  closeModal('register-modal');
  showToast('Registration successful! Welcome, ' + name + ' 🎉', 'success');
}

function doAdminLogin() {
  const username = document.getElementById('admin-username').value.trim();
  const password = document.getElementById('admin-password').value;

  if (username === APP.adminSettings.username && password === APP.adminSettings.password) {
    APP.isAdmin = true;
    closeModal('admin-login-modal');
    openAdminPanel();
    document.getElementById('admin-username').value = '';
    document.getElementById('admin-password').value = '';
  } else {
    showToast('Invalid admin credentials', 'error');
  }
}

function doLogout() {
  APP.currentUser = null;
  setData('currentUser', null);
  updateAuthUI();
  showToast('Logged out successfully', 'info');
}

function updateAuthUI() {
  const userDisplay = document.getElementById('user-display');
  const authBtn = document.getElementById('auth-btn');

  if (APP.currentUser) {
    userDisplay.style.display = 'flex';
    userDisplay.innerHTML = '<i class="fas fa-user-circle"></i> ' + APP.currentUser.fullName.split(' ')[0];
    authBtn.innerHTML = '<i class="fas fa-sign-out-alt"></i> Logout';
    authBtn.onclick = doLogout;
  } else {
    userDisplay.style.display = 'none';
    authBtn.innerHTML = '<i class="fas fa-user"></i> Login';
    authBtn.onclick = openLoginModal;
  }
}

// ===== PRODUCTS =====
function renderProducts() {
  const products = getData('products', []);
  const grid = document.getElementById('products-grid');
  const search = document.getElementById('product-search')?.value.toLowerCase() || '';

  let filtered = products.filter(p => {
    const matchFilter = APP.currentFilter === 'all' || p.category === APP.currentFilter;
    const matchSearch = !search || p.name.toLowerCase().includes(search) || p.desc.toLowerCase().includes(search);
    return matchFilter && matchSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = '<div class="no-products"><i class="fas fa-seedling"></i><p>No products found</p></div>';
    return;
  }

  grid.innerHTML = filtered.map(p => {
    const imgSrc = p.images && p.images.length > 0 ? p.images[0] : '';
    return `
    <div class="product-card" data-id="${p.id}">
      <div class="product-img-wrap">
        ${imgSrc ? `<img src="${imgSrc}" alt="${p.name}" loading="lazy">` : `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;flex-direction:column;color:var(--gray-400);font-size:14px;"><i class="fas fa-seedling" style="font-size:40px;margin-bottom:8px;color:var(--green-light);"></i>${p.name.substring(0,20)}</div>`}
      </div>
      <div class="product-info">
        <div class="product-category">${getCatLabel(p.category)}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-desc">${p.desc}</div>
        <div class="product-actions">
          <button class="btn-add-cart" onclick="addToCart('${p.id}')">
            <i class="fas fa-cart-plus"></i> Add to Cart
          </button>
          <button class="btn-view-detail" onclick="viewProductDetail('${p.id}')" title="View Details">
            <i class="fas fa-eye"></i>
          </button>
        </div>
      </div>
    </div>`;
  }).join('');
}

function getCatLabel(cat) {
  const map = { microfert: 'Microfert NPK', aadifert: 'Aadi-Fert', organic: 'Organic', other: 'Specialty' };
  return map[cat] || cat;
}

function setFilter(filter, btn) {
  APP.currentFilter = filter;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderProducts();
}

function filterProducts() { renderProducts(); }

function viewProductDetail(id) {
  const products = getData('products', []);
  const p = products.find(x => x.id === id);
  if (!p) return;

  const imgSrc = p.images && p.images.length > 0 ? p.images[0] : '';
  const packList = p.packaging ? p.packaging.split(',').map(s => `<span class="packaging-tag">${s.trim()}</span>`).join('') : '';

  document.getElementById('product-detail-content').innerHTML = `
    <div class="product-detail-grid">
      <div class="product-detail-img">
        ${imgSrc ? `<img src="${imgSrc}" alt="${p.name}">` : `<div style="text-align:center;color:var(--gray-400);"><i class="fas fa-seedling" style="font-size:64px;color:var(--green-light);margin-bottom:12px;display:block;"></i>${p.name}</div>`}
      </div>
      <div class="product-detail-info">
        <div class="product-detail-badge">${getCatLabel(p.category)}</div>
        <h2>${p.name}</h2>
        ${p.composition ? `<div class="product-detail-section"><h4>Composition (घटक)</h4><p>${p.composition}</p></div>` : ''}
        ${p.usage ? `<div class="product-detail-section"><h4>Usage & Application (उपयोग)</h4><p>${p.usage}</p></div>` : ''}
        ${p.dosage ? `<div class="product-detail-section"><h4>Dosage (प्रमाण)</h4><p>${p.dosage}</p></div>` : ''}
        ${packList ? `<div class="product-detail-section"><h4>Packaging Available</h4><div class="packaging-tags">${packList}</div></div>` : ''}
        <div style="margin-top:20px;display:flex;gap:12px;">
          <button class="btn-primary" onclick="addToCart('${p.id}');closeModal('product-detail-modal');">
            <i class="fas fa-cart-plus"></i> Add to Cart
          </button>
        </div>
      </div>
    </div>
  `;
  openModal('product-detail-modal');
}

// ===== CART =====
function getCart() { return getData('cart', []); }
function saveCart(cart) { setData('cart', cart); }

function addToCart(productId) {
  if (!APP.currentUser) {
    showToast('Please login to add items to cart', 'info');
    openModal('login-modal');
    return;
  }

  const products = getData('products', []);
  const p = products.find(x => x.id === productId);
  if (!p) return;

  const cart = getCart();
  const existing = cart.find(i => i.productId === productId);

  if (existing) {
    existing.qty++;
  } else {
    cart.push({ productId, name: p.name, image: p.images?.[0] || '', qty: 1, packaging: p.packaging || '' });
  }

  saveCart(cart);
  updateCartBadge();
  showToast(p.name + ' added to cart! 🛒', 'success');
}

function removeFromCart(productId) {
  const cart = getCart().filter(i => i.productId !== productId);
  saveCart(cart);
  updateCartBadge();
  renderCartItems();
}

function updateQty(productId, delta) {
  const cart = getCart();
  const item = cart.find(i => i.productId === productId);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveCart(cart);
  updateCartBadge();
  renderCartItems();
}

function updateCartBadge() {
  const cart = getCart();
  const total = cart.reduce((a, i) => a + i.qty, 0);
  const badge = document.getElementById('cart-count');
  if (total > 0) { badge.style.display = 'flex'; badge.textContent = total; }
  else badge.style.display = 'none';
}

function toggleCart() {
  const sidebar = document.getElementById('cart-sidebar');
  const backdrop = document.getElementById('cart-backdrop');
  const isOpen = sidebar.classList.contains('open');
  sidebar.classList.toggle('open');
  backdrop.classList.toggle('active');
  if (!isOpen) renderCartItems();
  document.body.style.overflow = isOpen ? '' : 'hidden';
}

function renderCartItems() {
  const cart = getCart();
  const listEl = document.getElementById('cart-items-list');
  const footerEl = document.getElementById('cart-footer');
  const paySettings = APP.paymentSettings;

  if (cart.length === 0) {
    listEl.innerHTML = `<div class="cart-empty"><i class="fas fa-shopping-cart"></i><p>Your cart is empty</p><p style="font-size:13px;margin-top:8px;">Browse our products and add items</p></div>`;
    footerEl.innerHTML = '';
    return;
  }

  listEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img class="cart-item-img" src="${item.image || ''}" alt="${item.name}" onerror="this.style.display='none'">
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-pack">${item.packaging ? 'Available: ' + item.packaging : ''}</div>
        <div class="cart-qty">
          <button onclick="updateQty('${item.productId}', -1)">−</button>
          <span>${item.qty}</span>
          <button onclick="updateQty('${item.productId}', 1)">+</button>
        </div>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart('${item.productId}')"><i class="fas fa-trash"></i></button>
    </div>
  `).join('');

  footerEl.innerHTML = `
    <p class="cart-footer-note"><i class="fas fa-info-circle"></i> Place order to enquire about availability and delivery</p>
    <button class="btn-checkout" onclick="openCheckout()">
      <i class="fas fa-clipboard-check"></i> Place Order (${cart.length} item${cart.length > 1 ? 's' : ''})
    </button>
    ${paySettings.codEnabled ? '<p style="text-align:center;font-size:12px;color:var(--gray-600);margin-top:10px;"><i class="fas fa-truck"></i> Cash on Delivery available</p>' : ''}
  `;
}

function openCheckout() {
  if (!APP.currentUser) { showToast('Please login to place order', 'info'); return; }
  const cart = getCart();
  if (cart.length === 0) { showToast('Cart is empty', 'error'); return; }

  const paySettings = APP.paymentSettings;
  const user = APP.currentUser;

  let paymentOptions = '';
  if (paySettings.upiId) {
    paymentOptions += `<label class="payment-method"><input type="radio" name="payment" value="upi"> <i class="fas fa-mobile-alt" style="color:var(--green-mid)"></i> UPI — ${paySettings.upiId}</label>`;
  }
  if (paySettings.upiScanner) {
    paymentOptions += `<label class="payment-method"><input type="radio" name="payment" value="scanner"> <i class="fas fa-qrcode" style="color:var(--orange)"></i> QR Code Scanner</label>`;
  }
  if (paySettings.codEnabled) {
    paymentOptions += `<label class="payment-method selected"><input type="radio" name="payment" value="cod" checked> <i class="fas fa-money-bill" style="color:var(--green-mid)"></i> Cash on Delivery</label>`;
  }

  document.getElementById('checkout-content').innerHTML = `
    <div class="checkout-summary">
      <h4 style="margin-bottom:10px;">Order Items (${cart.length})</h4>
      ${cart.map(i => `<div class="checkout-item"><span>${i.name} x${i.qty}</span><span style="color:var(--green-mid)">Qty: ${i.qty}</span></div>`).join('')}
    </div>
    <div class="checkout-address">
      <h4>Delivery Address</h4>
      <p style="font-size:13px;color:var(--gray-600);padding:10px;background:var(--gray-100);border-radius:8px;line-height:1.6;">
        ${user.fullName}<br>
        ${user.address}, ${user.village}<br>
        ${user.taluka}, ${user.district} – ${user.pincode}<br>
        📞 ${user.mobile}
      </p>
    </div>
    ${paymentOptions ? `
    <div style="margin-top:16px;">
      <h4 style="margin-bottom:10px;">Select Payment Method</h4>
      <div class="payment-methods">${paymentOptions}</div>
    </div>` : '<p style="margin-top:12px;font-size:13px;color:var(--gray-600);">Payment method will be confirmed upon order acceptance.</p>'}
    ${paySettings.upiScanner ? `<div style="text-align:center;margin-top:12px;"><img src="${paySettings.upiScanner}" class="upi-scanner-preview" alt="QR Code"></div>` : ''}
    <button class="btn-submit" style="margin-top:20px;" onclick="confirmOrder()">
      <i class="fas fa-check-circle"></i> Confirm Order
    </button>
  `;

  openModal('checkout-modal');

  // Make payment methods clickable
  setTimeout(() => {
    document.querySelectorAll('.payment-method').forEach(el => {
      el.addEventListener('click', () => {
        document.querySelectorAll('.payment-method').forEach(x => x.classList.remove('selected'));
        el.classList.add('selected');
      });
    });
  }, 100);
}

function confirmOrder() {
  const cart = getCart();
  const user = APP.currentUser;
  const payInput = document.querySelector('input[name="payment"]:checked');
  const payMethod = payInput ? payInput.value : 'cod';

  const order = {
    id: 'ORD-' + uid().toUpperCase().slice(0, 8),
    userId: user.id,
    userName: user.fullName,
    userMobile: user.mobile,
    userAddress: `${user.address}, ${user.village}, ${user.taluka}, ${user.district} – ${user.pincode}`,
    items: cart,
    paymentMethod: payMethod,
    status: 'pending',
    createdAt: new Date().toISOString()
  };

  const orders = getData('orders', []);
  orders.unshift(order);
  setData('orders', orders);

  saveCart([]);
  updateCartBadge();
  closeModal('checkout-modal');
  toggleCart();

  showToast('Order placed successfully! 🎉 Order ID: ' + order.id, 'success');
}

// ===== FERTILIZER SAMPLES =====
function renderSamples() {
  const samples = getData('fertilizerSamples', []);
  const grid = document.getElementById('samples-grid');
  if (!grid) return;

  if (samples.length === 0) {
    grid.innerHTML = '<p style="text-align:center;color:var(--gray-400);padding:40px;">No samples added yet</p>';
    return;
  }

  grid.innerHTML = samples.map(s => `
    <div class="sample-card">
      <div class="sample-img">
        ${s.image ? `<img src="${s.image}" alt="${s.name}" loading="lazy">` : `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:32px;">🧪</div>`}
      </div>
      <div class="sample-info">
        <h4>${s.name}</h4>
        <p>${s.desc || ''}</p>
      </div>
    </div>
  `).join('');
}

// ===== GALLERY =====
function renderGallery() {
  const gallery = getData('gallery', []);
  const grid = document.getElementById('gallery-grid');
  if (!grid) return;

  if (gallery.length === 0) {
    grid.innerHTML = '<p style="text-align:center;color:var(--gray-400);padding:60px;grid-column:1/-1;">Gallery images will appear here. Admin can upload images.</p>';
    return;
  }

  grid.innerHTML = gallery.map((g, i) => `
    <div class="gallery-item" onclick="openLightbox('${g.image}', '${(g.caption || '').replace(/'/g, '')}')">
      <img src="${g.image}" alt="${g.caption || 'Gallery'}" loading="lazy">
      <div class="gallery-overlay">
        <div class="gallery-caption">${g.caption || ''}</div>
      </div>
    </div>
  `).join('');
}

// ===== LIGHTBOX =====
function openLightbox(src, caption) {
  document.getElementById('lightbox-img').src = src;
  document.getElementById('lightbox-caption').textContent = caption || '';
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

document.getElementById('lightbox')?.addEventListener('click', (e) => {
  if (e.target === document.getElementById('lightbox')) closeLightbox();
});

// ===== IMAGE COMPRESSION HELPERS =====
// Compress & resize image to white-background JPEG before storing
function compressImage(dataUrl, maxWidth = 600, quality = 0.78) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      let w = img.width, h = img.height;
      if (w > maxWidth) { h = Math.round(h * maxWidth / w); w = maxWidth; }
      const canvas = document.createElement('canvas');
      canvas.width = w; canvas.height = h;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, w, h);
      ctx.drawImage(img, 0, 0, w, h);
      resolve(canvas.toDataURL('image/jpeg', quality));
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
}

function readFile(file) {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = e => resolve(e.target.result);
    r.onerror = () => reject(new Error('Read failed'));
    r.readAsDataURL(file);
  });
}

async function readAndCompress(file) {
  const raw = await readFile(file);
  return await compressImage(raw);
}

// ===== IMAGE HANDLING =====
function triggerImageUpload(inputId) {
  document.getElementById(inputId).click();
}

function refreshProductPreview() {
  const preview = document.getElementById('p-preview');
  if (!preview) return;
  preview.innerHTML = APP.productImages.map((img, i) =>
    `<div class="image-preview-item">
       <img src="${img}">
       <button class="image-preview-remove" onclick="removeProductImg(${i})">×</button>
     </div>`
  ).join('');
}

async function handleImageUpload(input, previewId) {
  const files = Array.from(input.files);
  if (!files.length) return;
  const preview = document.getElementById(previewId);
  preview.innerHTML = '<p style="font-size:13px;color:var(--gray-600);padding:8px 0;">⏳ Compressing images, please wait...</p>';
  APP.productImages = [];

  try {
    const results = await Promise.all(files.map(f => readAndCompress(f)));
    APP.productImages = results;
    refreshProductPreview();
    showToast(results.length + ' image(s) ready ✅', 'success');
  } catch(e) {
    preview.innerHTML = '';
    showToast('Image upload failed. Try a smaller image.', 'error');
  }
}

function removeProductImg(idx) {
  APP.productImages.splice(idx, 1);
  refreshProductPreview();
}

async function handleSingleImage(input, previewId, hiddenId) {
  const file = input.files[0];
  if (!file) return;
  const preview = document.getElementById(previewId);
  preview.innerHTML = '<p style="font-size:13px;color:var(--gray-600);padding:8px 0;">⏳ Processing...</p>';

  try {
    const compressed = await readAndCompress(file);
    document.getElementById(hiddenId).value = compressed;
    preview.innerHTML = `<div class="image-preview-item"><img src="${compressed}"></div>`;
    showToast('Image ready ✅', 'success');
  } catch(e) {
    preview.innerHTML = '';
    showToast('Image upload failed. Try a smaller image.', 'error');
  }
}

async function handleGalleryUpload(input) {
  const files = Array.from(input.files);
  if (!files.length) return;
  const preview = document.getElementById('g-preview');
  preview.innerHTML = '<p style="font-size:13px;color:var(--gray-600);padding:8px 0;">⏳ Compressing images, please wait...</p>';
  window.galleryUploadImages = [];

  try {
    const results = await Promise.all(files.map(f => readAndCompress(f)));
    window.galleryUploadImages = results;
    preview.innerHTML = results.map(img =>
      `<div class="image-preview-item"><img src="${img}"></div>`
    ).join('');
    showToast(results.length + ' image(s) ready ✅', 'success');
  } catch(e) {
    preview.innerHTML = '';
    showToast('Upload failed. Try smaller images.', 'error');
  }
}

// ===== FEEDBACK =====
function sendFeedback() {
  const name = document.getElementById('fb-name').value.trim();
  const phone = document.getElementById('fb-phone').value.trim();
  const msg = document.getElementById('fb-msg').value.trim();

  if (!name || !phone || !msg) { showToast('Please fill required fields', 'error'); return; }

  const phone_num = document.getElementById('contact-phone')?.textContent || '9209289281';
  const email = document.getElementById('contact-email')?.textContent || 'adityaagrotech2@gmail.com';

  const subject = document.getElementById('fb-subject').value || 'Website Enquiry';
  const emailMsg = document.getElementById('fb-email').value || '';

  // WhatsApp send
  const waMsg = `Hello Aaditya Agro Tech,%0AName: ${name}%0APhone: ${phone}%0ASubject: ${subject}%0AMessage: ${msg}`;
  const waUrl = `https://wa.me/91${phone_num.replace(/\D/g, '')}?text=${waMsg}`;

  window.open(waUrl, '_blank');
  showToast('Message sent via WhatsApp! 💬', 'success');

  // Clear form
  ['fb-name','fb-phone','fb-email','fb-subject','fb-msg'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
}

// ===== ADMIN PANEL =====
function openAdminPanel() {
  document.getElementById('admin-panel').classList.add('open');
  document.body.style.overflow = 'hidden';
  renderAdminDashboard();
  renderAdminProducts();
  renderAdminOrders();
  renderAdminUsers();
  renderAdminGallery();
  renderAdminSamples();
  loadPaymentSettings();
  loadContactSettings();
}

function closeAdminPanel() {
  document.getElementById('admin-panel').classList.remove('open');
  APP.isAdmin = false;
  document.body.style.overflow = '';
}

function showAdminPage(page) {
  document.querySelectorAll('.admin-page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.admin-nav-item').forEach(n => n.classList.remove('active'));
  document.getElementById('page-' + page)?.classList.add('active');
  event.target.closest('.admin-nav-item')?.classList.add('active');
}

// Dashboard
function renderAdminDashboard() {
  const products = getData('products', []);
  const orders = getData('orders', []);
  const users = getData('users', []);
  const pending = orders.filter(o => o.status === 'pending').length;

  document.getElementById('dashboard-stats').innerHTML = `
    <div class="stat-card">
      <div class="stat-card-icon green"><i class="fas fa-seedling"></i></div>
      <div class="stat-card-num">${products.length}</div>
      <div class="stat-card-label">Total Products</div>
    </div>
    <div class="stat-card">
      <div class="stat-card-icon orange"><i class="fas fa-clipboard-list"></i></div>
      <div class="stat-card-num">${orders.length}</div>
      <div class="stat-card-label">Total Orders</div>
    </div>
    <div class="stat-card">
      <div class="stat-card-icon blue"><i class="fas fa-users"></i></div>
      <div class="stat-card-num">${users.length}</div>
      <div class="stat-card-label">Registered Users</div>
    </div>
    <div class="stat-card">
      <div class="stat-card-icon purple"><i class="fas fa-clock"></i></div>
      <div class="stat-card-num">${pending}</div>
      <div class="stat-card-label">Pending Orders</div>
    </div>
  `;

  // Recent orders
  const recentOrders = orders.slice(0, 5);
  document.getElementById('recent-orders-table').innerHTML = recentOrders.length ? `
    <table class="admin-table">
      <thead><tr><th>Order ID</th><th>Customer</th><th>Status</th></tr></thead>
      <tbody>${recentOrders.map(o => `
        <tr>
          <td>${o.id}</td>
          <td>${o.userName}</td>
          <td><span class="status-badge ${o.status}">${o.status}</span></td>
        </tr>`).join('')}
      </tbody>
    </table>` : '<p style="padding:20px;color:var(--gray-400);text-align:center;">No orders yet</p>';

  // Recent users
  const recentUsers = users.slice(-5).reverse();
  document.getElementById('recent-users-table').innerHTML = recentUsers.length ? `
    <table class="admin-table">
      <thead><tr><th>Name</th><th>Mobile</th><th>Village</th></tr></thead>
      <tbody>${recentUsers.map(u => `
        <tr>
          <td>${u.fullName}</td>
          <td>${u.mobile}</td>
          <td>${u.village}</td>
        </tr>`).join('')}
      </tbody>
    </table>` : '<p style="padding:20px;color:var(--gray-400);text-align:center;">No users yet</p>';
}

// Admin Products
function renderAdminProducts() {
  const products = getData('products', []);
  const tbody = document.getElementById('admin-products-table');
  if (!tbody) return;

  tbody.innerHTML = products.map(p => `
    <tr>
      <td>${p.images?.[0] ? `<img src="${p.images[0]}" alt="${p.name}">` : '<i class="fas fa-seedling" style="font-size:24px;color:var(--green-light);"></i>'}</td>
      <td><strong>${p.name}</strong></td>
      <td>${getCatLabel(p.category)}</td>
      <td>${p.dosage || '-'}</td>
      <td>${p.packaging || '-'}</td>
      <td>
        <div class="admin-table-actions">
          <button class="btn-table edit" onclick="editProduct('${p.id}')"><i class="fas fa-edit"></i> Edit</button>
          <button class="btn-table delete" onclick="deleteProduct('${p.id}')"><i class="fas fa-trash"></i> Delete</button>
        </div>
      </td>
    </tr>
  `).join('');
}

function openAddProduct() {
  document.getElementById('product-modal-title').textContent = 'Add New Product';
  document.getElementById('p-name').value = '';
  document.getElementById('p-category').value = 'microfert';
  document.getElementById('p-desc').value = '';
  document.getElementById('p-composition').value = '';
  document.getElementById('p-usage').value = '';
  document.getElementById('p-dosage').value = '';
  document.getElementById('p-packaging').value = '';
  document.getElementById('p-preview').innerHTML = '';
  document.getElementById('p-edit-id').value = '';
  APP.productImages = [];
  openModal('admin-product-modal');
}

function editProduct(id) {
  const products = getData('products', []);
  const p = products.find(x => x.id === id);
  if (!p) return;

  document.getElementById('product-modal-title').textContent = 'Edit Product';
  document.getElementById('p-name').value = p.name;
  document.getElementById('p-category').value = p.category;
  document.getElementById('p-desc').value = p.desc;
  document.getElementById('p-composition').value = p.composition || '';
  document.getElementById('p-usage').value = p.usage || '';
  document.getElementById('p-dosage').value = p.dosage || '';
  document.getElementById('p-packaging').value = p.packaging || '';
  document.getElementById('p-edit-id').value = p.id;
  APP.productImages = p.images ? [...p.images] : [];

  const preview = document.getElementById('p-preview');
  preview.innerHTML = APP.productImages.map((img, i) =>
    `<div class="image-preview-item"><img src="${img}"><button class="image-preview-remove" onclick="removeProductImg(${i}, this.parentElement)">×</button></div>`
  ).join('');

  openModal('admin-product-modal');
}

function saveProduct() {
  const name = document.getElementById('p-name').value.trim();
  const category = document.getElementById('p-category').value;
  const desc = document.getElementById('p-desc').value.trim();
  const editId = document.getElementById('p-edit-id').value;

  if (!name || !desc) { showToast('Please fill required fields (Name & Description)', 'error'); return; }

  const products = getData('products', []);
  const productData = {
    name,
    category,
    desc,
    composition: document.getElementById('p-composition').value.trim(),
    usage: document.getElementById('p-usage').value.trim(),
    dosage: document.getElementById('p-dosage').value.trim(),
    packaging: document.getElementById('p-packaging').value.trim(),
    images: APP.productImages.length > 0 ? [...APP.productImages] : []
  };

  if (editId) {
    const idx = products.findIndex(x => x.id === editId);
    if (idx !== -1) products[idx] = { ...products[idx], ...productData };
    showToast('Product updated successfully! ✅', 'success');
  } else {
    products.push({ id: uid(), ...productData });
    showToast('Product added successfully! ✅', 'success');
  }

  const saved = setData('products', products);
  if (!saved) return; // storage failed — toast already shown

  closeModal('admin-product-modal');
  APP.productImages = [];

  // Re-render everywhere
  renderAdminProducts();
  renderProducts();
  renderAdminDashboard();
}

function deleteProduct(id) {
  if (!confirm('Are you sure you want to delete this product?')) return;
  const products = getData('products', []).filter(p => p.id !== id);
  setData('products', products);
  renderAdminProducts();
  renderProducts();
  renderAdminDashboard();
  showToast('Product deleted', 'info');
}

// Admin Orders
function renderAdminOrders(filter) {
  const allOrders = getData('orders', []);
  const activeFilter = filter || APP.currentOrderFilter;
  const orders = activeFilter === 'all' ? allOrders : allOrders.filter(o => o.status === activeFilter);

  const tbody = document.getElementById('admin-orders-table');
  if (!tbody) return;

  tbody.innerHTML = orders.length === 0 ? '<tr><td colspan="7" style="text-align:center;padding:40px;color:var(--gray-400);">No orders found</td></tr>' :
    orders.map(o => `
    <tr>
      <td><strong>${o.id}</strong></td>
      <td>${o.userName}<br><small style="color:var(--gray-600)">${o.userMobile}</small></td>
      <td>${o.items.map(i => i.name + ' x' + i.qty).join(', ').substring(0, 60)}...</td>
      <td>${o.paymentMethod?.toUpperCase() || 'N/A'}</td>
      <td>${new Date(o.createdAt).toLocaleDateString('en-IN')}</td>
      <td><span class="status-badge ${o.status}">${o.status}</span></td>
      <td>
        <select class="status-select" onchange="updateOrderStatus('${o.id}', this.value)">
          <option value="pending" ${o.status==='pending'?'selected':''}>Pending</option>
          <option value="accepted" ${o.status==='accepted'?'selected':''}>Accepted</option>
          <option value="delivered" ${o.status==='delivered'?'selected':''}>Delivered</option>
          <option value="cancelled" ${o.status==='cancelled'?'selected':''}>Cancelled</option>
        </select>
      </td>
    </tr>
  `).join('');
}

function filterOrders(filter, btn) {
  APP.currentOrderFilter = filter;
  document.querySelectorAll('.admin-tab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderAdminOrders(filter);
}

function updateOrderStatus(orderId, status) {
  const orders = getData('orders', []);
  const order = orders.find(o => o.id === orderId);
  if (order) {
    order.status = status;
    setData('orders', orders);
    renderAdminOrders();
    renderAdminDashboard();
    showToast('Order ' + orderId + ' status updated to ' + status, 'success');
  }
}

// Admin Users
function renderAdminUsers() {
  const users = getData('users', []);
  const tbody = document.getElementById('admin-users-table');
  if (!tbody) return;

  tbody.innerHTML = users.length === 0 ? '<tr><td colspan="7" style="text-align:center;padding:40px;color:var(--gray-400);">No users registered yet</td></tr>' :
    users.reverse().map(u => `
    <tr>
      <td><strong>${u.fullName}</strong></td>
      <td>${u.mobile}</td>
      <td>${u.dob || '-'}</td>
      <td>${u.village}</td>
      <td>${u.district}</td>
      <td>${u.pincode}</td>
      <td>${new Date(u.registeredAt).toLocaleDateString('en-IN')}</td>
    </tr>
  `).join('');
}

// Admin Gallery
function renderAdminGallery() {
  const gallery = getData('gallery', []);
  const grid = document.getElementById('admin-gallery-grid');
  if (!grid) return;

  grid.innerHTML = gallery.length === 0 ? '<p style="color:var(--gray-400);">No gallery images added yet</p>' :
    gallery.map(g => `
    <div class="gallery-admin-item">
      <img src="${g.image}" alt="${g.caption || ''}">
      <div class="gallery-admin-overlay">
        <button class="btn-table delete" onclick="deleteGalleryItem('${g.id}')"><i class="fas fa-trash"></i></button>
      </div>
      <div class="gallery-caption-tag">${g.caption || 'No caption'}</div>
    </div>
  `).join('');
}

function openAddGallery() {
  document.getElementById('g-caption').value = '';
  document.getElementById('g-preview').innerHTML = '';
  window.galleryUploadImages = [];
  openModal('admin-gallery-modal');
}

function saveGalleryImages() {
  const imgs = window.galleryUploadImages || [];
  if (imgs.length === 0) { showToast('Please select at least one image first', 'error'); return; }

  const caption = document.getElementById('g-caption').value.trim();
  const gallery = getData('gallery', []);

  imgs.forEach(img => {
    gallery.push({ id: uid(), image: img, caption, addedAt: new Date().toISOString() });
  });

  const saved = setData('gallery', gallery);
  if (!saved) return;

  closeModal('admin-gallery-modal');
  window.galleryUploadImages = [];
  renderAdminGallery();
  renderGallery(); // <-- updates front page immediately
  showToast(imgs.length + ' image(s) added to gallery! ✅', 'success');
}

function deleteGalleryItem(id) {
  if (!confirm('Delete this gallery image?')) return;
  const gallery = getData('gallery', []).filter(g => g.id !== id);
  setData('gallery', gallery);
  renderAdminGallery();
  renderGallery();
  showToast('Gallery image deleted', 'info');
}

// Admin Samples
function renderAdminSamples() {
  const samples = getData('fertilizerSamples', []);
  const grid = document.getElementById('admin-samples-grid');
  if (!grid) return;

  grid.innerHTML = samples.length === 0 ? '<p style="color:var(--gray-400);">No samples added yet</p>' :
    samples.map(s => `
    <div class="gallery-admin-item">
      ${s.image ? `<img src="${s.image}" alt="${s.name}">` : `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:32px;background:var(--gray-100);">🧪</div>`}
      <div class="gallery-admin-overlay">
        <button class="btn-table edit" onclick="editSampleItem('${s.id}')"><i class="fas fa-edit"></i></button>
        <button class="btn-table delete" onclick="deleteSample('${s.id}')"><i class="fas fa-trash"></i></button>
      </div>
      <div class="gallery-caption-tag">${s.name}</div>
    </div>
  `).join('');
}

function openAddSample() {
  document.getElementById('s-name').value = '';
  document.getElementById('s-desc').value = '';
  document.getElementById('s-preview').innerHTML = '';
  document.getElementById('s-img-data').value = '';
  document.getElementById('s-edit-id').value = '';
  openModal('admin-sample-modal');
}

function editSampleItem(id) {
  const samples = getData('fertilizerSamples', []);
  const s = samples.find(x => x.id === id);
  if (!s) return;

  document.getElementById('s-name').value = s.name;
  document.getElementById('s-desc').value = s.desc || '';
  document.getElementById('s-img-data').value = s.image || '';
  document.getElementById('s-edit-id').value = s.id;
  document.getElementById('s-preview').innerHTML = s.image ? `<div class="image-preview-item"><img src="${s.image}"></div>` : '';
  openModal('admin-sample-modal');
}

function saveSample() {
  const name = document.getElementById('s-name').value.trim();
  const desc = document.getElementById('s-desc').value.trim();
  const image = document.getElementById('s-img-data').value;
  const editId = document.getElementById('s-edit-id').value;

  if (!name) { showToast('Please enter sample name', 'error'); return; }

  const samples = getData('fertilizerSamples', []);
  const sampleData = { name, desc, image, updatedAt: new Date().toISOString() };

  if (editId) {
    const idx = samples.findIndex(x => x.id === editId);
    if (idx !== -1) samples[idx] = { ...samples[idx], ...sampleData };
    showToast('Sample updated! ✅', 'success');
  } else {
    samples.push({ id: uid(), ...sampleData, addedAt: new Date().toISOString() });
    showToast('Sample added! ✅', 'success');
  }

  const saved = setData('fertilizerSamples', samples);
  if (!saved) return;

  closeModal('admin-sample-modal');
  renderAdminSamples();
  renderSamples(); // <-- updates front page immediately
}

function deleteSample(id) {
  if (!confirm('Delete this sample?')) return;
  const samples = getData('fertilizerSamples', []).filter(s => s.id !== id);
  setData('fertilizerSamples', samples);
  renderAdminSamples();
  renderSamples();
  showToast('Sample deleted', 'info');
}

// Payment Settings
function loadPaymentSettings() {
  const p = APP.paymentSettings;
  document.getElementById('upi-id').value = p.upiId || '';
  document.getElementById('upi-name').value = p.upiName || '';
  document.getElementById('cod-enabled').checked = p.codEnabled !== false;
  document.getElementById('scanner-data').value = p.upiScanner || '';
  if (p.upiScanner) {
    document.getElementById('scanner-preview').innerHTML = `<div class="image-preview-item"><img src="${p.upiScanner}"></div>`;
  }
}

function savePaymentSettings() {
  const settings = {
    upiId: document.getElementById('upi-id').value.trim(),
    upiName: document.getElementById('upi-name').value.trim(),
    codEnabled: document.getElementById('cod-enabled').checked,
    upiScanner: document.getElementById('scanner-data').value
  };
  APP.paymentSettings = settings;
  setData('paymentSettings', settings);
  showToast('Payment settings saved!', 'success');
}

// Contact Settings
function loadContactSettings() {
  const s = APP.adminSettings;
  document.getElementById('set-phone').value = s.contactPhone || '';
  document.getElementById('set-email').value = s.contactEmail || '';
  document.getElementById('set-address').value = s.contactAddress || '';
}

function updateContactInfo() {
  const phone = document.getElementById('set-phone').value.trim();
  const email = document.getElementById('set-email').value.trim();
  const address = document.getElementById('set-address').value.trim();

  APP.adminSettings.contactPhone = phone;
  APP.adminSettings.contactEmail = email;
  APP.adminSettings.contactAddress = address;
  setData('adminSettings', APP.adminSettings);

  // Update visible contact info
  const phEl = document.getElementById('contact-phone');
  const emEl = document.getElementById('contact-email');
  if (phEl) phEl.textContent = phone;
  if (emEl) emEl.textContent = email;

  showToast('Contact info updated!', 'success');
}

function updateAdminCredentials() {
  const newUsername = document.getElementById('new-username').value.trim();
  const currPass = document.getElementById('curr-password').value;
  const newPass = document.getElementById('new-password').value;
  const confirmPass = document.getElementById('confirm-new-password').value;

  if (currPass !== APP.adminSettings.password) {
    showToast('Current password is incorrect', 'error'); return;
  }
  if (newPass && newPass !== confirmPass) {
    showToast('New passwords do not match', 'error'); return;
  }

  if (newUsername) APP.adminSettings.username = newUsername;
  if (newPass) APP.adminSettings.password = newPass;

  setData('adminSettings', APP.adminSettings);
  showToast('Credentials updated successfully!', 'success');

  document.getElementById('new-username').value = '';
  document.getElementById('curr-password').value = '';
  document.getElementById('new-password').value = '';
  document.getElementById('confirm-new-password').value = '';
}

// ===== KEYBOARD SHORTCUTS =====
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.active').forEach(m => m.classList.remove('active'));
    document.getElementById('cart-sidebar')?.classList.remove('open');
    document.getElementById('cart-backdrop')?.classList.remove('active');
    closeLightbox();
    document.body.style.overflow = '';
  }
});

// ===== ENTER KEY FOR LOGIN =====
document.getElementById('login-password')?.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') doLogin();
});

document.getElementById('admin-password')?.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') doAdminLogin();
});
