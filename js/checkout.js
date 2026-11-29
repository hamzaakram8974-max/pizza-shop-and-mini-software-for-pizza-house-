function showCheckout() {
  document.getElementById("checkout-start").classList.add("hidden");
  document.getElementById("checkout-form").classList.remove("hidden");
  document.getElementById("checkout-notice").classList.remove("hidden");
  document.getElementById("checkout-name").focus();
}

function hideCheckout() {
  document.getElementById("checkout-form").classList.add("hidden");
  document.getElementById("checkout-start").classList.remove("hidden");
  document.getElementById("checkout-notice").classList.add("hidden");
}

function uCart() {
  document.getElementById("cc").textContent = String(cart.length);
  document.getElementById("cc2").textContent = String(cart.length);

  const emptyMessage = document.getElementById("c-em");
  const list = document.getElementById("c-ls");
  const footer = document.getElementById("c-ft");
  if (!cart.length) {
    emptyMessage.classList.remove("hidden");
    footer.classList.add("hidden");
    list.replaceChildren();
    hideCheckout();
    return;
  }

  emptyMessage.classList.add("hidden");
  footer.classList.remove("hidden");
  list.innerHTML = cart.map((item, index) => `
    <div class="flex items-center gap-3 rounded-xl bg-b-50 p-3">
      <div class="min-w-0 flex-1">
        <div class="truncate text-sm font-bold">${escapeHTML(item.name)}</div>
        <div class="text-xs text-b-400">Rs.${Number(item.price)}</div>
      </div>
      <div class="flex items-center gap-1.5">
        <button type="button" aria-label="Remove one ${escapeHTML(item.name)}" onclick="chQ(${index},-1)" class="flex h-7 w-7 items-center justify-center rounded-lg border border-b-200 bg-white hover:bg-b-100"><iconify-icon icon="lucide:minus" width="13"></iconify-icon></button>
        <span class="w-5 text-center text-sm font-bold">${Number(item.qty)}</span>
        <button type="button" aria-label="Add one ${escapeHTML(item.name)}" onclick="chQ(${index},1)" class="flex h-7 w-7 items-center justify-center rounded-lg border border-b-200 bg-white hover:bg-b-100"><iconify-icon icon="lucide:plus" width="13"></iconify-icon></button>
      </div>
      <span class="w-16 text-right text-sm font-black">Rs.${Number(item.price) * Number(item.qty)}</span>
      <button type="button" aria-label="Remove ${escapeHTML(item.name)} from cart" onclick="rmC(${index})" class="p-1 text-b-400 hover:text-red-500"><iconify-icon icon="lucide:trash-2" width="14"></iconify-icon></button>
    </div>`).join("");

  const { subtotal, discount, delivery, total } = gt();
  document.getElementById("c-s").textContent = `Rs.${subtotal}`;
  document.getElementById("c-d").textContent = `-Rs.${discount}`;
  const deliveryLabel = document.getElementById("c-dl");
  deliveryLabel.textContent = delivery === 0 ? "FREE" : `Rs.${delivery}`;
  deliveryLabel.className = delivery === 0 ? "text-sm font-bold text-green-600" : "text-sm font-bold";
  document.getElementById("c-t").textContent = `Rs.${total}`;
}

function doCO(event) {
  event.preventDefault();
  if (!cart.length) return;

  const form = event.currentTarget;
  if (!form.reportValidity()) return;

  const customer = {
    name: document.getElementById("checkout-name").value.trim(),
    phone: document.getElementById("checkout-phone").value.trim(),
    address: document.getElementById("checkout-address").value.trim(),
    payment: document.getElementById("checkout-payment").value
  };
  if (!customer.name || !customer.phone || !customer.address) return;

  const { subtotal, discount, delivery, total } = gt();
  const lines = cart.map((item) => `- ${item.name} x${item.qty}: Rs.${item.price * item.qty}`);
  const message = [
    "NEW ORDER REQUEST (please confirm availability)",
    `Name: ${customer.name}`,
    `Phone: ${customer.phone}`,
    `Delivery address: ${customer.address}`,
    `Payment preference: ${customer.payment}`,
    "",
    ...lines,
    "",
    `Subtotal: Rs.${subtotal}`,
    `Discount: -Rs.${discount}`,
    `Delivery: ${delivery === 0 ? "FREE" : `Rs.${delivery}`}`,
    `Total: Rs.${total}`,
    "",
    "This is a request, not a confirmed order."
  ].join("\n");
  const url = `https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
  const whatsappWindow = window.open(url, "_blank");

  if (!whatsappWindow) {
    showToast("WhatsApp could not open. Allow pop-ups and try again.", "lucide:alert-circle", "text-yellow-400");
    return;
  }

  whatsappWindow.opener = null;
  const now = new Date().toISOString();
  const orders = gd("orders");
  orders.push({
    id: `O-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    createdAt: now,
    status: "pending",
    paid: false,
    customer,
    items: cart.map((item) => ({
      name: item.name,
      price: item.price,
      unitCost: Number.isFinite(item.unitCost) ? item.unitCost : null,
      qty: item.qty
    })),
    subtotal,
    discount,
    delivery,
    total
  });
  sd("orders", orders);
  cart = [];
  uCart();
  closeCart();
  showSt("processing", "Order request ready", "Review the details in WhatsApp and press Send.", "Your request is saved as pending. It is not a confirmed sale until the restaurant approves and delivers it.");
}

function sendContact(event) {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;

  const name = document.getElementById("contact-name").value.trim();
  const phone = document.getElementById("contact-phone").value.trim();
  const message = document.getElementById("contact-message").value.trim();
  if (!name || !phone || !message) return;

  const text = `Message for Italian Fast Food\nName: ${name}\nPhone: ${phone}\nMessage: ${message}`;
  const whatsappWindow = window.open(
    `https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`,
    "_blank"
  );
  if (!whatsappWindow) {
    showToast("WhatsApp could not open. Allow pop-ups and try again.", "lucide:alert-circle", "text-yellow-400");
    return;
  }

  whatsappWindow.opener = null;
  showToast("WhatsApp opened. Review your message and press Send.");
}

document.addEventListener("DOMContentLoaded", () => {
  const phone = document.getElementById("business-phone");
  const whatsappLinks = [
    document.getElementById("business-whatsapp"),
    document.getElementById("review-whatsapp")
  ];
  if (phone) phone.textContent = BUSINESS_CONFIG.displayPhone;
  whatsappLinks.forEach((link) => {
    if (link) link.href = `https://wa.me/${BUSINESS_CONFIG.whatsappNumber}`;
  });
});
