let activeMenuCategory = "all";

function renderMenu() {
  const products = gd("products");
  const grid = document.getElementById("menu-grid");
  const results = document.getElementById("menu-results");
  grid.replaceChildren();

  if (!products.length) {
    const empty = document.createElement("p");
    empty.className = "col-span-full py-16 text-center text-b-400";
    empty.textContent = "No products yet. Please check back soon.";
    grid.append(empty);
    results.textContent = "0 dishes available";
    return;
  }

  products.forEach((product, index) => {
    const price = Number(product.price);
    const salePrice = Number(product.salePrice);
    if (!product.name || !Number.isFinite(price) || price <= 0) return;

    const explicitSale = Number.isFinite(salePrice) && salePrice > 0 && salePrice < price;
    const discount = explicitSale
      ? Math.round((1 - salePrice / price) * 100)
      : Math.min(99, Math.max(0, Number(product.discount) || 0));
    const hasSale = explicitSale || discount > 0;
    const finalPrice = explicitSale ? salePrice : hasSale ? Math.round(price * (1 - discount / 100)) : price;
    const category = String(product.category || "");
    const offer = String(product.offer || "");
    const description = String(product.description || "");
    const name = String(product.name);
    const imageUrl = safeImageUrl(product.image);
    const card = document.createElement("article");
    card.className = "menu-card scroll-reveal bg-white rounded-2xl border border-b-200/50 overflow-hidden transition-all duration-300 relative";
    card.dataset.category = category;
    card.dataset.name = name;
    card.dataset.description = description;
    card.dataset.price = String(finalPrice);
    card.dataset.offer = offer;
    card.dataset.order = String(index);

    card.innerHTML = `
      ${offer ? `<div class="ribbon bg-red-600 text-white text-[9px] font-black uppercase tracking-wider px-2.5 py-1 rounded-r-md">${escapeHTML(offer)}</div>` : ""}
      <div class="overflow-hidden aspect-[4/3] bg-b-100">
        ${imageUrl ? `<img src="${escapeHTML(imageUrl)}" alt="${escapeHTML(name)}" loading="lazy" decoding="async" class="menu-img w-full h-full object-cover transition-transform duration-500"/>` : `<div class="flex h-full items-center justify-center p-4 text-sm text-b-400">Image unavailable</div>`}
      </div>
      <div class="p-5">
        <div class="mb-1 flex items-start justify-between gap-2">
          <h3 class="text-base font-bold">${escapeHTML(name)}</h3>
          <div class="shrink-0 text-right">
            <span class="text-base font-black text-red-600">Rs.${finalPrice}</span>
            ${hasSale ? `<span class="ml-1 text-xs text-b-400 line-through">Rs.${price}</span>` : ""}
          </div>
        </div>
        ${description ? `<p class="mb-3 text-xs text-b-400">${escapeHTML(description)}</p>` : ""}
        ${discount > 0 ? `<div class="mb-3 inline-flex items-center gap-1 rounded bg-red-50 px-2 py-0.5 text-[10px] font-bold text-red-600">${discount}% OFF</div>` : ""}
        <button type="button" data-add-name="${escapeHTML(name)}" data-add-price="${finalPrice}" class="w-full rounded-xl bg-red-600 py-2.5 text-xs font-bold text-white transition-colors hover:bg-red-700">+ Add to Cart</button>
      </div>`;

    const addButton = card.querySelector("[data-add-name]");
    const unitCost = product.unitCost === "" || product.unitCost == null
      ? null
      : Number(product.unitCost);
    addButton.addEventListener("click", () => addToCart(
      name,
      finalPrice,
      Number.isFinite(unitCost) && unitCost >= 0 ? unitCost : null
    ));
    const image = card.querySelector("img");
    if (image) {
      image.addEventListener("error", () => {
        const placeholder = document.createElement("div");
        placeholder.className = "flex h-full items-center justify-center p-4 text-sm text-b-400";
        placeholder.textContent = "Image unavailable";
        image.replaceWith(placeholder);
      }, { once: true });
    }
    grid.append(card);
  });

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("vis");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  grid.querySelectorAll(".scroll-reveal").forEach((card) => observer.observe(card));
  updateMenuControls();
}

function fM(category) {
  activeMenuCategory = category;
  updateMenuControls();
}

function updateMenuControls() {
  const grid = document.getElementById("menu-grid");
  if (!grid) return;

  const search = (document.getElementById("menu-search")?.value || "").trim().toLocaleLowerCase();
  const sort = document.getElementById("menu-sort")?.value || "default";
  const cards = [...grid.querySelectorAll(".menu-card")];
  const matchingCards = cards.filter((card) => {
    const matchesCategory = activeMenuCategory === "all" || card.dataset.category === activeMenuCategory;
    const searchableText = `${card.dataset.name} ${card.dataset.description} ${card.dataset.offer}`.toLocaleLowerCase();
    const matchesSearch = !search || searchableText.includes(search);
    card.hidden = !matchesCategory || !matchesSearch;
    return !card.hidden;
  });

  cards.sort((a, b) => {
    const originalOrder = Number(a.dataset.order) - Number(b.dataset.order);
    if (sort === "price-asc") return Number(a.dataset.price) - Number(b.dataset.price) || originalOrder;
    if (sort === "price-desc") return Number(b.dataset.price) - Number(a.dataset.price) || originalOrder;
    if (sort === "name") return a.dataset.name.localeCompare(b.dataset.name) || originalOrder;
    return originalOrder;
  });
  cards.forEach((card) => grid.append(card));

  document.querySelectorAll(".mt").forEach((button) => {
    const active = button.dataset.c === activeMenuCategory;
    button.setAttribute("aria-pressed", String(active));
    button.className = active
      ? "mt rounded-xl bg-b-900 px-5 py-2.5 text-xs font-bold text-white"
      : "mt rounded-xl border border-b-200 bg-white px-5 py-2.5 text-xs font-bold text-b-600";
  });

  const results = document.getElementById("menu-results");
  results.textContent = matchingCards.length
    ? `${matchingCards.length} ${matchingCards.length === 1 ? "dish" : "dishes"} found`
    : "No dishes match your search.";
}
