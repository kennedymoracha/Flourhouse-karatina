const DEMO_USERNAME = "admin";
const DEMO_PASSWORD = "flourhouse";
const ORDERS_KEY = "flourhouseOrders";
const AUTH_KEY = "flourhouseAdminSession";

const loginPanel = document.querySelector("[data-login-panel]");
const adminPanel = document.querySelector("[data-admin-panel]");
const loginForm = document.querySelector("[data-login-form]");
const loginError = document.querySelector("[data-login-error]");

const formatPrice = (price) => `KSh ${Number(price).toLocaleString("en-KE")}`;
const formatDate = (dateString) => {
  if (!dateString) return "Not set";
  const date = new Date(`${dateString}T12:00:00`);
  return Number.isNaN(date.getTime())
    ? dateString
    : date.toLocaleDateString("en-KE", { day: "numeric", month: "short", year: "numeric" });
};

const seedOrders = [
  {
    id: "FH-482910",
    createdAt: "2026-12-08T08:35:00.000Z",
    customerName: "Miriam W.",
    phone: "+254 700 111 222",
    email: "miriam@example.com",
    product: "Berry celebration cake",
    category: "Cakes",
    quantity: 1,
    unitPrice: 2800,
    total: 2800,
    pickupDate: "2026-12-12",
    pickupTime: "12:00 PM – 3:00 PM",
    notes: "Write 'Happy birthday Miriam' on top.",
    status: "Pending"
  },
  {
    id: "FH-482884",
    createdAt: "2026-12-07T14:20:00.000Z",
    customerName: "Brian K.",
    phone: "+254 711 333 444",
    email: "brian@example.com",
    product: "Cinnamon morning rolls",
    category: "Pastries",
    quantity: 3,
    unitPrice: 850,
    total: 2550,
    pickupDate: "2026-12-10",
    pickupTime: "9:00 AM – 12:00 PM",
    notes: "",
    status: "Preparing"
  }
];

function getOrders() {
  const stored = localStorage.getItem(ORDERS_KEY);
  if (!stored) {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(seedOrders));
    return seedOrders;
  }
  try {
    const orders = JSON.parse(stored);
    if (Array.isArray(orders)) return orders;
  } catch {
    localStorage.removeItem(ORDERS_KEY);
  }
  localStorage.setItem(ORDERS_KEY, JSON.stringify(seedOrders));
  return seedOrders;
}

function saveOrders(orders) {
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
}

function statusClass(status) {
  return `status-${String(status).toLowerCase()}`;
}

function renderOrders() {
  const orders = getOrders();
  const list = document.querySelector("[data-orders-list]");
  const search = document.querySelector("[data-order-search]");
  const statusFilter = document.querySelector("[data-status-filter]");
  const emptyMessage = document.querySelector("[data-empty-orders]");

  if (!list) return;

  const searchTerm = search?.value.trim().toLowerCase() || "";
  const selectedStatus = statusFilter?.value || "All";
  const visibleOrders = orders.filter((order) => {
    const searchable = [order.id, order.customerName, order.product]
      .join(" ")
      .toLowerCase();
    return (selectedStatus === "All" || order.status === selectedStatus)
      && searchable.includes(searchTerm);
  });
  const statuses = ["Pending", "Accepted", "Preparing", "Ready", "Completed", "Cancelled"];

  list.replaceChildren();
  visibleOrders.forEach((order) => {
    const row = document.createElement("article");
    row.className = "order-row";

    const orderDetails = document.createElement("div");
    orderDetails.className = "order-main";
    const orderId = document.createElement("strong");
    orderId.textContent = order.id;
    const product = document.createElement("span");
    product.textContent = `${order.quantity} × ${order.product}`;
    orderDetails.append(orderId, product);

    const customer = document.createElement("div");
    customer.className = "order-customer";
    const customerName = document.createElement("strong");
    customerName.textContent = order.customerName;
    const customerPhone = document.createElement("span");
    customerPhone.textContent = order.phone;
    customer.append(customerName, customerPhone);

    const pickup = document.createElement("div");
    pickup.className = "order-pickup";
    const pickupDate = document.createElement("strong");
    pickupDate.textContent = formatDate(order.pickupDate);
    const pickupTime = document.createElement("span");
    pickupTime.textContent = order.pickupTime;
    pickup.append(pickupDate, pickupTime);

    const total = document.createElement("strong");
    total.className = "order-total";
    total.textContent = formatPrice(order.total);

    const status = document.createElement("div");
    status.className = `order-status ${statusClass(order.status)}`;
    const statusSelect = document.createElement("select");
    statusSelect.setAttribute("aria-label", `Status for order ${order.id}`);
    statuses.forEach((value) => {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = value === "Ready" ? "Ready for pickup" : value;
      option.selected = value === order.status;
      statusSelect.append(option);
    });
    statusSelect.addEventListener("change", () => {
      const updatedOrders = getOrders().map((savedOrder) => (
        savedOrder.id === order.id ? { ...savedOrder, status: statusSelect.value } : savedOrder
      ));
      saveOrders(updatedOrders);
      renderOrders();
    });
    status.append(statusSelect);
    row.append(orderDetails, customer, pickup, total, status);
    list.append(row);
  });

  if (emptyMessage) emptyMessage.hidden = visibleOrders.length > 0;
  document.querySelector("[data-metric-all]").textContent = orders.length;
  document.querySelector("[data-metric-pending]").textContent = orders.filter((order) => order.status === "Pending").length;
  document.querySelector("[data-metric-progress]").textContent = orders.filter((order) => ["Accepted", "Preparing", "Ready"].includes(order.status)).length;
  document.querySelector("[data-metric-completed]").textContent = orders.filter((order) => order.status === "Completed").length;
}

function showAdmin() {
  if (loginPanel) loginPanel.hidden = true;
  if (adminPanel) adminPanel.hidden = false;
  renderOrders();
}

function showLogin() {
  if (loginPanel) loginPanel.hidden = false;
  if (adminPanel) adminPanel.hidden = true;
}

if (loginForm) {
  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const values = new FormData(loginForm);
    const username = values.get("username");
    const password = values.get("password");

    if (username !== DEMO_USERNAME || password !== DEMO_PASSWORD) {
      if (loginError) loginError.textContent = "That username or password isn't right. Please try again.";
      return;
    }

    localStorage.setItem(AUTH_KEY, "true");
    if (loginError) loginError.textContent = "";
    showAdmin();
  });
}

document.querySelector("[data-signout]")?.addEventListener("click", () => {
  localStorage.removeItem(AUTH_KEY);
  showLogin();
});

document.querySelector("[data-refresh]")?.addEventListener("click", renderOrders);
document.querySelector("[data-order-search]")?.addEventListener("input", renderOrders);
document.querySelector("[data-status-filter]")?.addEventListener("change", renderOrders);

if (localStorage.getItem(AUTH_KEY) === "true") showAdmin();
