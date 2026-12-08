// ==========================================
// ALICE GAMES - SCRIPT
// ==========================================

// WHATSAPP
const WHATSAPP_ALICE = "628818238236";
const WHATSAPP_HELP = "6283130951231";

// TIKTOK
const TIKTOK_ALICE = "https://tiktok.com/@lyxscz3";

// ==========================================
// KODE DISKON
// EDIT DI BAGIAN INI
// ==========================================

const DISCOUNT_CODES = {
  // Contoh:
  // "KODEKAMU": 10,
  // "DISKON20": 20
};

// ==========================================
// DATA WEBSITE
// ==========================================

const PRODUCTS = [

  {
    id: "mobile-legends",
    name: "Mobile Legends",
    category: "game",
    image: "assets/game/mobile legends.jpg",
    description: "Top Up Mobile Legends Bang Bang",

    inputFields: [
      {
        id: "gameId",
        label: "User ID",
        placeholder: "Masukkan User ID",
        required: true
      },
      {
        id: "zoneId",
        label: "Zone ID",
        placeholder: "Masukkan Zone ID",
        required: true
      }
    ],

    categories: [

      {
        name: "DIAMOND",
        products: [
          ["5 Diamonds", 1675],
          ["10 Diamonds", 3479],
          ["12 Diamonds", 3859],
          ["19 Diamonds", 6241],
          ["28 Diamonds", 9209],
          ["44 Diamonds", 13953],
          ["54 Diamonds", 16595],
          ["59 Diamonds", 17674],
          ["71 Diamonds", 22465],
          ["74 Diamonds", 23450],
          ["85 Diamonds", 26418],
          ["88 Diamonds", 27406],
          ["110 Diamonds", 33235],
          ["113 Diamonds", 35344],
          ["128 Diamonds", 42685],
          ["148 Diamonds", 48816],
          ["170 Diamonds", 52563],
          ["176 Diamonds", 58684],
          ["184 Diamonds", 62276],
          ["222 Diamonds", 74898],
          ["240 Diamonds", 74016],
          ["258 Diamonds", 86804],
          ["277 Diamonds", 86357],
          ["284 Diamonds", 87399],
          ["296 Diamonds", 90832],
          ["301 Diamonds", 95186],
          ["305 Diamonds", 101230],
          ["333 Diamonds", 104480],
          ["346 Diamonds", 108827],
          ["356 Diamonds", 112387],
          ["370 Diamonds", 113783],
          ["384 Diamonds", 117598],
          ["408 Diamonds", 124398],
          ["424 Diamonds", 128917],
          ["452 Diamonds", 147732],
          ["518 Diamonds", 170076],
          ["845 Diamonds", 273549],
          ["875 Diamonds", 280042],
          ["938 Diamonds", 300598],
          ["966 Diamonds", 314324],
          ["1045 Diamonds", 316339],
          ["1136 Diamonds", 367682],
          ["1159 Diamonds", 376696],
          ["1443 Diamonds", 465383],
          ["1506 Diamonds", 485939],
          ["1704 Diamonds", 549023],
          ["2010 Diamonds", 574729],
          ["2232 Diamonds", 694051],
          ["2380 Diamonds", 737049],
          ["2578 Diamonds", 801494],
          ["2625 Diamonds", 816651],
          ["3453 Diamonds", 1080536],
          ["3738 Diamonds", 1172116],
          ["4020 Diamonds", 1235306],
          ["4588 Diamonds", 1228269],
          ["4830 Diamonds", 1332469],
          ["5398 Diamonds", 1629501],
          ["6030 Diamonds", 1850469],
          ["6840 Diamonds", 2068318],
          ["8040 Diamonds", 2470672],
          ["9660 Diamonds", 2896320],
          ["10050 Diamonds", 2678670],
          ["14490 Diamonds", 4339480],
          ["16080 Diamonds", 4931224],
          ["18090 Diamonds", 5666317],
          ["19320 Diamonds", 5782040],
          ["20100 Diamonds", 6161530],
          ["21330 Diamonds", 6397793],
          ["23340 Diamonds", 7012948],
          ["24150 Diamonds", 7225380],
          ["26160 Diamonds", 7840953],
          ["28170 Diamonds", 8456106]
        ]
      },

      {
        name: "WEEKLY DIAMONDS PASS & BUNDLE",
        products: [
          ["Weekly Diamond Pass", 30490],
          ["Weekly Diamond Pass x2", 62990],
          ["Weekly Diamond Pass x3", 93990],
          ["Weekly Elite Bundle", 17317],
          ["Monthly Epic Bundle", 84884]
        ]
      },

      {
        name: "2X RECHARGE BONUS",
        products: [
          ["100 Diamonds (50+50)", 17317],
          ["300 Diamonds (150+150)", 50751],
          ["500 Diamonds (250+250)", 84884],
          ["1000 Diamonds (500+500)", 169759]
        ]
      },

      {
        name: "TOP UP GLOBAL",
        products: [
          ["Weekly Diamond Pass", 36551],
          ["Weekly Diamond Pass", 40141],
          ["Twilight Pass", 175318],
          ["Twilight Pass", 203960],
          ["11 Diamonds", 3520],
          ["22 Diamonds", 6939],
          ["70 Diamonds", 23616],
          ["223 Diamonds", 69401],
          ["336 Diamonds", 103600],
          ["570 Diamonds", 176002],
          ["1163 Diamonds", 347000],
          ["2398 Diamonds", 694004],
          ["6042 Diamonds", 1715008],
          ["140 Diamonds", 46685],
          ["Weekly Elite Bundle", 17317],
          ["Monthly Epic Bundle", 84884]
        ]
      },

      {
        name: "STARLIGHT GIF 7H",
        products: [
          ["STARLIGHT BIASA ( GIF 7HARI )", 40000],
          ["STARLIGHT PREMIUM ( GIF 7 HARI )", 96000]
        ]
      }

    ]
  },

     {
    id: "valorant",
    name: "Valorant",
    category: "pc",
    image: "assets/game-pc/valorant.jpg",
    description: "Top Up Valorant Points",

    inputFields: [
      {
        id: "riotId",
        label: "Riot ID",
        placeholder: "Masukkan Riot ID",
        required: true
      },
      {
        id: "riotTag",
        label: "Tagline",
        placeholder: "Masukkan Tagline",
        required: true
      }
    ],

    categories: [
      {
        name: "VP",
        products: [
          ["475 VP", 53219],
          ["1.000 VP", 105939],
          ["1.475 VP", 158659],
          ["2.050 VP", 211378],
          ["2.525 VP", 264097],
          ["3.050 VP", 316817],
          ["3.650 VP", 366713],
          ["4.125 VP", 419432],
          ["4.650 VP", 472151],
          ["5.350 VP", 526753],
          ["5.700 VP", 577590],
          ["5.825 VP", 579473],
          ["6.350 VP", 632192],
          ["7.300 VP", 732924],
          ["7.400 VP", 737632],
          ["9.000 VP", 892966],
          ["11.000 VP", 1035120],
          ["11.475 VP", 1087839],
          ["12.000 VP", 1140559],
          ["13.050 VP", 1245998],
          ["14.650 VP", 1401333],
          ["15.100 VP", 1456876],
          ["16.350 VP", 1561373],
          ["16.700 VP", 1612210],
          ["18.300 VP", 1767544],
          ["20.000 VP", 1927586],
          ["22.000 VP", 2069740]
        ]
      }
    ]
  },

  {
    id: "wetv",
    name: "WeTV",
    category: "entertainment",
    image: "assets/entertainment/wetv.jpg",
    description: "Langganan WeTV VIP",

    inputFields: [
      {
        id: "emailGame",
        label: "Email Akun WeTV",
        placeholder: "Masukkan email WeTV",
        type: "email",
        required: true
      }
    ],

    categories: [
      {
        name: "VIP",
        products: [
          ["12 Months VIP", 476200]
        ]
      }
    ]
  },

  // GAME LAIN BISA DITAMBAHKAN DI SINI
  // Contoh struktur:
  //
  // {
  //   id: "nama-game",
  //   name: "Nama Game",
  //   category: "game",
  //   image: "assets/game/nama-game.jpg",
  //   inputFields: [],
  //   categories: []
  // }

];

// ==========================================
// STATE WEBSITE
// ==========================================

let currentProduct = null;
let currentCategory = null;
let selectedItem = null;
let currentDiscount = 0;
let currentOrder = null;

let bannerIndex = 0;
let bannerTimer = null;

let currentPage = "home";

// ==========================================
// FORMAT RUPIAH
// ==========================================

function formatRupiah(number) {
  return "Rp" + Number(number).toLocaleString("id-ID");
}

// ==========================================
// TOAST NOTIFICATION
// ==========================================

function showToast(message) {
  const toast = document.getElementById("toast");

  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

// ==========================================
// NAVIGASI
// ==========================================

function navigate(page) {
  const pages = [
    "home",
    "detail",
    "checkout",
    "history",
    "account",
    "settings",
    "privacy",
    "login",
    "register"
  ];

  if (!pages.includes(page)) return;

  document.querySelectorAll(".page").forEach(element => {
    element.classList.remove("active");
  });

  const target = document.getElementById(page + "Page");

  if (target) {
    target.classList.add("active");
  }

  currentPage = page;

  document.querySelectorAll(".nav-item").forEach(item => {
    item.classList.remove("active");
  });

  if (page === "home") {
    document.querySelectorAll(".nav-item")[0].classList.add("active");
  }

  if (page === "history") {
    document.querySelectorAll(".nav-item")[1].classList.add("active");
    loadHistory();
  }

  if (page === "account") {
    document.querySelectorAll(".nav-item")[2].classList.add("active");
    loadAccount();
  }

  if (page === "settings") {
    loadAccount();
  }

  if (page === "login" || page === "register") {
    document.querySelectorAll(".nav-item").forEach(item => {
      item.classList.remove("active");
    });
  }

  window.scrollTo({
    top: 0,
    behavior: "instant"
  });

  closeMenu();
}

// ==========================================
// MENU SAMPING
// ==========================================

function toggleMenu() {
  document.getElementById("sideMenu").classList.toggle("show");
  document.getElementById("menuOverlay").classList.toggle("show");
}

function closeMenu() {
  document.getElementById("sideMenu").classList.remove("show");
  document.getElementById("menuOverlay").classList.remove("show");
}

// ==========================================
// TOMBOL TIKTOK DAN WHATSAPP
// ==========================================

function openTikTok() {
  window.open(TIKTOK_ALICE, "_blank");
}

function openWhatsApp() {
  window.open(
    "https://wa.me/" + WHATSAPP_HELP,
    "_blank"
  );
}

// ==========================================
// BANNER SLIDE OTOMATIS 3 DETIK
// ==========================================

function initBanner() {
  const banners = document.querySelectorAll(".banner");
  const dots = document.getElementById("bannerDots");

  if (!banners.length || !dots) return;

  dots.innerHTML = "";

  banners.forEach((banner, index) => {
    const dot = document.createElement("span");

    dot.className = "banner-dot";
    if (index === 0) dot.classList.add("active");

    dots.appendChild(dot);
  });

  function showBanner(index) {
    bannerIndex = index;

    banners.forEach((banner, i) => {
      banner.classList.toggle("active", i === index);
    });

    dots.querySelectorAll(".banner-dot").forEach((dot, i) => {
      dot.classList.toggle("active", i === index);
    });
  }

  clearInterval(bannerTimer);

  bannerTimer = setInterval(() => {
    bannerIndex = (bannerIndex + 1) % banners.length;
    showBanner(bannerIndex);
  }, 3000);
}

// ==========================================
// TAMPILKAN PRODUK
// ==========================================

function renderCatalog() {
  const grids = {
    game: document.getElementById("gameGrid"),
    pc: document.getElementById("pcGrid"),
    entertainment: document.getElementById("entertainmentGrid")
  };

  Object.values(grids).forEach(grid => {
    grid.innerHTML = "";
  });

  PRODUCTS.forEach(product => {
    const grid = grids[product.category];

    if (!grid) return;

    const card = document.createElement("div");
    card.className = "product-card";

    card.innerHTML = `
      <img src="${escapeHTML(product.image)}"
        alt="${escapeHTML(product.name)}"
        onerror="this.src='assets/logo/logo.png'">

      <h3>${escapeHTML(product.name)}</h3>
      <p>${escapeHTML(product.description || "Pilih produk")}</p>
    `;

    card.addEventListener("click", () => {
      openProduct(product.id);
    });

    grid.appendChild(card);
  });
}

// ==========================================
// PENCARIAN PRODUK
// ==========================================

function searchProducts() {
  const keyword = document
    .getElementById("searchInput")
    .value.toLowerCase()
    .trim();

  const grids = [
    document.getElementById("gameGrid"),
    document.getElementById("pcGrid"),
    document.getElementById("entertainmentGrid")
  ];

  grids.forEach(grid => {
    Array.from(grid.children).forEach(card => {
      const name = card.querySelector("h3").textContent.toLowerCase();

      card.style.display = name.includes(keyword) ? "" : "none";
    });
  });
}

// ==========================================
// KEAMANAN TEKS HTML
// ==========================================

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

// ==========================================
// BUKA DETAIL PRODUK
// ==========================================

function openProduct(productId) {
  const product = PRODUCTS.find(item => item.id === productId);

  if (!product) return;

  currentProduct = product;
  currentCategory = 0;
  selectedItem = null;
  currentDiscount = 0;

  renderProductDetail();
  navigate("detail");
}

// ==========================================
// RENDER DETAIL PRODUK
// ==========================================

function renderProductDetail() {
  const container = document.getElementById("gameDetail");

  const product = currentProduct;

  if (!product) return;

  container.innerHTML = `
    <div class="detail-container">

      <div class="detail-banner">
        <img src="${escapeHTML(product.image)}"
          onerror="this.src='assets/logo/logo.png'">

        <div>
          <h2>${escapeHTML(product.name)}</h2>
          <p>${escapeHTML(product.description || "")}</p>
        </div>
      </div>

      <section class="form-section">
        <h3>1. Isi Data Akun</h3>

        <div id="dynamicInputs"></div>

        <p class="input-warning">
          ⚠️ Pastikan data akun yang kamu masukkan sudah benar.
          Jangan sampai salah memasukkan ID, server, atau email.
          Kesalahan data dapat menyebabkan pesanan tidak diproses
          dengan benar.
        </p>
      </section>

      <section class="form-section">
        <h3>2. Informasi Kontak</h3>

        <label>Nomor WhatsApp</label>
        <input id="customerPhone" type="tel"
          placeholder="08xxxxxxxxxx">

        <label>Email (Opsional)</label>
        <input id="customerEmail" type="email"
          placeholder="Email aktif kamu (opsional)">
      </section>

      <section class="form-section">
        <h3>3. Kode Diskon</h3>

        <input id="discountInput"
          placeholder="Masukkan kode diskon">

        <button class="primary-btn"
          onclick="applyDiscount()">
          Gunakan Kode Diskon
        </button>

        <p id="discountMessage" class="input-warning"></p>
      </section>

      <section class="form-section">
        <h3>4. Pilih Kategori</h3>

        <div class="category-tabs" id="categoryTabs"></div>

        <div class="price-grid" id="priceGrid"></div>
      </section>

      <button class="primary-btn" onclick="goCheckout()">
        Lanjut Pembayaran
      </button>

    </div>
  `;

  renderDynamicInputs();
  renderCategories();
}

// ==========================================
// FORMULIR SESUAI GAME
// ==========================================

function renderDynamicInputs() {
  const container = document.getElementById("dynamicInputs");

  container.innerHTML = "";

  currentProduct.inputFields.forEach(field => {
    const wrapper = document.createElement("div");

    wrapper.innerHTML = `
      <label>${escapeHTML(field.label)}</label>

      <input
        id="input_${escapeHTML(field.id)}"
        type="${escapeHTML(field.type || "text")}"
        placeholder="${escapeHTML(field.placeholder)}"
        ${field.required ? "required" : ""}
      >
    `;

    container.appendChild(wrapper);
  });
}

// ==========================================
// KATEGORI PRODUK
// ==========================================

function renderCategories() {
  const tabs = document.getElementById("categoryTabs");

  tabs.innerHTML = "";

  currentProduct.categories.forEach((category, index) => {
    const button = document.createElement("button");

    button.className = "category-tab";
    button.textContent = category.name;

    if (index === currentCategory) {
      button.classList.add("active");
    }

    button.addEventListener("click", () => {
      currentCategory = index;
      selectedItem = null;
      renderCategories();
    });

    tabs.appendChild(button);
  });

  renderPrices();
}

// ==========================================
// PILIH NOMINAL
// ==========================================

function renderPrices() {
  const grid = document.getElementById("priceGrid");

  const category = currentProduct.categories[currentCategory];

  grid.innerHTML = "";

  category.products.forEach((item, index) => {
    const button = document.createElement("button");

    button.className = "price-item";

    if (selectedItem === item) {
      button.classList.add("active");
    }

    button.innerHTML = `
      <strong>${escapeHTML(item[0])}</strong>
      <span>${formatRupiah(item[1])}</span>
    `;

    button.addEventListener("click", () => {
      selectedItem = item;
      renderPrices();
    });

    grid.appendChild(button);
  });
}

// ==========================================
// KODE DISKON
// ==========================================

function applyDiscount() {
  const input = document.getElementById("discountInput");

  const message = document.getElementById("discountMessage");

  const code = input.value.trim().toUpperCase();

  if (!code) {
    showToast("Masukkan kode diskon terlebih dahulu");
    return;
  }

  if (!Object.prototype.hasOwnProperty.call(DISCOUNT_CODES, code)) {
    currentDiscount = 0;
    message.textContent = "Kode diskon tidak ditemukan";
    message.style.color = "#ff7384";
    return;
  }

  const percentage = Number(DISCOUNT_CODES[code]);

  if (!Number.isFinite(percentage) || percentage <= 0 || percentage > 100) {
    currentDiscount = 0;
    message.textContent = "Kode diskon tidak valid";
    return;
  }

  currentDiscount = percentage;

  message.textContent = `Diskon ${percentage}% berhasil digunakan!`;
  message.style.color = "#29cf91";

  showToast("Kode diskon berhasil digunakan");
}

// ==========================================
// AMBIL DATA FORMULIR
// ==========================================

function getFormData() {
  const data = {};

  for (const field of currentProduct.inputFields) {
    const input = document.getElementById("input_" + field.id);

    if (!input || (field.required && !input.value.trim())) {
      showToast("Lengkapi " + field.label);
      input?.focus();
      return null;
    }

    data[field.label] = input.value.trim();
  }

  const phone = document.getElementById("customerPhone").value.trim();

  const email = document.getElementById("customerEmail").value.trim();

  if (!phone) {
    showToast("Masukkan nomor WhatsApp");
    return null;
  }

  if (!/^[0-9+]{9,16}$/.test(phone.replace(/[\s-]/g, ""))) {
    showToast("Nomor WhatsApp tidak valid");
    return null;
  }

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showToast("Email tidak valid");
    return null;
  }

  data["Nomor WhatsApp"] = phone;
  data["Email"] = email || "-";

  return data;
}

// ==========================================
// LANJUT CHECKOUT
// ==========================================

function goCheckout() {
  if (!currentProduct || !selectedItem) {
    showToast("Pilih nominal produk terlebih dahulu");
    return;
  }

  const customerData = getFormData();

  if (!customerData) return;

  const price = Number(selectedItem[1]);

  const discountAmount = Math.floor(
    price * currentDiscount / 100
  );

  const total = price - discountAmount;

  const transactionId = "AG" +
    Date.now().toString().slice(-10);

  currentOrder = {
    transactionId,
    productId: currentProduct.id,
    game: currentProduct.name,
    image: currentProduct.image,
    category: currentProduct.categories[currentCategory].name,
    item: selectedItem[0],
    originalPrice: price,
    discountCode: document.getElementById("discountInput").value.trim(),
    discountPercentage: currentDiscount,
    discountAmount,
    total,
    customerData,
    createdAt: new Date().toISOString()
  };

  renderCheckout();
  navigate("checkout");
     }

// ==========================================
// DETAIL PEMBAYARAN
// ==========================================

function renderCheckout() {
  const order = currentOrder;

  if (!order) return;

  const container = document.getElementById("checkoutContent");

  const dataRows = Object.entries(order.customerData)
    .map(([key, value]) => `
      <div class="summary-line">
        <span>${escapeHTML(key)}</span>
        <b>${escapeHTML(value)}</b>
      </div>
    `).join("");

  container.innerHTML = `
    <div class="order-summary">

      <div class="order-game">
        <img src="${escapeHTML(order.image)}"
          onerror="this.src='assets/logo/logo.png'">

        <div>
          <h3>${escapeHTML(order.game)}</h3>
          <p>${escapeHTML(order.category)}</p>
          <p>${escapeHTML(order.item)}</p>
        </div>
      </div>

      <div class="summary-line">
        <span>ID Transaksi</span>
        <b>${escapeHTML(order.transactionId)}</b>
      </div>

      ${dataRows}

      <div class="summary-line">
        <span>Harga</span>
        <b>${formatRupiah(order.originalPrice)}</b>
      </div>

      <div class="summary-line">
        <span>Diskon</span>
        <b>-${formatRupiah(order.discountAmount)}</b>
      </div>

      <div class="summary-line total">
        <span>Total Pembayaran</span>
        <b>${formatRupiah(order.total)}</b>
      </div>

    </div>

    <div class="payment-card">
      <h3>Pembayaran QRIS</h3>

      <p>Silakan scan QRIS berikut untuk melakukan pembayaran.</p>

      <img src="assets/payment/qris.jpg"
        alt="QRIS Alice Games"
        onerror="this.style.display='none'">

      <p>Pastikan nominal pembayaran sesuai dengan total pesanan.</p>

      <button class="primary-btn"
        onclick="copyTransaction()">
        Salin ID Transaksi
      </button>

      <button class="primary-btn"
        onclick="confirmPayment()">
        Konfirmasi Pembayaran
      </button>
    </div>
  `;
}

// ==========================================
// SALIN ID TRANSAKSI
// ==========================================

function copyTransaction() {
  if (!currentOrder) return;

  navigator.clipboard.writeText(currentOrder.transactionId)
    .then(() => showToast("ID transaksi berhasil disalin"))
    .catch(() => showToast("Tidak dapat menyalin ID transaksi"));
}

// ==========================================
// PESAN WHATSAPP
// ==========================================

function buildWhatsAppMessage() {
  const order = currentOrder;

  const customerInfo = Object.entries(order.customerData)
    .map(([key, value]) => `${key}: ${value}`)
    .join("\n");

  return `
HALO MIN ALICE GAMES 👋

Saya ingin mengonfirmasi pembayaran pesanan saya.

DETAIL TRANSAKSI
━━━━━━━━━━━━━━━━━━

ID Transaksi: ${order.transactionId}

Game / Produk: ${order.game}
Kategori: ${order.category}
Pilihan: ${order.item}

${customerInfo}

Harga: ${formatRupiah(order.originalPrice)}
Diskon: ${formatRupiah(order.discountAmount)}
TOTAL: ${formatRupiah(order.total)}

━━━━━━━━━━━━━━━━━━

Saya sudah melakukan pembayaran.
Mohon bantu periksa dan konfirmasi pesanan saya.

Terima kasih min 🙏
ALICE GAMES
  `.trim();
}

// ==========================================
// KONFIRMASI WHATSAPP
// ==========================================

async function confirmPayment() {
  if (!currentOrder) return;

  try {
    await saveOrder(currentOrder);
  } catch (error) {
    console.error("Penyimpanan transaksi:", error);
    showToast("Transaksi belum tersimpan. Coba lagi.");
    return;
  }

  const message = encodeURIComponent(buildWhatsAppMessage());

  const url = `https://wa.me/${WHATSAPP_ALICE}?text=${message}`;

  window.open(url, "_blank");

  showToast("Silakan kirim pesan konfirmasi ke Alice");
}

// ==========================================
// RIWAYAT TRANSAKSI
// ==========================================

async function loadHistory() {
  const container = document.getElementById("historyList");

  container.innerHTML = `
    <div class="history-empty">Memuat riwayat transaksi...</div>
  `;

  try {
    const orders = await getOrders();

    if (!orders.length) {
      container.innerHTML = `
        <div class="history-empty">
          <div style="font-size:40px">📦</div>
          <h3>Belum Ada Transaksi</h3>
          <p>Pesanan kamu akan muncul di sini.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = orders.map(order => `
      <div class="history-card">
        <h3>${escapeHTML(order.game)}</h3>

        <p>ID: ${escapeHTML(order.transactionId)}</p>
        <p>Produk: ${escapeHTML(order.item)}</p>
        <p>Harga: ${formatRupiah(order.total)}</p>
        <p>Tanggal: ${new Date(order.createdAt).toLocaleString("id-ID")}</p>

        <span class="status-success">
          ${escapeHTML(order.status || "Menunggu Konfirmasi")}
        </span>
      </div>
    `).join("");

  } catch (error) {
    console.error(error);

    container.innerHTML = `
      <div class="history-empty">
        Gagal memuat riwayat transaksi.
      </div>
    `;
  }
}

// ==========================================
// AKUN
// ==========================================

async function loadAccount() {
  const profile = await getCurrentUser();

  if (!profile) {
    document.getElementById("accountName").textContent = "Pengguna Alice";
    document.getElementById("accountEmail").textContent = "Belum login";
    return;
  }

  document.getElementById("accountName").textContent =
    profile.user_metadata?.full_name || "Pengguna Alice";

  document.getElementById("accountEmail").textContent =
    profile.email || "";

  const avatar = profile.user_metadata?.avatar_url;

  if (avatar) {
    document.getElementById("profileImage").src = avatar;
  }
}

// ==========================================
// FOTO PROFIL
// ==========================================

async function uploadProfile(event) {
  const file = event.target.files[0];

  if (!file) return;

  if (!file.type.startsWith("image/")) {
    showToast("File harus berupa gambar");
    return;
  }

  if (file.size > 2 * 1024 * 1024) {
    showToast("Ukuran foto maksimal 2 MB");
    return;
  }

  try {
    const url = await uploadAvatar(file);

    if (!url) throw new Error("Upload gagal");

    document.getElementById("profileImage").src = url;

    showToast("Foto profil berhasil diperbarui");

  } catch (error) {
    console.error(error);
    showToast("Gagal mengunggah foto profil");
  }
}

// ==========================================
// SIMPAN PENGATURAN
// ==========================================

async function saveSettings() {
  const name = document.getElementById("editName").value.trim();
  const email = document.getElementById("editEmail").value.trim();

  if (!name) {
    showToast("Nama tidak boleh kosong");
    return;
  }

  try {
    await updateProfile(name);

    document.getElementById("accountName").textContent = name;

    showToast("Pengaturan berhasil disimpan");

  } catch (error) {
    console.error(error);
    showToast("Gagal menyimpan pengaturan");
  }
}

// ==========================================
// LOGIN
// ==========================================

async function login() {
  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value;

  if (!email || !password) {
    showToast("Isi email dan password");
    return;
  }

  try {
    await signIn(email, password);

    showToast("Login berhasil");

    navigate("home");

    loadAccount();

  } catch (error) {
    console.error(error);
    showToast(error.message || "Login gagal");
  }
}

// ==========================================
// REGISTER
// ==========================================

async function register() {
  const name = document.getElementById("registerName").value.trim();
  const email = document.getElementById("registerEmail").value.trim();
  const password = document.getElementById("registerPassword").value;

  if (!name || !email || !password) {
    showToast("Lengkapi semua data");
    return;
  }

  if (password.length < 6) {
    showToast("Password minimal 6 karakter");
    return;
  }

  try {
    await signUp(name, email, password);

    showToast("Pendaftaran berhasil. Periksa email jika diminta verifikasi.");

    navigate("login");

  } catch (error) {
    console.error(error);
    showToast(error.message || "Pendaftaran gagal");
  }
}

// ==========================================
// TAMPILKAN REGISTER
// ==========================================

function showRegister() {
  navigate("register");
}

// ==========================================
// LOGOUT
// ==========================================

async function logout() {
  const confirmed = confirm("Yakin ingin keluar dari akun?");

  if (!confirmed) return;

  try {
    await signOut();

    showToast("Berhasil keluar");

    navigate("login");

  } catch (error) {
    console.error(error);
    showToast("Gagal keluar dari akun");
  }
}

// ==========================================
// CEK LOGIN
// ==========================================

async function checkLogin() {
  try {
    const user = await getCurrentUser();

    if (user) {
      loadAccount();
      return true;
    }

    return false;

  } catch (error) {
    console.error(error);
    return false;
  }
}

// ==========================================
// DRAG CUSTOMER SERVICE
// ==========================================

function initFloatingButton() {
  const button = document.querySelector(".floating-cs");

  if (!button) return;

  let startY = 0;
  let startX = 0;
  let moved = false;

  button.addEventListener("touchstart", event => {
    const touch = event.touches[0];

    startY = touch.clientY;
    startX = touch.clientX;
    moved = false;
  });

  button.addEventListener("touchmove", event => {
    const touch = event.touches[0];

    const deltaY = touch.clientY - startY;
    const deltaX = touch.clientX - startX;

    if (Math.abs(deltaY) > 5 || Math.abs(deltaX) > 5) {
      moved = true;
    }

    if (moved) {
      event.preventDefault();

      const top = Math.min(
        window.innerHeight - 65,
        Math.max(10, touch.clientY - 25)
      );

      button.style.top = top + "px";
      button.style.bottom = "auto";
    }
  }, { passive: false });

  button.addEventListener("touchend", event => {
    if (moved) {
      event.preventDefault();
    }
  });
}

// ==========================================
// INISIALISASI
// ==========================================

document.addEventListener("DOMContentLoaded", async () => {

  renderCatalog();

  initBanner();

  initFloatingButton();

  await checkLogin();

  console.log("ALICE GAMES berhasil dijalankan.");

});
