
/* =========================================
   ALICE GAMES - SUPABASE CONNECTION
========================================= */

const SUPABASE_URL = "ISI_URL_SUPABASE";
const SUPABASE_ANON_KEY = "ISI_ANON_KEY_SUPABASE";

const SUPABASE_READY =
  SUPABASE_URL.startsWith("https://") &&
  !SUPABASE_URL.includes("ISI_") &&
  SUPABASE_ANON_KEY.length > 20 &&
  !SUPABASE_ANON_KEY.includes("ISI_");

const supabaseClient =
  SUPABASE_READY && window.supabase
    ? window.supabase.createClient(
        SUPABASE_URL,
        SUPABASE_ANON_KEY
      )
    : null;

window.AliceDB = {

  client: supabaseClient,

  get ready() {
    return Boolean(this.client);
  },

  async getUser() {
    if (!this.client) return null;

    const { data, error } =
      await this.client.auth.getUser();

    if (error) throw error;

    return data.user || null;
  },

  async register(email, password) {
    if (!this.client) {
      throw new Error("Supabase belum dikonfigurasi.");
    }

    return this.client.auth.signUp({
      email,
      password
    });
  },

  async login(email, password) {
    if (!this.client) {
      throw new Error("Supabase belum dikonfigurasi.");
    }

    return this.client.auth.signInWithPassword({
      email,
      password
    });
  },

  async logout() {
    if (!this.client) return;

    const { error } =
      await this.client.auth.signOut();

    if (error) throw error;
  },

  async createOrder(order) {
    if (!this.client) {
      throw new Error("Supabase belum dikonfigurasi.");
    }

    const user = await this.getUser();

    const { data, error } =
      await this.client.rpc("create_order", {
        p_order_code: order.order_code,
        p_product_id: order.product_id,
        p_item_id: order.item_id,
        p_product_name: order.product_name,
        p_customer_data: order.customer_data,
        p_discount_code: order.discount_code || null
      });

    if (error) throw error;

    return data;
  },

  async getMyOrders() {
    if (!this.client) return [];

    const user = await this.getUser();

    if (!user) return [];

    const { data, error } =
      await this.client
        .from("orders")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", {
          ascending: false
        });

    if (error) throw error;

    return data || [];
  },

  async getGuestOrder(code, secret) {
    if (!this.client) {
      throw new Error("Supabase belum dikonfigurasi.");
    }

    const { data, error } =
      await this.client.rpc("get_guest_order", {
        p_order_code: code,
        p_lookup_secret: secret
      });

    if (error) throw error;

    return data;
  }

};

window.supabaseClient = supabaseClient;
      
