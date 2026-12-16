const WHATSAPP_NUMBER = "244937838987";
const CART_KEY = "bocaAbertaCart";
const THEME_KEY = "bocaAbertaTheme";

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  document.querySelectorAll(".theme-toggle").forEach(button => {
    const isDark = theme === "dark";
    button.innerHTML = `<i class="fa-solid ${isDark ? "fa-sun" : "fa-moon"}"></i>`;
    button.setAttribute("aria-label", isDark ? "Ativar modo claro" : "Ativar modo noturno");
    button.setAttribute("title", isDark ? "Modo claro" : "Modo noturno");
  });
}

function initThemeToggle() {
  applyTheme(document.documentElement.dataset.theme || "light");
  document.querySelectorAll(".theme-toggle").forEach(button => {
    button.addEventListener("click", () => {
      const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      localStorage.setItem(THEME_KEY, nextTheme);
      applyTheme(nextTheme);
    });
  });
}

function getCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || {}; }
  catch (_) { return {}; }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
  window.dispatchEvent(new CustomEvent("cartChanged"));
}

function updateCartCount() {
  const cart = getCart();
  const count = Object.values(cart).reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll(".cart-count").forEach(el => el.textContent = count);
}

function formatKz(value) {
  return new Intl.NumberFormat("pt-AO").format(value) + " Kz";
}

function addToCart(id, quantity = 1) {
  if (window.BOCA_PRODUCTS && window.BOCA_PRODUCTS[id]) {
    const cart = getCart();
    cart[id] = cart[id] || { ...window.BOCA_PRODUCTS[id], quantity: 0 };
    cart[id].quantity += quantity;
    saveCart(cart);
    showToast(window.BOCA_PRODUCTS[id].name + " adicionado ao carrinho");
  }
}

function changeCartQuantity(id, delta) {
  const cart = getCart();
  if (!cart[id]) return;
  cart[id].quantity += delta;
  if (cart[id].quantity <= 0) delete cart[id];
  saveCart(cart);
}

function removeFromCart(id) {
  const cart = getCart();
  delete cart[id];
  saveCart(cart);
}

function showToast(message) {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function initMobileMenu() {
  const toggle = document.querySelector(".menu-toggle");
  const links = document.querySelector(".nav-links");
  if (!toggle || !links) return;
  toggle.addEventListener("click", () => {
    links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", links.classList.contains("open"));
  });
  links.querySelectorAll("a").forEach(link => link.addEventListener("click", () => links.classList.remove("open")));
}

function initCartLinks() {
  document.querySelectorAll('[data-cart-link]').forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();
      window.location.href = "encomendas.html";
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
  initMobileMenu();
  initCartLinks();
  initThemeToggle();
});
