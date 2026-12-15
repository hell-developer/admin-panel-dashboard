/* AdminPanel — app logic
   Vanilla JS single-page dashboard: view switching, live order search,
   dark/light theme, EN/FA i18n with RTL, Chart.js charts, mock data. */
(function () {
  "use strict";

  /* ---------------- i18n ---------------- */
  var I18N = {
    en: {
      navDashboard: "Dashboard", navUsers: "Users", navOrders: "Orders",
      navProducts: "Products", navAnalytics: "Analytics", navSettings: "Settings",
      roleAdmin: "Administrator",
      searchPlaceholder: "Search orders, customers, products…",
      dashboardTitle: "Dashboard",
      dashboardSub: "Welcome back — here is what is happening today.",
      statRevenue: "Total Revenue", statUsers: "Active Users",
      statOrders: "Orders", statConversion: "Conversion Rate",
      revenueOverview: "Revenue overview", last12Months: "Last 12 months",
      trafficSources: "Traffic sources",
      recentOrders: "Recent Orders", viewAll: "View all",
      topProducts: "Top Products", recentUsers: "Recent Users",
      thOrderId: "Order ID", thCustomer: "Customer", thProduct: "Product",
      thAmount: "Amount", thStatus: "Status", thName: "Name", thEmail: "Email",
      thRole: "Role", thJoined: "Joined", thDate: "Date",
      noResults: "No matching orders found.",
      usersTitle: "Users", usersSub: "Manage accounts, roles and access.",
      ordersTitle: "Orders", ordersSub: "Every order in one place. Use the search box above to filter.",
      productsTitle: "Products", productsSub: "Catalog overview with stock and sales.",
      analyticsTitle: "Analytics", analyticsSub: "Weekly performance at a glance.",
      weeklySales: "Weekly sales", thisWeek: "This week",
      settingsTitle: "Settings", settingsSub: "Profile and preferences.",
      profileName: "Profile name", profileEmail: "Email",
      notifications: "Notifications", notificationsSub: "Email me about new orders and sign-ups.",
      darkMode: "Dark mode", darkModeSub: "Use the dark theme across the panel.",
      language: "Language", languageSub: "Interface language and direction.",
      saveChanges: "Save changes",
      builtBy: "Built by Hell Developer",
      statusCompleted: "Completed", statusPending: "Pending", statusCancelled: "Cancelled",
      statusActive: "Active", statusInactive: "Inactive",
      roleAdminLabel: "Admin", roleManager: "Manager", roleCustomer: "Customer", roleSupport: "Support",
      sales: "sales", inStock: "in stock", joinedAgo: "joined",
      chartRevenue: "Revenue", chartOrders: "Orders",
      trafficOrganic: "Organic", trafficSocial: "Social", trafficDirect: "Direct",
      trafficReferral: "Referral", trafficAds: "Ads",
      sumVisitors: "Visitors", sumVisitorsSub: "vs last week",
      sumRevenue: "Revenue", sumRevenueSub: "vs last week",
      sumAvgOrder: "Avg. order value", sumAvgOrderSub: "per completed order",
      sumBounce: "Bounce rate", sumBounceSub: "lower is better",
      months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      toastSaved: "Settings saved successfully.",
      toastNotifOn: "Notifications turned on.", toastNotifOff: "Notifications turned off.",
      catElectronics: "Electronics", catAccessories: "Accessories",
      catWearables: "Wearables", catAudio: "Audio", catHome: "Home"
    },
    fa: {
      navDashboard: "داشبورد", navUsers: "کاربران", navOrders: "سفارش‌ها",
      navProducts: "محصولات", navAnalytics: "تحلیل‌ها", navSettings: "تنظیمات",
      roleAdmin: "مدیر سیستم",
      searchPlaceholder: "جستجوی سفارش، مشتری، محصول…",
      dashboardTitle: "داشبورد",
      dashboardSub: "خوش برگشتی — امروز چه خبر است.",
      statRevenue: "درآمد کل", statUsers: "کاربران فعال",
      statOrders: "سفارش‌ها", statConversion: "نرخ تبدیل",
      revenueOverview: "نمای کلی درآمد", last12Months: "۱۲ ماه گذشته",
      trafficSources: "منابع ترافیک",
      recentOrders: "سفارش‌های اخیر", viewAll: "مشاهده همه",
      topProducts: "محصولات برتر", recentUsers: "کاربران اخیر",
      thOrderId: "شماره سفارش", thCustomer: "مشتری", thProduct: "محصول",
      thAmount: "مبلغ", thStatus: "وضعیت", thName: "نام", thEmail: "ایمیل",
      thRole: "نقش", thJoined: "تاریخ عضویت", thDate: "تاریخ",
      noResults: "سفارشی مطابق جستجو پیدا نشد.",
      usersTitle: "کاربران", usersSub: "مدیریت حساب‌ها، نقش‌ها و دسترسی‌ها.",
      ordersTitle: "سفارش‌ها", ordersSub: "همه سفارش‌ها در یک جا. برای فیلتر از جعبه جستجوی بالا استفاده کن.",
      productsTitle: "محصولات", productsSub: "نمای کلی کاتالوگ با موجودی و فروش.",
      analyticsTitle: "تحلیل‌ها", analyticsSub: "عملکرد هفتگی در یک نگاه.",
      weeklySales: "فروش هفتگی", thisWeek: "این هفته",
      settingsTitle: "تنظیمات", settingsSub: "پروفایل و ترجیحات.",
      profileName: "نام پروفایل", profileEmail: "ایمیل",
      notifications: "اعلان‌ها", notificationsSub: "برای سفارش‌ها و ثبت‌نام‌های جدید ایمیل بفرست.",
      darkMode: "حالت تیره", darkModeSub: "استفاده از تم تیره در کل پنل.",
      language: "زبان", languageSub: "زبان و جهت رابط کاربری.",
      saveChanges: "ذخیره تغییرات",
      builtBy: "ساخته‌شده توسط Hell Developer",
      statusCompleted: "تکمیل‌شده", statusPending: "در انتظار", statusCancelled: "لغوشده",
      statusActive: "فعال", statusInactive: "غیرفعال",
      roleAdminLabel: "مدیر", roleManager: "مدیر بخش", roleCustomer: "مشتری", roleSupport: "پشتیبانی",
      sales: "فروش", inStock: "موجود", joinedAgo: "عضویت",
      chartRevenue: "درآمد", chartOrders: "سفارش‌ها",
      trafficOrganic: "ارگانیک", trafficSocial: "شبکه‌های اجتماعی", trafficDirect: "مستقیم",
      trafficReferral: "ارجاعی", trafficAds: "تبلیغات",
      sumVisitors: "بازدیدکنندگان", sumVisitorsSub: "نسبت به هفته قبل",
      sumRevenue: "درآمد", sumRevenueSub: "نسبت به هفته قبل",
      sumAvgOrder: "میانگین ارزش سفارش", sumAvgOrderSub: "به‌ازای هر سفارش تکمیل‌شده",
      sumBounce: "نرخ خروج", sumBounceSub: "کمتر، بهتر است",
      months: ["ژانویه", "فوریه", "مارس", "آوریل", "مه", "ژوئن", "ژوئیه", "اوت", "سپتامبر", "اکتبر", "نوامبر", "دسامبر"],
      days: ["دوشنبه", "سه‌شنبه", "چهارشنبه", "پنجشنبه", "جمعه", "شنبه", "یکشنبه"],
      toastSaved: "تنظیمات با موفقیت ذخیره شد.",
      toastNotifOn: "اعلان‌ها روشن شد.", toastNotifOff: "اعلان‌ها خاموش شد.",
      catElectronics: "الکترونیک", catAccessories: "لوازم جانبی",
      catWearables: "پوشیدنی", catAudio: "صوتی", catHome: "خانه"
    }
  };

  /* ---------------- Mock data ---------------- */
  var ORDERS = [
    { id: "#10482", customer: "Sara Ahmadi", product: "Wireless Headphones", date: "2026-12-15", amount: 189.99, status: "completed" },
    { id: "#10481", customer: "Reza Karimi", product: "Smart Watch Series 5", date: "2026-12-15", amount: 329.00, status: "pending" },
    { id: "#10480", customer: "Maryam Hosseini", product: "Mechanical Keyboard", date: "2026-12-14", amount: 129.50, status: "completed" },
    { id: "#10479", customer: "Ali Moradi", product: "USB-C Docking Station", date: "2026-12-14", amount: 89.99, status: "completed" },
    { id: "#10478", customer: "Niloofar Rahimi", product: "Noise-Cancel Earbuds", date: "2026-12-13", amount: 149.00, status: "cancelled" },
    { id: "#10477", customer: "Kian Nazari", product: "4K Monitor 27\"", date: "2026-12-13", amount: 449.99, status: "completed" },
    { id: "#10476", customer: "Fatemeh Azizi", product: "Laptop Stand Pro", date: "2026-12-12", amount: 59.95, status: "pending" },
    { id: "#10475", customer: "Hossein Jafari", product: "Smart Watch Series 5", date: "2026-12-12", amount: 329.00, status: "completed" },
    { id: "#10474", customer: "Zahra Mohammadi", product: "Wireless Headphones", date: "2026-12-11", amount: 189.99, status: "completed" },
    { id: "#10473", customer: "Arman Sadeghi", product: "Bluetooth Speaker", date: "2026-12-11", amount: 79.99, status: "pending" },
    { id: "#10472", customer: "Leila Ghasemi", product: "Smart Home Hub", date: "2026-12-10", amount: 119.00, status: "completed" },
    { id: "#10471", customer: "Omid Tavakoli", product: "Mechanical Keyboard", date: "2026-12-10", amount: 129.50, status: "cancelled" }
  ];

  var USERS = [
    { name: "Hell Developer", email: "hell@example.com", role: "admin", status: "active", joined: "2026-01-04" },
    { name: "Sara Ahmadi", email: "sara.ahmadi@example.com", role: "customer", status: "active", joined: "2026-12-14" },
    { name: "Reza Karimi", email: "reza.karimi@example.com", role: "manager", status: "active", joined: "2026-11-28" },
    { name: "Maryam Hosseini", email: "m.hosseini@example.com", role: "support", status: "active", joined: "2026-12-09" },
    { name: "Ali Moradi", email: "ali.moradi@example.com", role: "customer", status: "inactive", joined: "2026-10-17" },
    { name: "Niloofar Rahimi", email: "n.rahimi@example.com", role: "customer", status: "active", joined: "2026-12-12" },
    { name: "Kian Nazari", email: "kian.nazari@example.com", role: "customer", status: "active", joined: "2026-12-06" },
    { name: "Fatemeh Azizi", email: "f.azizi@example.com", role: "support", status: "inactive", joined: "2026-09-30" }
  ];

  var PRODUCTS = [
    { name: "Wireless Headphones", category: "catAudio", price: 189.99, stock: 142, sold: 1240, icon: "headphones" },
    { name: "Smart Watch Series 5", category: "catWearables", price: 329.00, stock: 86, sold: 980, icon: "watch" },
    { name: "Mechanical Keyboard", category: "catAccessories", price: 129.50, stock: 210, sold: 860, icon: "keyboard" },
    { name: "4K Monitor 27\"", category: "catElectronics", price: 449.99, stock: 47, sold: 640, icon: "monitor" },
    { name: "Noise-Cancel Earbuds", category: "catAudio", price: 149.00, stock: 320, sold: 590, icon: "earbuds" },
    { name: "Smart Home Hub", category: "catHome", price: 119.00, stock: 65, sold: 430, icon: "hub" }
  ];

  var REVENUE_DATA = [8200, 9100, 8800, 10200, 11400, 10900, 12300, 13100, 12600, 14200, 15100, 16800];
  var ORDERS_DATA = [62, 70, 66, 78, 84, 80, 92, 98, 94, 105, 112, 124];
  var TRAFFIC_DATA = [38, 24, 18, 12, 8];
  var WEEKLY_DATA = [4200, 5100, 4700, 6300, 5900, 7200, 6800];

  var PRODUCT_ICONS = {
    headphones: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="7" rx="1.5"/><rect x="17" y="14" width="4" height="7" rx="1.5"/></svg>',
    watch: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="6" width="10" height="12" rx="3"/><path d="M10 6l.5-3h3L14 6M10 18l.5 3h3l.5-3M12 10v2l1.5 1.5"/></svg>',
    keyboard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M6 14h.01M18 14h.01M9 14h6"/></svg>',
    monitor: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M9 20h6M12 16v4"/></svg>',
    earbuds: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4a3 3 0 0 1 3 3v4a3 3 0 0 1-6 0V9a5 5 0 0 1 3-5zM17 4a3 3 0 0 0-3 3v4a3 3 0 0 0 6 0V9a5 5 0 0 0-3-5zM7 14v4a2 2 0 0 0 4 0M17 14v4a2 2 0 0 1-4 0"/></svg>',
    hub: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7"/><path d="M5 9.5V21h14V9.5"/><circle cx="12" cy="14" r="2"/></svg>'
  };

  /* ---------------- State ---------------- */
  var state = {
    theme: localStorage.getItem("adminpanel-theme") || "dark",
    lang: localStorage.getItem("adminpanel-lang") || "en",
    view: "dashboard",
    query: "",
    notifications: localStorage.getItem("adminpanel-notifications") !== "off"
  };

  function t(key) { return (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key; }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function initials(name) {
    return name.split(" ").filter(Boolean).slice(0, 2).map(function (p) { return p[0]; }).join("").toUpperCase();
  }
  function money(n) {
    return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  function statusLabel(status) {
    return t("status" + status.charAt(0).toUpperCase() + status.slice(1));
  }
  function roleLabel(role) {
    return role === "admin" ? t("roleAdminLabel") : t("role" + role.charAt(0).toUpperCase() + role.slice(1));
  }

  /* ---------------- Toast ---------------- */
  var toastTimer = null;
  function toast(message) {
    var el = $("#toast");
    el.textContent = message;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.hidden = true; }, 2600);
  }

  /* ---------------- Rendering ---------------- */
  function filteredOrders() {
    var q = state.query.trim().toLowerCase();
    if (!q) return ORDERS.slice();
    return ORDERS.filter(function (o) {
      var hay = [o.id, o.customer, o.product, o.status, statusLabel(o.status)].join(" ").toLowerCase();
      return hay.indexOf(q) !== -1;
    });
  }

  function orderRow(o, withDate) {
    var row = "<tr><td>" + o.id + "</td><td>" + o.customer + "</td><td>" + o.product + "</td>";
    if (withDate) row += "<td>" + o.date + "</td>";
    row += "<td>" + money(o.amount) + "</td>" +
      '<td><span class="badge ' + o.status + '">' + statusLabel(o.status) + "</span></td></tr>";
    return row;
  }

  function renderOrders() {
    var list = filteredOrders();
    $("#recentOrdersBody").innerHTML = list.slice(0, 5).map(function (o) { return orderRow(o, false); }).join("");
    $("#recentOrdersEmpty").hidden = list.length !== 0;
    $("#ordersBody").innerHTML = list.map(function (o) { return orderRow(o, true); }).join("");
    $("#ordersEmpty").hidden = list.length !== 0;
  }

  function renderUsers() {
    $("#usersBody").innerHTML = USERS.map(function (u) {
      return "<tr>" +
        '<td><span class="user-cell"><span class="avatar">' + initials(u.name) + "</span>" + u.name + "</span></td>" +
        "<td>" + u.email + "</td>" +
        '<td><span class="badge role">' + roleLabel(u.role) + "</span></td>" +
        '<td><span class="badge ' + u.status + '">' + statusLabel(u.status) + "</span></td>" +
        "<td>" + u.joined + "</td></tr>";
    }).join("");

    $("#recentUsers").innerHTML = USERS.slice(1, 5).map(function (u) {
      return "<li>" +
        '<span class="avatar">' + initials(u.name) + "</span>" +
        '<span class="meta"><strong>' + u.name + "</strong><small>" + u.email + "</small></span>" +
        "<time>" + t("joinedAgo") + " " + u.joined.slice(5) + "</time></li>";
    }).join("");
  }

  function renderProducts() {
    var maxSold = Math.max.apply(null, PRODUCTS.map(function (p) { return p.sold; }));

    $("#topProducts").innerHTML = PRODUCTS.slice().sort(function (a, b) { return b.sold - a.sold; }).slice(0, 4).map(function (p) {
      var pct = Math.round((p.sold / maxSold) * 100);
      return "<li>" +
        '<div class="tp-row"><strong>' + p.name + "</strong><span>" + p.sold.toLocaleString("en-US") + " " + t("sales") + "</span></div>" +
        '<div class="progress"><i style="width:' + pct + '%"></i></div></li>';
    }).join("");

    $("#productsGrid").innerHTML = PRODUCTS.map(function (p) {
      return '<article class="product-card">' +
        '<div class="product-thumb">' + (PRODUCT_ICONS[p.icon] || "") + "</div>" +
        "<h3>" + p.name + "</h3>" +
        '<p class="cat">' + t(p.category) + "</p>" +
        '<div class="product-meta"><span class="price">' + money(p.price) + '</span>' +
        '<span class="stock">' + p.stock + " " + t("inStock") + " · " + p.sold.toLocaleString("en-US") + " " + t("sales") + "</span></div>" +
        "</article>";
    }).join("");
  }

  function renderAnalyticsSummary() {
    var cards = [
      { label: t("sumVisitors"), value: "48,210", sub: "+14.2% " + t("sumVisitorsSub") },
      { label: t("sumRevenue"), value: "$36,940", sub: "+9.6% " + t("sumRevenueSub") },
      { label: t("sumAvgOrder"), value: "$142.60", sub: t("sumAvgOrderSub") },
      { label: t("sumBounce"), value: "32.4%", sub: t("sumBounceSub") }
    ];
    $("#analyticsSummary").innerHTML = cards.map(function (c) {
      return '<article class="summary-card"><p>' + c.label + "</p><strong>" + c.value + "</strong><small>" + c.sub + "</small></article>";
    }).join("");
  }

  function renderAll() {
    renderOrders();
    renderUsers();
    renderProducts();
    renderAnalyticsSummary();
  }

  /* ---------------- i18n apply ---------------- */
  function applyI18n() {
    $$("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    $$("[data-i18n-placeholder]").forEach(function (el) {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
    });
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === "fa" ? "rtl" : "ltr";
    document.title = "AdminPanel — " + t("nav" + state.view.charAt(0).toUpperCase() + state.view.slice(1));
    $("#langLabel").textContent = state.lang === "en" ? "FA" : "EN";
    $$(".seg-btn").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-lang") === state.lang);
    });
  }

  /* ---------------- Theme & language ---------------- */
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    localStorage.setItem("adminpanel-theme", state.theme);
    var darkToggle = $("#darkToggle");
    if (darkToggle) darkToggle.checked = state.theme === "dark";
  }

  function setTheme(theme) {
    state.theme = theme;
    applyTheme();
    createCharts();
  }

  function setLang(lang) {
    state.lang = lang;
    localStorage.setItem("adminpanel-lang", lang);
    applyI18n();
    renderAll();
    createCharts();
  }

  /* ---------------- Charts ---------------- */
  var charts = { revenue: null, traffic: null, analytics: null };

  function chartColors() {
    var dark = state.theme === "dark";
    return {
      grid: dark ? "rgba(148,163,199,0.14)" : "rgba(23,32,61,0.10)",
      text: dark ? "#94a3c7" : "#5b6a92",
      accent: "#6d6df5", accent2: "#38bdf8", violet: "#8b5cf6",
      pink: "#ec4899", green: "#22c55e", amber: "#f59e0b"
    };
  }

  function destroyChart(key) {
    if (charts[key]) { charts[key].destroy(); charts[key] = null; }
  }

  function createCharts() {
    if (typeof Chart === "undefined") return; // CDN blocked/offline: dashboard still works
    var c = chartColors();
    Chart.defaults.color = c.text;
    Chart.defaults.font.family = '"Segoe UI", system-ui, sans-serif';

    var revenueCtx = $("#revenueChart");
    if (revenueCtx && state.view === "dashboard") {
      destroyChart("revenue");
      var grad = revenueCtx.getContext("2d").createLinearGradient(0, 0, 0, 300);
      grad.addColorStop(0, "rgba(109,109,245,0.35)");
      grad.addColorStop(1, "rgba(109,109,245,0.02)");
      charts.revenue = new Chart(revenueCtx, {
        type: "line",
        data: {
          labels: t("months"),
          datasets: [
            { label: t("chartRevenue"), data: REVENUE_DATA, borderColor: c.accent, backgroundColor: grad, fill: true, tension: 0.4, borderWidth: 2.5, pointRadius: 3, pointBackgroundColor: c.accent },
            { label: t("chartOrders"), data: ORDERS_DATA.map(function (n) { return n * 90; }), borderColor: c.accent2, borderDash: [6, 5], fill: false, tension: 0.4, borderWidth: 2, pointRadius: 0 }
          ]
        },
        options: {
          responsive: true, maintainAspectRatio: false,
          interaction: { mode: "index", intersect: false },
          plugins: { legend: { labels: { usePointStyle: true, boxWidth: 8 } } },
          scales: {
            x: { grid: { color: c.grid } },
            y: { grid: { color: c.grid }, ticks: { callback: function (v) { return "$" + (v / 1000) + "k"; } } }
          }
        }
      });
    }

    var trafficCtx = $("#trafficChart");
    if (trafficCtx && state.view === "dashboard") {
      destroyChart("traffic");
      charts.traffic = new Chart(trafficCtx, {
        type: "doughnut",
        data: {
          labels: [t("trafficOrganic"), t("trafficSocial"), t("trafficDirect"), t("trafficReferral"), t("trafficAds")],
          datasets: [{ data: TRAFFIC_DATA, backgroundColor: [c.accent, c.accent2, c.violet, c.pink, c.amber], borderWidth: 2, borderColor: state.theme === "dark" ? "#141c36" : "#ffffff" }]
        },
        options: {
          responsive: true, maintainAspectRatio: false, cutout: "62%",
          plugins: { legend: { position: "bottom", labels: { usePointStyle: true, boxWidth: 8, padding: 14 } } }
        }
      });
    }

    var analyticsCtx = $("#analyticsChart");
    if (analyticsCtx && state.view === "analytics") {
      destroyChart("analytics");
      charts.analytics = new Chart(analyticsCtx, {
        type: "bar",
        data: {
          labels: t("days"),
          datasets: [{ label: t("chartRevenue"), data: WEEKLY_DATA, backgroundColor: [c.accent, c.violet, c.accent2, c.pink, c.accent, c.violet, c.accent2], borderRadius: 8, maxBarThickness: 46 }]
        },
        options: {
          responsive: true, maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            x: { grid: { display: false } },
            y: { grid: { color: c.grid }, ticks: { callback: function (v) { return "$" + (v / 1000) + "k"; } } }
          }
        }
      });
    }
  }

  /* ---------------- View switching ---------------- */
  function switchView(view) {
    if (!$("#view-" + view)) return;
    state.view = view;
    $$(".view").forEach(function (el) { el.classList.toggle("active", el.id === "view-" + view); });
    $$("#mainNav .nav-item").forEach(function (el) {
      el.classList.toggle("active", el.getAttribute("data-nav") === view);
    });
    document.body.classList.remove("sidebar-open");
    $("#scrim").hidden = true;
    applyI18n();
    createCharts(); // builds the charts that belong to the newly visible view
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ---------------- Events ---------------- */
  function bindEvents() {
    $$("[data-nav]").forEach(function (el) {
      el.addEventListener("click", function (e) {
        e.preventDefault();
        switchView(el.getAttribute("data-nav"));
      });
    });

    $("#globalSearch").addEventListener("input", function (e) {
      state.query = e.target.value;
      renderOrders();
    });

    $("#themeToggle").addEventListener("click", function () {
      setTheme(state.theme === "dark" ? "light" : "dark");
    });

    $("#langToggle").addEventListener("click", function () {
      setLang(state.lang === "en" ? "fa" : "en");
    });

    $$(".seg-btn").forEach(function (btn) {
      btn.addEventListener("click", function () { setLang(btn.getAttribute("data-lang")); });
    });

    $("#collapseBtn").addEventListener("click", function () {
      document.body.classList.toggle("sidebar-collapsed");
      setTimeout(createCharts, 280); // let the layout settle, then resize charts
    });

    $("#menuBtn").addEventListener("click", function () {
      document.body.classList.add("sidebar-open");
      $("#scrim").hidden = false;
    });
    $("#scrim").addEventListener("click", function () {
      document.body.classList.remove("sidebar-open");
      $("#scrim").hidden = true;
    });

    $("#darkToggle").addEventListener("change", function (e) {
      setTheme(e.target.checked ? "dark" : "light");
    });

    $("#notifToggle").addEventListener("change", function (e) {
      state.notifications = e.target.checked;
      localStorage.setItem("adminpanel-notifications", state.notifications ? "on" : "off");
      toast(state.notifications ? t("toastNotifOn") : t("toastNotifOff"));
    });

    $("#settingsForm").addEventListener("submit", function (e) {
      e.preventDefault();
      localStorage.setItem("adminpanel-profile-name", $("#profileName").value.trim());
      localStorage.setItem("adminpanel-profile-email", $("#profileEmail").value.trim());
      toast(t("toastSaved"));
    });

    var resizeTimer = null;
    window.addEventListener("resize", function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(createCharts, 200);
    });
  }

  /* ---------------- Init ---------------- */
  function init() {
    applyTheme();
    $("#notifToggle").checked = state.notifications;
    var savedName = localStorage.getItem("adminpanel-profile-name");
    var savedEmail = localStorage.getItem("adminpanel-profile-email");
    if (savedName) $("#profileName").value = savedName;
    if (savedEmail) $("#profileEmail").value = savedEmail;

    applyI18n();
    renderAll();
    bindEvents();
    createCharts();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
