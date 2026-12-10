
/* ==================================
   PENGATURAN ALICE GAMES
================================== */

const HELP_WA = "6283130951231";
const PAYMENT_WA = "628818238236";

// Ubah atau tambah kode diskon di sini.
const DISCOUNT_CODES = {
  "ADMIN TAMPAN1": 0,
  "WARDISKONJADI5PERAK": 5
};

// Isi katalog. Tambahkan produk lain dengan format yang sama.
const PRODUCTS = [
  {
    id: "mobile-legends",
    name: "Mobile Legends",
    category: "game",
    image: "mobilelegends.jpg",
    fields: ["User ID", "Zone ID"],
    groups: [
      {
        name: "Diamond",
        items: [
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
        name: "Weekly Diamond Pass & Bundle",
        items: [
          ["Weekly Diamond Pass", 30490],
          ["Weekly Diamond Pass x2", 62990],
          ["Weekly Diamond Pass x3", 93990],
          ["Weekly Elite Bundle", 17317],
          ["Monthly Epic Bundle", 84884]
        ]
      },
      {
        name: "2X Recharge Bonus",
        items: [
          ["100 Diamonds (50+50)", 17317],
          ["300 Diamonds (150+150)", 50751],
          ["500 Diamonds (250+250)", 84884],
          ["1000 Diamonds (500+500)", 169759]
        ]
      },
      {
        name: "Top Up Global",
        items: [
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
        name: "Starlight GIF 7H",
        items: [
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
    image: "valorant.jpg",
    fields: ["Riot ID", "Tagline"],
    groups: [
      {
        name: "Valorant Points",
        items: [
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
    category: "ent",
    image: "wetv.jpg",
    fields: ["Email"],
    groups: [
      {
        name: "VIP",
        items: [
          ["12 Months VIP", 476200]
        ]
      }
    ]
  },
   
  {
    id: "freefire",
    name: "Free Fire",
    category: "game",
    image: "ff.jpg",
    fields: ["User ID"],
    groups: [
      {
        name: "Diamonds",
        items: [
          ["5 Diamonds", 984],
    ["10 Diamonds", 1862],
    ["12 Diamonds", 1970],
    ["20 Diamonds", 3618],
    ["25 Diamonds", 4997],
    ["30 Diamonds", 5661],
    ["50 Diamonds", 7650],
    ["55 Diamonds", 8360],
    ["70 Diamonds", 9250],
    ["80 Diamonds", 12254],
    ["100 Diamonds", 14480],
    ["120 Diamonds", 18132],
    ["130 Diamonds", 19291],
    ["140 Diamonds", 18850],
    ["145 Diamonds", 21067],
    ["150 Diamonds", 22049],
    ["190 Diamonds", 27926],
    ["200 Diamonds", 29885],
    ["210 Diamonds", 30326],
    ["280 Diamonds", 39679],
    ["355 Diamonds", 47350],
    ["420 Diamonds", 58866],
    ["425 Diamonds", 59771],
    ["475 Diamonds", 67607],
    ["495 Diamonds", 69565],
    ["500 Diamonds", 70543],
    ["510 Diamonds", 72503],
    ["545 Diamonds", 77401],
    ["565 Diamonds", 79360],
    ["600 Diamonds", 86218],
    ["635 Diamonds", 89154],
    ["720 Diamonds", 96000],
    ["800 Diamonds", 113106],
    ["860 Diamonds", 122540],
    ["930 Diamonds", 132335],
    ["1000 Diamonds", 142129],
    ["1050 Diamonds", 146950],
    ["1075 Diamonds", 156000],
    ["1080 Diamonds", 152909],
    ["1440 Diamonds", 204000],
    ["1450 Diamonds", 205000],
    ["2160 Diamonds", 303000],
    ["2180 Diamonds", 305000],
    ["7290 Diamonds", 986460],
    ["36500 Diamonds", 5005000],
    ["73100 Diamonds", 10010000]
        ]
      },
       {
        name: "Membership & level up pass",
        items: [
        ["Member Mingguan", 28200],
    ["Member Bulanan", 91715],
    ["BP Card", 46108],
    ["Level Up Pass Level 6", 5598],
    ["Level Up Pass Level 10", 9262],
    ["Level Up Pass Level 15", 9262],
    ["Level Up Pass Level 20", 9262],
    ["Level Up Pass Level 25", 9262],
    ["Level Up Pass Level 30", 15159]
        ]
      },
    ]
  },

 {
    id: "freefiremax",
    name: "Free Fire Max",
    category: "game",
    image: "ffmax.jpg",
    fields: ["User ID"],
    groups: [
      {
        name: "Diamonds",
        items: [
          ["5 Diamonds", 984],
    ["10 Diamonds", 1862],
    ["12 Diamonds", 1970],
    ["20 Diamonds", 3618],
    ["25 Diamonds", 4997],
    ["30 Diamonds", 5661],
    ["50 Diamonds", 7650],
    ["55 Diamonds", 8360],
    ["70 Diamonds", 9250],
    ["80 Diamonds", 12254],
    ["100 Diamonds", 14480],
    ["120 Diamonds", 18132],
    ["130 Diamonds", 19291],
    ["140 Diamonds", 18850],
    ["145 Diamonds", 21067],
    ["150 Diamonds", 22049],
    ["190 Diamonds", 27926],
    ["200 Diamonds", 29885],
    ["210 Diamonds", 30326],
    ["280 Diamonds", 39679],
    ["355 Diamonds", 47350],
    ["420 Diamonds", 58866],
    ["425 Diamonds", 59771],
    ["475 Diamonds", 67607],
    ["495 Diamonds", 69565],
    ["500 Diamonds", 70543],
    ["510 Diamonds", 72503],
    ["545 Diamonds", 77401],
    ["565 Diamonds", 79360],
    ["600 Diamonds", 86218],
    ["635 Diamonds", 89154],
    ["720 Diamonds", 96000],
    ["800 Diamonds", 113106],
    ["860 Diamonds", 122540],
    ["930 Diamonds", 132335],
    ["1000 Diamonds", 142129],
    ["1050 Diamonds", 146950],
    ["1075 Diamonds", 156000],
    ["1080 Diamonds", 152909],
    ["1440 Diamonds", 204000],
    ["1450 Diamonds", 205000],
    ["2160 Diamonds", 303000],
    ["2180 Diamonds", 305000],
    ["7290 Diamonds", 986460],
    ["36500 Diamonds", 5005000],
    ["73100 Diamonds", 10010000]
        ]
      },
       {
        name: "Membership & level up pass",
        items: [
        ["Member Mingguan", 28200],
    ["Member Bulanan", 91715],
    ["BP Card", 46108],
    ["Level Up Pass Level 6", 5598],
    ["Level Up Pass Level 10", 9262],
    ["Level Up Pass Level 15", 9262],
    ["Level Up Pass Level 20", 9262],
    ["Level Up Pass Level 25", 9262],
    ["Level Up Pass Level 30", 15159]
        ]
      },
    ]
  },
   
   {
    id: "roblox",
    name: "Roblox",
    category: "game",
    image: "roblox.jpg",
    fields: ["Username"],
    groups: [
      {
        name: "Robux",
        items: [
          ["50 Robux", 6500],
          ["100 Robux", 12600],
          ["200 Robux", 25200],
          ["300 Robux", 37500],
          ["400 Robux", 49800],
          ["500 Robux", 62500],
          ["600 Robux", 74800],
          ["700 Robux", 87200],
          ["800 Robux", 99800],
          ["900 Robux", 112300],
          ["1000 Robux", 124500],
          ["1500 Robux", 187000],
          ["2000 Robux", 250000],
          ["2500 Robux", 311000],
          ["3000 Robux", 373000],
          ["4000 Robux", 497000],
          ["5000 Robux", 625000]
        ]
      }
    ]
  },
   {
    id: "magicchess",
    name: "Magic Chess: Go Go",
    category: "game",
    image: "mcgg.jpg",
    fields: ["User ID", "Zone ID"],
    groups: [
      {
        name: "Diamonds & Weekly Card",
        items: [
          ["5 Diamond", 1780],
          ["Weekly Card", 31700],
          ["12 Diamonds (11 + 1 Bonus)", 4303],
          ["19 Diamonds (17 + 2 Bonus)", 6540],
          ["28 Diamonds (25 + 3 Bonus)", 9524],
          ["44 Diamonds (40 + 4 Bonus)", 15218],
          ["59 Diamonds (53 + 6 Bonus)", 20000],
          ["85 Diamonds (77 + 8 Bonus)", 29000],
          ["170 Diamonds (154 + 16 Bonus)", 57836],
          ["240 Diamonds (217 + 23 Bonus)", 81232],
          ["296 Diamonds (256 + 40 Bonus)", 95878],
          ["408 Diamonds (367 + 41 Bonus)", 137276],
          ["568 Diamonds (503 + 65 Bonus)", 187999],
          ["875 Diamonds (774 + 101 Bonus)", 288971],
          ["2010 Diamonds (1708 + 302 Bonus)", 637916],
          ["4830 Diamonds (4003 + 827 Bonus)", 1520959]
        ]
      },
      {
        name: "2X Recharge Bonus",
        items: [
          ["100 Diamonds (50 + 50 Bonus)", 18986],
          ["300 Diamonds (150 + 150 Bonus) (1x/User)", 55841],
          ["500 Diamonds (250 + 250 Bonus) (1x/User)", 92932],
          ["1000 Diamonds (500 + 500 Bonus) (1x/User)", 186358]
        ]
      },
      {
        name: "Latest Bounty",
        items: [
          ["Lukas's Battle Bounty", 18786],
          ["Battle for Discounts", 18786]
        ]
      }
    ]
  },
  {
    id: "pubgmobile",
    name: "PUBG Mobile",
    category: "game",
    image: "pubg.jpg",
    fields: ["User ID"],
    groups: [
      {
        name: "UC",
        items: [
          ["60 UC", 16793],
          ["120 UC", 33587],
          ["600 UC + 60 Bonus", 170750],
          ["3000 UC + 850 Bonus", 849915],
          ["6000 UC + 2100 Bonus", 1698820],
          ["12000 UC + 4200 Bonus", 3396740],
          ["18000 UC + 6300 Bonus", 5094960],
          ["24000 UC + 8400 Bonus", 6793180],
          ["36000 UC + 12600 Bonus", 10189920],
          ["48000 UC + 16800 Bonus", 13585960]
        ]
      }
    ]
  },
  
  {
    id: "fcmobile",
    name: "EA SPORTS FC Mobile",
    category: "game",
    image: "fcmobile.jpg",
    fields: ["User ID"],
    groups: [
      {
        name: "FC Points",
        items: [
          ["40 FC Points", 6900],
          ["100 FC Points", 16200],
          ["520 FC Points", 78000],
          ["1070 FC Points", 156475],
          ["2200 FC Points", 323250],
          ["5750 FC Points", 784325],
          ["12000 FC Points", 1569100]
        ]
      },
      {
        name: "Silver",
        items: [
          ["39 Silver", 6900],
          ["99 Silver", 16200],
          ["499 Silver", 78000],
          ["999 Silver", 156475],
          ["1999 Silver", 323250],
          ["4999 Silver", 784325],
          ["9999 Silver", 1569100]
        ]
      }
    ]
  },
   {
    id: "vidio",
    name: "Vidio",
    category: "ent",
    image: "vidio.jpg",
    fields: ["Email"],
    groups: [
      {
        name: "Ultimate",
        items: [
          ["Ultimate All Screen 1 Tahun", 1379500],
          ["Ultimate Mobile 30 Hari", 105500],
          ["Ultimate Mobile 1 Tahun", 765500],
          ["Ultimate All Screen 30 Hari", 200500],
          ["Ultimate Mobile 3 Bulan", 263658]
        ]
      },
      {
        name: "Platinum",
        items: [
          ["Platinum 30 Hari", 54500],
          ["Platinum Extra 30 Hari", 76500],
          ["Platinum 3 Bulan", 118500],
          ["Platinum Extra 3 Bulan", 187500],
          ["Platinum 1 Tahun", 398500],
          ["Platinum Extra 1 Tahun", 553500]
        ]
      }
    ]
  },
  {
    id: "honorofkings",
    name: "Honor of Kings",
    category: "game",
    image: "hok.jpg",
    fields: ["User ID"],
    groups: [
      {
        name: "Tokens",
        items: [
          ["16 Tokens", 3700],
          ["80 Tokens", 16500],
          ["240 Tokens", 47500],
          ["400 Tokens", 80500],
          ["560 Tokens", 109500],
          ["2400 + 108 Bonus Tokens", 480500],
          ["4000 + 180 Bonus Tokens", 800500],
          ["8000 + 360 Bonus Tokens", 1599500]
        ]
      }
    ]
  },
  {
    id: "bloodstrike",
    name: "Blood Strike",
    category: "game",
    image: "bloodstrike.jpg",
    fields: ["User ID"],
    groups: [
      {
        name: "Gold",
        items: [
          ["300+20 Gold", 42500],
          ["500+40 Gold", 70500],
          ["1000+100 Gold", 140500],
          ["2000+260 Gold", 280500],
          ["5000+800 Gold", 710000]
        ]
      }
    ]
  },
  {
    id: "footballmaster2",
    name: "Football Master 2",
    category: "game",
    image: "fm2.jpg",
    fields: ["User ID"],
    groups: [
      {
        name: "FMP",
        items: [
          ["18 FMP", 4772],
          ["95 FMP", 21716],
          ["191 FMP", 43226],
          ["382 FMP", 85951],
          ["972 FMP", 214128],
          ["1944 FMP", 427756],
          ["3888 FMP", 855012],
          ["9900 FMP", 2136780]
        ]
      }
    ]
  },
  {
    id: "footballdreams",
    name: "Football Dreams Be A Pro",
    category: "game",
    image: "footballdreams.jpg",
    fields: ["User ID"],
    groups: [
      {
        name: "Supreme Tokens",
        items: [
          ["60 Supreme Tokens", 14637],
          ["180 Supreme Tokens", 42793],
          ["300 Supreme Tokens", 71127],
          ["680 Supreme Tokens", 142212],
          ["940 Supreme Tokens", 212499],
          ["1280 Supreme Tokens", 283868],
          ["1980 Supreme Tokens", 425349],
          ["3120 Supreme Tokens", 707360],
          ["6480 Supreme Tokens", 1417616]
        ]
      },
      {
        name: "Indonesian Garuda",
        items: [
          ["Indonesian Garuda", 23996]
        ]
      }
    ]
  },
  {
    id: "ragnarokmclassic",
    name: "Ragnarok M Classic",
    category: "game",
    image: "ragnarok.jpg",
    fields: ["User ID"],
    groups: [
      {
        name: "Zeny",
        items: [
          ["1.8 Million Zeny", 48747],
          ["3 Million + 60 Thousand Zeny", 80912],
          ["6.8 Million + 272 Thousand Zeny", 158485],
          ["12.8 Million + 768 Thousand Zeny", 280522],
          ["32.8 Million + 2.7 Million Zeny", 715692],
          ["64.8 Million + 7.2 Million Zeny", 1383142],
          ["144 Million + 16 Million Zeny", 3109124]
        ]
      },
      {
        name: "Supply & Adventure Log",
        items: [
          ["Abundant Double Zeny Supply", 492431],
          ["Petty Double Zeny Supply Box", 165108],
          ["Upgrade Adventure Log", 113076],
          ["Collection Adventure Log", 374178]
        ]
      }
    ]
  },
  {
    id: "zepeto",
    name: "ZEPETO",
    category: "game",
    image: "zepeto.jpg",
    fields: ["User ID"],
    groups: [
      {
        name: "Zems",
        items: [
          ["14 Zems", 15000],
          ["28 Zems", 31300],
          ["58 Zems", 62300],
          ["128 Zems", 132000],
          ["323 Zems", 333100],
          ["1000 Zems", 1000500]
        ]
      },
      {
        name: "Coins",
        items: [
          ["4680 Coins", 16300],
          ["9700 Coins", 31300],
          ["25200 Coins", 77700],
          ["40700 Coins", 124200],
          ["110000 Coins", 325300],
          ["300000 Coins", 864100]
        ]
      },
      {
        name: "Premium",
        items: [
          ["Premium (1M)", 64300]
        ]
      }
    ]
  }
];
];


/* ==================================
   DATA TRANSAKSI
================================== */

let selectedProduct = null;
let selectedItem = null;
let selectedGroup = null;
let currentBanner = 0;

const localOrders = JSON.parse(
  localStorage.getItem("aliceOrders") || "[]"
);

function rupiah(value) {
  return "Rp" + Number(value).toLocaleString("id-ID");
}

function saveLocalOrders() {
  localStorage.setItem("aliceOrders", JSON.stringify(localOrders));
}

/* ==================================
   NAVIGASI HALAMAN
================================== */

function showPage(page) {
  document.querySelectorAll(".page").forEach(el => {
    el.classList.remove("active");
  });

  const target = document.getElementById(page + "Page");
  if (target) target.classList.add("active");

  document.querySelectorAll(".nav-item").forEach(el => {
    el.classList.remove("active");
  });

  const nav = {
    home: "navHome",
    history: "navHistory",
    account: "navAccount"
  };

  if (nav[page]) {
    document.getElementById(nav[page]).classList.add("active");
  }

  document.getElementById("sideMenu").classList.remove("open");

  if (page === "history") renderHistory();
}

function toggleMenu() {
  document.getElementById("sideMenu").classList.toggle("open");
}

/* ==================================
   BANNER DAN PROMO
================================== */

const banners = [
  "banner1.png",
  "banner2.png",
  "banner3.png"
];

function renderBannerDots() {
  document.getElementById("bannerDots").innerHTML =
    banners.map((_, i) =>
      `<span class="${i === currentBanner ? "active" : ""}"></span>`
    ).join("");
}

function changeBanner() {
  const image = document.getElementById("bannerImage");
  currentBanner = (currentBanner + 1) % banners.length;
  image.style.display = "block";
  image.src = banners[currentBanner];
  renderBannerDots();
}

setInterval(changeBanner, 3000);
renderBannerDots();

const promos = [
  "Selamat datang di ALICE GAMES!",
  "Top up game favoritmu dengan mudah.",
  "Jangan lupa cek promo terbaru!"
];

let promoIndex = 0;

setInterval(() => {
  promoIndex = (promoIndex + 1) % promos.length;
  document.getElementById("promoText").textContent = promos[promoIndex];
}, 4000);

/* ==================================
   KATALOG
================================== */

function productCard(product) {
  return `
    <button class="product-card"
      onclick="openProduct('${product.id}')">
      <img src="${product.image}" alt="${product.name}"
        onerror="this.onerror=null;this.src='assets/logo/logo.png'">
      <strong>${product.name}</strong>
      <small>Top Up / Beli</small>
    </button>
  `;
}

function renderCatalog() {
  document.getElementById("gameCatalog").innerHTML =
    PRODUCTS.filter(p => p.category === "game").map(productCard).join("");

  document.getElementById("pcCatalog").innerHTML =
    PRODUCTS.filter(p => p.category === "pc").map(productCard).join("");

  document.getElementById("entCatalog").innerHTML =
    PRODUCTS.filter(p => p.category === "ent").map(productCard).join("");
}

function searchProducts() {
  const query = document.getElementById("searchInput").value.toLowerCase();

  ["gameCatalog", "pcCatalog", "entCatalog"].forEach(id => {
    document.getElementById(id).innerHTML = "";
  });

  const found = PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(query)
  );

  found.forEach(p => {
    const target = p.category === "game" ? "gameCatalog" :
      p.category === "pc" ? "pcCatalog" : "entCatalog";

    document.getElementById(target).innerHTML += productCard(p);
  });
}

/* ==================================
   DETAIL PRODUK
================================== */

function openProduct(id) {
  selectedProduct = PRODUCTS.find(p => p.id === id);
  selectedItem = null;
  selectedGroup = null;

  if (!selectedProduct) return;

  let fields = selectedProduct.fields.map((field, i) => `
    <div class="field">
      <label>${field}</label>
      <input id="playerField${i}" placeholder="Masukkan ${field}" required>
    </div>
  `).join("");

  let groups = selectedProduct.groups.map((group, gi) => `
    <h3 class="category-title">${group.name}</h3>
    <div class="nominal-grid">
      ${group.items.map((item, ii) => `
        <button class="nominal-option"
          onclick="selectNominal(${gi},${ii},this)">
          <strong>${item[0]}</strong>
          <small>${rupiah(item[1])}</small>
        </button>
      `).join("")}
    </div>
  `).join("");

  document.getElementById("detailContent").innerHTML = `
    <div class="detail-card">
      <div class="detail-title">
        <img src="${selectedProduct.image}" alt="${selectedProduct.name}"
          onerror="this.onerror=null;this.src='assets/logo/logo.png'">
        <div>
          <h2>${selectedProduct.name}</h2>
          <small class="muted">Pilih produk yang ingin dibeli</small>
        </div>
      </div>

      ${fields}

      <div class="warning">
        ⚠️ Pastikan data akun yang kamu masukkan sudah benar.
        Kesalahan pengisian data menjadi tanggung jawab pembeli.
      </div>

      ${groups}

      <div class="field">
        <label>Nomor WhatsApp</label>
        <input id="buyerPhone" type="tel" placeholder="08xxxxxxxxxx">
      </div>

      <div class="field">
        <label>Email (opsional)</label>
        <input id="buyerEmail" type="email" placeholder="Email kamu">
      </div>

      <div class="field">
        <label>Kode Diskon</label>
        <input id="discountCode" placeholder="Masukkan kode diskon">
      </div>

      <button class="primary-btn" onclick="goCheckout()">
        Lanjut Pembayaran
      </button>
    </div>
  `;

  showPage("detail");
}

function selectNominal(groupIndex, itemIndex, button) {
  document.querySelectorAll(".nominal-option").forEach(el => {
    el.classList.remove("selected");
  });

  button.classList.add("selected");
  selectedGroup = selectedProduct.groups[groupIndex];
  selectedItem = selectedGroup.items[itemIndex];
}

/* ==================================
   CHECKOUT
================================== */

function goCheckout() {
  if (!selectedItem) {
    alert("Pilih nominal terlebih dahulu.");
    return;
  }

  const playerData = selectedProduct.fields.map((field, i) => {
    const value = document.getElementById("playerField" + i).value.trim();
    return { field, value };
  });

  if (playerData.some(item => !item.value)) {
    alert("Lengkapi data akun terlebih dahulu.");
    return;
  }

  const phone = document.getElementById("buyerPhone").value.trim();

  if (!phone) {
    alert("Nomor WhatsApp wajib diisi.");
    return;
  }

  const code = document.getElementById("discountCode").value
    .trim().toUpperCase();

  let discount = 0;
  if (code === "WARDISKONJADI5PERAK") discount = 5;

  const originalPrice = selectedItem[1];
  const finalPrice = Math.max(0, originalPrice - discount);

  const transactionId = "AG" + Date.now().toString().slice(-9);

  const order = {
    id: transactionId,
    product: selectedProduct.name,
    item: selectedItem[0],
    price: finalPrice,
    playerData,
    phone,
    email: document.getElementById("buyerEmail").value.trim(),
    status: "Menunggu Konfirmasi",
    createdAt: new Date().toISOString()
  };

  document.getElementById("checkoutContent").innerHTML = `
    <div class="checkout-card">
      <h2>Detail Pembayaran</h2>
      <p class="muted">Periksa pesanan kamu sebelum konfirmasi.</p>
      <hr style="margin:14px 0;border:0;border-top:1px solid #D8ECFA">
      <p>ID Transaksi: <strong>${order.id}</strong></p>
      <p>Produk: <strong>${order.product}</strong></p>
      <p>Nominal: <strong>${order.item}</strong></p>
      ${playerData.map(p => `<p>${p.field}: <strong>${p.value}</strong></p>`).join("")}
      <p>WhatsApp: <strong>${phone}</strong></p>
      <h2 style="margin-top:15px">${rupiah(finalPrice)}</h2>
      <p class="muted">Status: Menunggu Konfirmasi</p>

      <div class="qris-container">
        <h3>SCAN QRIS</h3>
        <img src="qris.png" alt="QRIS ALICE GAMES">
        <p>Scan QRIS untuk melakukan pembayaran.</p>
      </div>

      <button class="primary-btn" onclick="confirmPayment('${order.id}')">
        Konfirmasi Pembayaran via WhatsApp
      </button>
    </div>
  `;

  localOrders.unshift(order);
  saveLocalOrders();

  window.currentAliceOrder = order;
  showPage("checkout");
}

function confirmPayment(id) {
  const order = localOrders.find(o => o.id === id);
  if (!order) return;

  const details = order.playerData
    .map(p => `${p.field}: ${p.value}`).join("\n");

  const message =
`Halo Alice Games, saya ingin konfirmasi pembayaran.

ID Transaksi: ${order.id}
Produk: ${order.product}
Nominal: ${order.item}
${details}
Total: ${rupiah(order.price)}
Nomor WhatsApp: ${order.phone}

Mohon diperiksa. Terima kasih.`;

  window.open(
    `https://wa.me/${PAYMENT_WA}?text=${encodeURIComponent(message)}`,
    "_blank"
  );
}

/* ==================================
   RIWAYAT
================================== */

function renderHistory() {
  const container = document.getElementById("historyContent");

  if (!localOrders.length) {
    container.innerHTML = `
      <div class="history-card">
        Belum ada transaksi.
      </div>
    `;
    return;
  }

  container.innerHTML = localOrders.map(order => `
    <div class="history-card">
      <strong>${order.product}</strong>
      <p>${order.item}</p>
      <p>${order.id}</p>
      <strong>${rupiah(order.price)}</strong>
      <br>
      <span class="status">${order.status}</span>
    </div>
  `).join("");
}

/* ==================================
   AKUN DAN BANTUAN
================================== */

let authMode = "login";

function loginUser() {
  authMode = "login";
  updateAuthModal();
  document.getElementById("authModal").classList.add("show");
}

function registerUser() {
  authMode = "register";
  updateAuthModal();
  document.getElementById("authModal").classList.add("show");
}

function closeAuth() {
  document.getElementById("authModal").classList.remove("show");
}

function updateAuthModal() {
  const isRegister = authMode === "register";

  document.getElementById("authTitle").textContent =
    isRegister ? "Buat Akun Baru" : "Selamat Datang!";

  document.getElementById("authSubtitle").textContent =
    isRegister
      ? "Daftar dan nikmati layanan ALICE GAMES."
      : "Masuk ke akun ALICE GAMES kamu.";

  document.getElementById("nameField").style.display =
    isRegister ? "block" : "none";

  document.getElementById("authName").required = isRegister;

  document.getElementById("authSubmit").textContent =
    isRegister ? "DAFTAR SEKARANG" : "MASUK SEKARANG";

  document.getElementById("authSwitch").innerHTML =
    isRegister
      ? 'Sudah punya akun? <button type="button" onclick="loginUser()">Masuk</button>'
      : 'Belum punya akun? <button type="button" onclick="registerUser()">Daftar</button>';
}

async function submitAuth(event) {
  event.preventDefault();

  if (!supabaseClient) {
    alert("Koneksi Supabase belum aktif.");
    return;
  }

  const email = document.getElementById("authEmail").value.trim();
  const password = document.getElementById("authPassword").value;
  const name = document.getElementById("authName").value.trim();

  let result;

  if (authMode === "register") {
    result = await supabaseClient.auth.signUp({
      email,
      password,
      options: {
        data: { name },
        emailRedirectTo: "https://alicegames.vercel.app"
      }
    });
  } else {
    result = await supabaseClient.auth.signInWithPassword({
      email,
      password
    });
  }

  if (result.error) {
    alert(result.error.message);
    return;
  }

  if (authMode === "register") {
    alert("Pendaftaran berhasil! Periksa email untuk verifikasi jika diminta.");
    closeAuth();
    return;
  }

  alert("Berhasil masuk ke ALICE GAMES!");
  closeAuth();
  updateAccount();
}

async function logoutUser() {
  if (!supabaseClient) return;

  const { error } = await supabaseClient.auth.signOut();

  if (error) {
    alert(error.message);
    return;
  }

  alert("Berhasil keluar.");
  updateAccount();
}

async function updateAccount() {
  if (!supabaseClient) return;

  const { data } = await supabaseClient.auth.getUser();
  const user = data.user;

  document.getElementById("accountName").textContent =
    user ? (user.user_metadata?.name || "Pengguna Alice") : "Pengunjung";

  document.getElementById("accountEmail").textContent =
    user ? user.email : "Belum login";
}

if (typeof supabaseClient !== "undefined" && supabaseClient) {
  supabaseClient.auth.onAuthStateChange(() => {
    setTimeout(updateAccount, 0);
  });

  updateAccount();
}

function showSettings() {
  document.getElementById("accountExtra").innerHTML = `
    <div class="account-card">
      <h3>Pengaturan</h3>
      <p>Pengaturan akun akan tersedia setelah login diaktifkan.</p>
    </div>
  `;
}

function showPrivacy() {
  document.getElementById("accountExtra").innerHTML = `
    <div class="account-card">
      <h3>Kebijakan Privasi</h3>
      <p>Data transaksi digunakan untuk memproses pesanan dan layanan pelanggan ALICE GAMES.</p>
    </div>
  `;
}

function openDiscountInfo() {
  window.open("https://tiktok.com/@lyxscz3", "_blank");
}

function openHelp() {
  window.open(`https://wa.me/${HELP_WA}`, "_blank");
}

/* ==================================
   MULAI WEBSITE
================================== */

renderCatalog();
renderHistory();
       
