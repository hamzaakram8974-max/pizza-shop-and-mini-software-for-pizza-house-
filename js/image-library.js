const FOOD_IMAGES = [
  { name: "Pepperoni Pizza", category: "pizza", price: 1200, discount: 15, description: "Cheesy pizza topped with pepperoni and herbs.", src: "images/pizza-pepperoni-box-alan-hardman-200kb.jpg" },
  { name: "Fusilli Pasta", category: "pasta", price: 650, discount: 10, description: "Fusilli pasta tossed in a rich tomato sauce.", src: "images/pasta-fusilli-aleksandra-tanasiienko-200kb.jpg" },
  { name: "Gourmet Beef Burger", category: "burger", price: 750, discount: 12, description: "Juicy gourmet beef burger with fresh toppings.", src: "images/burger-gourmet-amirali-mirhashemian-200kb.jpg" },
  { name: "Double Cheese Burger", category: "burger", price: 850, discount: 15, description: "Two juicy patties with melted cheese and sauce.", src: "images/burger-double-cheese-amirali-mirhashemian-200kb.jpg" },
  { name: "Stacked Special Burger", category: "burger", price: 900, discount: 10, description: "A stacked burger layered with fresh vegetables and sauce.", src: "images/burger-stacked-aurelien-lemasson-200kb.jpg" },
  { name: "Classic Pepperoni Pizza", category: "pizza", price: 1350, discount: 20, description: "Classic cheesy pizza topped with pepperoni.", src: "images/pizza-pepperoni-ben-lei-200kb.jpg" },
  { name: "Penne Pasta", category: "pasta", price: 600, discount: 10, description: "Penne pasta served with a hearty tomato sauce.", src: "images/pasta-penne-david-foodphototasty-200kb.jpg" },
  { name: "Crispy Chicken Burger", category: "burger", price: 700, discount: 15, description: "Crispy chicken with lettuce and creamy sauce.", src: "images/burger-chicken-eiliv-aceron.jpg" },
  { name: "Pepperoni Feast Pizza", category: "pizza", price: 1450, discount: 12, description: "Loaded pepperoni pizza with a golden crust.", src: "images/pizza-pepperoni-fernando-andrade-200kb.jpg" },
  { name: "Crispy Chicken Supreme", category: "burger", price: 780, discount: 10, description: "Crunchy chicken burger with slaw and house sauce.", src: "images/burger-crispy-chicken-katrine-lucas-200kb.jpg" },
  { name: "Burger & Fries Combo", category: "sides", price: 950, discount: 15, description: "A crispy chicken burger served with golden fries.", src: "images/burger-fries-mr-aqib-fotography-200kb.jpg" },
  { name: "Classic Beef Burger", category: "burger", price: 650, discount: 10, description: "Beef patty with cheese, tomato and lettuce.", src: "images/burger-classic-nicholas-grande-200kb.jpg" },
  { name: "Gourmet Chicken Burger", category: "burger", price: 800, discount: 12, description: "A gourmet chicken burger with fresh toppings.", src: "images/burger-gourmet-nik-owens-200kb.jpg" },
  { name: "Loaded Pepperoni Pizza", category: "pizza", price: 1500, discount: 20, description: "Generously topped pizza with pepperoni and cheese.", src: "images/pizza-pepperoni-rajasekhar-200kb.jpg" },
  { name: "Wood-Fired Pizza", category: "pizza", price: 1400, discount: 15, description: "Wood-fired pizza with a smoky, crisp crust.", src: "images/pizza-woodfired-sahal-hameed-200kb.jpg" },
  { name: "Spinach Cheese Pizza", category: "pizza", price: 1250, discount: 10, description: "Cheese pizza topped with spinach and herbs.", src: "images/pizza-spinach-saundarya-srinivasan-200kb.jpg" },
  { name: "Italian Classic Pizza", category: "pizza", price: 1300, discount: 15, description: "Classic Italian-style pizza with cheese and basil.", src: "images/pizza-classic-shourav-sheikh-200kb.jpg" },
  { name: "Chilled Cola", category: "drinks", price: 150, discount: 0, description: "A chilled cola to enjoy with your meal.", src: "images/drink-cola-sk-200kb.jpg" },
  { name: "Spicy Chicken Burger", category: "burger", price: 750, discount: 12, description: "Spicy crispy chicken burger with creamy sauce.", src: "images/burger-spicy-sultan-abdulrazzaq-200kb.jpg" }
];

function renderFoodGallery() {
  const gallery = document.getElementById("food-gallery-grid");
  if (!gallery) return;

  const gallerySection = gallery.closest("section");
  const heading = gallerySection?.querySelector("h2");
  const description = gallerySection?.querySelector("p");
  if (heading) heading.textContent = "Shop our favorites";
  if (description) description.textContent = "Browse our food photos, check today's prices, and add your favorites to the cart.";

  gallery.replaceChildren();
  FOOD_IMAGES.forEach((image) => {
    const finalPrice = Math.round(image.price * (1 - image.discount / 100));
    const card = document.createElement("article");
    card.className = "overflow-hidden rounded-2xl border border-b-200/50 bg-white";

    const photo = document.createElement("img");
    photo.src = image.src;
    photo.alt = image.name;
    photo.loading = "lazy";
    photo.decoding = "async";
    photo.className = "aspect-[4/3] w-full object-cover";

    const details = document.createElement("div");
    details.className = "p-4";
    const title = document.createElement("h3");
    title.className = "text-sm font-bold text-b-700";
    title.textContent = image.name;
    details.append(title);

    const priceRow = document.createElement("div");
    priceRow.className = "mt-2 mb-3 flex items-center gap-2";
    const salePrice = document.createElement("span");
    salePrice.className = "font-black text-red-600";
    salePrice.textContent = `Rs.${finalPrice}`;
    priceRow.append(salePrice);
    if (image.discount > 0) {
      const originalPrice = document.createElement("span");
      originalPrice.className = "text-xs text-b-400 line-through";
      originalPrice.textContent = `Rs.${image.price}`;
      priceRow.append(originalPrice);
    }
    details.append(priceRow);

    const addButton = document.createElement("button");
    addButton.type = "button";
    addButton.className = "w-full rounded-xl bg-red-600 py-2.5 text-xs font-bold text-white transition-colors hover:bg-red-700";
    addButton.textContent = "+ Add to Cart";
    addButton.addEventListener("click", () => addToCart(image.name, finalPrice));
    details.append(addButton);

    card.append(photo, details);
    gallery.append(card);
  });

  const heroImage = document.querySelector("#hero .relative.fade-up.d2 > div:first-child");
  const featuredProduct = FOOD_IMAGES.find((image) => image.name === "Wood-Fired Pizza");
  if (!heroImage || !featuredProduct || heroImage.querySelector("[data-featured-product]")) return;

  heroImage.classList.add("relative");
  const featuredPrice = Math.round(featuredProduct.price * (1 - featuredProduct.discount / 100));
  const featuredCard = document.createElement("div");
  featuredCard.dataset.featuredProduct = "";
  featuredCard.className = "absolute bottom-4 right-4 rounded-2xl bg-white/95 p-3 shadow-xl backdrop-blur sm:bottom-5 sm:right-5";
  const featuredName = document.createElement("p");
  featuredName.className = "text-xs font-bold text-b-900";
  featuredName.textContent = featuredProduct.name;
  const featuredAmount = document.createElement("p");
  featuredAmount.className = "mb-2 text-sm font-black text-red-600";
  featuredAmount.textContent = `Rs.${featuredPrice}`;
  const featuredButton = document.createElement("button");
  featuredButton.type = "button";
  featuredButton.className = "rounded-lg bg-red-600 px-3 py-2 text-xs font-bold text-white hover:bg-red-700";
  featuredButton.textContent = "+ Add to Cart";
  featuredButton.addEventListener("click", () => addToCart(featuredProduct.name, featuredPrice));
  featuredCard.append(featuredName, featuredAmount, featuredButton);
  heroImage.append(featuredCard);
}

function renderAdminImageLibrary() {
  const library = document.getElementById("product-image-library");
  if (!library) return;

  library.innerHTML = FOOD_IMAGES.map((image) => `
    <button type="button" onclick="addProductWithImage(${inlineArg(image.src)})" class="overflow-hidden rounded-xl border border-b-200 bg-white text-left transition hover:border-red-400">
      <img src="${escapeHTML(image.src)}" alt="${escapeHTML(image.name)}" loading="lazy" decoding="async" class="aspect-[4/3] w-full object-cover"/>
      <span class="block px-3 py-2 text-xs font-bold">${escapeHTML(image.name)}</span>
      <span class="block px-3 pb-3 text-[10px] text-red-600">Use photo</span>
    </button>`).join("");
}

function toggleImagePicker(containerId, inputId) {
  const picker = document.getElementById(containerId);
  const isOpening = picker.classList.contains("hidden");
  if (!isOpening) {
    picker.classList.add("hidden");
    return;
  }

  picker.innerHTML = FOOD_IMAGES.map((image) => `
    <button type="button" onclick="selectFoodImage(${inlineArg(image.src)},${inlineArg(inputId)},${inlineArg(containerId)})" class="overflow-hidden rounded-lg border border-b-200 text-left hover:border-red-400">
      <img src="${escapeHTML(image.src)}" alt="${escapeHTML(image.name)}" loading="lazy" class="aspect-square w-full object-cover"/>
      <span class="block truncate px-1.5 py-1 text-[10px] font-bold">${escapeHTML(image.name)}</span>
    </button>`).join("");
  picker.classList.remove("hidden");
}

function selectFoodImage(source, inputId, containerId) {
  document.getElementById(inputId).value = source;
  document.getElementById(containerId).classList.add("hidden");
}

function addProductWithImage(source) {
  document.getElementById("ap-img").value = source;
  document.getElementById("ap-m").classList.remove("hidden");
  document.getElementById("ap-n").focus();
}

renderFoodGallery();
