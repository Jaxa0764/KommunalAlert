/* ============================================================
   HUDUD — Premium membership + payment module
   Frontend prototype only. processPayment() below never stores
   card data — TODO(backend): route through a PCI-compliant
   payment provider (Payme / Click / Stripe, etc).
   ============================================================ */

const PremiumModule = (() => {

  function benefitsList() {
    const items = [
      { icon: "⏱", text: `${APP_CONFIG.premiumEarlyDays} ${t("premium_desc")}` },
      { icon: "🔔", text: t("gas") + " / " + t("electricity") + " / " + t("water") + " " + t("notifications").toLowerCase() },
      { icon: "🚨", text: t("danger_title") },
      { icon: "📍", text: t("location_label") }
    ];
    return items;
  }

  function renderBenefits() {
    const wrap = document.getElementById("premium-benefits");
    if (!wrap) return;
    wrap.innerHTML = benefitsList().map(b => `
      <div style="display:flex;gap:10px;align-items:flex-start;">
        <span style="font-size:18px;">${b.icon}</span>
        <span style="font-size:13.5px;color:var(--text);line-height:1.5;">${b.text}</span>
      </div>
    `).join("");
  }

  function refreshUI(user) {
    const isPremium = !!(user && user.premium);
    ["home-premium-btn", "premium-page-btn"].forEach(id => {
      const btn = document.getElementById(id);
      if (!btn) return;
      if (isPremium) {
        btn.textContent = t("premium_active");
        btn.setAttribute("disabled", "true");
      } else {
        btn.textContent = t("upgrade");
        btn.removeAttribute("disabled");
      }
    });
    renderBenefits();
  }

  function openPaymentFlow() {
    if (!ProfileModule.requireAuthOrPrompt()) return;
    const user = ProfileModule.getUser();
    if (user && user.premium) return;
    document.getElementById("payment-form-view").classList.remove("hidden");
    document.getElementById("payment-success-view").classList.add("hidden");
    ModalModule.open("modal-payment");
  }

  function formatCardNumber(e) {
    let v = e.target.value.replace(/\D/g, "").slice(0, 16);
    e.target.value = v.replace(/(.{4})/g, "$1 ").trim();
  }
  function formatExpiry(e) {
    let v = e.target.value.replace(/\D/g, "").slice(0, 4);
    if (v.length > 2) v = v.slice(0, 2) + "/" + v.slice(2);
    e.target.value = v;
  }

  function submitPayment() {
    const cardNumber = document.getElementById("pay-card-number").value;
    const first = document.getElementById("pay-first").value.trim();
    const last = document.getElementById("pay-last").value.trim();
    const expiry = document.getElementById("pay-expiry").value;

    if (!first || !last || !expiry || cardNumber.replace(/\s/g, "").length < 12) {
      ToastModule.show(t("card_number"), "error");
      return;
    }

    const btn = document.getElementById("pay-submit-btn");
    btn.setAttribute("disabled", "true");
    btn.textContent = "...";

    ApiService.processPayment({ cardNumber, first, last, expiry, amount: APP_CONFIG.premiumPriceUZS })
      .then(() => ApiService.activatePremium())
      .then(() => {
        document.getElementById("payment-form-view").classList.add("hidden");
        document.getElementById("payment-success-view").classList.remove("hidden");
        ProfileModule.refresh();
        ToastModule.show(t("pay_success_title"), "success");
      })
      .catch(() => {
        ToastModule.show(t("card_number"), "error");
      })
      .finally(() => {
        btn.removeAttribute("disabled");
        btn.textContent = t("pay_button");
      });
  }

  function init() {
    document.getElementById("home-premium-btn").addEventListener("click", openPaymentFlow);
    document.getElementById("premium-page-btn").addEventListener("click", openPaymentFlow);
    document.getElementById("pay-card-number").addEventListener("input", formatCardNumber);
    document.getElementById("pay-expiry").addEventListener("input", formatExpiry);
    document.getElementById("pay-submit-btn").addEventListener("click", submitPayment);
  }

  return { init, refreshUI, renderBenefits };
})();
