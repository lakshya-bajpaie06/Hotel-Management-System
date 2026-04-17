// = MAIN DATA THAT WE HAVE SELF CREATED  =

const rooms = [
  { id: 1, name: "Prime Minister's Palace", type: "Standard", price: 1500, available: true, capacity: 2, amenities: ["WiFi", "TV", "Mini Bar"] },
  { id: 2, name: "White House", type: "Deluxe", price: 2800, available: true, capacity: 2, amenities: ["WiFi", "TV", "Mini Bar", "Balcony", "Jacuzzi"] },
  { id: 3, name: "Royal Suite", type: "Suite", price: 2520, available: false, capacity: 4, amenities: ["WiFi", "TV", "Mini Bar", "Balcony", "Jacuzzi", "Living Room"] },
  { id: 4, name: "Presidential Palace", type: "Presidential", price: 11200, available: true, capacity: 6, amenities: ["WiFi", "TV", "Mini Bar", "Balcony", "Jacuzzi", "Living Room", "Butler Service", "Private Pool"] },
  { id: 5, name: "Sachivalaya", type: "Standard", price: 1600, available: true, capacity: 2, amenities: ["WiFi", "TV", "Mini Bar"] },
  { id: 6, name: "Royal Palace", type: "Deluxe", price: 3100, available: false, capacity: 3, amenities: ["WiFi", "TV", "Mini Bar", "Balcony"] },
  { id: 7, name: "Grand Suite", type: "Suite", price: 5800, available: true, capacity: 4, amenities: ["WiFi", "TV", "Mini Bar", "Balcony", "Jacuzzi", "Living Room"] },
  { id: 8, name: "Deluxe Room", type: "Standard", price: 1400, available: true, capacity: 2, amenities: ["WiFi", "TV"] },
];

const recentBookings = [
  { id: "BK-001", guestName: "Lakshya Bajpaie", room: "Presidential Palace", checkIn: "2026-04-10", checkOut: "2026-04-15", status: "Confirmed", amount: 6000 },
  { id: "BK-002", guestName: "Yugraj Saxena", room: "White House", checkIn: "2026-04-11", checkOut: "2026-04-14", status: "Checked In", amount: 1560 },
  { id: "BK-003", guestName: "Akshit kumar", room: "Prime Minister's Palace", checkIn: "2026-04-12", checkOut: "2026-04-16", status: "Pending", amount: 1120 },
  { id: "BK-004", guestName: "Deepanshu Pal", room: "Sachivalaya", checkIn: "2026-04-09", checkOut: "2026-04-11", status: "Checked Out", amount: 300 },
  { id: "BK-005", guestName: "Prakhar singh", room: "Royal Palace", checkIn: "2026-04-13", checkOut: "2026-04-18", status: "Confirmed", amount: 2900 },
  { id: "BK-006", guestName: "Shaurya Pratap Singh", room: "Deluxe Room", checkIn: "2026-04-13", checkOut: "2026-04-18", status: "Confirmed", amount: 2900 },
];

const customers = [
  { id: 1, name: "Lakshya Bajpaie", phone: " +91 94576-56782", email: "bajpaielakshya@gmail.com", room: "Presidential Palace", status: "VIP", totalStays: 12 },
  { id: 2, name: "Yugraj Saxena", phone: "+91 97345-67896", email: "yugrajsaxena@gmail.com", room: "White House", status: "VIP", totalStays: 15 },
  { id: 3, name: "Akshit kumar", phone: "+91 99456-7890", email: "akshitkumar@gmail.com", room: "Prime Ministers Palace", status: "Active", totalStays: 3 },
  { id: 4, name: "Deepanshu Pal", phone: "+91 89567-82901", email: "deepanshupal@gmail.com", room: "Sachivalaya", status: "Checked Out", totalStays: 8 },
  { id: 5, name: "Prakhar singh", phone: "+91 90678-90182", email: "prakharsingh@gmail.com", room: "Royal palace", status: "Reserved", totalStays: 2 },
  { id: 6, name: "Shaurya Pratap singh", phone: "+91 98789-01234", email: "shauryapratap@gmail.com", room: "Deluxe Room", status: "Active", totalStays: 5 },
];

const invoices = [
  { id: "INV-001", guestName: "Lakshya Bajpaie", room: "Presidential Palace", checkIn: "2026-04-10", checkOut: "2026-04-15", roomCharges: 11200, services: 850, tax: 685, total: 12735, status: "Paid" },
  { id: "INV-002", guestName: "Yugraj singh", room: "White House", checkIn: "2026-04-11", checkOut: "2026-04-14", roomCharges: 2800, services: 220, tax: 178, total: 3198, status: "Paid" },
  { id: "INV-003", guestName: "Akshit kumar", room: "Prime Ministers Palace", checkIn: "2026-04-12", checkOut: "2026-04-16", roomCharges: 1500, services: 150, tax: 127, total: 1777, status: "Partial" },
  { id: "INV-004", guestName: "Deepanshu Pal", room: "Sachivalaya", checkIn: "2026-04-09", checkOut: "2026-04-11", roomCharges: 1600, services: 45, tax: 35, total: 1680, status: "Paid" },
  { id: "INV-005", guestName: "Prakhar singh", room: "Royal Palace", checkIn: "2026-04-13", checkOut: "2026-04-18", roomCharges: 3100, services: 420, tax: 332, total: 3852, status: "Unpaid" },
  { id: "INV-006", guestName: "Shaurya Pratap singh", room: "Deluxe Room", checkIn: "2026-04-13", checkOut: "2026-04-18", roomCharges: 1400, services: 420, tax: 332, total: 3652, status: "Unpaid" },
];

const monthlyRevenue = [
  { month: "Jan", revenue: 42000 }, { month: "Feb", revenue: 38000 }, { month: "Mar", revenue: 55000 },
  { month: "Apr", revenue: 47000 }, { month: "May", revenue: 62000 }, { month: "Jun", revenue: 58000 },
  { month: "Jul", revenue: 71000 }, { month: "Aug", revenue: 68000 }, { month: "Sep", revenue: 53000 },
  { month: "Oct", revenue: 49000 }, { month: "Nov", revenue: 44000 }, { month: "Dec", revenue: 76000 },
];

const occupancyData = [
  { month: "Jan", rate: 72 }, { month: "Feb", rate: 65 }, { month: "Mar", rate: 81 },
  { month: "Apr", rate: 78 }, { month: "May", rate: 88 }, { month: "Jun", rate: 85 },
  { month: "Jul", rate: 94 }, { month: "Aug", rate: 91 }, { month: "Sep", rate: 76 },
  { month: "Oct", rate: 70 }, { month: "Nov", rate: 63 }, { month: "Dec", rate: 96 },
];

// ===== STATE =====
let currentPage = "dashboard";
let sidebarCollapsed = false;
let currentRoomType = "All";
let currentCustomerStatus = "All";

// ===== HELPERS =====

function getBadgeClass(status) {
  const map = {
    "Confirmed": "badge-confirmed", "Active": "badge-active", "Paid": "badge-paid",
    "Pending": "badge-pending", "Reserved": "badge-reserved", "Partial": "badge-partial",
    "Checked In": "badge-checked-in", "VIP": "badge-vip",
    "Checked Out": "badge-checked-out", "Unpaid": "badge-unpaid",
    "Available": "badge-available", "Occupied": "badge-occupied"
  };
  return map[status] || "";
}

function formatMoney(n) {
  return "" + n.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 0 });
}

// ===== TOAST =====

let toastId = 0;
function showToast(message, type = "success") {
  const container = document.getElementById("toastContainer");
  const id = ++toastId;
  const icons = {
    success: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
    error: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>'
  };
  const el = document.createElement("div");
  el.className = "toast " + type;
  el.id = "toast-" + id;
  el.innerHTML = `${icons[type]}<p>${message}</p><button class="toast-close" onclick="removeToast(${id})"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>`;
  container.appendChild(el);
  setTimeout(() => removeToast(id), 4000);
}

function removeToast(id) {
  const el = document.getElementById("toast-" + id);
  if (el) { el.style.opacity = "0"; el.style.transform = "translateX(100%)"; setTimeout(() => el.remove(), 300); }
}

// ===== NAVIGATION =====
function navigateTo(page, event) {
  if (event) event.preventDefault();
  currentPage = page;

  document.querySelectorAll(".page").forEach(p => p.style.display = "none");
  const target = document.getElementById("page-" + page);
  if (target) target.style.display = "block";

  document.querySelectorAll(".nav-item[data-page]").forEach(n => n.classList.remove("active"));
  const navItem = document.querySelector(`.nav-item[data-page="${page}"]`);
  if (navItem) navItem.classList.add("active");

  // Close mobile sidebar
  document.getElementById("sidebar").classList.remove("mobile-open");
  document.getElementById("mobileOverlay").classList.remove("show");

  // Init page-specific content
  if (page === "dashboard") initDashboard();
  if (page === "rooms") initRooms();
  if (page === "customers") initCustomers();
  if (page === "billing") initBilling();
  if (page === "booking") initBookingForm();
}

// ===== SIDEBAR =====
function toggleSidebar() {
  sidebarCollapsed = !sidebarCollapsed;
  const sidebar = document.getElementById("sidebar");
  const main = document.getElementById("mainContent");
  const icon = document.getElementById("collapseIcon");
  sidebar.classList.toggle("collapsed", sidebarCollapsed);
  main.classList.toggle("sidebar-collapsed", sidebarCollapsed);
  icon.innerHTML = sidebarCollapsed
    ? '<polyline points="9 18 15 12 9 6"/>'
    : '<polyline points="15 18 9 12 15 6"/>';
}

function toggleMobileSidebar() {
  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("mobileOverlay");
  sidebar.classList.toggle("mobile-open");
  overlay.classList.toggle("show");
}

// = LOGIN KA CODE =

function handleLogin(e) {
  e.preventDefault();
  const btn = document.getElementById("loginBtn");
  btn.innerHTML = '<div class="spinner"></div>';
  btn.disabled = true;
  setTimeout(() => {
    document.getElementById("loginPage").style.display = "none";
    document.getElementById("appContainer").style.display = "flex";
    initDashboard();
    showToast("Welcome back, Administrator!", "success");
  }, 1200);
}

function handleLogout() {
  document.getElementById("appContainer").style.display = "none";
  document.getElementById("loginPage").style.display = "flex";
  const btn = document.getElementById("loginBtn");
  btn.innerHTML = "Sign In";
  btn.disabled = false;
}

function togglePassword() {
  const input = document.getElementById("loginPassword");
  input.type = input.type === "password" ? "text" : "password";
}

// = DASHBOARD KA CODE =

function initDashboard() {
  renderStats();
  renderRevenueChart();
  renderOccupancyChart();
  renderBookingsTable();
}

function renderStats() {
  const stats = [
    { title: "Total Bookings", value: "1,284", change: "+12.5% from last month", positive: true, icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><path d="M9 16l2 2 4-4"/></svg>' },
    { title: "Available Rooms", value: "42", change: "6 rooms reserved today", positive: true, icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 7v11a2 2 0 002 2h14a2 2 0 002-2V7"/><path d="M21 7H3l2-4h14l2 4z"/></svg>' },
    { title: "Revenue", value: "284,500", change: "+8.2% from last month", positive: true, icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>' },
    { title: "Total Guests", value: "856", change: "+23 new this week", positive: true, icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>' },
  ];

  const grid = document.getElementById("statsGrid");
  grid.innerHTML = stats.map((s, i) => `
    <div class="stat-card animate-fade" style="animation-delay:${i * 100}ms">
      <div class="stat-card-header">
        <div>
          <p class="stat-card-label">${s.title}</p>
          <p class="stat-card-value">${s.value}</p>
          <p class="stat-card-change ${s.positive ? 'positive' : 'negative'}">${s.change}</p>
        </div>
        <div class="stat-card-icon">${s.icon}</div>
      </div>
    </div>
  `).join("");
}

function renderRevenueChart() {
  const canvas = document.getElementById("revenueCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  canvas.width = rect.width * dpr;
  canvas.height = rect.height * dpr;
  ctx.scale(dpr, dpr);

  const w = rect.width, h = rect.height;
  const pad = { top: 20, right: 20, bottom: 40, left: 60 };
  const cw = w - pad.left - pad.right;
  const ch = h - pad.top - pad.bottom;
  const maxVal = Math.max(...monthlyRevenue.map(d => d.revenue));
  const stepX = cw / (monthlyRevenue.length - 1);

  ctx.clearRect(0, 0, w, h);

  // Grid
  ctx.strokeStyle = "rgba(255,255,255,0.06)";
  ctx.lineWidth = 1;
  for (let i = 0; i <= 4; i++) {
    const y = pad.top + (ch / 4) * i;
    ctx.beginPath(); ctx.moveTo(pad.left, y); ctx.lineTo(w - pad.right, y); ctx.stroke();
    ctx.fillStyle = "rgba(255,255,255,0.3)";
    ctx.font = "11px Inter, sans-serif";
    ctx.textAlign = "right";
    ctx.fillText("$" + Math.round((maxVal - (maxVal / 4) * i) / 1000) + "k", pad.left - 10, y + 4);
  }

  // X labels
  ctx.fillStyle = "rgba(255,255,255,0.3)";
  ctx.textAlign = "center";
  monthlyRevenue.forEach((d, i) => ctx.fillText(d.month, pad.left + stepX * i, h - 10));

  // Gradient fill

  const grad = ctx.createLinearGradient(0, pad.top, 0, h - pad.bottom);
  grad.addColorStop(0, "rgba(196,155,65,0.3)");
  grad.addColorStop(1, "rgba(196,155,65,0)");

  ctx.beginPath();
  ctx.moveTo(pad.left, h - pad.bottom);
  monthlyRevenue.forEach((d, i) => {
    const x = pad.left + stepX * i;
    const y = pad.top + ch * (1 - d.revenue / maxVal);
    if (i === 0) ctx.lineTo(x, y);
    else {
      const px = pad.left + stepX * (i - 1);
      const py = pad.top + ch * (1 - monthlyRevenue[i - 1].revenue / maxVal);
      const cpx = (px + x) / 2;
      ctx.bezierCurveTo(cpx, py, cpx, y, x, y);
    }
  });
  ctx.lineTo(pad.left + stepX * (monthlyRevenue.length - 1), h - pad.bottom);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();

  // Line
  ctx.beginPath();
  monthlyRevenue.forEach((d, i) => {
    const x = pad.left + stepX * i;
    const y = pad.top + ch * (1 - d.revenue / maxVal);
    if (i === 0) ctx.moveTo(x, y);
    else {
      const px = pad.left + stepX * (i - 1);
      const py = pad.top + ch * (1 - monthlyRevenue[i - 1].revenue / maxVal);
      ctx.bezierCurveTo((px + x) / 2, py, (px + x) / 2, y, x, y);
    }
  });
  ctx.strokeStyle = "#c49b41";
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Dots
  monthlyRevenue.forEach((d, i) => {
    const x = pad.left + stepX * i;
    const y = pad.top + ch * (1 - d.revenue / maxVal);
    ctx.beginPath(); ctx.arc(x, y, 4, 0, Math.PI * 2); ctx.fillStyle = "#c49b41"; ctx.fill();
    ctx.beginPath(); ctx.arc(x, y, 2, 0, Math.PI * 2); ctx.fillStyle = "#0f1319"; ctx.fill();
  });
}

function renderOccupancyChart() {
  const container = document.getElementById("occupancyChart");
  if (!container) return;
  container.innerHTML = occupancyData.map((d, i) => `
    <div class="bar-col">
      <span class="bar-col-value">${d.rate}%</span>
      <div class="bar-col-bar" style="height:0;animation:growUp 0.6s ${i * 80}ms ease-out forwards;height:${(d.rate / 100) * 200}px;"></div>
      <span class="bar-col-label">${d.month}</span>
    </div>
  `).join("");
}

function renderBookingsTable() {
  const table = document.getElementById("bookingsTable");
  if (!table) return;
  table.innerHTML = `
    <thead><tr>
      <th>ID</th><th>Guest</th><th>Room</th><th>Check In</th><th>Check Out</th><th>Status</th><th class="text-right">Amount</th>
    </tr></thead>
    <tbody>
      ${recentBookings.map((b, i) => `
        <tr class="animate-fade" style="animation-delay:${400 + i * 80}ms">
          <td class="mono">${b.id}</td>
          <td>${b.guestName}</td>
          <td style="color:var(--text-muted)">${b.room}</td>
          <td style="color:var(--text-muted)">${b.checkIn}</td>
          <td style="color:var(--text-muted)">${b.checkOut}</td>
          <td><span class="badge ${getBadgeClass(b.status)}">${b.status}</span></td>
          <td class="text-right font-medium">${formatMoney(b.amount)}</td>
        </tr>
      `).join("")}
    </tbody>
  `;
}

// = ROOMS KA JS CODE =

function initRooms() {
  const filtersContainer = document.getElementById("roomTypeFilters");
  const types = ["All", "Standard", "Deluxe", "Suite", "Presidential"];
  filtersContainer.innerHTML = types.map(t =>
    `<button class="filter-btn ${currentRoomType === t ? 'active' : ''}" onclick="setRoomTypeFilter('${t}')">${t}</button>`
  ).join("");
  filterRooms();
}

function setRoomTypeFilter(type) {
  currentRoomType = type;
  initRooms();
}

function filterRooms() {
  const search = (document.getElementById("roomSearch")?.value || "").toLowerCase();
  const avail = document.getElementById("roomAvailFilter")?.value || "All";

  const filtered = rooms.filter(r => {
    const matchSearch = r.name.toLowerCase().includes(search);
    const matchType = currentRoomType === "All" || r.type === currentRoomType;
    const matchAvail = avail === "All" || (avail === "Available" ? r.available : !r.available);
    return matchSearch && matchType && matchAvail;
  });

  const grid = document.getElementById("roomsGrid");
  if (filtered.length === 0) {
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;">
      <div class="empty-state-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg></div>
      <h3>No rooms found</h3><p>Try adjusting your filters</p>
    </div>`;
    return;
  }

  grid.innerHTML = filtered.map((r, i) => `
    <div class="room-card animate-fade" style="animation-delay:${i * 80}ms">
      <div class="room-card-img">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/></svg>
        <div class="room-card-badge"><span class="badge ${r.available ? 'badge-available' : 'badge-occupied'}">${r.available ? 'Available' : 'Occupied'}</span></div>
      </div>
      <div class="room-card-body">
        <div class="room-card-header">
          <div>
            <div class="room-card-name">${r.name}</div>
            <div class="room-card-type">${r.type}</div>
          </div>
          <div class="room-card-price">₹${r.price}<span>/night</span></div>
        </div>
        <div class="room-card-capacity">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
          ${r.capacity} guests
        </div>
        <div class="room-card-amenities">
          ${r.amenities.slice(0, 4).map(a => `<span class="room-card-amenity">${a}</span>`).join("")}
          ${r.amenities.length > 4 ? `<span class="room-card-amenity">+${r.amenities.length - 4}</span>` : ""}
        </div>
        <button class="btn-book" onclick="navigateTo('booking')">Book Now</button>
      </div>
    </div>
  `).join("");
}

// = BOOKING  KA JS CODE =

function initBookingForm() {
  const select = document.getElementById("bookingRoomSelect");
  if (!select) return;
  select.innerHTML = '<option value="">Select a room</option>' +
    rooms.filter(r => r.available).map(r => `<option value="${r.name}">${r.name} - $${r.price}/night</option>`).join("");
}

function handleBooking(e) {
  e.preventDefault();
  const btn = document.getElementById("bookingBtn");
  btn.innerHTML = '<div class="spinner"></div>';
  btn.disabled = true;
  setTimeout(() => {
    btn.innerHTML = "Confirm Reservation";
    btn.disabled = false;
    e.target.reset();
    initBookingForm();
    showToast("Booking confirmed successfully!", "success");
  }, 1500);
}

// = CUSTOMERS KA JS CODE =

function initCustomers() {
  const filtersContainer = document.getElementById("customerStatusFilters");
  const statuses = ["All", "Active", "VIP", "Checked Out", "Reserved"];
  filtersContainer.innerHTML = statuses.map(s =>
    `<button class="filter-btn ${currentCustomerStatus === s ? 'active' : ''}" onclick="setCustomerStatusFilter('${s}')">${s}</button>`
  ).join("");
  filterCustomers();
}

function setCustomerStatusFilter(status) {
  currentCustomerStatus = status;
  initCustomers();
}

function filterCustomers() {
  const search = (document.getElementById("customerSearch")?.value || "").toLowerCase();
  const filtered = customers.filter(c => {
    const matchSearch = c.name.toLowerCase().includes(search) || c.phone.includes(search);
    const matchStatus = currentCustomerStatus === "All" || c.status === currentCustomerStatus;
    return matchSearch && matchStatus;
  });

  const table = document.getElementById("customersTable");
  if (filtered.length === 0) {
    table.innerHTML = `<tbody><tr><td colspan="6"><div class="empty-state">
      <div class="empty-state-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/></svg></div>
      <h3>No customers found</h3><p>Try adjusting your search</p>
    </div></td></tr></tbody>`;
    return;
  }

  table.innerHTML = `
    <thead><tr><th>Name</th><th>Phone</th><th>Email</th><th>Room</th><th>Status</th><th>Stays</th></tr></thead>
    <tbody>
      ${filtered.map((c, i) => `
        <tr class="animate-fade" style="animation-delay:${i * 60}ms">
          <td class="font-medium">${c.name}</td>
          <td style="color:var(--text-muted)">${c.phone}</td>
          <td style="color:var(--text-muted)">${c.email}</td>
          <td style="color:var(--text-muted)">${c.room}</td>
          <td><span class="badge ${getBadgeClass(c.status)}">${c.status}</span></td>
          <td>${c.totalStays}</td>
        </tr>
      `).join("")}
    </tbody>
  `;
}

// = BILLING KA JS CODE =

function initBilling() {
  const totalRev = invoices.reduce((s, i) => s + i.total, 0);
  const paidRev = invoices.filter(i => i.status === "Paid").reduce((s, i) => s + i.total, 0);
  const unpaidRev = invoices.filter(i => i.status !== "Paid").reduce((s, i) => s + i.total, 0);

  document.getElementById("billingSummary").innerHTML = [
    { label: "Total Revenue", value: formatMoney(totalRev), cls: "gold" },
    { label: "Paid", value: formatMoney(paidRev), cls: "green" },
    { label: "Unpaid", value: formatMoney(unpaidRev), cls: "red" },
  ].map((s, i) => `
    <div class="billing-summary-card animate-fade" style="animation-delay:${i * 100}ms">
      <p class="label">${s.label}</p>
      <p class="value ${s.cls}">${s.value}</p>
    </div>
  `).join("");

  document.getElementById("invoicesList").innerHTML = invoices.map((inv, i) => `
    <div class="invoice-card animate-fade" style="animation-delay:${300 + i * 80}ms">
      <div class="invoice-left">
        <div class="invoice-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></svg></div>
        <div>
          <div class="invoice-meta">
            <span class="invoice-id">${inv.id}</span>
            <span class="badge ${getBadgeClass(inv.status)}">${inv.status}</span>
          </div>
          <p class="invoice-guest">${inv.guestName}</p>
          <p class="invoice-detail">${inv.room} &middot; ${inv.checkIn} → ${inv.checkOut}</p>
        </div>
      </div>
      <div class="invoice-right">
        <div class="invoice-col"><p class="label">Room</p><p class="value">${formatMoney(inv.roomCharges)}</p></div>
        <div class="invoice-col"><p class="label">Services</p><p class="value">${formatMoney(inv.services)}</p></div>
        <div class="invoice-col"><p class="label">Tax</p><p class="value">${formatMoney(inv.tax)}</p></div>
        <div class="invoice-col"><p class="label">Total</p><p class="value total">${formatMoney(inv.total)}</p></div>
        <button class="btn-print" onclick="showToast('Invoice ${inv.id} sent to printer', 'info')">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>
        </button>
      </div>
    </div>
  `).join("");
}

// ===== INIT =====
window.addEventListener("DOMContentLoaded", () => {
  // Start on login
  document.getElementById("loginPage").style.display = "flex";
  document.getElementById("appContainer").style.display = "none";
});

// Chart wala code hai ye dhyan se
window.addEventListener("resize", () => {
  if (currentPage === "dashboard") renderRevenueChart();
});

