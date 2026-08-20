/* ============================================================
   KOMMUNALALERT — Auth module (registration / login / logout)
   ============================================================ */

const AuthModule = (() => {

  function openAuthModal(mode = "login") {
    ModalModule.open("modal-auth");
    setMode(mode);
  }

  function setMode(mode) {
    const isLogin = mode === "login";
    const loginView = document.getElementById("auth-login-view");
    const regView = document.getElementById("auth-register-view");
    const title = document.getElementById("auth-modal-title");
    if (loginView) loginView.classList.toggle("hidden", !isLogin);
    if (regView) regView.classList.toggle("hidden", isLogin);
    if (title) title.textContent = t(isLogin ? "login" : "register");
  }

  function handleLogin() {
    const email = document.getElementById("login-email").value.trim();
    const password = document.getElementById("login-password").value;
    if (!email || !password) { ToastModule.show(t("email") + " / " + t("password"), "error"); return; }

    ApiService.getUserProfile().then(existing => {
      const user = existing || {
        id: "usr-" + Date.now(),
        firstName: email.split("@")[0],
        lastName: "",
        email,
        premium: false,
        avatar: null
      };
      localStorage.setItem("kommunal_user", JSON.stringify(user));
      ModalModule.close("modal-auth");
      ToastModule.show(t("login") + " ✓", "success");
      ProfileModule.refresh();
    });
  }

  function handleRegister() {
    const data = {
      firstName: document.getElementById("reg-first").value.trim(),
      lastName: document.getElementById("reg-last").value.trim(),
      dob: document.getElementById("reg-dob").value,
      email: document.getElementById("reg-email").value.trim(),
      password: document.getElementById("reg-password").value
    };
    if (!data.firstName || !data.email || !data.password) {
      ToastModule.show(t("first_name") + ", " + t("email"), "error");
      return;
    }
    ApiService.registerUser(data).then(() => {
      ModalModule.close("modal-auth");
      ToastModule.show(t("register") + " ✓", "success");
      ProfileModule.refresh();
    });
  }

  function logout() {
    localStorage.removeItem("kommunal_user");
    localStorage.removeItem("hudud_user");
    ProfileModule.refresh();
    ToastModule.show(t("logout") + " ✓", "info");
    RouterModule.navigate("home");
  }

  function init() {
    const swReg = document.getElementById("switch-to-register");
    if (swReg) swReg.addEventListener("click", () => setMode("register"));

    const swLog = document.getElementById("switch-to-login");
    if (swLog) swLog.addEventListener("click", () => setMode("login"));

    const logBtn = document.getElementById("login-submit-btn");
    if (logBtn) logBtn.addEventListener("click", handleLogin);

    const regBtn = document.getElementById("register-submit-btn");
    if (regBtn) regBtn.addEventListener("click", handleRegister);

    const outBtn = document.getElementById("logout-btn");
    if (outBtn) outBtn.addEventListener("click", logout);

    const guestBtn = document.getElementById("guest-login-btn");
    if (guestBtn) guestBtn.addEventListener("click", () => openAuthModal("login"));
  }

  return { init, openAuthModal, logout };
})();
