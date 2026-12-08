
/* =========================================
   ALICE GAMES - MAIN CONFIGURATION
========================================= */

window.ALICE_CONFIG = {

  STORE_NAME: "ALICE GAMES",

  TIMEZONE: "Asia/Jakarta",

  WHATSAPP: {
    CUSTOMER_SERVICE: "6283130951231",
    PAYMENT_CONFIRMATION: "628818238236"
  },

  PAYMENT: {
    QR_IMAGE: "assets/payment/qr.png",
    EXPIRE_MINUTES: 15
  },

  BANNER_INTERVAL: 5000,

  NOTIFICATIONS: {
    enabled: true,

    announcements: [
      {
        id: "war-diskon",
        title: "ADMIN ALICE GAMES",
        message: "Jangan lupa WAR KODE DISKON jam 20.00! Harga jadi Rp10.000!",
        time: "20:00",
        repeatDaily: true,
        enabled: true
      }
    ]
  },

  DISCOUNTS: [
    /*
    Contoh konfigurasi:

    {
      code: "PROMO1000",
      type: "fixed",
      value: 1000,
      start: null,
      end: null,
      enabled: true
    },

    {
      code: "PROMO10",
      type: "percent",
      value: 10,
      start: "2026-12-08T00:00:00+07:00",
      end: "2026-12-31T23:59:59+07:00",
      enabled: true
    }
    */
  ]

};


/* =========================================
   PRODUCT CATALOG
========================================= */

window.ALICE_PRODUCTS = [

  /* MOBILE GAME */

  {
    id: "freefire",
    name: "Free Fire",
    category: "mobile",
    image: "assets/game/freefire.jpg",

    description: "Top up Diamond Free Fire.",

    inputFields: [
      {
        key: "userId",
        label: "ID Pengguna",
        placeholder: "Masukkan ID Free Fire",
        required: true
      }
    ],

    groups: [
      {
        id: "diamond",
        name: "Diamond",
        products: [
          // Masukkan nominal dan harga asli di sini.
          // { id: "dm70", name: "70 Diamond", price: 10000 }
        ]
      }
    ]
  },


  /* PC GAME */

  {
    id: "pointblank",
    name: "Point Blank",
    category: "pc",
    image: "assets/game-pc/pointblank.jpg",

    description: "Top up atau pembelian item Point Blank.",

    inputFields: [
      {
        key: "userId",
        label: "ID / Username",
        placeholder: "Masukkan username",
        required: true
      }
    ],

    groups: [
      {
        id: "voucher",
        name: "Voucher",
        products: []
      }
    ]
  },


  /* ENTERTAINMENT */

  {
    id: "vidio",
    name: "Vidio",
    category: "entertainment",
    image: "assets/entertainment/vidio.jpg",

    description: "Pembelian layanan entertainment Vidio.",

    inputFields: [
      {
        key: "email",
        label: "Email Akun",
        placeholder: "Masukkan email akun",
        required: true
      }
    ],

    groups: [
      {
        id: "subscription",
        name: "Langganan",
        products: []
      }
    ]
  }

];


/* =========================================
   PRODUCT HELPER
========================================= */

window.addAliceProduct = function(product) {
  const exists = ALICE_PRODUCTS.some(
    item => item.id === product.id
  );

  if (exists) {
    console.warn("ID produk sudah digunakan.");
    return;
  }

  ALICE_PRODUCTS.push(product);
};


/* =========================================
   CURRENCY HELPER
========================================= */

window.formatRupiah = function(value) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(Number(value) || 0);
};
