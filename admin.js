
/* =========================================
   ALICE GAMES - ADMIN SYSTEM
========================================= */

const $ = selector => document.querySelector(selector);

const statuses = [
  "Menunggu Pembayaran",
  "Menunggu Konfirmasi",
  "Diproses",
  "Berhasil",
  "Dibatalkan"
];

let allOrders = [];


/* =========================================
   ADMIN LOGIN
========================================= */

async function adminLogin(event) {

  event.preventDefault();

  const email = $("#adminEmail").value.trim();
  const password = $("#adminPassword").value;

  const message = $("#adminMessage");

  message.textContent = "Memeriksa akun...";

  try {

    const result = await AliceDB.login(email, password);

    if (result.error) throw result.error;

    await verifyAdmin();

  } catch (error) {

    message.textContent = error.message;

  }

}


/* =========================================
   VERIFY ADMIN ROLE
========================================= */

async function verifyAdmin() {

  const user = await AliceDB.getUser();

  if (!user) {
    throw new Error("Silakan login.");
  }

  const { data, error } =
    await AliceDB.client
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .single();

  if (error || data?.role !== "admin") {

    await AliceDB.logout();

    throw new Error("Akses ditolak. Bukan akun admin.");

  }

  $("#adminLogin").classList.add("hidden");
  $("#adminDashboard").classList.remove("hidden");

  await loadOrders();

}


/* =========================================
   LOAD ORDERS
========================================= */

async function loadOrders() {

  const list = $("#ordersList");

  list.textContent = "Memuat transaksi...";

  try {

    const { data, error } =
      await AliceDB.client
        .from("orders")
        .select("*")
        .order("created_at", {
          ascending: false
        })
        .limit(200);

    if (error) throw error;

    allOrders = data || [];

    updateStatistics();
    renderOrders();

  } catch (error) {

    list.textContent = error.message;

  }

}


/* =========================================
   STATISTICS
========================================= */

function updateStatistics() {

  $("#totalOrders").textContent = allOrders.length;

  $("#pendingOrders").textContent =
    allOrders.filter(order =>
      order.status === "Menunggu Konfirmasi"
    ).length;

  $("#successOrders").textContent =
    allOrders.filter(order =>
      order.status === "Berhasil"
    ).length;

}


/* =========================================
   RENDER ORDERS
========================================= */

function renderOrders() {

  const search = $("#orderSearch").value
    .trim()
    .toLowerCase();

  const status = $("#statusFilter").value;

  const orders = allOrders.filter(order => {

    const matchesSearch =
      order.order_code.toLowerCase().includes(search);

    const matchesStatus =
      !status || order.status === status;

    return matchesSearch && matchesStatus;

  });

  $("#ordersList").innerHTML = orders.length
    ? orders.map(order => `

      <div class="order-card" data-id="${order.id}">

        <h3>
          ${escapeText(order.order_code)}
        </h3>

        <div class="order-detail">

          Produk: ${escapeText(order.product_name)}<br>

          Total: ${formatRupiah(order.total)}<br>

          Tanggal:
          ${new Date(order.created_at).toLocaleString("id-ID")}<br>

          Pemilik:
          ${order.user_id ? "Pengguna terdaftar" : "Tamu"}

          <br>

          Data pelanggan:
          ${escapeText(JSON.stringify(order.customer_data))}

        </div>

        <p>
          Status saat ini:
          <b>${escapeText(order.status)}</b>
        </p>

        <select class="status-select">
          ${statuses.map(item => `
            <option
              ${item === order.status ? "selected" : ""}>
              ${item}
            </option>
          `).join("")}
        </select>

        <button class="save-status">
          SIMPAN STATUS
        </button>

      </div>

    `).join("")
    : `<div class="empty">Tidak ada transaksi.</div>`;

  document.querySelectorAll(".save-status")
    .forEach(button => {

      button.onclick = async () => {

        const card = button.closest(".order-card");

        const id = card.dataset.id;

        const newStatus =
          card.querySelector(".status-select").value;

        await updateOrderStatus(id, newStatus, button);

      };

    });

}


/* =========================================
   ESCAPE TEXT
========================================= */

function escapeText(value) {

  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);

}


/* =========================================
   UPDATE ORDER STATUS
========================================= */

async function updateOrderStatus(id, status, button) {

  button.disabled = true;

  try {

    const { error } =
      await AliceDB.client.rpc("admin_update_order_status", {
        p_order_id: id,
        p_status: status
      });

    if (error) throw error;

    button.textContent = "TERSIMPAN";

    await loadOrders();

  } catch (error) {

    alert("Gagal mengubah status: " + error.message);

  } finally {

    button.disabled = false;

  }

}


/* =========================================
   EVENTS
========================================= */

function initAdmin() {

  $("#adminLoginForm").onsubmit = adminLogin;

  $("#refreshOrders").onclick = loadOrders;

  $("#orderSearch").oninput = renderOrders;

  $("#statusFilter").onchange = renderOrders;

  $("#adminLogout").onclick = async () => {

    await AliceDB.logout();

    location.reload();

  };

  if (AliceDB.ready) {

    AliceDB.getUser()
      .then(user => {
        if (user) verifyAdmin().catch(error => {
          $("#adminMessage").textContent = error.message;
        });
      });

  } else {

    $("#adminMessage").textContent =
      "Supabase belum dikonfigurasi.";

  }

}

document.addEventListener("DOMContentLoaded", initAdmin);
                  
