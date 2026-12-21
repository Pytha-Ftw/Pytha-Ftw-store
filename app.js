(() => {
  const cfg = window.STORE_CONFIG || {};
  const products = window.STORE_PRODUCTS || [];
  const $ = (id) => document.getElementById(id);
  let cart = [];
  let category = "All";
  const money = n => new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:2}).format(n || 0);
  const getProduct = id => products.find(p => p.id === id);
  const cartTotal = () => cart.reduce((sum,row) => sum + ((Number(getProduct(row.id)?.price) || 0) * row.qty),0);
  const count = () => cart.reduce((sum,row) => sum + row.qty,0);
  const waReady = () => /^\d{10,15}$/.test((cfg.whatsappNumber || "").replace(/\D/g,"")) && !(cfg.whatsappNumber || "").includes("X");
  const waLink = message => `https://wa.me/${(cfg.whatsappNumber || "").replace(/\D/g,"")}?text=${encodeURIComponent(message)}`;
  const activeProducts = products.filter(p => p.active);

  function renderProducts(){
    const q = ($("searchInput").value || "").toLowerCase();
    const shown = activeProducts.filter(p => (category === "All" || p.category === category) && `${p.name} ${p.category} ${p.description}`.toLowerCase().includes(q));
    $("productGrid").innerHTML = shown.length ? shown.map(p => `
      <article class="product-card">
        <div class="product-icon">${p.icon || "✦"}</div>
        <div class="product-category">${escapeHtml(p.category)}</div>
        <h3>${escapeHtml(p.name)}</h3><p class="product-desc">${escapeHtml(p.description || "")}</p>
        <div class="product-bottom"><div>${p.price === null || p.price === undefined ? '<span class="ask-price">Ask for price</span>' : `<span class="price">${money(p.price)}</span>`}</div>
        <button class="add-button" data-add="${escapeHtml(p.id)}">${p.price === null || p.price === undefined ? "Enquire" : "Add to cart"}</button></div>
      </article>`).join("") : '<div class="no-results">No active products found. Please check back soon.</div>';
  }
  function escapeHtml(v){return String(v ?? "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
  function renderCart(){
    $("cartCount").textContent = count();
    $("cartTotal").textContent = money(cartTotal());
    $("cartItems").innerHTML = cart.length ? cart.map(row => {
      const p = getProduct(row.id); if(!p) return "";
      return `<div class="cart-row"><div><b>${escapeHtml(p.name)}</b><small>${p.price == null ? "Price to be confirmed" : money(p.price)} each</small></div><div class="qty-controls"><button data-minus="${escapeHtml(p.id)}" aria-label="Decrease quantity">−</button><span>${row.qty}</span><button data-plus="${escapeHtml(p.id)}" aria-label="Increase quantity">+</button><button data-remove="${escapeHtml(p.id)}" aria-label="Remove item">×</button></div></div>`;
    }).join("") : '<p class="empty-cart">Your cart is empty.</p>';
    $("checkoutButton").disabled = !cart.length;
  }
  function add(id){
    const p=getProduct(id); if(!p) return;
    if(p.price == null){enquire(p);return;}
    const row=cart.find(x=>x.id===id); if(row) row.qty++; else cart.push({id,qty:1});
    renderCart(); openCart();
  }
  function enquire(p){
    const message=`Hi ${cfg.storeName || "PYTHA FTW"}, I am interested in ${p.name}. Please confirm availability and final price.`;
    if(waReady()) window.open(waLink(message),"_blank","noopener");
    else alert("Store WhatsApp number is not configured yet. Please contact the store owner.");
  }
  function openCart(){ $("cartDrawer").classList.add("open"); $("overlay").classList.add("show"); $("cartDrawer").setAttribute("aria-hidden","false");}
  function closeCart(){ $("cartDrawer").classList.remove("open"); $("overlay").classList.remove("show"); $("cartDrawer").setAttribute("aria-hidden","true");}
  function orderText(data){
    const lines=cart.map(row=>{const p=getProduct(row.id);return `• ${p.name} × ${row.qty} — ${p.price==null?"price to confirm":money(p.price*row.qty)}`;}).join("\n");
    return `PYTHA FTW ORDER REQUEST\nName: ${data.name}\nPhone: ${data.phone}\nEmail: ${data.email || "Not provided"}\n\nItems:\n${lines}\n\nEstimated total: ${money(cartTotal())}\nNote: ${data.note || "None"}\n\nPlease confirm stock and final payable amount before fulfilment.`;
  }
  function formData(){return Object.fromEntries(new FormData($("checkoutForm")).entries());}
  function openCheckout(){
    if(!cart.length) return;
    $("checkoutSummary").textContent = cart.map(row=>{const p=getProduct(row.id);return `${p.name} × ${row.qty} — ${p.price==null?"Price to confirm":money(p.price*row.qty)}`;}).join("\n")+`\n\nEstimated total: ${money(cartTotal())}`;
    $("checkoutDialog").showModal();
  }
  $("productGrid").addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(b)add(b.dataset.add);});
  $("filters").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;category=b.dataset.category;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderProducts();});
  $("searchInput").addEventListener("input",renderProducts);
  $("cartItems").addEventListener("click",e=>{
    const id=e.target.dataset.plus||e.target.dataset.minus||e.target.dataset.remove;if(!id)return;
    const row=cart.find(x=>x.id===id);if(!row)return;
    if(e.target.dataset.plus)row.qty++;else if(e.target.dataset.minus){row.qty--;if(row.qty<=0)cart=cart.filter(x=>x.id!==id);}else cart=cart.filter(x=>x.id!==id);
    renderCart();
  });
  $("openCart").addEventListener("click",openCart);$("closeCart").addEventListener("click",closeCart);$("overlay").addEventListener("click",closeCart);
  $("checkoutButton").addEventListener("click",()=>{closeCart();openCheckout();});
  $("closeCheckout").addEventListener("click",()=>$("checkoutDialog").close());
  $("checkoutForm").addEventListener("submit",e=>e.preventDefault());
  $("whatsappOrder").addEventListener("click",()=>{
    const form=$("checkoutForm");if(!form.reportValidity())return;
    if(!waReady()){alert("Please configure the store WhatsApp number in config.js before accepting orders.");return;}
    window.open(waLink(orderText(formData())),"_blank","noopener");
  });
  $("upiPay").addEventListener("click",()=>{
    const form=$("checkoutForm");if(!form.reportValidity())return;
    if(!cfg.upiId || !/^[\w.-]+@[\w.-]+$/.test(cfg.upiId)){alert("UPI payment is not configured. Please use WhatsApp ordering or contact the store.");return;}
    if(cart.some(row=>getProduct(row.id)?.price==null)){alert("Some items need a confirmed price. Please place the order on WhatsApp first.");return;}
    const params=new URLSearchParams({pa:cfg.upiId,pn:cfg.upiPayeeName || cfg.storeName || "PYTHA FTW",am:cartTotal().toFixed(2),cu:"INR",tn:`PYTHA FTW order - ${formData().name}`});
    window.location.href=`upi://pay?${params.toString()}`;
    alert("Your UPI app should open. Complete payment only after PYTHA FTW confirms the order and amount. Send the payment reference to the store for manual verification.");
  });
  $("supportWhatsApp").addEventListener("click",e=>{if(!waReady()){e.preventDefault();alert("Store WhatsApp number is not configured yet. Update config.js before publishing.");}});
  if(waReady()) $("supportWhatsApp").href=waLink("Hi PYTHA FTW, I need help with your products and services.");
  $("year").textContent=new Date().getFullYear();
  renderProducts();renderCart();
})();