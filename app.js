const products = [
  {
    id: "berry-celebration-cake",
    name: "Berry celebration cake",
    category: "Cakes",
    price: 2800,
    description: "Vanilla sponge, silky cream & a tumble of berries.",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80",
    tag: "A house favourite"
  },
  {
    id: "chocolate-cloud-cake",
    name: "Chocolate cloud cake",
    category: "Cakes",
    price: 3200,
    description: "Deep chocolate layers with a soft, dreamy finish.",
    image: "https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&w=800&q=80",
    tag: "Chocolate lover"
  },
  {
    id: "vanilla-cupcake-box",
    name: "Vanilla cupcake box",
    category: "Cakes",
    price: 1200,
    description: "Six fluffy little cakes, swirled and ready to share.",
    image: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=800&q=80",
    tag: "Box of 6"
  },
  {
    id: "cinnamon-morning-rolls",
    name: "Cinnamon morning rolls",
    category: "Pastries",
    price: 850,
    description: "A soft, buttery batch with a cinnamon-sugar swirl.",
    image: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=800&q=80",
    tag: "Best with tea"
  },
  {
    id: "butter-croissants",
    name: "Butter croissants",
    category: "Pastries",
    price: 350,
    description: "Golden, flaky layers, baked fresh each morning.",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80",
    tag: "Fresh daily"
  },
  {
    id: "strawberry-shortcake",
    name: "Strawberry shortcake",
    category: "Cakes",
    price: 2600,
    description: "Cloud-soft sponge, fresh strawberries & cream.",
    image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80",
    tag: "Seasonal favourite"
  },
  {
    id: "sourdough-loaf",
    name: "Country sourdough loaf",
    category: "Bread",
    price: 600,
    description: "A slow rise, a crisp crust, and a lovely soft middle.",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80",
    tag: "Slow fermented"
  },
  {
    id: "lemon-drizzle-loaf",
    name: "Lemon drizzle loaf",
    category: "Pastries",
    price: 950,
    description: "Bright lemon, tender crumb, just enough sweetness.",
    image: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=800&q=80",
    tag: "A little sunshine"
  }
];

const formatPrice = (price) => `KSh ${price.toLocaleString("en-KE")}`;
const orderEmail = "orders@flourhouse.example";
const formatDateInput = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

function productCard(product) {
  return `
    <article class="product-card">
      <a class="product-image" href="order.html?product=${encodeURIComponent(product.id)}" aria-label="Order ${product.name}">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <span class="product-tag">${product.tag}</span>
      </a>
      <div class="product-info">
        <p class="product-category">${product.category}</p>
        <div class="product-title-row"><h3>${product.name}</h3><span class="product-price">${formatPrice(product.price)}</span></div>
        <p class="product-description">${product.description}</p>
        <a class="buy-button" href="order.html?product=${encodeURIComponent(product.id)}">Buy now <span aria-hidden="true">→</span></a>
      </div>
    </article>`;
}

document.querySelectorAll("[data-year]").forEach((node) => {
  node.textContent = new Date().getFullYear();
});

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });
  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    });
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mainNav.classList.contains("is-open")) {
      mainNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      menuToggle.focus();
    }
  });
}

const featuredProducts = document.querySelector("[data-featured-products]");
if (featuredProducts) {
  featuredProducts.innerHTML = products.slice(0, 4).map(productCard).join("");
}

const shopGrid = document.querySelector("[data-shop-products]");
if (shopGrid) {
  const count = document.querySelector("[data-product-count]");
  const renderProducts = (category) => {
    const matches = category === "All" ? products : products.filter((product) => product.category === category);
    shopGrid.innerHTML = matches.map(productCard).join("");
    if (count) count.textContent = matches.length;
  };
  renderProducts("All");
  document.querySelectorAll("[data-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelector(".filter-button.active")?.classList.remove("active");
      button.classList.add("active");
      renderProducts(button.dataset.filter);
    });
  });
}

const orderProduct = document.querySelector("[data-order-product]");
if (orderProduct) {
  const requestedId = new URLSearchParams(window.location.search).get("product");
  const selectedProduct = requestedId
    ? products.find((product) => product.id === requestedId)
    : products[0];
  const orderForm = document.querySelector("[data-order-form]");
  const message = document.querySelector("[data-order-message]");

  if (!selectedProduct) {
    orderProduct.innerHTML = '<p class="form-message">We couldn’t find that bake. Please head back to the shop and choose another.</p>';
    if (orderForm) orderForm.hidden = true;
    document.querySelector(".order-summary")?.classList.add("is-invalid");
  } else {
    orderProduct.innerHTML = `
      <div class="summary-product">
        <img src="${selectedProduct.image}" alt="${selectedProduct.name}">
        <div><h3>${selectedProduct.name}</h3><p>${selectedProduct.category}</p><strong>${formatPrice(selectedProduct.price)}</strong></div>
      </div>`;
    let quantity = 1;
    const quantityDisplay = document.querySelector("[data-quantity]");
    const subtotalDisplay = document.querySelector("[data-subtotal]");
    const totalDisplay = document.querySelector("[data-total]");
    const updateTotal = () => {
      const total = selectedProduct.price * quantity;
      if (quantityDisplay) quantityDisplay.textContent = quantity;
      if (subtotalDisplay) subtotalDisplay.textContent = formatPrice(total);
      if (totalDisplay) totalDisplay.textContent = formatPrice(total);
    };
    document.querySelector("[data-quantity-minus]")?.addEventListener("click", () => {
      quantity = Math.max(1, quantity - 1);
      updateTotal();
    });
    document.querySelector("[data-quantity-plus]")?.addEventListener("click", () => {
      quantity = Math.min(99, quantity + 1);
      updateTotal();
    });
    updateTotal();

    const pickupDate = orderForm?.elements.namedItem("pickupDate");
    if (pickupDate instanceof HTMLInputElement) {
      const earliest = new Date();
      earliest.setDate(earliest.getDate() + 1);
      pickupDate.min = formatDateInput(earliest);
    }

    orderForm?.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!orderForm.reportValidity()) return;
      const values = new FormData(orderForm);
      const fullName = `${values.get("firstName")} ${values.get("lastName")}`.trim();
      const orderTotal = selectedProduct.price * quantity;
      const orderRecord = {
        id: `FH-${Date.now().toString().slice(-6)}`,
        createdAt: new Date().toISOString(),
        customerName: fullName,
        phone: values.get("phone"),
        email: values.get("email"),
        product: selectedProduct.name,
        category: selectedProduct.category,
        quantity,
        unitPrice: selectedProduct.price,
        total: orderTotal,
        pickupDate: values.get("pickupDate"),
        pickupTime: values.get("pickupTime"),
        payment: values.get("payment"),
        notes: values.get("notes") || "",
        status: "Pending"
      };
      const savedOrders = JSON.parse(localStorage.getItem("flourhouseOrders") || "[]");
      savedOrders.unshift(orderRecord);
      localStorage.setItem("flourhouseOrders", JSON.stringify(savedOrders));
      const messageBody = [
        `Hello Flourhouse, I'd like to place an order.`,
        ``,
        `Name: ${fullName}`,
        `Phone: ${values.get("phone")}`,
        `Email: ${values.get("email")}`,
        `Item: ${selectedProduct.name}`,
        `Quantity: ${quantity}`,
        `Total: ${formatPrice(orderTotal)}`,
        `Pickup date: ${values.get("pickupDate")}`,
        `Pickup time: ${values.get("pickupTime")}`,
        `Payment preference: ${values.get("payment")}`,
        `Notes: ${values.get("notes") || "None"}`
      ].join("\n");
      const subject = encodeURIComponent(`Order request — ${selectedProduct.name}`);
      const body = encodeURIComponent(messageBody);
      if (message) {
        message.textContent = "Your email app should open with your order details. Review and send it to complete your request.";
      }
      window.location.href = `mailto:${orderEmail}?subject=${subject}&body=${body}`;
    });
  }
}

const bookingForm = document.querySelector("[data-booking-form]");
if (bookingForm) {
  const bookingDate = bookingForm.elements.namedItem("date");
  if (bookingDate instanceof HTMLInputElement) {
    const earliest = new Date();
    earliest.setDate(earliest.getDate() + 7);
    bookingDate.min = formatDateInput(earliest);
  }
  document.querySelectorAll("[data-service]").forEach((link) => {
    link.addEventListener("click", () => {
      const service = bookingForm.elements.namedItem("service");
      if (service instanceof HTMLSelectElement) service.value = link.dataset.service || "";
    });
  });
  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!bookingForm.reportValidity()) return;
    const values = new FormData(bookingForm);
    const details = [
      `Hello Flourhouse, I'd like to enquire about a celebration.`,
      ``,
      `Name: ${values.get("name")}`,
      `Phone: ${values.get("phone")}`,
      `Email: ${values.get("email") || "Not provided"}`,
      `Service: ${values.get("service")}`,
      `Date: ${values.get("date")}`,
      `Details: ${values.get("details") || "None"}`
    ].join("\n");
    const subject = encodeURIComponent(`Celebration enquiry — ${values.get("service")}`);
    const body = encodeURIComponent(details);
    const message = document.querySelector("[data-booking-message]");
    if (message) message.textContent = "Your email app should open with your enquiry. Review and send it to complete your request.";
    bookingForm.classList.add("is-submitted");
    window.location.href = `mailto:${orderEmail}?subject=${subject}&body=${body}`;
  });
}

const contactForm = document.querySelector("[data-contact-form]");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;
    const values = new FormData(contactForm);
    const details = [
      `Hello Flourhouse,`,
      ``,
      `Name: ${values.get("name")}`,
      `Email: ${values.get("email")}`,
      `Phone: ${values.get("phone") || "Not provided"}`,
      `Subject: ${values.get("subject")}`,
      ``,
      `${values.get("message")}`
    ].join("\n");
    const subject = encodeURIComponent(`Website enquiry — ${values.get("subject")}`);
    const body = encodeURIComponent(details);
    const message = document.querySelector("[data-contact-message]");
    if (message) message.textContent = "Your email app should open with this message. Review and send it to reach our team.";
    window.location.href = `mailto:${orderEmail}?subject=${subject}&body=${body}`;
  });
}
