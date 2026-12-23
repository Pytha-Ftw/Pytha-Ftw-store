const C = window.PYTHA_CONFIG || {}, products = window.PYTHA_PRODUCTS || [];
let cart = {}, filter = "All", signup = false, currentUser = null;
const $ = id => document.getElementById(id), money = n => "₹" + Number(n).toLocaleString("en-IN");
let db = null;

try {
  if (window.supabase && C.supabaseUrl && C.supabaseUrl.startsWith("https://") && C.supabaseAnonKey && C.supabaseAnonKey.length > 20) {
    db = window.supabase.createClient(C.supabaseUrl, C.supabaseAnonKey);
  }
} catch (e) {
  console.warn(e);
}

if ($("year")) $("year").textContent = new Date().getFullYear();

function render() {
  const q = ($("search")?.value || "").toLowerCase();
  let list = products.filter(p => p.active && (filter === "All" || p.category === filter) && (p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)));
  if ($("products")) {
    $("products").innerHTML = list.length ? list.map(p => `<article class="product"><div class="product-art">${p.category === "Google Play" ? "▶" : p.category === "Memberships" ? "✦" : "P"}</div><small>${p.category} · ${p.tag || "PYTHA FTW"}</small><h3>${p.name}</h3><div class="price">${money(p.price)} ${p.original ? `<small style="text-decoration:line-through">${money(p.original)}</small>` : ""}</div><div class="product-actions"><button class="add" data-add="${p.id}">Add to cart</button><button class="wa-add" title="Order on WhatsApp" data-wa="${p.id}">↗</button></div></article>`).join("") : '<div class="empty">No products found in this category.</div>';
  }
  if ($("cartCount")) $("cartCount").textContent = Object.values(cart).reduce((a, b) => a + b, 0);
  renderCart();
}

function renderCart() {
  let entries = Object.entries(cart).filter(([id, n]) => n > 0).map(([id, n]) => ({ p: products.find(x => x.id === id), n })).filter(x => x.p);
  if ($("cartItems")) {
    $("cartItems").innerHTML = entries.length ? entries.map(({ p, n }) => `<div class="cart-row"><div><b>${p.name}</b><div class="muted">${money(p.price)} each</div></div><div class="qty"><button data-qty="${p.id}" data-delta="-1">−</button>${n}<button data-qty="${p.id}" data-delta="1">+</button></div></div>`).join("") : '<div class="empty">Your cart is empty.</div>';
  }
  let total = entries.reduce((s, x) => s + x.p.price * x.n, 0);
  if ($("cartTotal")) $("cartTotal").textContent = money(total);
}

function openCart() {
  if ($("overlay")) $("overlay").classList.add("show");
  if ($("cartDrawer")) $("cartDrawer").classList.add("open");
}

function closeAll() {
  if ($("overlay")) $("overlay").classList.remove("show");
  if ($("cartDrawer")) $("cartDrawer").classList.remove("open");
  document.querySelectorAll(".modal").forEach(x => x.classList.remove("show"));
}

document.addEventListener("click", e => {
  let a = e.target.closest("[data-add]");
  if (a) { cart[a.dataset.add] = (cart[a.dataset.add] || 0) + 1; render(); openCart(); }
  let w = e.target.closest("[data-wa]");
  if (w) { cart[w.dataset.wa] = (cart[w.dataset.wa] || 0) + 1; render(); openOrder(); }
  let q = e.target.closest("[data-qty]");
  if (q) { cart[q.dataset.qty] = Math.max(0, (cart[q.dataset.qty] || 0) + Number(q.dataset.delta)); render(); }
  let f = e.target.closest("[data-filter]");
  if (f) {
    filter = f.dataset.filter;
    document.querySelectorAll(".filter").forEach(x => x.classList.toggle("active", x.dataset.filter === filter));
    render();
  }
  if (e.target.matches("[data-close]") || e.target === $("overlay")) closeAll();
  if (e.target.matches("[data-jump-filter]")) { filter = e.target.dataset.jumpFilter; render(); }
});

if ($("search")) $("search").addEventListener("input", render);
if ($("cartOpen")) $("cartOpen").onclick = openCart;
if ($("overlay")) $("overlay").onclick = closeAll;

const authFormNodes = [];

function initAccountDashboard() {
  const modal = $("accountModal");
  if (!modal) return;
  const modalBox = modal.querySelector(".modal-box") || modal.querySelector(".modal-card") || modal.firstElementChild || modal;

  Array.from(modalBox.children).forEach(el => {
    if (!el.matches("[data-close]") && el.tagName !== "SMALL" && el.id !== "profileDashboard") {
      authFormNodes.push(el);
    }
  });

  const dash = document.createElement("div");
  dash.id = "profileDashboard";
  dash.style.display = "none";
  dash.innerHTML = `
    <h2 style="margin-bottom:4px">My Account</h2>
    <p class="muted" id="profPhone" style="margin-top:0;margin-bottom:16px"></p>

    <div style="margin-bottom:16px">
      <label style="display:block;font-weight:600;margin-bottom:6px">Profile Name</label>
      <div style="display:flex;gap:8px">
        <input id="profNameInput" type="text" placeholder="Your name" style="flex:1;padding:10px;border:1px solid #d1d5db;border-radius:10px" />
        <button id="saveNameBtn" type="button" style="padding:10px 14px;border:0;border-radius:10px;background:#6d28d9;color:#fff;font-weight:600;cursor:pointer">Save</button>
      </div>
      <div id="profMsg" style="font-size:13px;margin-top:6px;color:#059669"></div>
    </div>

    <div style="margin-bottom:16px">
      <h3 style="margin:0 0 8px 0;font-size:16px">Order History</h3>
      <div id="orderHistoryList" style="max-height:210px;overflow-y:auto;border:1px solid #e5e7eb;border-radius:12px;padding:10px;background:#f9fafb">
        <div class="muted">Loading orders...</div>
      </div>
    </div>

    <button id="logoutBtn" type="button" style="width:100%;padding:12px;border:1px solid #dc2626;border-radius:12px;background:#fef2f2;color:#dc2626;font-weight:600;cursor:pointer">Log out</button>
  `;
  modalBox.appendChild(dash);

  $("saveNameBtn").onclick = async () => {
    const newName = $("profNameInput").value.trim();
    if (!newName) { $("profMsg").style.color = "#dc2626"; $("profMsg").textContent = "Please enter a name."; return; }
    $("profMsg").style.color = "#6b7280";
    $("profMsg").textContent = "Saving...";
    const { data, error } = await db.auth.updateUser({ data: { name: newName } });
    if (error) {
      $("profMsg").style.color = "#dc2626";
      $("profMsg").textContent = error.message;
    } else {
      currentUser = data.user;
      updateHeaderLabel();
      $("profMsg").style.color = "#059669";
      $("profMsg").textContent = "Name updated!";
    }
  };

  $("logoutBtn").onclick = async () => {
    await db.auth.signOut();
    currentUser = null;
    updateHeaderLabel();
    showAuthView();
  };
}

function updateHeaderLabel() {
  const name = currentUser?.user_metadata?.name?.trim();
  const phone = currentUser?.user_metadata?.phone || currentUser?.email?.split("@")[0];
  if ($("accountBtn")) $("accountBtn").textContent = currentUser ? (name || phone || "Account") : "Account";
  if ($("heroAccount")) $("heroAccount").textContent = currentUser ? "My account" : "Create account";
}

function showAuthView() {
  authFormNodes.forEach(el => { el.style.display = ""; });
  if ($("nameField")) $("nameField").classList.toggle("hidden", !signup);
  if ($("profileDashboard")) $("profileDashboard").style.display = "none";
  if ($("authMessage")) $("authMessage").textContent = "";
}

async function showProfileView() {
  authFormNodes.forEach(el => { el.style.display = "none"; });
  if ($("profileDashboard")) $("profileDashboard").style.display = "block";
  if ($("profMsg")) $("profMsg").textContent = "";

  const meta = currentUser.user_metadata || {};
  const phone = meta.phone || currentUser.email.split("@")[0];
  if ($("profPhone")) $("profPhone").textContent = "Mobile: " + phone;
  if ($("profNameInput")) $("profNameInput").value = meta.name || "";

  const listEl = $("orderHistoryList");
  if (!listEl) return;
  listEl.innerHTML = '<div class="muted">Loading orders...</div>';

  const { data: orders, error } = await db
    .from("orders")
    .select("*")
    .eq("user_id", currentUser.id)
    .order("created_at", { ascending: false });

  if (error) {
    listEl.innerHTML = `<div style="color:#dc2626;font-size:13px">Could not load orders: ${error.message}</div>`;
    return;
  }

  if (!orders || !orders.length) {
    listEl.innerHTML = '<div class="muted" style="font-size:14px">No orders placed yet.</div>';
    return;
  }

  listEl.innerHTML = orders.map(o => {
    const date = new Date(o.created_at).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
    const itemsText = Array.isArray(o.items) ? o.items.map(i => `${i.name} × ${i.quantity}`).join(", ") : "Order items";
    return `
      <div style="padding:10px;background:#fff;border:1px solid #e5e7eb;border-radius:8px;margin-bottom:8px">
        <div style="display:flex;justify-content:space-between;font-weight:600;font-size:14px">
          <span>${money(o.total_amount)}</span>
          <span style="text-transform:capitalize;color:#6d28d9;font-size:12px">${(o.status || "pending").replace("_", " ")}</span>
        </div>
        <div style="font-size:13px;margin:4px 0">${itemsText}</div>
        <div class="muted" style="font-size:12px">${date}</div>
      </div>
    `;
  }).join("");
}

async function openAccountModal() {
  if ($("overlay")) $("overlay").classList.add("show");
  if ($("accountModal")) $("accountModal").classList.add("show");
  if (db) {
    const { data } = await db.auth.getUser();
    currentUser = data?.user || null;
    updateHeaderLabel();
  }
  if (currentUser) {
    showProfileView();
  } else {
    showAuthView();
  }
}

try {
  initAccountDashboard();
} catch (err) {
  console.warn("Account dashboard init skipped:", err);
}

if ($("accountBtn")) $("accountBtn").onclick = openAccountModal;
if ($("heroAccount")) $("heroAccount").onclick = openAccountModal;

if ($("authSwitch")) {
  $("authSwitch").onclick = () => {
    signup = !signup;
    if ($("authTitle")) $("authTitle").textContent = signup ? "Create your account" : "Welcome back";
    if ($("nameField")) $("nameField").classList.toggle("hidden", !signup);
    if ($("authSubmit")) $("authSubmit").textContent = signup ? "Create account" : "Log in";
