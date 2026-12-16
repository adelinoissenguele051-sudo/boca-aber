function cartTotal(cart) {
  return Object.values(cart).reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function renderOrderProducts() {
  const container = document.getElementById("orderProducts");
  if (!container) return;
  container.innerHTML = Object.values(window.BOCA_PRODUCTS).map(product => `
    <article class="order-product">
      <img src="${product.image}" alt="${product.name}" loading="lazy">
      <div>
        <h3>${product.name}</h3>
        <span class="price">${formatKz(product.price)}</span>
      </div>
      <button class="quantity-button" type="button" aria-label="Adicionar ${product.name}" data-order-add="${product.id}">
        <i class="fa-solid fa-plus"></i>
      </button>
    </article>
  `).join("");
  container.querySelectorAll("[data-order-add]").forEach(button => {
    button.addEventListener("click", () => addToCart(button.dataset.orderAdd));
  });
}

function renderCartSummary() {
  const container = document.getElementById("cartItems");
  const totalElement = document.getElementById("cartTotal");
  if (!container || !totalElement) return;
  const cart = getCart();
  const entries = Object.values(cart);
  if (!entries.length) {
    container.innerHTML = '<div class="empty-cart"><i class="fa-solid fa-basket-shopping"></i><p>O teu carrinho está vazio.</p></div>';
    totalElement.textContent = formatKz(0);
    return;
  }
  container.innerHTML = entries.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}">
      <div>
        <h3>${item.name}</h3>
        <small>${formatKz(item.price)} cada</small>
      </div>
      <div class="cart-controls">
        <button type="button" aria-label="Diminuir ${item.name}" data-cart-minus="${item.id}"><i class="fa-solid fa-minus"></i></button>
        <strong>${item.quantity}</strong>
        <button type="button" aria-label="Aumentar ${item.name}" data-cart-plus="${item.id}"><i class="fa-solid fa-plus"></i></button>
        <button type="button" class="remove" aria-label="Remover ${item.name}" data-cart-remove="${item.id}"><i class="fa-solid fa-trash"></i></button>
      </div>
    </div>
  `).join("");
  totalElement.textContent = formatKz(cartTotal(cart));
  container.querySelectorAll("[data-cart-minus]").forEach(button => button.addEventListener("click", () => changeCartQuantity(button.dataset.cartMinus, -1)));
  container.querySelectorAll("[data-cart-plus]").forEach(button => button.addEventListener("click", () => changeCartQuantity(button.dataset.cartPlus, 1)));
  container.querySelectorAll("[data-cart-remove]").forEach(button => button.addEventListener("click", () => removeFromCart(button.dataset.cartRemove)));
}

function initOrderForm() {
  const type = document.getElementById("orderType");
  const addressGroup = document.getElementById("addressGroup");
  const address = document.getElementById("address");
  if (type && addressGroup) {
    type.addEventListener("change", () => {
      const delivery = type.value === "Entrega";
      addressGroup.classList.toggle("hidden", !delivery);
      address.required = delivery;
    });
  }
  const form = document.getElementById("orderForm");
  if (!form) return;
  form.addEventListener("submit", event => {
    event.preventDefault();
    const cart = getCart();
    const entries = Object.values(cart);
    if (!entries.length) {
      showToast("Adiciona pelo menos um produto ao carrinho");
      return;
    }
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const name = data.get("name").trim();
    const phone = data.get("phone").trim();
    const orderType = data.get("orderType");
    const addressValue = data.get("address").trim();
    const observations = data.get("observations").trim();
    const lines = entries.map(item => `- ${item.quantity}x ${item.name} — ${formatKz(item.price * item.quantity)}`);
    let message = `Olá, BOCA ABERTA!\n\nGostaria de fazer a seguinte encomenda:\n\nCliente: ${name}\nTelefone: ${phone}\n\nPedido:\n\n${lines.join("\n")}\n\nTotal: ${formatKz(cartTotal(cart))}\n\nTipo de pedido: ${orderType}`;
    if (orderType === "Entrega") message += `\nEndereço: ${addressValue || "Não informado"}`;
    if (observations) message += `\nObservações: ${observations}`;
    message += "\n\nAguardo confirmação. Obrigado!";
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderOrderProducts();
  renderCartSummary();
  initOrderForm();
  window.addEventListener("cartChanged", renderCartSummary);
});
