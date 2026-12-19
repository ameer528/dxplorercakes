
"use strict";

/* =========================================
   D'XPLORER CAKES
   WhatsApp ordering and website interactions
========================================= */

const WHATSAPP_NUMBER = "2348127034480";

const products = [
  {
    id: "signature-wedding",
    name: "The Signature Wedding",
    category: "wedding",
    tag: "MADE TO CELEBRATE",
    desc: "Elegant, statement-making centrepieces for your once-in-a-lifetime day.",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: "classic-celebration",
    name: "Classic Celebration",
    category: "celebration",
    tag: "A CROWD FAVOURITE",
    desc: "A beautiful centrepiece for birthdays, milestones and happy days.",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: "custom-fondant",
    name: "Custom Fondant",
    category: "celebration",
    tag: "MADE YOUR WAY",
    desc: "A personal design, brought to life with care and imagination.",
    image: "https://images.unsplash.com/photo-1558301211-0d8c8d4f7f6a?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: "artisan-pastries",
    name: "Artisan Pastries",
    category: "pastry",
    tag: "FRESHLY BAKED",
    desc: "Flaky, golden and ready to make an ordinary day feel special.",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: "cream-cake",
    name: "Cream Cake",
    category: "celebration",
    tag: "SWEET MOMENTS",
    desc: "Soft, creamy layers finished for your favourite celebration.",
    image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: "sweet-bites",
    name: "Sweet Bites",
    category: "treats",
    tag: "LITTLE INDULGENCES",
    desc: "Small treats, big smiles. Perfect for sharing or keeping close.",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: "bread-selection",
    name: "Fresh Bread",
    category: "pastry",
    tag: "FROM OUR OVEN",
    desc: "Everyday bakery favourites, made for the table.",
    image: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: "occasion-cake",
    name: "The Occasion Cake",
    category: "treats",
    tag: "JUST BECAUSE",
    desc: "A thoughtful sweet surprise for someone worth celebrating.",
    image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=900&q=85"
  }
];

let cart = [];

/* =========================================
   ELEMENT REFERENCES
========================================= */

const grid = document.getElementById("productGrid");
const cartCount = document.getElementById("cartCount");
const cartDrawer = document.getElementById("cartDrawer");
const backdrop = document.getElementById("drawerBackdrop");
const cartItems = document.getElementById("cartItems");
const toast = document.getElementById("toast");

/* =========================================
   WHATSAPP INTEGRATION
========================================= */

function sendWhatsApp(message) {
  const cleanedNumber = WHATSAPP_NUMBER.replace(/\D/g, "");

  if (!cleanedNumber) {
    notify("WhatsApp number is not configured.");
    return;
  }

  const whatsappURL =
    `https://wa.me/${cleanedNumber}?text=${encodeURIComponent(message)}`;

  // Direct navigation avoids mobile popup-blocking issues.
  window.location.href = whatsappURL;
}

/* =========================================
   NOTIFICATIONS
========================================= */

let toastTimer;

function notify(message) {
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

/* =========================================
   PRODUCT CATALOGUE
========================================= */

function renderProducts(filter = "all") {
  if (!grid) return;

  const shownProducts = products.filter(product =>
    filter === "all" || product.category === filter
  );

  grid.innerHTML = shownProducts.map(product => `
    <article class="product-card">
      <div class="product-photo">
        <img
          loading="lazy"
          src="${product.image}"
          alt="${product.name}"
        />

        <span class="product-tag">${product.tag}</span>

        <button
          class="add-product"
          type="button"
          data-add="${product.id}"
          aria-label="Add ${product.name} to order bag"
        >+</button>
      </div>

      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${product.desc}</p>
      </div>
    </article>
  `).join("");
}

/* =========================================
   SHOPPING CART
========================================= */

function updateCart() {
  if (!cartCount || !cartItems) return;

  const totalItems = cart.reduce(
    (total, item) => total + item.qty,
    0
  );

  cartCount.textContent = totalItems;

  if (cart.length === 0) {
    cartItems.innerHTML = `
      <div class="empty-cart">
        Your bag is waiting for something sweet.
      </div>
    `;
    return;
  }

  cartItems.innerHTML = cart.map(item => `
    <div class="cart-line">
      <img src="${item.image}" alt="${item.name}" />

      <div>
        <h4>${item.name}</h4>
        <p>Price confirmed after design review</p>

        <div class="qty-controls">
          <button
            type="button"
            data-minus="${item.id}"
            aria-label="Decrease quantity"
          >−</button>

          <span>${item.qty}</span>

          <button
            type="button"
            data-plus="${item.id}"
            aria-label="Increase quantity"
          >+</button>
        </div>
      </div>

      <button
        class="remove-line"
        type="button"
        data-remove="${item.id}"
        aria-label="Remove ${item.name}"
      >×</button>
    </div>
  `).join("");
}

function addToCart(id) {
  const product = products.find(item => item.id === id);

  if (!product) return;

  const existingItem = cart.find(item => item.id === id);

  if (existingItem) {
    existingItem.qty++;
  } else {
    cart.push({
      ...product,
      qty: 1
    });
  }

  updateCart();
  notify(`${product.name} added to your bag`);
}

/* =========================================
   CART DRAWER
========================================= */

function openCart() {
  if (!cartDrawer || !backdrop) return;

  cartDrawer.classList.add("open");
  backdrop.classList.add("show");

  cartDrawer.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  if (!cartDrawer || !backdrop) return;

  cartDrawer.classList.remove("open");
  backdrop.classList.remove("show");

  cartDrawer.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

/* =========================================
   PRODUCT BUTTON EVENTS
========================================= */

if (grid) {
  grid.addEventListener("click", event => {
    const button = event.target.closest("[data-add]");

    if (!button) return;

    addToCart(button.dataset.add);
  });
}

/* =========================================
   PRODUCT FILTERS
========================================= */

const filters = document.getElementById("filters");

if (filters) {
  filters.addEventListener("click", event => {
    const button = event.target.closest("[data-filter]");

    if (!button) return;

    document.querySelectorAll(".filter").forEach(filterButton => {
      filterButton.classList.toggle(
        "active",
        filterButton === button
      );
    });

    renderProducts(button.dataset.filter);
  });
}

/* =========================================
   CART OPEN AND CLOSE EVENTS
========================================= */

const openCartButton = document.getElementById("openCart");
const closeCartButton = document.getElementById("closeCart");

if (openCartButton) {
  openCartButton.addEventListener("click", openCart);
}

if (closeCartButton) {
  closeCartButton.addEventListener("click", closeCart);
}

if (backdrop) {
  backdrop.addEventListener("click", closeCart);
}

/* =========================================
   CART QUANTITY AND REMOVE EVENTS
========================================= */

if (cartItems) {
  cartItems.addEventListener("click", event => {
    const plusButton = event.target.closest("[data-plus]");
    const minusButton = event.target.closest("[data-minus]");
    const removeButton = event.target.closest("[data-remove]");

    if (plusButton) {
      const item = cart.find(
        product => product.id === plusButton.dataset.plus
      );

      if (item) item.qty++;
    }

    if (minusButton) {
      const item = cart.find(
        product => product.id === minusButton.dataset.minus
      );

      if (item) {
        item.qty--;
      }

      cart = cart.filter(item => item.qty > 0);
    }

    if (removeButton) {
      cart = cart.filter(
        item => item.id !== removeButton.dataset.remove
      );
    }

    updateCart();
  });
}

/* =========================================
   WHATSAPP CART CHECKOUT
========================================= */

const checkoutButton = document.getElementById("checkoutButton");

if (checkoutButton) {
  checkoutButton.addEventListener("click", () => {
    if (cart.length === 0) {
      notify("Add a creation to your bag first.");
      return;
    }

    const orderLines = cart.map(item =>
      `- ${item.name} x ${item.qty}`
    ).join("\n");

    const message = `
Hello D'Xplorer Cakes!

I'd like to enquire about placing an order.

MY ORDER:
${orderLines}

Please share the prices, availability and next steps.

Thank you!
    `.trim();

    sendWhatsApp(message);
  });
}

/* =========================================
   CUSTOM CAKE ENQUIRY FORM
========================================= */

const customForm = document.getElementById("customForm");

if (customForm) {
  customForm.addEventListener("submit", event => {
    event.preventDefault();

    const formData = new FormData(customForm);

    const data = Object.fromEntries(
      formData.entries()
    );

    const message = `
Hello D'Xplorer Cakes!

I'd like to enquire about a custom cake.

CUSTOM CAKE DETAILS:

Name: ${data.name || "Not provided"}
Phone: ${data.phone || "Not provided"}
Occasion: ${data.occasion || "Not specified"}
Needed by: ${data.date || "Not specified"}
Serving size: ${data.size || "Not specified"}

Design and additional details:
${data.details || "I'd like to discuss my requirements."}

Please get back to me with a quote.

Thank you!
    `.trim();

    sendWhatsApp(message);
  });
}

/* =========================================
   MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    mainNav.classList.toggle("show");
  });

  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("show");
    });
  });
}

/* =========================================
   FLOATING WHATSAPP CONTACT BUTTON
========================================= */

function createWhatsAppButton() {
  if (document.querySelector(".whatsapp-float")) return;

  const button = document.createElement("a");

  button.className = "whatsapp-float";

  button.href =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      "Hello D'Xplorer Cakes! I'd like to make an enquiry."
    )}`;

  button.target = "_blank";
  button.rel = "noopener noreferrer";
  button.setAttribute(
    "aria-label",
    "Chat with D'Xplorer Cakes on WhatsApp"
  );

  button.innerHTML = `
    <span class="whatsapp-icon">◉</span>
    <span class="whatsapp-label">Chat with us</span>
  `;

  document.body.appendChild(button);
}

/* =========================================
   FOOTER YEAR
========================================= */

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

/* =========================================
   INITIALIZE WEBSITE
========================================= */

renderProducts();
updateCart();
createWhatsAppButton();
