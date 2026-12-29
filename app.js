const products = [
  {
    id: "air-max-90",
    name: "Nike Air Max 90",
    category: "lifestyle",
    categoryLabel: "Lifestyle",
    price: 3290000,
    color: "Trắng / Đỏ / Đen",
    badge: "BÁN CHẠY",
    artColor: "#c94b34",
    artSole: "#f6f1e7",
    description: "Thiết kế Air Max kinh điển kết hợp đệm khí êm ái, sẵn sàng cho mọi nhịp sống thành phố."
  },
  {
    id: "air-force-1-07",
    name: "Nike Air Force 1 '07",
    category: "lifestyle",
    categoryLabel: "Lifestyle",
    price: 2929000,
    color: "Trắng / Trắng",
    badge: "ICONIC",
    artColor: "#c9c4b8",
    artSole: "#f7f5ef",
    description: "Phom dáng bóng rổ biểu tượng với phần upper da bền bỉ và đế Air mềm mại."
  },
  {
    id: "air-max-dn",
    name: "Nike Air Max Dn",
    category: "running",
    categoryLabel: "Chạy bộ",
    price: 4599000,
    color: "Đen / Xám",
    badge: "MỚI",
    artColor: "#55595a",
    artSole: "#d9d8d1",
    description: "Công nghệ đệm Dynamic Air mang lại cảm giác linh hoạt trong từng bước chuyển động."
  },
  {
    id: "dunk-low-retro",
    name: "Nike Dunk Low Retro",
    category: "lifestyle",
    categoryLabel: "Lifestyle",
    price: 2799000,
    color: "Xanh / Trắng",
    badge: "",
    artColor: "#4b8e9c",
    artSole: "#f5f2e9",
    description: "Lấy cảm hứng từ sân bóng rổ thập niên 80, dễ dàng phối cùng những outfit hằng ngày."
  },
  {
    id: "pegasus-41",
    name: "Nike Pegasus 41",
    category: "running",
    categoryLabel: "Chạy bộ",
    price: 3699000,
    color: "Trắng / Xanh",
    badge: "CHẠY BỘ",
    artColor: "#92a9ad",
    artSole: "#f7f5ef",
    description: "Đôi giày chạy bộ đáng tin cậy với lớp đệm đàn hồi, phù hợp cho những buổi chạy mỗi ngày."
  },
  {
    id: "air-jordan-1-low",
    name: "Air Jordan 1 Low",
    category: "basketball",
    categoryLabel: "Bóng rổ",
    price: 3299000,
    color: "Đỏ / Đen / Trắng",
    badge: "",
    artColor: "#9b3432",
    artSole: "#f3eee6",
    description: "Di sản bóng rổ trong phom dáng cổ thấp linh hoạt, điểm nhấn cho phong cách riêng."
  },
  {
    id: "blazer-mid-77",
    name: "Nike Blazer Mid '77",
    category: "lifestyle",
    categoryLabel: "Lifestyle",
    price: 2599000,
    color: "Trắng / Đen",
    badge: "",
    artColor: "#4b4d4b",
    artSole: "#f4f1e9",
    description: "Phong cách bóng rổ vintage với phần cổ cao đặc trưng và chất liệu bền bỉ."
  },
  {
    id: "air-max-systm",
    name: "Nike Air Max SYSTM",
    category: "running",
    categoryLabel: "Chạy bộ",
    price: 2499000,
    color: "Kem / Nâu",
    badge: "GIÁ TỐT",
    artColor: "#ae9579",
    artSole: "#f5f1e8",
    description: "Đường nét Air Max cổ điển được làm mới để tạo cảm giác thoải mái và nổi bật."
  }
];

const STORAGE_KEY = "sneaker-house-cart-v1";
const FREE_SHIPPING = 1500000;
const money = new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND", maximumFractionDigits: 0 });
const grid = document.querySelector("#product-grid");
const searchInput = document.querySelector("#search-input");
const sortSelect = document.querySelector("#sort-select");
const overlay = document.querySelector("#overlay");
const cartDrawer = document.querySelector("#cart-drawer");
const productDialog = document.querySelector("#product-dialog");
const checkoutDialog = document.querySelector("#checkout-dialog");
const toast = document.querySelector("#toast");
let activeCategory = "all";
let selectedProductId = null;
let selectedSize = null;
let cart = loadCart();
let toastTimer;

function sneakerArtwork(color, sole) {
  return `<svg viewBox="0 0 600 420" role="presentation" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="300" cy="337" rx="205" ry="24" fill="#20211f" opacity=".09"/>
    <path d="M92 274c49-8 92-36 130-83l46-58c12-15 29-14 40 2l51 72c24 33 63 48 112 57 34 6 54 22 54 43v14H115c-24 0-40-12-40-27 0-9 6-16 17-20Z" fill="${color}" stroke="#292a27" stroke-width="7" stroke-linejoin="round"/>
    <path d="M78 306h447c-4 23-22 35-51 35H113c-23 0-37-12-35-35Z" fill="${sole}" stroke="#292a27" stroke-width="7" stroke-linejoin="round"/>
    <path d="m245 222 62 8m-76 9 66 8m-81 9 67 8" fill="none" stroke="#f8f6f0" stroke-width="8" stroke-linecap="round"/>
    <path d="M121 271c36 0 69-22 98-55m147-7c20 27 46 43 79 50" fill="none" stroke="#292a27" stroke-width="6" stroke-linecap="round" opacity=".65"/>
    <path d="M102 323h408" stroke="#292a27" stroke-width="4" opacity=".3"/>
  </svg>`;
}

function loadCart() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (!Array.isArray(stored)) return [];
    return stored.filter((item) =>
      products.some((product) => product.id === item.id) &&
      Number.isInteger(item.size) && item.size >= 36 && item.size <= 45 &&
      Number.isInteger(item.quantity) && item.quantity > 0
    );
  } catch (error) {
    console.warn("Không thể đọc giỏ hàng đã lưu:", error);
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  } catch (error) {
    console.warn("Không thể lưu giỏ hàng trên trình duyệt:", error);
    showToast("Không thể lưu giỏ hàng trên thiết bị này.");
  }
}

function renderProducts() {
  const query = searchInput.value.trim().toLocaleLowerCase("vi");
  let visibleProducts = products.filter((product) => {
    const matchesCategory = activeCategory === "all" || product.category === activeCategory;
    const matchesQuery = `${product.name} ${product.color} ${product.categoryLabel}`.toLocaleLowerCase("vi").includes(query);
    return matchesCategory && matchesQuery;
  });

  if (sortSelect.value === "price-asc") visibleProducts.sort((a, b) => a.price - b.price);
  if (sortSelect.value === "price-desc") visibleProducts.sort((a, b) => b.price - a.price);
  if (sortSelect.value === "name") visibleProducts.sort((a, b) => a.name.localeCompare(b.name, "vi"));

  grid.innerHTML = visibleProducts.map((product) => `
    <article class="product-card">
      <div class="product-image-wrap" data-open-product="${product.id}" tabindex="0" role="button" aria-label="Xem ${product.name}">
        <span class="product-art-fallback" aria-hidden="true">${sneakerArtwork(product.artColor, product.artSole)}</span>
        ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ""}
        <button class="product-open" data-open-product="${product.id}" aria-label="Xem chi tiết ${product.name}">↗</button>
      </div>
      <div class="product-meta"><div><h3 class="product-name">${product.name}</h3><p class="product-category">${product.categoryLabel}</p></div><span class="product-price">${money.format(product.price)}</span></div>
      <p class="product-color">${product.color}</p>
      <button class="quick-add" data-open-product="${product.id}">Chọn size <span>＋</span></button>
    </article>
  `).join("");
  document.querySelector("#empty-state").hidden = visibleProducts.length !== 0;
}

function setCategory(category) {
  activeCategory = category;
  document.querySelectorAll(".category-tab").forEach((tab) => {
    const active = tab.dataset.category === category;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-pressed", String(active));
  });
  renderProducts();
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 2600);
}

function openCart() {
  renderCart();
  overlay.hidden = false;
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  document.querySelector("#cart-close").focus();
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  overlay.hidden = true;
  document.body.classList.remove("modal-open");
  document.querySelector("#cart-open").focus();
}

function renderCart() {
  const count = cart.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cart.reduce((total, item) => {
    const product = products.find((entry) => entry.id === item.id);
    return total + product.price * item.quantity;
  }, 0);
  document.querySelector("#cart-count").textContent = count;
  document.querySelector("#drawer-count").textContent = `(${count})`;
  document.querySelector("#cart-subtotal").textContent = money.format(subtotal);
  document.querySelector("#checkout-total").textContent = money.format(subtotal);
  document.querySelector("#cart-empty").classList.toggle("visible", count === 0);
  document.querySelector("#cart-summary").classList.toggle("hidden", count === 0);
  document.querySelector("#cart-items").innerHTML = cart.map((item) => {
    const product = products.find((entry) => entry.id === item.id);
    return `<article class="cart-item">
      <div class="cart-item-art" aria-hidden="true">${sneakerArtwork(product.artColor, product.artSole)}</div>
      <div class="cart-item-main"><h3>${product.name}</h3><p>Size ${item.size}</p>
        <div class="quantity-control" aria-label="Số lượng ${product.name}">
          <button data-cart-action="decrease" data-cart-key="${item.id}-${item.size}" aria-label="Giảm số lượng">−</button>
          <span>${item.quantity}</span>
          <button data-cart-action="increase" data-cart-key="${item.id}-${item.size}" aria-label="Tăng số lượng">+</button>
        </div>
      </div>
      <div class="cart-item-end"><strong>${money.format(product.price * item.quantity)}</strong><button class="remove-item" data-cart-action="remove" data-cart-key="${item.id}-${item.size}">Xóa</button></div>
    </article>`;
  }).join("");
  const remaining = Math.max(0, FREE_SHIPPING - subtotal);
  document.querySelector("#shipping-note").innerHTML = remaining
    ? `Mua thêm <strong>${money.format(remaining)}</strong> để được miễn phí vận chuyển.`
    : "Đơn hàng của bạn đủ điều kiện miễn phí vận chuyển.";
}

function openProduct(productId) {
  const product = products.find((entry) => entry.id === productId);
  if (!product) return;
  selectedProductId = product.id;
  selectedSize = null;
  document.querySelector("#dialog-product").innerHTML = `
    <div class="dialog-product-art" aria-hidden="true">${sneakerArtwork(product.artColor, product.artSole)}</div>
    <div class="dialog-product-info">
      <p class="eyebrow">${product.categoryLabel.toUpperCase()}${product.badge ? ` · ${product.badge}` : ""}</p>
      <h2>${product.name}</h2><p class="dialog-price">${money.format(product.price)}</p>
      <p class="dialog-description">${product.description}</p>
      <p class="size-label">Chọn size (EU)</p>
      <div class="size-options" role="group" aria-label="Chọn size giày">${[38, 39, 40, 41, 42, 43, 44].map((size) => `<button class="size-option" data-size="${size}" aria-pressed="false">${size}</button>`).join("")}</div>
      <button class="button button-dark dialog-add" id="add-to-cart">Thêm vào giỏ hàng <span>↗</span></button>
    </div>`;
  productDialog.showModal();
  document.body.classList.add("modal-open");
}

function addToCart() {
  if (!selectedSize) {
    showToast("Vui lòng chọn size trước khi thêm vào giỏ.");
    return;
  }
  const existing = cart.find((item) => item.id === selectedProductId && item.size === selectedSize);
  if (existing) existing.quantity += 1;
  else cart.push({ id: selectedProductId, size: selectedSize, quantity: 1 });
  saveCart();
  renderCart();
  productDialog.close();
  document.body.classList.remove("modal-open");
  showToast("Đã thêm sản phẩm vào giỏ hàng.");
}

function changeCartItem(key, action) {
  const separator = key.lastIndexOf("-");
  const id = key.slice(0, separator);
  const sizeText = key.slice(separator + 1);
  const size = Number(sizeText);
  const item = cart.find((entry) => entry.id === id && entry.size === size);
  if (!item) return;
  if (action === "remove" || (action === "decrease" && item.quantity === 1)) {
    cart = cart.filter((entry) => entry !== item);
  } else {
    item.quantity += action === "increase" ? 1 : -1;
  }
  saveCart();
  renderCart();
}

document.querySelector("#all-count").textContent = products.length;
document.querySelectorAll(".category-tab").forEach((tab) => {
  tab.setAttribute("aria-pressed", String(tab.dataset.category === "all"));
  tab.addEventListener("click", () => setCategory(tab.dataset.category));
});
document.querySelectorAll("[data-nav-category]").forEach((link) => {
  link.addEventListener("click", () => setCategory(link.dataset.navCategory));
});
searchInput.addEventListener("input", renderProducts);
sortSelect.addEventListener("change", renderProducts);
grid.addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-open-product]");
  if (trigger) openProduct(trigger.dataset.openProduct);
});
grid.addEventListener("keydown", (event) => {
  const trigger = event.target.closest("[data-open-product][role=button]");
  if (trigger && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    openProduct(trigger.dataset.openProduct);
  }
});
document.querySelector("#dialog-product").addEventListener("click", (event) => {
  const sizeButton = event.target.closest("[data-size]");
  if (sizeButton) {
    selectedSize = Number(sizeButton.dataset.size);
    document.querySelectorAll(".size-option").forEach((button) => {
      button.classList.toggle("selected", button === sizeButton);
      button.setAttribute("aria-pressed", String(button === sizeButton));
    });
  }
  if (event.target.closest("#add-to-cart")) addToCart();
});
document.querySelector("#cart-open").addEventListener("click", openCart);
document.querySelector("#cart-close").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);
document.querySelector("#continue-shopping").addEventListener("click", closeCart);
document.querySelector("#cart-items").addEventListener("click", (event) => {
  const button = event.target.closest("[data-cart-action]");
  if (button) changeCartItem(button.dataset.cartKey, button.dataset.cartAction);
});
document.querySelector("#checkout-open").addEventListener("click", () => {
  if (!cart.length) return;
  closeCart();
  checkoutDialog.showModal();
  document.body.classList.add("modal-open");
});
document.querySelectorAll("[data-close-dialog]").forEach((button) => {
  button.addEventListener("click", () => {
    const dialog = button.closest("dialog");
    dialog.close();
    if (!productDialog.open && !checkoutDialog.open) document.body.classList.remove("modal-open");
  });
});
document.querySelectorAll("dialog").forEach((dialog) => {
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => {
    if (!productDialog.open && !checkoutDialog.open) document.body.classList.remove("modal-open");
  });
});
document.querySelector("#checkout-form").addEventListener("submit", (event) => {
  event.preventDefault();
  if (!event.currentTarget.reportValidity()) return;
  const customerName = new FormData(event.currentTarget).get("name").toString().trim();
  cart = [];
  saveCart();
  renderCart();
  event.currentTarget.reset();
  checkoutDialog.close();
  showToast(`Cảm ơn ${customerName}! Đơn hàng demo đã được ghi nhận.`);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && cartDrawer.classList.contains("open")) closeCart();
});

renderProducts();
renderCart();
document.querySelector("#hero-art-illustration").innerHTML = sneakerArtwork("#c94b34", "#f6f1e7");
