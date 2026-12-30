// --- 1. CATÁLOGO DE PRODUCTOS ---
const products = [
  {
    id: 1,
    name: "Teclado Mecánico RGB 75%",
    category: "perifericos",
    price: 1499.00,
    badge: "Más vendido",
    description: "Switches táctiles lubricados de fábrica, estructura de aluminio y retroiluminación personalizable.",
    specs: "Conexión Tri-Mode (Bluetooth 5.0, 2.4GHz, USB-C), batería de 4000mAh, keycaps PBT.",
    image: "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    name: "Ratón Inalámbrico Pro 58g",
    category: "perifericos",
    price: 1150.00,
    badge: "Ultra ligero",
    description: "Sensor óptico de 26,000 DPI, baja latencia inalámbrica y batería de hasta 70 horas.",
    specs: "Switches ópticos en clics principales, tasa de sondeo de 1000Hz nativa, diseño ergonómico simétrico.",
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    name: "Audífonos Estudio & Gaming",
    category: "audio",
    price: 1890.00,
    badge: "Nuevo",
    description: "Drivers de neodimio de 50mm, almohadillas de espuma viscoelástica y sonido espacial envolvente.",
    specs: "Micrófono omnidireccional desmontable con cancelación de ruido pasiva, impedancia de 32 Ohms.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 4,
    name: "Micrófono Condensador Studio",
    category: "audio",
    price: 1320.00,
    badge: "Streaming",
    description: "Patrón cardioide de alta claridad con filtro antipop integrado y control de ganancia físico.",
    specs: "Resolución de grabación 24-bit/96kHz, conexión USB Plug & Play directa sin drivers adicionales.",
    image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 5,
    name: "Deskmat Topográfico XXL",
    category: "accesorios",
    price: 420.00,
    badge: null,
    description: "Superficie microtexturizada de control (900x400mm) con bordes cosidos antidesgaste.",
    specs: "Base de caucho natural adherente antideslizante, resistente a salpicaduras de líquidos.",
    image: "https://images.unsplash.com/photo-1616763355548-1b606f439f86?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 6,
    name: "Lámpara Barra para Monitor",
    category: "accesorios",
    price: 780.00,
    badge: "Ergonomía",
    description: "Iluminación asimétrica sin reflejos en pantalla con ajuste táctil de temperatura de color.",
    specs: "Alimentación USB tipo C, control remoto inalámbrico incluido, 3 modos de luz ambiental.",
    image: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=600&q=80"
},
{
    id: 7,
    name: "Luces neon RGB",
    category: "accesorios",
    price: 400.00,
    badge: null,
    description: "Iluminación LED diseñadas para simular el aspecto continuo",
    specs: "LED RGB (Rojo, Verde y Azul), capaz de generar una amplia gama de colores, tonos sólidos y efectos dinámicos (cambio de color, parpadeo, desvanecimiento o modo musical)",
    image: "https://m.media-amazon.com/images/I/71Eqf87E1bL._AC_UF894,1000_QL80_.jpg"
  }
];


// --- 2. ESTADO GLOBAL ---
let cart = JSON.parse(localStorage.getItem('pixelmarket_cart')) || [];
let currentCategory = 'all';
let currentSearch = '';
let currentMaxPrice = 2000;
let currentSort = 'default';
let appliedDiscount = 0; // Porcentaje de descuento (ej. 0.10 para 10%)
let appliedCouponCode = '';

// --- 3. REFERENCIAS AL DOM ---
const productsContainer = document.getElementById('products-container');
const searchInput = document.getElementById('search-input');
const priceRange = document.getElementById('price-range');
const priceOutput = document.getElementById('price-output');
const sortSelect = document.getElementById('sort-select');
const categoryButtons = document.querySelectorAll('.filter-btn');

const cartToggleBtn = document.getElementById('cart-toggle');
const closeCartBtn = document.getElementById('close-cart');
const cartSidebar = document.getElementById('cart-sidebar');
const cartItemsContainer = document.getElementById('cart-items');
const cartCountSpan = document.getElementById('cart-count');
const cartSubtotalSpan = document.getElementById('cart-subtotal');
const discountRow = document.getElementById('discount-row');
const cartDiscountSpan = document.getElementById('cart-discount');
const cartTotalPriceSpan = document.getElementById('cart-total-price');
const checkoutBtn = document.getElementById('checkout-btn');

const couponInput = document.getElementById('coupon-input');
const applyCouponBtn = document.getElementById('apply-coupon-btn');
const couponMessage = document.getElementById('coupon-message');

const overlay = document.getElementById('overlay');
const productModal = document.getElementById('product-modal');
const closeProductModalBtn = document.getElementById('close-product-modal');
const modalProductDetails = document.getElementById('modal-product-details');

const checkoutModal = document.getElementById('checkout-modal');
const closeCheckoutModalBtn = document.getElementById('close-checkout-modal');
const checkoutForm = document.getElementById('checkout-form');
const toastContainer = document.getElementById('toast-container');

// --- 4. NOTIFICACIONES TOAST ---
function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}

// --- 5. FILTRADO, PRECIO Y RENDERIZADO ---
function applyFiltersAndRender() {
  let result = [...products];

  // Categoría
  if (currentCategory !== 'all') {
    result = result.filter(p => p.category === currentCategory);
  }

  // Búsqueda
  if (currentSearch.trim() !== '') {
    result = result.filter(p => 
      p.name.toLowerCase().includes(currentSearch) || 
      p.description.toLowerCase().includes(currentSearch)
    );
  }

  // Rango de Precios (Slider)
  result = result.filter(p => p.price <= currentMaxPrice);

  // Ordenamiento
  if (currentSort === 'price-asc') {
    result.sort((a, b) => a.price - b.price);
  } else if (currentSort === 'price-desc') {
    result.sort((a, b) => b.price - a.price);
  }

  renderProducts(result);
}

function renderProducts(productsArray) {
  productsContainer.innerHTML = '';

  if (productsArray.length === 0) {
    productsContainer.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 3rem; color: var(--text-muted);">
        <h3>No encontramos productos en este rango de precio</h3>
        <p style="margin-top: 0.5rem;">Intenta ajustando el control deslizante de precio o los filtros.</p>
      </div>`;
    return;
  }

  productsArray.forEach(product => {
    const card = document.createElement('div');
    card.classList.add('product-card');
    const badgeHTML = product.badge ? `<span class="product-badge">${product.badge}</span>` : '';

    card.innerHTML = `
      <div class="product-img-wrapper" onclick="openProductModal(${product.id})">
        ${badgeHTML}
        <img src="${product.image}" alt="${product.name}" loading="lazy">
      </div>
      <div class="product-info">
        <span class="product-category-label">${product.category}</span>
        <h3 onclick="openProductModal(${product.id})">${product.name}</h3>
        <p class="product-desc">${product.description}</p>
        <div class="product-bottom">
          <span class="product-price">$${product.price.toLocaleString('es-MX', { minimumFractionDigits: 2 })}</span>
          <button class="add-to-cart-btn" onclick="addToCart(${product.id})">+ Agregar</button>
        </div>
      </div>
    `;

    productsContainer.appendChild(card);
  });
}

// --- 6. MODAL DE VISTA RÁPIDA ---
function openProductModal(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  modalProductDetails.innerHTML = `
    <div class="modal-product-layout">
      <img src="${product.image}" alt="${product.name}">
      <div class="modal-product-info">
        <span class="product-category-label">${product.category}</span>
        <h2>${product.name}</h2>
        <p class="modal-price">$${product.price.toLocaleString('es-MX', { minimumFractionDigits: 2 })}</p>
        <p>${product.description}</p>
        <p style="font-size: 0.82rem; color: var(--accent-color); margin-bottom: 1.2rem;"><strong>Especificaciones:</strong> ${product.specs}</p>
        <button class="checkout-submit-btn" onclick="addToCart(${product.id}); closeModals();">Agregar al Carrito</button>
      </div>
    </div>
  `;

  productModal.classList.add('open');
  overlay.classList.add('open');
}

// --- 7. LÓGICA DEL CARRITO Y CUPONES ---
function saveCart() {
  localStorage.setItem('pixelmarket_cart', JSON.stringify(cart));
}

function addToCart(productId) {
  const productToAdd = products.find(p => p.id === productId);
  const existingItem = cart.find(item => item.id === productId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...productToAdd, quantity: 1 });
  }

  saveCart();
  updateCartUI();
  showToast(`✓ ${productToAdd.name} agregado al carrito`);
}

function changeQuantity(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;

  item.quantity += delta;
  if (item.quantity <= 0) {
    cart = cart.filter(i => i.id !== productId);
  }

  saveCart();
  updateCartUI();
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  updateCartUI();
}

function updateCartUI() {
  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCountSpan.textContent = totalCount;

  cartItemsContainer.innerHTML = '';

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div style="text-align: center; color: var(--text-muted); margin-top: 3rem;">
        <p style="font-size: 1.1rem; margin-bottom: 0.5rem;">Tu carrito está vacío</p>
        <p style="font-size: 0.85rem;">Explora el catálogo y arma tu setup ideal.</p>
      </div>`;
    cartSubtotalSpan.textContent = '$0.00';
    cartTotalPriceSpan.textContent = '$0.00';
    discountRow.style.display = 'none';
    return;
  }

  let subtotal = 0;

  cart.forEach(item => {
    subtotal += item.price * item.quantity;

    const cartItemEl = document.createElement('div');
    cartItemEl.className = 'cart-item';

    cartItemEl.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div class="cart-item-details">
        <h4>${item.name}</h4>
        <span class="cart-item-price">$${(item.price * item.quantity).toLocaleString('es-MX', { minimumFractionDigits: 2 })}</span>
        <div class="qty-controls">
          <button class="qty-btn" onclick="changeQuantity(${item.id}, -1)">-</button>
          <span style="font-size: 0.9rem; min-width: 20px; text-align: center;">${item.quantity}</span>
          <button class="qty-btn" onclick="changeQuantity(${item.id}, 1)">+</button>
        </div>
      </div>
      <button class="remove-item-btn" onclick="removeFromCart(${item.id})" title="Eliminar">&times;</button>
    `;

    cartItemsContainer.appendChild(cartItemEl);
  });

  cartSubtotalSpan.textContent = `$${subtotal.toLocaleString('es-MX', { minimumFractionDigits: 2 })}`;

  // Aplicar cálculo de descuento por cupón
  let discountAmount = subtotal * appliedDiscount;
  let finalTotal = subtotal - discountAmount;

  if (appliedDiscount > 0) {
    discountRow.style.display = 'flex';
    cartDiscountSpan.textContent = `-$${discountAmount.toLocaleString('es-MX', { minimumFractionDigits: 2 })}`;
  } else {
    discountRow.style.display = 'none';
  }

  cartTotalPriceSpan.textContent = `$${finalTotal.toLocaleString('es-MX', { minimumFractionDigits: 2 })}`;
}

// Validación de Cupones
applyCouponBtn.addEventListener('click', () => {
  const code = couponInput.value.trim().toUpperCase();
  
  if (code === 'FREELANCE10') {
    appliedDiscount = 0.10;
    appliedCouponCode = code;
    couponMessage.style.color = 'var(--success-color)';
    couponMessage.textContent = '¡Cupón aplicado! 10% de descuento.';
    showToast('🎉 Cupón del 10% aplicado con éxito');
  } else if (code === 'PIXEL20') {
    appliedDiscount = 0.20;
    appliedCouponCode = code;
    couponMessage.style.color = 'var(--success-color)';
    couponMessage.textContent = '¡Cupón aplicado! 20% de descuento.';
    showToast('🎉 Cupón del 20% aplicado con éxito');
  } else {
    appliedDiscount = 0;
    appliedCouponCode = '';
    couponMessage.style.color = 'var(--danger-color)';
    couponMessage.textContent = 'Código de cupón inválido o expirado.';
  }
  updateCartUI();
});

// --- 8. CONTROL DE MODALES Y CARRITO ---
function openCart() {
  cartSidebar.classList.add('open');
  overlay.classList.add('open');
}

function closeModals() {
  cartSidebar.classList.remove('open');
  productModal.classList.remove('open');
  checkoutModal.classList.remove('open');
  overlay.classList.remove('open');
}

cartToggleBtn.addEventListener('click', openCart);
closeCartBtn.addEventListener('click', closeModals);
closeProductModalBtn.addEventListener('click', closeModals);
closeCheckoutModalBtn.addEventListener('click', closeModals);
overlay.addEventListener('click', closeModals);

// Abrir modal de pasarela de pago
checkoutBtn.addEventListener('click', () => {
  if (cart.length === 0) {
    showToast("⚠️ Agrega productos antes de proceder al pago");
    return;
  }
  cartSidebar.classList.remove('open');
  checkoutModal.classList.add('open');
});

// Envío del formulario de pago simulado
checkoutForm.addEventListener('submit', (e) => {
  e.preventDefault();
  closeModals();
  showToast("🎉 ¡Pago procesado con éxito! Gracias por tu compra.");
  cart = [];
  appliedDiscount = 0;
  couponInput.value = '';
  couponMessage.textContent = '';
  saveCart();
  updateCartUI();
  checkoutForm.reset();
});

// --- 9. EVENTOS DE FILTRADO, BÚSQUEDA Y SLIDER ---
categoryButtons.forEach(button => {
  button.addEventListener('click', (e) => {
    categoryButtons.forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');
    currentCategory = e.target.dataset.category;
    applyFiltersAndRender();
  });
});

searchInput.addEventListener('input', (e) => {
  currentSearch = e.target.value.toLowerCase();
  applyFiltersAndRender();
});

priceRange.addEventListener('input', (e) => {
  currentMaxPrice = Number(e.target.value);
  priceOutput.textContent = currentMaxPrice;
  applyFiltersAndRender();
});

sortSelect.addEventListener('change', (e) => {
  currentSort = e.target.value;
  applyFiltersAndRender();
});

// Inicialización
applyFiltersAndRender();
updateCartUI();