
/* =========================================
   ALICE GAMES - MAIN APPLICATION
========================================= */

(() => {
"use strict";

const $ = (selector, root = document) =>
  root.querySelector(selector);

const $$ = (selector, root = document) =>
  [...root.querySelectorAll(selector)];

const app = $("#app");

const config = window.ALICE_CONFIG;
const products = window.ALICE_PRODUCTS;

let selectedProduct = null;
let selectedGroup = null;
let selectedItem = null;
let customerData = {};
let currentDiscount = null;
let bannerIndex = 0;
let searchResults = null;


/* =========================================
   HELPERS
========================================= */

function rupiah(value) {
  return formatRupiah(value);
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function toast(message) {
  const element = $("#toast");

  element.textContent = message;
  element.classList.add("show");

  setTimeout(() => {
    element.classList.remove("show");
  }, 2800);
}

function getProduct(id) {
  return products.find(item => item.id === id);
}

function getCategory(category) {
  return products.filter(item => item.category === category);
}

function navigate(route, replace = false) {
  const hash = "#" + route;

  if (replace) {
    history.replaceState({ route }, "", hash);
  } else if (location.hash !== hash) {
    history.pushState({ route }, "", hash);
  }

  render(route);
}

function back() {
  if (history.state?.route || history.length > 1) {
    history.back();
  } else {
    navigate("home", true);
  }
}

function pageTitle(title) {
  return `
    <div class="page-title">
      <button class="back-button" data-back>‹</button>
      <h2>${escapeHTML(title)}</h2>
    </div>
  `;
}

function imageHTML(src, name) {
  return `
    <img
      src="${escapeHTML(src)}"
      alt="${escapeHTML(name)}"
      onerror="this.style.opacity='0.2'"
    >
  `;
}


/* =========================================
   PRODUCT CARD
========================================= */

function productCard(product) {
  return `
    <button class="product-card"
      data-product="${escapeHTML(product.id)}">

      ${imageHTML(product.image, product.name)}

      <strong>${escapeHTML(product.name)}</strong>

      <small>
        ${product.category === "pc"
          ? "PC Game"
          : product.category === "entertainment"
          ? "Entertainment"
          : "Mobile Game"}
      </small>

    </button>
  `;
}


/* =========================================
   HOME
========================================= */

function homePage() {

  const banners = [
    "assets/banner/banner1.jpg",
    "assets/banner/banner2.jpg",
    "assets/banner/banner3.jpg",
    "assets/banner/banner4.jpg",
    "assets/banner/banner5.jpg"
  ];

  const currentBanner = banners[bannerIndex];

  const banner = `
    <div class="banner">

      <img
        src="${currentBanner}"
        alt="Banner Alice Games"
        onerror="
          this.style.display='none';
          this.nextElementSibling.style.display='flex';
        "
      >

      <div class="banner-placeholder"
        style="display:none">

        <h1>ALICE GAMES</h1>
        <p>Top Up Game & Entertainment</p>

      </div>

      <div class="banner-dots">
        ${banners.map((_, index) => `
          <span class="${index === bannerIndex ? "active" : ""}">
          </span>
        `).join("")}
      </div>

    </div>
  `;

  const announcement = `
    <div class="announcement">
      <b>📢 INFO</b>
      <span>
        Selamat datang di ALICE GAMES.
        Nikmati layanan top up game dan entertainment.
      </span>
    </div>
  `;

  const categories = [
    ["mobile", "Mobile Game"],
    ["pc", "PC Game"],
    ["entertainment", "Entertainment"]
  ];

  return `
    ${banner}
    ${announcement}

    ${categories.map(([key, title]) => {

      const list = getCategory(key);

      return `
        <section class="section">

          <div class="section-header">

            <h2>${title}</h2>

            <button
              class="see-all"
              data-route="category:${key}">
              LIHAT SEMUA →
            </button>

          </div>

          ${list.length ? `
            <div class="product-grid">
              ${list.slice(0, 6).map(productCard).join("")}
            </div>
          ` : `
            <div class="panel empty">
              Belum ada produk di kategori ini.
            </div>
          `}

        </section>
      `;

    }).join("")}
  `;
}


/* =========================================
   CATEGORY
========================================= */

function categoryPage(category) {

  const names = {
    mobile: "Mobile Game",
    pc: "PC Game",
    entertainment: "Entertainment"
  };

  const list = getCategory(category);

  return `
    ${pageTitle(names[category] || "Produk")}

    ${list.length ? `
      <div class="product-grid">
        ${list.map(productCard).join("")}
      </div>
    ` : `
      <div class="panel empty">
        Produk belum tersedia.
      </div>
    `}
  `;
}


/* =========================================
   PRODUCT DETAIL
========================================= */

function detailPage(id) {

  const product = getProduct(id);

  if (!product) {
    return `
      ${pageTitle("Produk")}
      <div class="panel empty">Produk tidak ditemukan.</div>
    `;
  }

  if (selectedProduct?.id !== id) {
    selectedProduct = product;
    selectedGroup = product.groups?.[0] || null;
    selectedItem = null;
    customerData = {};
  }

  const fields = (product.inputFields || [])
    .map(field => `
      <div class="field">

        <label>
          ${escapeHTML(field.label)}
          ${field.required ? "*" : ""}
        </label>

        <input
          data-field="${escapeHTML(field.key)}"
          placeholder="${escapeHTML(field.placeholder || "")}"
          value="${escapeHTML(customerData[field.key] || "")}"
        >

      </div>
    `).join("");

  const groups = product.groups || [];

  const groupButtons = groups.map(group => `
    <button
      class="pill ${selectedGroup?.id === group.id ? "active" : ""}"
      data-group="${escapeHTML(group.id)}">

      ${escapeHTML(group.name)}

    </button>
  `).join("");

  const items = selectedGroup?.products || [];

  const itemButtons = items.map(item => `
    <button
      class="price-card ${selectedItem?.id === item.id ? "active" : ""}"
      data-item="${escapeHTML(item.id)}">

      <strong>${escapeHTML(item.name)}</strong>

      <small>${rupiah(item.price)}</small>

      ${item.note ? `
        <small>${escapeHTML(item.note)}</small>
      ` : ""}

    </button>
  `).join("");

  return `
    ${pageTitle(product.name)}

    <div class="panel">

      ${imageHTML(product.image, product.name)}

      <h2 style="margin-top:12px">
        ${escapeHTML(product.name)}
      </h2>

      <p class="muted">
        ${escapeHTML(product.description || "")}
      </p>

      ${fields}

      <p class="muted">
        Pastikan ID akun benar sebelum melakukan pembayaran.
      </p>

    </div>

    <div class="panel">

      <b>Pilih Kategori</b>

      <div class="pill-row">
        ${groupButtons}
      </div>

    </div>

    <div class="panel">

      <b>Pilih Nominal</b>

      <div class="price-grid">

        ${itemButtons || `
          <div class="empty">
            Nominal belum dimasukkan ke data.js.
          </div>
        `}

      </div>

    </div>

    <button class="primary-button" id="continueCheckout">
      LANJUT PEMBAYARAN
    </button>
  `;
}


/* =========================================
   DISCOUNT VALIDATION
========================================= */

function validateDiscount(code) {

  const now = Date.now();

  const discount = config.DISCOUNTS.find(item =>
    item.enabled &&
    item.code.toUpperCase() === code.toUpperCase()
  );

  if (!discount) {
    return { error: "Kode diskon tidak valid." };
  }

  if (discount.start &&
      now < new Date(discount.start).getTime()) {
    return { error: "Kode diskon belum aktif." };
  }

  if (discount.end &&
      now > new Date(discount.end).getTime()) {
    return { error: "Kode diskon sudah kedaluwarsa." };
  }

  return { discount };
}

function calculateDiscount(discount, price) {

  if (!discount) return 0;

  if (discount.type === "percent") {
    return Math.min(
      price,
      Math.floor(price * discount.value / 100)
    );
  }

  return Math.min(price, Number(discount.value));
}


/* =========================================
   CHECKOUT
========================================= */

function checkoutPage() {

  if (!selectedProduct || !selectedItem) {
    return `${pageTitle("Checkout")}
      <div class="panel empty">
        Silakan pilih produk terlebih dahulu.
      </div>`;
  }

  const price = Number(selectedItem.price);
  const discount = calculateDiscount(currentDiscount, price);
  const total = price - discount;

  const fields = (selectedProduct.inputFields || [])
    .map(field => `
      <div class="history-item">
        ${escapeHTML(field.label)}
        <b>${escapeHTML(customerData[field.key] || "-")}</b>
      </div>
    `).join("");

  return `
    ${pageTitle("Ringkasan Pesanan")}

    <div class="panel">

      <h3>Detail Pesanan</h3>

      <div class="history-item">
        Game
        <b>${escapeHTML(selectedProduct.name)}</b>
      </div>

      <div class="history-item">
        Produk
        <b>${escapeHTML(selectedItem.name)}</b>
      </div>

      ${fields}

      <div class="history-item">
        Harga
        <b>${rupiah(price)}</b>
      </div>

      <div class="history-item">
        Diskon
        <b id="discountAmount">-${rupiah(discount)}</b>
      </div>

      <div class="history-item">
        <h3>Total Pembayaran</h3>
        <h3 id="totalAmount">${rupiah(total)}</h3>
      </div>

    </div>

    <div class="panel">

      <b>Kode Diskon</b>

      <div style="display:flex;gap:8px;margin-top:10px">

        <input
          id="discountInput"
          placeholder="Masukkan kode diskon"
          style="width:100%;padding:12px;border:1px solid #ddd;border-radius:10px"
        >

        <button
          class="secondary-button"
          id="applyDiscount">
          PAKAI
        </button>

      </div>

      <p id="discountMessage" class="muted"></p>

    </div>

    <div class="panel">

      <b>Pembayaran QRIS</b>

      <p class="muted">
        Scan QRIS resmi ALICE GAMES.
      </p>

      <img
        src="${escapeHTML(config.PAYMENT.QR_IMAGE)}"
        alt="QRIS Alice Games"
        style="width:100%;max-width:240px;display:block;margin:15px auto"
        onerror="this.style.display='none';this.nextElementSibling.style.display='block'"
      >

      <p class="muted"
        style="display:none;text-align:center">
        QRIS belum tersedia. Tambahkan file QR asli.
      </p>

      <p class="muted">
        Batas pembayaran:
        ${config.PAYMENT.EXPIRE_MINUTES} menit.
      </p>

    </div>

    <button class="primary-button" id="createOrder">
      BUAT PESANAN
    </button>
  `;
}


/* =========================================
   ORDER CREATION
========================================= */

function generateOrderCode() {

  return "AG" +
    Date.now().toString().slice(-9) +
    Math.random().toString(36).slice(2, 5).toUpperCase();

}

async function createOrder() {

  if (!selectedProduct || !selectedItem) {
    return toast("Produk belum dipilih.");
  }

  const orderCode = generateOrderCode();

  const order = {
    order_code: orderCode,
    product_id: selectedProduct.id,
    item_id: selectedItem.id,
    product_name:
      selectedProduct.name + " - " + selectedItem.name,
    customer_data: customerData,
    discount_code: currentDiscount?.code || null
  };

  try {

    const result = await AliceDB.createOrder(order);

    const saved = result.order || result;

    const guestSecret = result.lookup_secret || null;

    if (!saved.order_code) {
      throw new Error("Respons pesanan tidak valid.");
    }

    if (guestSecret) {
      localStorage.setItem(
        "alice_guest_" + saved.order_code,
        guestSecret
      );
    }

    const localOrders = JSON.parse(
      localStorage.getItem("alice_recent_orders") || "[]"
    );

    localOrders.unshift({
      order_code: saved.order_code,
      product_name: order.product_name,
      total: saved.total,
      status: saved.status,
      created_at: new Date().toISOString(),
      lookup_secret: guestSecret
    });

    localStorage.setItem(
      "alice_recent_orders",
      JSON.stringify(localOrders.slice(0, 30))
    );

    showOrderSuccess(saved, guestSecret);

  } catch (error) {

    console.error(error);

    toast(error.message || "Gagal membuat pesanan.");

  }
}


/* =========================================
   SUCCESS ORDER
========================================= */

function showOrderSuccess(order, secret) {

  const message = [
    "Halo ALICE GAMES, saya ingin konfirmasi pembayaran.",
    "Kode transaksi: " + order.order_code,
    "Produk: " + order.product_name,
    "Total: " + rupiah(order.total),
    "Status: Menunggu Konfirmasi"
  ].join("\n");

  const whatsapp =
    "https://wa.me/" +
    config.WHATSAPP.PAYMENT_CONFIRMATION +
    "?text=" + encodeURIComponent(message);

  app.innerHTML = `
    ${pageTitle("Pesanan Berhasil Dibuat")}

    <div class="panel">

      <div class="empty">
        <h2>Pesanan Berhasil Dibuat!</h2>
        <p>Simpan kode transaksi berikut.</p>
      </div>

      <div class="history-item">
        Kode Transaksi
        <b>${escapeHTML(order.order_code)}</b>
      </div>

      <div class="history-item">
        Total
        <b>${rupiah(order.total)}</b>
      </div>

      <div class="history-item">
        Status
        <span class="status">
          Menunggu Konfirmasi
        </span>
      </div>

      <button class="secondary-button"
        id="copyOrderCode">
        SALIN KODE
      </button>

    </div>

    <a class="primary-button"
      href="${whatsapp}"
      target="_blank"
      rel="noopener">
      KONFIRMASI PEMBAYARAN VIA WHATSAPP
    </a>

    <div class="panel">
      <p class="muted">
        Pesanan tidak akan otomatis menjadi berhasil.
        Admin harus melakukan pemeriksaan dan menyetujui transaksi.
      </p>

      <button class="secondary-button"
        data-route="history">
        LIHAT RIWAYAT
      </button>
    </div>
  `;

  $("#copyOrderCode").onclick = async () => {

    try {
      await navigator.clipboard.writeText(order.order_code);
      toast("Kode transaksi disalin.");
    } catch {
      toast("Salin kode transaksi secara manual.");
    }

  };

}


/* =========================================
   HISTORY
========================================= */

async function historyPage() {

  let orders = [];

  try {

    const user = await AliceDB.getUser();

    if (user) {
      orders = await AliceDB.getMyOrders();
    }

  } catch (error) {
    console.error(error);
  }

  const local = JSON.parse(
    localStorage.getItem("alice_recent_orders") || "[]"
  );

  const seen = new Set(orders.map(o => o.order_code));

  orders = [
    ...orders,
    ...local.filter(o => !seen.has(o.order_code))
  ];

  return `
    ${pageTitle("Riwayat Transaksi")}

    <div class="panel">

      <b>Cek Pesanan Tamu</b>

      <p class="muted">
        Masukkan kode transaksi untuk memeriksa status.
      </p>

      <div style="display:flex;gap:8px;margin-top:10px">

        <input
          id="guestOrderCode"
          placeholder="Kode transaksi"
          style="width:100%;padding:12px;border:1px solid #ddd;border-radius:10px"
        >

        <button class="secondary-button"
          id="checkGuestOrder">
          CEK
        </button>

      </div>

      <div id="guestOrderResult"></div>

    </div>

    <div class="panel">

      <h3>Transaksi Saya</h3>

      ${orders.length ? orders.map(order => `

        <div class="history-item">

          <b>${escapeHTML(order.product_name)}</b>

          <p class="muted">
            ${escapeHTML(order.order_code)}
          </p>

          <p>${rupiah(order.total)}</p>

          <span class="status">
            ${escapeHTML(order.status)}
          </span>

        </div>

      `).join("") : `
        <div class="empty">
          Belum ada transaksi.
        </div>
      `}

    </div>
  `;
}


/* =========================================
   GUEST ORDER CHECK
========================================= */

async function checkGuestOrder() {

  const code = $("#guestOrderCode").value.trim();

  if (!code) return toast("Masukkan kode transaksi.");

  const secret = localStorage.getItem(
    "alice_guest_" + code
  );

  if (!secret) {
    return toast(
      "Kode rahasia transaksi tidak ditemukan di perangkat ini."
    );
  }

  try {

    const result = await AliceDB.getGuestOrder(
      code,
      secret
    );

    const order = Array.isArray(result)
      ? result[0]
      : result;

    if (!order) throw new Error("Pesanan tidak ditemukan.");

    $("#guestOrderResult").innerHTML = `
      <div class="history-item">
        <b>${escapeHTML(order.product_name)}</b>
        <p>Status:
          <span class="status">
            ${escapeHTML(order.status)}
          </span>
        </p>
      </div>
    `;

  } catch (error) {

    toast(error.message || "Gagal memeriksa pesanan.");

  }

}


/* =========================================
   ACCOUNT
========================================= */

async function accountPage() {

  let user = null;

  try {
    user = await AliceDB.getUser();
  } catch {}

  return `
    ${pageTitle("Akun")}

    <div class="account-hero">

      <h2>${user ? escapeHTML(user.email) : "Selamat Datang!"}</h2>

      <p>
        ${user
          ? "Akun ALICE GAMES"
          : "Login atau register untuk menyimpan transaksi."}
      </p>

      ${user ? "" : `
        <button class="secondary-button"
          data-route="auth">
          LOGIN / REGISTER
        </button>
      `}

    </div>

    <div class="account-menu">

      ${[
        ["⚙️", "Pengaturan", "settings"],
        ["ⓘ", "Informasi Akun", "account-info"],
        ["％", "Info Kode Diskon", "discount-info"],
        ["▤", "Kebijakan & Privasi", "privacy"],
        ["☎", "Pusat Bantuan", "help"],
        ["AG", "Tentang Alice Games", "about"]
      ].map(item => `
        <button class="account-item"
          data-route="${item[2]}">

          <span>${item[0]} &nbsp; ${item[1]}</span>
          <span>›</span>

        </button>
      `).join("")}

      ${user ? `
        <button class="account-item"
          id="logoutButton">
          <span>⇥ Logout</span>
          <span>›</span>
        </button>
      ` : ""}

    </div>
  `;
}


/* =========================================
   AUTHENTICATION
========================================= */

function authPage() {

  return `
    ${pageTitle("Login / Register")}

    <div class="panel">

      <div class="pill-row">
        <button class="pill active" id="loginTab">
          LOGIN
        </button>

        <button class="pill" id="registerTab">
          REGISTER
        </button>
      </div>

      <form id="authForm">

        <div class="field">
          <label>Email</label>
          <input type="email" id="authEmail" required>
        </div>

        <div class="field">
          <label>Password</label>
          <input type="password"
            id="authPassword"
            minlength="6"
            required>
        </div>

        <button class="primary-button" type="submit">
          LOGIN
        </button>

      </form>

      <p id="authMessage" class="muted"></p>

      <button class="secondary-button"
        data-route="home">
        LANJUT SEBAGAI TAMU
      </button>

    </div>
  `;
}


/* =====================
     AUTHENTICATION
========================================= */

function authPage() {

  return `
    ${pageTitle("Login / Register")}

    <div class="panel">

      <div class="pill-row">
        <button class="pill active" id="loginTab">
          LOGIN
        </button>

        <button class="pill" id="registerTab">
          REGISTER
        </button>
      </div>

      <form id="authForm">

        <div class="field">
          <label>Email</label>
          <input type="email" id="authEmail" required>
        </div>

        <div class="field">
          <label>Password</label>
          <input type="password"
            id="authPassword"
            minlength="6"
            required>
        </div>

        ACCOUNT SUBPAGES
========================================= */

function accountSubpage(route) {

  const pages = {

    "settings": [
      "Pengaturan",
      "Pengaturan akun dan preferensi ALICE GAMES."
    ],

    "account-info": [
      "Informasi Akun",
      "Informasi akun akan ditampilkan setelah login."
    ],

    "discount-info": [
      "Info Kode Diskon",
      "Kode diskon yang tersedia dapat digunakan pada halaman checkout. Ketentuan mengikuti konfigurasi promo."
    ],

    "privacy": [
      "Kebijakan & Privasi",
      "Data akun dan transaksi digunakan untuk menjalankan layanan, menyimpan riwayat pesanan, serta membantu proses pembayaran. Data hanya digunakan sesuai kebutuhan layanan."
    ],

    "about": [
      "Tentang Alice Games",
      "ALICE GAMES merupakan layanan top up game dan entertainment."
    ],

    "help": [
      "Pusat Bantuan",
      "Hubungi customer service ALICE GAMES jika membutuhkan bantuan."
    ]

  };

  const data = pages[route] || ["Informasi", ""];

  return `
    ${pageTitle(data[0])}

    <div class="panel">

      <p class="muted">${data[1]}</p>

      ${route === "help" ? `
        <a class="primary-button"
          href="https://wa.me/${config.WHATSAPP.CUSTOMER_SERVICE}"
          target="_blank">
          HUBUNGI CUSTOMER SERVICE
        </a>
      ` : ""}

    </div>
  `;
}

AUTH EVENT
========================================= */

function bindAuth() {

  let mode = "login";

  const loginTab = $("#loginTab");
  const registerTab = $("#registerTab");
  const form = $("#authForm");

  function setMode(value) {

    mode = value;

    loginTab.classList.toggle("active", value === "login");
    registerTab.classList.toggle("active", value === "register");

    form.querySelector("button[type=submit]").textContent =
      value === "login" ? "LOGIN" : "BUAT AKUN";

  }

  loginTab.onclick = () => setMode("login");
  registerTab.onclick = () => setMode("register");

  form.onsubmit = async event => {

    event.preventDefault();

    const email = $("#authEmail").value.trim();
    const password = $("#authPassword").value;
    const message = $("#authMessage");

    message.textContent = "Memproses...";

    try {

      const result = mode === "login"
        ? await AliceDB.login(email, password)
        : await AliceDB.register(email, password);

      if (result.error) throw result.error;

      if (mode === "register" && !result.data.session) {

        message.textContent =
          "Akun dibuat. Periksa email untuk verifikasi sebelum login.";

        return;
      }

      toast("Login berhasil.");
      navigate("account", true);

    } catch (error) {

      message.textContent = error.message;

    }

  };

}
NOTIFICATION
========================================= */

function showNotice(notice) {

  const container = $("#notifications");

  const element = document.createElement("div");

  element.className = "notice";

  const icon = document.createElement("span");
  icon.textContent = "🔔";

  const content = document.createElement("div");

  const title = document.createElement("b");
  title.textContent = notice.title;

  const message = document.createElement("p");
  message.textContent = notice.message;

  const close = document.createElement("button");
  close.textContent = "✕";
  close.onclick = () => element.remove();

  content.append(title, message);
  element.append(icon, content, close);
  container.append(element);

  setTimeout(() => element.remove(), 10000);
}

function checkAnnouncements() {

  if (!config.NOTIFICATIONS.enabled) return;

  const time = new Intl.DateTimeFormat("en-GB", {
    timeZone: config.TIMEZONE,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  }).format(new Date());

  config.NOTIFICATIONS.announcements.forEach(item => {

    if (!item.enabled || item.time !== time) return;

    const today = new Intl.DateTimeFormat("en-CA", {
      timeZone: config.TIMEZONE
    }).format(new Date());

    const key = "alice_notice_" + item.id + "_" + today;

    if (localStorage.getItem(key)) return;

    showNotice(item);
    localStorage.setItem(key, "1");

  });

}
EVENT BINDING
========================================= */

function bindPage(route) {

  $$("[data-route]").forEach(button => {

    button.onclick = () => {
      navigate(button.dataset.route);
    };

  });

  $$("[data-back]").forEach(button => {
    button.onclick = back;
  });

  $$("[data-product]").forEach(button => {

    button.onclick = () => {
      navigate("product:" + button.dataset.product);
    };

  });

  $$("[data-group]").forEach(button => {

    button.onclick = () => {

      selectedGroup = selectedProduct.groups.find(
        group => group.id === button.dataset.group
      );

      selectedItem = null;

      render("product:" + selectedProduct.id);

    };

  });

  $$("[data-item]").forEach(button => {

    button.onclick = () => {

      selectedItem = selectedGroup.products.find(
        item => item.id === button.dataset.item
      );

      $$("[data-item]").forEach(item => {
        item.classList.toggle("active", item === button);
      });

    };

  });

  $$("[data-field]").forEach(input => {

    input.oninput = () => {
      customerData[input.dataset.field] = input.value.trim();
    };

  });
  $("#continueCheckout")?.addEventListener("click", () => {

    if (!selectedItem) {
      return toast("Pilih nominal terlebih dahulu.");
    }

    for (const field of selectedProduct.inputFields || []) {

      const input = $(`[data-field="${field.key}"]`);
      const value = input?.value.trim() || "";

      customerData[field.key] = value;

      if (field.required && !value) {
        return toast("Isi " + field.label + ".");
      }

    }

    currentDiscount = null;
    navigate("checkout");

  }); 

  $
      ("#applyDiscount")?.addEventListener("click", () => {

    const code = $("#discountInput").value.trim();

    const result = validateDiscount(code);

    if (result.error) {
      currentDiscount = null;
      $("#discountMessage").textContent = result.error;
      $("#discountAmount").textContent = "-" + rupiah(0);
      $("#totalAmount").textContent = rupiah(selectedItem.price);
      return;
    }

    currentDiscount = result.discount;

    const amount = Number(selectedItem.price);
    const cut = calculateDiscount(currentDiscount, amount);

    $("#discountAmount").textContent = "-" + rupiah(cut);
    $("#totalAmount").textContent = rupiah(amount - cut);

    $("#discountMessage").textContent = "Kode diskon berhasil diterapkan.";

  });
  $("#createOrder")?.addEventListener("click", createOrder);

  $("#checkGuestOrder")?.addEventListener("click", checkGuestOrder);

  $("#logoutButton")?.addEventListener("click", async () => {

    try {

      await AliceDB.logout();
      toast("Berhasil logout.");
      navigate("account", true);

    } catch (error) {
      toast(error.message);
    }

  });

  if (route === "auth") bindAuth();

}
RENDER ROUTER
========================================= */

async function render(route) {

  $("#drawer").classList.add("hidden");

  let html = "";

  if (route === "home") {
    html = homePage();
  }

  else if (route.startsWith("category:")) {
    html = categoryPage(route.split(":")[1]);
  }

  else if (route.startsWith("product:")) {
    html = detailPage(route.slice(8));
  }

  else if (route === "checkout") {
    html = checkoutPage();
  }

  else if (route === "history") {
    html = await historyPage();
  }

  else if (route === "account") {
    html = await accountPage();
  }

  else if (route === "auth") {
    html = authPage();
  }
  else {
    html = accountSubpage(route);
  }

  app.innerHTML = html;

  $$(".bottom-nav button").forEach(button => {

    const active =
      button.dataset.route === route ||
      (route.startsWith("category:") &&
        button.dataset.route === "category:mobile");

    button.classList.toggle("active", active);

  });

  bindPage(route);

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

}

SEARCH
========================================= */

function initSearch() {

  $("#searchButton").onclick = () => {
    $("#searchPanel").classList.toggle("hidden");
  };

  $("#closeSearch").onclick = () => {
    $("#searchPanel").classList.add("hidden");
    $("#searchInput").value = "";
    navigate("home");
  };

  $("#searchInput").oninput = event => {

    const query = event.target.value.toLowerCase().trim();

    if (!query) return navigate("home", true);

    const results = products.filter(product =>
      product.name.toLowerCase().includes(query)
    );
    app.innerHTML = `
      ${pageTitle("Hasil Pencarian")}

      ${results.length ? `
        <div class="product-grid">
          ${results.map(productCard).join("")}
        </div>
      ` : `
        <div class="panel empty">
          Produk tidak ditemukan.
        </div>
      `}
    `;

    bindPage("search");

  };

}

INITIALIZATION
========================================= */

function init() {

  $("#menuButton").onclick = () => {
    $("#drawer").classList.toggle("hidden");
  };

  $("#closeDrawer").onclick = () => {
    $("#drawer").classList.add("hidden");
  };

  initSearch();

  window.addEventListener("popstate", () => {
    render(location.hash.slice(1) || "home");
  });

  const initialRoute = location.hash.slice(1) || "home";

  if (!location.hash) {
    history.replaceState(
      { route: "home" },
      "",
      "#home"
    );
  }
render(initialRoute);

  setInterval(() => {

    bannerIndex = (bannerIndex + 1) % 5;

    if ((location.hash || "#home") === "#home") {
      render("home");
    }

  }, config.BANNER_INTERVAL);

  setInterval(checkAnnouncements, 15000);

  setTimeout(() => {

    showNotice({
      title: "ADMIN ALICE GAMES",
      message: "Selamat datang di ALICE GAMES!"
    });

  }, 2000);

}

document.addEventListener("DOMContentLoaded", init);

})();
