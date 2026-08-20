/* ============================================================
   KOMMUNALALERT — Settings module: theme, language, i18n DOM binding
   ============================================================ */

const SettingsModule = (() => {

  function getTheme() {
    return localStorage.getItem("kommunal_theme") || localStorage.getItem("hudud_theme") || APP_CONFIG.defaultTheme;
  }
  function getLang() {
    return localStorage.getItem("kommunal_lang") || localStorage.getItem("hudud_lang") || APP_CONFIG.defaultLang;
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("kommunal_theme", theme);
    document.querySelectorAll("[data-theme-choice]").forEach(btn => {
      btn.classList.toggle("active", btn.getAttribute("data-theme-choice") === theme);
    });
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#0A0F17" : "#145DA0");
  }

  function applyLang(lang) {
    localStorage.setItem("kommunal_lang", lang);
    document.documentElement.setAttribute("lang", lang);
    document.querySelectorAll("[data-lang]").forEach(row => {
      row.classList.toggle("active", row.getAttribute("data-lang") === lang);
    });
    applyTranslations();
    document.dispatchEvent(new CustomEvent("hudud:langchange", { detail: { lang } }));
  }

  function applyTranslations() {
    document.querySelectorAll("[data-i18n]").forEach(el => {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
    });
    document.querySelectorAll("[data-app-name]").forEach(el => { el.textContent = APP_CONFIG.name; });
    const splashName = document.getElementById("splash-app-name");
    if (splashName) splashName.textContent = APP_CONFIG.name;
    const splashSlogan = document.getElementById("splash-slogan");
    if (splashSlogan) splashSlogan.textContent = APP_CONFIG.slogan[getLang()] || APP_CONFIG.slogan.uz || APP_CONFIG.slogan.en;
    const tgHandle = document.getElementById("tg-handle");
    if (tgHandle) tgHandle.textContent = APP_CONFIG.telegramHandle;
  }

  function init() {
    applyTheme(getTheme());
    applyLang(getLang());

    document.querySelectorAll("[data-theme-choice]").forEach(btn => {
      btn.addEventListener("click", () => applyTheme(btn.getAttribute("data-theme-choice")));
    });
    document.querySelectorAll("[data-lang]").forEach(row => {
      row.addEventListener("click", () => applyLang(row.getAttribute("data-lang")));
    });
  }

  return { init, applyTheme, applyLang, applyTranslations, getTheme, getLang };
})();

function applyTranslations() { SettingsModule.applyTranslations(); }
