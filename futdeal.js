// ─── DATA ───────────────────────────────────────────
const products = [
  {
    id: 1, name: 'Camisa Brasil I 24/25', flag: '🇧🇷 Brasil', price: 299.90, old: 349.90, rating: 5, reviews: 1200, label: 'PROMOÇÃO', lbg: '#ef4444', ltxt: '#fff', inStock: true,
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBorFVC2FOMp9WpFCRuGHkohwJMKwpGwZyOOBfRKVQm3ThBuiEIRBfCkGedzi7luZVuJK7cXrUXxSJ7SHz24cKh_iSwOCPvS0FwMwAj1j5rR3Y3M8iySChVPBaPiW4Mor-x0yO2bHepv7OlJQDjyb4jpQNfSTpgBqCmoAxCTicdLEX81fwn47Mn_IU5QicfgpbDlIYu3gjKc-P6D3auGHXPm2tYWaD6T4hv0Qs7rFjK_icgFe_Xs1o9vBc2dddi83zhNa8OlWWD1sWN'
  },
  {
    id: 2, name: 'Camisa Brasil II 24/25', flag: '🇧🇷 Brasil', price: 349.90, old: null, rating: 4.5, reviews: 850, label: null, lbg: '', ltxt: '', inStock: true,
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAlsVeAohr6Uf6wLT0-z3wYlvzDjU1aZFsfA4_UWVe-ojaGDBsTDAfRmmsP9El0TtUagZWts8QvrtAgfnThZx3mCc_qG_1RHC7KUzylFIyTTsE2PD_zabn1lmXUU2WpoMKN6FBI0AjiczUK7Cu8aQ4HpqHTxLT48imN_GnQznEscFbIcwc4eC1Z2J5eXgmc5ERawl2aiFlghOcQPAdFkpeR7F8EVBdied6C-LVSYpXcqxO0xFuguNUj9a5dCBfgvfqxb9bvE96hG8rb'
  },
  {
    id: 3, name: 'Camisa França Home 2024', flag: '🇫🇷 França', price: 319.90, old: 399.90, rating: 4, reviews: 500, label: '-20%', lbg: '#ef4444', ltxt: '#fff', inStock: true,
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDN1uIYLBwR1nIiA0cN50gWmfZkpJ4OEoavw1XGtDYQxTG-b5x4NWmcWtDSwq5x3T--1KG-GVWwExzRa_yc9BcgNHIt2ypE3ESJLG2453vXqK7hfSSthNOQjXooArCjrW5WoUE4zLmWA2njJwW6eQpLI158ony0knl04QOfgKKA36rvyIz1AUqiC4x-rIj29hTVJriRdtfCtnLrwbIMHIqzoT1CWXaeqr5pITOHt7crvZ0Dn-a_2BJEKacOs98DvmK10Juo08L6u4IN'
  },
  {
    id: 4, name: 'Camisa Argentina 3 Estrelas', flag: '🇦🇷 Argentina', price: 379.90, old: null, rating: 5, reviews: 2100, label: 'TOP', lbg: '#FFDF00', ltxt: '#111', inStock: true,
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCH2aqBCpb9J7IL3pPYPzVHs03uDDY2bKZLRQ1qYUSJy3XZxqpf3UU6nanesrN1rH-MBzgMOKgKs07HyL1nBG7nZbIPE1V3bVcXcBdABXNFZM6qM4RJAevPu91HpXKPh3JFXO-idLRJ4jx305aQgVwmsmKeyZ66NW_18Pa3NMq9P190_TfTDZ0QAvmpGE-P8TOYPFRCemR0V6YQru8C5nNOjwXDmeu3DpudQGlzpPoAUTXtSCApywn4BWmRfCoHYRyvFRyQAb4ovX8m'
  },
  {
    id: 5, name: 'Camisa Espanha Home 2024', flag: '🇪🇸 Espanha', price: 329.90, old: null, rating: 4.5, reviews: 670, label: 'NOVO', lbg: '#22c55e', ltxt: '#fff', inStock: true,
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBorFVC2FOMp9WpFCRuGHkohwJMKwpGwZyOOBfRKVQm3ThBuiEIRBfCkGedzi7luZVuJK7cXrUXxSJ7SHz24cKh_iSwOCPvS0FwMwAj1j5rR3Y3M8iySChVPBaPiW4Mor-x0yO2bHepv7OlJQDjyb4jpQNfSTpgBqCmoAxCTicdLEX81fwn47Mn_IU5QicfgpbDlIYu3gjKc-P6D3auGHXPm2tYWaD6T4hv0Qs7rFjK_icgFe_Xs1o9vBc2dddi83zhNa8OlWWD1sWN'
  },
  {
    id: 6, name: 'Camisa Alemanha Home 2024', flag: '🇩🇪 Alemanha', price: 299.90, old: 359.90, rating: 4, reviews: 430, label: '-16%', lbg: '#ef4444', ltxt: '#fff', inStock: true,
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAlsVeAohr6Uf6wLT0-z3wYlvzDjU1aZFsfA4_UWVe-ojaGDBsTDAfRmmsP9El0TtUagZWts8QvrtAgfnThZx3mCc_qG_1RHC7KUzylFIyTTsE2PD_zabn1lmXUU2WpoMKN6FBI0AjiczUK7Cu8aQ4HpqHTxLT48imN_GnQznEscFbIcwc4eC1Z2J5eXgmc5ERawl2aiFlghOcQPAdFkpeR7F8EVBdied6C-LVSYpXcqxO0xFuguNUj9a5dCBfgvfqxb9bvE96hG8rb'
  },
  {
    id: 7, name: 'Camisa Inglaterra Home 2024', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿 Inglaterra', price: 359.90, old: null, rating: 4.5, reviews: 380, label: 'ESGOTADO', lbg: '#6b7280', ltxt: '#fff', inStock: false,
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDN1uIYLBwR1nIiA0cN50gWmfZkpJ4OEoavw1XGtDYQxTG-b5x4NWmcWtDSwq5x3T--1KG-GVWwExzRa_yc9BcgNHIt2ypE3ESJLG2453vXqK7hfSSthNOQjXooArCjrW5WoUE4zLmWA2njJwW6eQpLI158ony0knl04QOfgKKA36rvyIz1AUqiC4x-rIj29hTVJriRdtfCtnLrwbIMHIqzoT1CWXaeqr5pITOHt7crvZ0Dn-a_2BJEKacOs98DvmK10Juo08L6u4IN'
  },
  {
    id: 8, name: 'Camisa Portugal Home 2024', flag: '🇵🇹 Portugal', price: 369.90, old: null, rating: 5, reviews: 910, label: 'ESGOTADO', lbg: '#6b7280', ltxt: '#fff', inStock: false,
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCH2aqBCpb9J7IL3pPYPzVHs03uDDY2bKZLRQ1qYUSJy3XZxqpf3UU6nanesrN1rH-MBzgMOKgKs07HyL1nBG7nZbIPE1V3bVcXcBdABXNFZM6qM4RJAevPu91HpXKPh3JFXO-idLRJ4jx305aQgVwmsmKeyZ66NW_18Pa3NMq9P190_TfTDZ0QAvmpGE-P8TOYPFRCemR0V6YQru8C5nNOjwXDmeu3DpudQGlzpPoAUTXtSCApywn4BWmRfCoHYRyvFRyQAb4ovX8m'
  },
];

const selections = [
  // Hosts
  { name: 'Estados Unidos', img: 'https://flagcdn.com/us.svg' },
  { name: 'México', img: 'https://flagcdn.com/mx.svg' },
  { name: 'Canadá', img: 'https://flagcdn.com/ca.svg' },

  // South America (CONMEBOL - top teams)
  { name: 'Brasil', img: 'https://flagcdn.com/br.svg' },
  { name: 'Argentina', img: 'https://flagcdn.com/ar.svg' },
  { name: 'Uruguai', img: 'https://flagcdn.com/uy.svg' },
  { name: 'Colômbia', img: 'https://flagcdn.com/co.svg' },

  // Europe (UEFA - top teams)
  { name: 'França', img: 'https://flagcdn.com/fr.svg' },
  { name: 'Inglaterra', img: 'https://flagcdn.com/gb-eng.svg' },
  { name: 'Espanha', img: 'https://flagcdn.com/es.svg' },
  { name: 'Alemanha', img: 'https://flagcdn.com/de.svg' },
  { name: 'Portugal', img: 'https://flagcdn.com/pt.svg' },
  { name: 'Itália', img: 'https://flagcdn.com/it.svg' },
  { name: 'Holanda', img: 'https://flagcdn.com/nl.svg' },
  { name: 'Croácia', img: 'https://flagcdn.com/hr.svg' },

  // Africa (CAF - top teams)
  { name: 'Marrocos', img: 'https://flagcdn.com/ma.svg' },
  { name: 'Senegal', img: 'https://flagcdn.com/sn.svg' },

  // Asia (AFC - top teams)
  { name: 'Japão', img: 'https://flagcdn.com/jp.svg' },
  { name: 'Coreia do Sul', img: 'https://flagcdn.com/kr.svg' },
];

// ─── STATE ──────────────────────────────────────────
let cart = [];
let wish = JSON.parse(localStorage.getItem('futdeal_wish') || '[]');
let currentProduct = null, modalQty = 1, selectedSize = '';

// ─── RENDER SELECTIONS ───────────────────────────────
function renderSelections() {
  const wrap = document.getElementById('selectionsWrap');
  wrap.innerHTML = selections.map(s => `
    <div class="sel-item" onclick="document.getElementById('searchInput').value='${s.name}';filterProducts();document.getElementById('produtos').scrollIntoView({behavior:'smooth'})">
      <div class="sel-circle" style="overflow:hidden;padding:0;">
        <img src="${s.img}" alt="${s.name}" loading="lazy" style="width:100%;height:100%;object-fit:cover;">
      </div>
      <span class="sel-name">${s.name}</span>
    </div>`).join('');
}

// ─── RENDER PRODUCTS ────────────────────────────────
function starsHtml(rating) {
  let h = '';
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) h += '<span class="material-icons-round s" style="font-size:14px">star</span>';
    else if (i - rating < 1) h += '<span class="material-icons-round s" style="font-size:14px">star_half</span>';
    else h += '<span class="material-icons-round" style="font-size:14px;color:#e5e7eb">star_border</span>';
  }
  return h;
}
function fmtN(n) { return n > 999 ? (n / 1000).toFixed(1) + 'k' : n; }
function fmtP(n) { return 'R$ ' + n.toFixed(2).replace('.', ','); }

function renderProducts(list) {
  const grid = document.getElementById('productsGrid');
  grid.innerHTML = list.map(p => {
    const loved = wish.includes(p.id);
    return `
    <div class="prod-card" onclick="openModal(${p.id})">
      <div class="prod-img-wrap ${!p.inStock ? 'out-of-stock' : ''}">
        <img src="${p.img}" alt="${p.name}" loading="lazy"/>
        ${p.label ? `<span class="prod-label" style="background:${p.lbg};color:${p.ltxt}">${p.label}</span>` : ''}
        <button class="fav-btn ${loved ? 'loved' : ''}" id="fav-${p.id}" onclick="event.stopPropagation();toggleWish(${p.id})">
          <span class="material-icons-round">${loved ? 'favorite' : 'favorite_border'}</span>
        </button>
        ${!p.inStock ? '<div class="out-of-stock-overlay">Indisponível</div>' : ''}
      </div>
      <div class="prod-body ${!p.inStock ? 'opacity-70' : ''}">
        <p class="prod-flag">${p.flag}</p>
        <div class="prod-stars">${starsHtml(p.rating)}<span class="rc">(${fmtN(p.reviews)})</span></div>
        <p class="prod-title">${p.name}</p>
        <div class="prod-footer">
          <div style="display:flex;flex-direction:column;">
            ${p.old ? `<span class="prod-old">${fmtP(p.old)}</span>` : ''}
            <span class="prod-price">${p.inStock ? fmtP(p.price) : 'ESGOTADO'}</span>
          </div>
          <button class="add-btn ${!p.inStock ? 'disabled-btn' : ''}" onclick="event.stopPropagation();${p.inStock ? `quickAdd(${p.id})` : ''}" title="${p.inStock ? 'Adicionar ao carrinho' : 'Produto Esgotado'}">
            <span class="material-icons-round">${p.inStock ? 'add_shopping_cart' : 'block'}</span>
          </button>
        </div>
      </div>
    </div>`;
  }).join('');
}

// ─── FILTER & SORT ───────────────────────────────────
function filterProducts() {
  const q = document.getElementById('searchInput').value.toLowerCase();
  renderProducts(products.filter(p => p.name.toLowerCase().includes(q) || p.flag.toLowerCase().includes(q)));
}
function sortProducts(v) {
  let list = [...products];
  if (v === 'asc') list.sort((a, b) => a.price - b.price);
  else if (v === 'desc') list.sort((a, b) => b.price - a.price);
  else if (v === 'rating') list.sort((a, b) => b.rating - a.rating);
  renderProducts(list);
}

// ─── DRAWERS ────────────────────────────────────────
function openCart() { document.getElementById('cartDrawer').classList.add('open'); document.getElementById('overlay').classList.add('active'); }
function openWish() { document.getElementById('wishDrawer').classList.add('open'); document.getElementById('overlay').classList.add('active'); renderWishItems(); }
function closeAll() {
  document.querySelectorAll('.drawer').forEach(d => d.classList.remove('open'));
  document.getElementById('modalBg').classList.remove('active');
  document.getElementById('overlay').classList.remove('active');
  closeMobileNav();
}

// ─── MOBILE NAV ──────────────────────────────────────
function openMobileNav() {
  document.getElementById('mobileNav').classList.add('open');
  document.getElementById('overlay').classList.add('active');
}
function closeMobileNav() {
  const nav = document.getElementById('mobileNav');
  if (nav) nav.classList.remove('open');
}

// ─── CART ────────────────────────────────────────────
function quickAdd(id) {
  addToCart(products.find(p => p.id === id), 'M', 1);
  openCart();
}
function addToCart(p, size, qty) {
  const key = p.id + '_' + size;
  const ex = cart.find(c => c.key === key);
  if (ex) ex.qty += qty; else cart.push({ key, id: p.id, name: p.name, price: p.price, img: p.img, size, qty });
  updateCartUI();
}
function updateCartUI() {
  const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
  const count = cart.reduce((s, c) => s + c.qty, 0);
  document.getElementById('cartTotal').textContent = fmtP(total);
  document.getElementById('headerTotal').textContent = fmtP(total);
  const b = document.getElementById('cartBadge');
  b.style.display = count ? 'flex' : 'none';
  b.textContent = count;
  renderCartItems();
}
function renderCartItems() {
  const el = document.getElementById('cartItems');
  if (!cart.length) { el.innerHTML = '<div class="empty-msg">🛒 Seu carrinho está vazio.</div>'; return; }
  el.innerHTML = cart.map(c => `
    <div class="cart-item">
      <img src="${c.img}" alt="${c.name}"/>
      <div class="cart-item-info">
        <h4>${c.name}</h4>
        <p>Tamanho: ${c.size}</p>
        <div class="qty-ctrl">
          <button class="qty-btn" onclick="changeCartQty('${c.key}',-1)">−</button>
          <span class="qty-val">${c.qty}</span>
          <button class="qty-btn" onclick="changeCartQty('${c.key}',1)">+</button>
          <button class="del-btn" onclick="removeItem('${c.key}')"><span class="material-icons-round" style="font-size:18px">delete_outline</span></button>
        </div>
      </div>
      <div class="cart-item-price">${fmtP(c.price * c.qty)}</div>
    </div>`).join('');
}
function changeCartQty(key, d) {
  const item = cart.find(c => c.key === key);
  if (!item) return;
  item.qty += d;
  if (item.qty <= 0) cart = cart.filter(c => c.key !== key);
  updateCartUI();
}
function removeItem(key) { cart = cart.filter(c => c.key !== key); updateCartUI(); }

// ─── WISHLIST ────────────────────────────────────────
function toggleWish(id) {
  wish = wish.includes(id) ? wish.filter(x => x !== id) : [...wish, id];
  localStorage.setItem('futdeal_wish', JSON.stringify(wish));
  const btn = document.getElementById('fav-' + id);
  if (btn) { btn.classList.toggle('loved', wish.includes(id)); btn.querySelector('span').textContent = wish.includes(id) ? 'favorite' : 'favorite_border'; }
  const b = document.getElementById('wishBadge');
  b.style.display = wish.length ? 'flex' : 'none';
  b.textContent = wish.length;
}
function renderWishItems() {
  const el = document.getElementById('wishItems');
  const items = products.filter(p => wish.includes(p.id));
  if (!items.length) { el.innerHTML = '<div class="empty-msg">❤️ Nenhum favorito ainda.</div>'; return; }
  el.innerHTML = items.map(p => `
    <div class="cart-item">
      <img src="${p.img}" alt="${p.name}"/>
      <div class="cart-item-info">
        <h4>${p.name}</h4>
        <p>${p.flag} • ${fmtP(p.price)}</p>
        <button onclick="quickAdd(${p.id});closeAll();setTimeout(openCart,50)"
          style="margin-top:8px;padding:7px 14px;background:#009C3B;color:#fff;border:none;border-radius:8px;cursor:pointer;font-weight:700;font-size:.8rem">
          Adicionar ao Carrinho
        </button>
      </div>
    </div>`).join('');
}

// ─── MODAL ───────────────────────────────────────────
function openModal(id) {
  currentProduct = products.find(p => p.id === id);
  modalQty = 1; selectedSize = '';
  document.getElementById('modalImg').src = currentProduct.img;
  document.getElementById('modalName').textContent = currentProduct.name;
  document.getElementById('modalFlag').textContent = currentProduct.flag;
  document.getElementById('modalPrice').textContent = fmtP(currentProduct.price);
  document.getElementById('modalOld').textContent = currentProduct.old ? fmtP(currentProduct.old) : '';
  document.getElementById('modalQtyVal').textContent = '1';
  document.getElementById('modalStars').innerHTML = starsHtml(currentProduct.rating) +
    `<span style="color:#9ca3af;font-size:.8rem;margin-left:6px">(${fmtN(currentProduct.reviews)} avaliações)</span>`;
  document.getElementById('modalSizes').innerHTML = ['P', 'M', 'G', 'GG', 'XG'].map(s =>
    `<button class="size-btn" onclick="selectSize(this,'${s}')">${s}</button>`).join('');
  document.getElementById('modalBg').classList.add('active');
}
function selectSize(btn, size) {
  document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('sel'));
  btn.classList.add('sel'); selectedSize = size;
}
function changeModalQty(d) {
  modalQty = Math.max(1, modalQty + d);
  document.getElementById('modalQtyVal').textContent = modalQty;
}
function addFromModal() {
  if (!selectedSize) { alert('Por favor, selecione um tamanho!'); return; }
  addToCart(currentProduct, selectedSize, modalQty);
  closeAll(); openCart();
}

// ─── COUNTDOWN ───────────────────────────────────────
function updateCountdown() {
  const target = new Date('2026-06-11T00:00:00');
  const diff = target - new Date();
  if (diff <= 0) return;
  const pad = (n, w = 2) => String(Math.floor(n)).padStart(w, '0');
  document.getElementById('cd-days').textContent = pad(diff / 864e5, 3);
  document.getElementById('cd-hours').textContent = pad((diff % 864e5) / 36e5);
  document.getElementById('cd-mins').textContent = pad((diff % 36e5) / 6e4);
  document.getElementById('cd-secs').textContent = pad((diff % 6e4) / 1000);
}

// ─── INIT ────────────────────────────────────────────
renderSelections();
renderProducts(products);
updateCartUI();
if (wish.length) { const b = document.getElementById('wishBadge'); b.style.display = 'flex'; b.textContent = wish.length; }
updateCountdown();
setInterval(updateCountdown, 1000);

// ─── NAV ACTIVE STATE ──────────────────────────────
document.querySelectorAll('.nav-link, .mobile-nav a').forEach(link => {
  link.addEventListener('click', function(e) {
    if (this.classList.contains('active')) return;
    
    // Ignore se for o logo mobile
    if (this.parentElement && this.parentElement.classList.contains('mobile-nav-logo')) return;

    const container = this.closest('nav') || this.closest('.mobile-nav');
    if (container) {
      container.querySelectorAll('a').forEach(l => l.classList.remove('active'));
      this.classList.add('active');
    }
  });
});
