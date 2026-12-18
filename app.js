const products = [
  { id: 1, name: "Retro club oversized tee", category: "T-Shirts", price: 799, emoji: "👕", color: "peach", description: "A relaxed graphic fit for off-duty days.", badge: "Bestseller" },
  { id: 2, name: "Midnight varsity hoodie", category: "Hoodies", price: 1499, emoji: "🧥", color: "blue", description: "Heavy fleece, easy shape, late-night energy.", badge: "New" },
  { id: 3, name: "Cherry cola crop tee", category: "T-Shirts", price: 699, emoji: "👚", color: "coral", description: "A throwback print with a sharp cropped fit." },
  { id: 4, name: "Campus days sweatshirt", category: "Sweatshirts", price: 1299, emoji: "🧶", color: "green", description: "Soft brushed cotton for everyday layering." },
  { id: 5, name: "Cloud nine co-ord", category: "Co-ords", price: 1199, emoji: "🩳", color: "lilac", description: "A matching set built for comfort and plans." },
  { id: 6, name: "Pixel heart cap", category: "Accessories", price: 499, emoji: "🧢", color: "pink", description: "A low-profile cap with a tiny love note.", badge: "Trending" },
  { id: 7, name: "Checkerboard tote", category: "Accessories", price: 399, emoji: "👜", color: "yellow", description: "Roomy canvas carry for books, fits and more." },
  { id: 8, name: "Weekend starter pack", category: "Bundles", price: 1899, emoji: "🎁", color: "gold", description: "Tee, cap and tote in one easy drop." },
  { id: 9, name: "SafeSpace protection pack", category: "Wellness", price: 249, emoji: "🫶", color: "pink", description: "A discreet personal-care essential for safer choices.", badge: "Private" },
  { id: 10, name: "Everyday relief tablets", category: "Wellness", price: 129, emoji: "💊", color: "blue", description: "Demo OTC-style product. Follow the label and ask a pharmacist." },
  { id: 11, name: "Pocket first-aid kit", category: "Wellness", price: 349, emoji: "🩹", color: "green", description: "Compact demo kit for small everyday scrapes." }
];

const productGrid = document.querySelector("#product-grid");
const itemCount = document.querySelector("#item-count");
const filterBar = document.querySelector("#filter-bar");
const cartCount = document.querySelector("#cart-count");
const cartPanel = document.querySelector("#cart-panel");
const cartItems = document.querySelector("#cart-items");
const cartSummary = document.querySelector("#cart-summary");
const cartButton = document.querySelector("#cart-button");
const checkoutButton = document.querySelector("#checkout-button");
const backdrop = document.querySelector("#backdrop");
const dialog = document.querySelector("#checkout-dialog");
const checkoutDetails = document.querySelector("#checkout-details");
let cart = JSON.parse(localStorage.getItem("paper-pixel-cart") || "{}");

const money = value => value.toLocaleString("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
const productById = id => products.find(product => product.id === Number(id));

let activeFilter = "All";
function renderFilters() {
  const categories = ["All", ...new Set(products.map(product => product.category))];
  filterBar.innerHTML = categories.map(category => `<button class="filter-button ${category === activeFilter ? "active" : ""}" type="button" data-filter="${category}">${category}</button>`).join("");
}
function renderProducts() {
  const visibleProducts = activeFilter === "All" ? products : products.filter(product => product.category === activeFilter);
  itemCount.textContent = `${visibleProducts.length} ${visibleProducts.length === 1 ? "piece" : "pieces"}`;
  productGrid.innerHTML = visibleProducts.map(product => `<article class="product-card"><div class="product-art ${product.color}" aria-hidden="true">${product.badge ? `<b class="product-badge">${product.badge}</b>` : ""}<span>${product.emoji}</span><small>PP / ${String(product.id).padStart(2, "0")}</small></div><div class="product-info"><p class="product-category">${product.category}</p><h3>${product.name}</h3><p class="product-description">${product.description}</p><div class="product-footer"><strong>${money(product.price)}</strong><button class="add-button" type="button" data-add="${product.id}">Add to cart <span aria-hidden="true">+</span></button></div></div></article>`).join("");
}

function totals() {
  const subtotal = Object.entries(cart).reduce((sum, [id, quantity]) => sum + (productById(id)?.price || 0) * quantity, 0);
  const delivery = subtotal > 0 && subtotal < 500 ? 40 : 0;
  return { subtotal, delivery, total: subtotal + delivery };
}

function saveAndRender() { localStorage.setItem("paper-pixel-cart", JSON.stringify(cart)); renderCart(); }
function addToCart(id) { cart[id] = (cart[id] || 0) + 1; saveAndRender(); }
function changeQuantity(id, delta) { cart[id] = (cart[id] || 0) + delta; if (cart[id] <= 0) delete cart[id]; saveAndRender(); }

function renderCart() {
  const entries = Object.entries(cart).filter(([id, quantity]) => quantity > 0 && productById(id));
  const count = entries.reduce((sum, [, quantity]) => sum + quantity, 0);
  cartCount.textContent = count;
  checkoutButton.disabled = entries.length === 0;
  if (!entries.length) {
    cartItems.innerHTML = `<div class="empty-cart"><span aria-hidden="true">🛍️</span><h3>Your cart is empty</h3><p>Add something lovely for your desk.</p></div>`;
    cartSummary.innerHTML = "";
    return;
  }
  cartItems.innerHTML = entries.map(([id, quantity]) => { const product = productById(id); return `<div class="cart-item"><div class="mini-art ${product.color}">${product.emoji}</div><div class="cart-item-main"><h3>${product.name}</h3><span>${money(product.price)}</span><div class="quantity"><button type="button" data-change="${id}" data-delta="-1" aria-label="Decrease ${product.name}">−</button><b>${quantity}</b><button type="button" data-change="${id}" data-delta="1" aria-label="Increase ${product.name}">+</button><button class="remove" type="button" data-change="${id}" data-delta="-${quantity}" aria-label="Remove ${product.name}">Remove</button></div></div><strong>${money(product.price * quantity)}</strong></div>`; }).join("");
  const { subtotal, delivery, total } = totals();
  cartSummary.innerHTML = `<div><span>Subtotal</span><strong>${money(subtotal)}</strong></div><div><span>Delivery</span><strong>${delivery ? money(delivery) : "Free"}</strong></div><div class="grand-total"><span>Total</span><strong>${money(total)}</strong></div>`;
}

function openCart() { cartPanel.classList.add("open"); cartPanel.setAttribute("aria-hidden", "false"); backdrop.hidden = false; document.body.classList.add("panel-open"); }
function closeCart() { cartPanel.classList.remove("open"); cartPanel.setAttribute("aria-hidden", "true"); backdrop.hidden = true; document.body.classList.remove("panel-open"); }
function showCheckout() { const { subtotal, delivery, total } = totals(); checkoutDetails.innerHTML = `<div class="preview-row"><span>Items</span><strong>${cartCount.textContent}</strong></div><div class="preview-row"><span>Subtotal</span><strong>${money(subtotal)}</strong></div><div class="preview-row"><span>Delivery</span><strong>${delivery ? money(delivery) : "Free"}</strong></div><div class="preview-row total"><span>Demo total</span><strong>${money(total)}</strong></div>`; dialog.showModal(); }

productGrid.addEventListener("click", event => { const button = event.target.closest("[data-add]"); if (button) { addToCart(button.dataset.add); button.textContent = "Added ✓"; setTimeout(() => { button.innerHTML = 'Add to cart <span aria-hidden="true">+</span>'; }, 900); } });
filterBar.addEventListener("click", event => { const button = event.target.closest("[data-filter]"); if (!button) return; activeFilter = button.dataset.filter; renderFilters(); renderProducts(); });
cartItems.addEventListener("click", event => { const button = event.target.closest("[data-change]"); if (button) changeQuantity(button.dataset.change, Number(button.dataset.delta)); });
cartButton.addEventListener("click", openCart); document.querySelector("#close-cart").addEventListener("click", closeCart); backdrop.addEventListener("click", closeCart); checkoutButton.addEventListener("click", showCheckout); document.querySelector("#close-dialog").addEventListener("click", () => dialog.close()); document.querySelector("#done-button").addEventListener("click", () => dialog.close());
document.addEventListener("keydown", event => { if (event.key === "Escape" && cartPanel.classList.contains("open")) closeCart(); });
renderFilters(); renderProducts(); renderCart();
