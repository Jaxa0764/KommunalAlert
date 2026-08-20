/* ============================================================
   KOMMUNALALERT — Configuration, translations, storage & API layer
   ============================================================ */

const APP_CONFIG = {
  name: "KommunalAlert",
  logo: "assets/images/logo.svg",
  slogan: {
    uz: "Sizning shahringiz. Sizning xavfsizligingiz. Sizning ma'lumotingiz.",
    ru: "Ваш город. Ваша безопасность. Ваша информация.",
    en: "Your city. Your safety. Your information."
  },
  telegramHandle: "@WebShadoWin",
  telegramUrl: "https://t.me/WebShadoWin",
  premiumPriceUZS: 10000,
  premiumEarlyDays: 3,
  defaultLang: "uz",
  defaultTheme: "light",
  mapDefaultCenter: [41.3111, 69.2797], // Tashkent center fallback
  mapDefaultZoom: 12
};

/* ------------------------------------------------------------
   PRESET REGIONS & DISTRICTS WITH EXACT COORDINATES
   ------------------------------------------------------------ */
const UZ_LOCATIONS = [
  { region: "Toshkent", district: "Chilonzor", lat: 41.2721, lng: 69.2045 },
  { region: "Toshkent", district: "Yunusobod", lat: 41.3647, lng: 69.2882 },
  { region: "Toshkent", district: "Mirzo Ulug'bek", lat: 41.3350, lng: 69.3210 },
  { region: "Toshkent", district: "Yakkasaroy", lat: 41.2825, lng: 69.2550 },
  { region: "Toshkent", district: "Shayxontohur", lat: 41.3260, lng: 69.2280 },
  { region: "Toshkent", district: "Mirobod", lat: 41.2910, lng: 69.2830 },
  { region: "Toshkent", district: "Sergeli", lat: 41.2230, lng: 69.2210 },
  { region: "Toshkent", district: "Olmazor", lat: 41.3512, lng: 69.2315 },
  { region: "Toshkent", district: "Uchtepa", lat: 41.2950, lng: 69.1750 },
  { region: "Toshkent", district: "Yashnobod", lat: 41.2980, lng: 69.3400 },
  { region: "Samarqand", district: "Samarqand shahar", lat: 39.6542, lng: 66.9597 },
  { region: "Farg'ona", district: "Farg'ona shahar", lat: 40.3894, lng: 71.7869 },
  { region: "Andijon", district: "Andijon shahar", lat: 40.7821, lng: 72.3442 },
  { region: "Namangan", district: "Namangan shahar", lat: 40.9983, lng: 71.6726 },
  { region: "Buxoro", district: "Buxoro shahar", lat: 39.7747, lng: 64.4286 },
  { region: "Qashqadaryo", district: "Qarshi shahar", lat: 38.8606, lng: 65.7891 },
  { region: "Surxondaryo", district: "Termiz shahar", lat: 37.2242, lng: 67.2783 },
  { region: "Xorazm", district: "Urganch shahar", lat: 41.5500, lng: 60.6333 },
  { region: "Navoiy", district: "Navoiy shahar", lat: 40.0844, lng: 65.3792 },
  { region: "Jizzax", district: "Jizzax shahar", lat: 40.1158, lng: 67.8422 },
  { region: "Sirdaryo", district: "Guliston shahar", lat: 40.4897, lng: 68.7842 },
  { region: "Qoraqalpog'iston", district: "Nukus shahar", lat: 42.4619, lng: 59.6166 }
];

/* ------------------------------------------------------------
   TRANSLATIONS
   ------------------------------------------------------------ */
const translations = {
  uz: {
    app_name: "KommunalAlert",
    nav_home: "Bosh sahifa",
    nav_map: "Xarita",
    nav_alerts: "Xavfli hudud",
    nav_profile: "Profil",
    loc_fetching: "Joylashuv aniqlanmoqda...",
    loc_denied_title: "Joylashuvga ruxsat berilmagan",
    loc_denied_body: "Hududingiz haqida ma'lumot olish uchun joylashuvga ruxsat bering yoki hududni tanlang.",
    loc_enable_btn: "Joylashuvni yoqish",
    loc_select_title: "Joylashuvni tanlash",
    loc_gps_btn: "📍 GPS orqali aniqlash",
    loc_or_select: "Yoki ro'yxatdan tanlang:",
    status_available: "Mavjud",
    status_scheduled: "Rejalashtirilgan uzilish",
    status_active_outage: "Hozir uzilgan",
    duration: "Davomiyligi",
    updated: "Yangilangan",
    today: "Bugun",
    tomorrow: "Ertaga",
    gas: "GAZ",
    electricity: "ELEKTR",
    water: "SUV",
    premium_title: "PREMIUM",
    premium_desc: "Uzilishlar haqida 3 kun oldin xabar oling.",
    premium_cta: "Premiumga o'tish",
    premium_active: "Premium faol ✓",
    upgrade: "Premiumga o'tish",
    pay_title: "To'lovni tasdiqlang",
    card_number: "Karta raqami",
    card_first: "Ism",
    card_last: "Familiya",
    card_expiry: "Amal qilish muddati",
    pay_amount: "To'lov summasi",
    pay_button: "To'lash",
    pay_success_title: "To'lov muvaffaqiyatli",
    pay_success_body: "Premium faollashtirildi",
    notifications: "Bildirishnomalar",
    no_notifications: "Hozircha bildirishnoma yo'q",
    mark_all_read: "Barchasini o'qilgan deb belgilash",
    profile_title: "Profil",
    login: "Kirish",
    register: "Ro'yxatdan o'tish",
    first_name: "Ism",
    last_name: "Familiya",
    dob: "Tug'ilgan sana",
    email: "Email",
    password: "Parol",
    save: "Saqlash",
    edit_profile: "Profilni tahrirlash",
    upload_photo: "Rasm yuklash",
    remove_photo: "Rasmni o'chirish",
    photo_updated: "Profil rasmi muvaffaqiyatli yangilandi",
    photo_removed: "Profil rasmi o'chirildi",
    logout: "Chiqish",
    menu_profile: "Profil",
    menu_premium: "Premium",
    menu_danger: "Xavfli hududlar",
    menu_settings: "Sozlamalar",
    menu_support: "Yordam",
    menu_telegram: "Telegram",
    danger_title: "Xavfli hududlar",
    risk_low: "Past",
    risk_medium: "O'rta",
    risk_high: "Yuqori",
    risk_critical: "Kritik",
    probability: "Ehtimollik",
    expected_period: "Kutilayotgan vaqt",
    settings_title: "Sozlamalar",
    appearance: "Ko'rinish",
    light_mode: "Yorug' rejim",
    dark_mode: "Qorong'u rejim",
    language: "Til",
    support_title: "Yordam",
    support_placeholder: "Xabar yozing...",
    telegram_join: "Telegram kanalimizga qo'shiling",
    admin_panel: "Admin panel",
    close: "Yopish",
    region: "Viloyat",
    district: "Tuman",
    neighborhood: "Mahalla",
    start_time: "Boshlanish vaqti",
    end_time: "Tugash vaqti",
    description: "Tavsif",
    all_rights: "Barcha ma'lumotlar KommunalAlert tizimida.",
    offline: "Tarmoq yo'q — ma'lumotlar eskirgan bo'lishi mumkin",
    empty_map: "Bu hududda faol ogohlantirishlar yo'q",
    view_details: "Batafsil",
    location_label: "Joriy joylashuv",
    guest_body: "Profilingizni yaratish uchun ro'yxatdan o'ting.",
    danger_sub: "Hozirgi kutilayotgan tabiiy xavflar",
    empty_map_hint: "Barcha faol ogohlantirishlar xaritada ko'rsatilgan",
    utility_status_title: "Xizmatlar holati",
    nav_home_s: "Bosh",
    nav_map_s: "Xarita",
    nav_alerts_s: "Xavf",
    nav_profile_s: "Profil",
    delete: "O'chirish",
    deleted_success: "Ma'lumot o'chirildi",
    auto_delete_label: "Avtomatik o'chirish muddati",
    auto_delete_1h: "1 soatdan keyin (1 soat)",
    auto_delete_24h: "24 soatdan keyin (1 kun)",
    auto_delete_3d: "3 kundan keyin (3 kun)",
    auto_delete_never: "O'chirilmasin (Doimiy)",
    expires_in: "Avto-o'chish",
    map_pick_hint: "Lokatsiya kiritilganda xaritada darhol aks etadi"
  },
  ru: {
    app_name: "KommunalAlert",
    nav_home: "Главная",
    nav_map: "Карта",
    nav_alerts: "Опасные зоны",
    nav_profile: "Профиль",
    loc_fetching: "Определение местоположения...",
    loc_denied_title: "Доступ к геолокации запрещён",
    loc_denied_body: "Разрешите доступ к геолокации или выберите район вручную.",
    loc_enable_btn: "Включить геолокацию",
    loc_select_title: "Выбор локации",
    loc_gps_btn: "📍 Определить по GPS",
    loc_or_select: "Или выберите из списка:",
    status_available: "В наличии",
    status_scheduled: "Плановое отключение",
    status_active_outage: "Отключено сейчас",
    duration: "Длительность",
    updated: "Обновлено",
    today: "Сегодня",
    tomorrow: "Завтра",
    gas: "ГАЗ",
    electricity: "СВЕТ",
    water: "ВОДА",
    premium_title: "ПРЕМИУМ",
    premium_desc: "Узнавайте об отключениях за 3 дня.",
    premium_cta: "Оформить Премиум",
    premium_active: "Премиум активен ✓",
    upgrade: "Оформить Премиум",
    pay_title: "Подтвердите оплату",
    card_number: "Номер карты",
    card_first: "Имя",
    card_last: "Фамилия",
    card_expiry: "Срок действия",
    pay_amount: "Сумма к оплате",
    pay_button: "Оплатить",
    pay_success_title: "Оплата прошла успешно",
    pay_success_body: "Премиум активирован",
    notifications: "Уведомления",
    no_notifications: "Пока нет уведомлений",
    mark_all_read: "Отметить все как прочитанные",
    profile_title: "Профиль",
    login: "Войти",
    register: "Регистрация",
    first_name: "Имя",
    last_name: "Фамилия",
    dob: "Дата рождения",
    email: "Email",
    password: "Пароль",
    save: "Сохранить",
    edit_profile: "Редактировать профиль",
    upload_photo: "Загрузить фото",
    remove_photo: "Удалить фото",
    photo_updated: "Фото профиля успешно обновлено",
    photo_removed: "Фото профиля удалено",
    logout: "Выйти",
    menu_profile: "Профиль",
    menu_premium: "Премиум",
    menu_danger: "Опасные зоны",
    menu_settings: "Настройки",
    menu_support: "Поддержка",
    menu_telegram: "Telegram",
    danger_title: "Опасные зоны",
    risk_low: "Низкий",
    risk_medium: "Средний",
    risk_high: "Высокий",
    risk_critical: "Критический",
    probability: "Вероятность",
    expected_period: "Ожидаемый период",
    settings_title: "Настройки",
    appearance: "Внешний вид",
    light_mode: "Светлая тема",
    dark_mode: "Тёмная тема",
    language: "Язык",
    support_title: "Поддержка",
    support_placeholder: "Введите сообщение...",
    telegram_join: "Присоединяйтесь к нашему Telegram",
    admin_panel: "Админ-панель",
    close: "Закрыть",
    region: "Область",
    district: "Район",
    neighborhood: "Махалля",
    start_time: "Время начала",
    end_time: "Время окончания",
    description: "Описание",
    all_rights: "Все права защищены KommunalAlert.",
    offline: "Нет сети — данные могут быть устаревшими",
    empty_map: "В этом районе нет активных предупреждений",
    view_details: "Подробнее",
    location_label: "Текущее местоположение",
    guest_body: "Зарегистрируйтесь, чтобы создать профиль.",
    danger_sub: "Актуальные природные риски",
    empty_map_hint: "Все активные предупреждения показаны на карте",
    utility_status_title: "Статус услуг",
    nav_home_s: "Главная",
    nav_map_s: "Карта",
    nav_alerts_s: "Риски",
    nav_profile_s: "Профиль",
    delete: "Удалить",
    deleted_success: "Данные удалены",
    auto_delete_label: "Срок автоудаления",
    auto_delete_1h: "Через 1 час (1 ч)",
    auto_delete_24h: "Через 24 часа (1 дн)",
    auto_delete_3d: "Через 3 дня (3 дн)",
    auto_delete_never: "Не удалять (Постоянно)",
    expires_in: "Автоудаление",
    map_pick_hint: "Локация сразу отобразится на карте"
  },
  en: {
    app_name: "KommunalAlert",
    nav_home: "Home",
    nav_map: "Map",
    nav_alerts: "Danger Zones",
    nav_profile: "Profile",
    loc_fetching: "Locating you...",
    loc_denied_title: "Location access is disabled",
    loc_denied_body: "Please allow location access or select your area manually.",
    loc_enable_btn: "Enable Location",
    loc_select_title: "Select Location",
    loc_gps_btn: "📍 Detect via GPS",
    loc_or_select: "Or select from list:",
    status_available: "Available",
    status_scheduled: "Scheduled outage",
    status_active_outage: "Outage in progress",
    duration: "Duration",
    updated: "Last updated",
    today: "Today",
    tomorrow: "Tomorrow",
    gas: "GAS",
    electricity: "ELECTRICITY",
    water: "WATER",
    premium_title: "PREMIUM",
    premium_desc: "Get outage information 3 days earlier.",
    premium_cta: "Upgrade to Premium",
    premium_active: "Premium Active ✓",
    upgrade: "Upgrade to Premium",
    pay_title: "Confirm payment",
    card_number: "Card number",
    card_first: "First name",
    card_last: "Last name",
    card_expiry: "Expiration date",
    pay_amount: "Payment amount",
    pay_button: "Pay",
    pay_success_title: "Payment successful",
    pay_success_body: "Premium activated",
    notifications: "Notifications",
    no_notifications: "No notifications yet",
    mark_all_read: "Mark all as read",
    profile_title: "Profile",
    login: "Log in",
    register: "Register",
    first_name: "First name",
    last_name: "Last name",
    dob: "Date of birth",
    email: "Email",
    password: "Password",
    save: "Save",
    edit_profile: "Edit Profile",
    upload_photo: "Upload photo",
    remove_photo: "Remove photo",
    photo_updated: "Profile photo updated successfully",
    photo_removed: "Profile photo removed",
    logout: "Log out",
    menu_profile: "Profile",
    menu_premium: "Premium",
    menu_danger: "Dangerous Areas",
    menu_settings: "Settings",
    menu_support: "Support",
    menu_telegram: "Telegram",
    danger_title: "Dangerous Areas",
    risk_low: "Low",
    risk_medium: "Medium",
    risk_high: "High",
    risk_critical: "Critical",
    probability: "Probability",
    expected_period: "Expected period",
    settings_title: "Settings",
    appearance: "Appearance",
    light_mode: "Light Mode",
    dark_mode: "Dark Mode",
    language: "Language",
    support_title: "Support",
    support_placeholder: "Type a message...",
    telegram_join: "Join our Telegram",
    admin_panel: "Admin Panel",
    close: "Close",
    region: "Region",
    district: "District",
    neighborhood: "Neighborhood",
    start_time: "Start time",
    end_time: "End time",
    description: "Description",
    all_rights: "All rights reserved by KommunalAlert.",
    offline: "Offline — data may be outdated",
    empty_map: "No active alerts in this area",
    view_details: "View details",
    location_label: "Current location",
    guest_body: "Register to create your profile.",
    danger_sub: "Currently expected natural risks",
    empty_map_hint: "All active alerts are shown on the map",
    utility_status_title: "Utility status",
    nav_home_s: "Home",
    nav_map_s: "Map",
    nav_alerts_s: "Risks",
    nav_profile_s: "Profile",
    delete: "Delete",
    deleted_success: "Item deleted",
    auto_delete_label: "Auto-deletion period",
    auto_delete_1h: "After 1 hour (1 hr)",
    auto_delete_24h: "After 24 hours (1 day)",
    auto_delete_3d: "After 3 days (3 days)",
    auto_delete_never: "Do not delete (Permanent)",
    expires_in: "Auto-delete",
    map_pick_hint: "Location will be displayed on the map immediately"
  }
};

function t(key) {
  const lang = localStorage.getItem("kommunal_lang") || localStorage.getItem("hudud_lang") || APP_CONFIG.defaultLang;
  return (translations[lang] && translations[lang][key]) || translations.en[key] || key;
}

/* ------------------------------------------------------------
   INITIAL SEED DATA
   ------------------------------------------------------------ */
const SEED_OUTAGES = [
  {
    id: "out-001",
    type: "electricity",
    region: "Toshkent",
    district: "Chilonzor",
    neighborhood: "Yangi Hayot",
    lat: 41.2721, lng: 69.2045,
    startTime: "14:00",
    endTime: "17:00",
    date: "Bugun",
    status: "scheduled",
    description: "Rejalashtirilgan tarmoq ta'mirlash ishlari.",
    createdAt: Date.now() - 1000 * 60 * 15,
    expiresAt: Date.now() + 1000 * 60 * 60 * 24 // 24h
  },
  {
    id: "out-002",
    type: "gas",
    region: "Toshkent",
    district: "Mirzo Ulug'bek",
    neighborhood: "Bodomzor",
    lat: 41.3350, lng: 69.3210,
    startTime: "09:00",
    endTime: "13:00",
    date: "Bugun",
    status: "scheduled",
    description: "Gaz quvuri diagnostikasi.",
    createdAt: Date.now() - 1000 * 60 * 30,
    expiresAt: Date.now() + 1000 * 60 * 60 * 24
  },
  {
    id: "out-003",
    type: "water",
    region: "Toshkent",
    district: "Yakkasaroy",
    neighborhood: "Oybek",
    lat: 41.2825, lng: 69.2550,
    startTime: "08:00",
    endTime: "12:00",
    date: "Bugun",
    status: "active",
    description: "Asosiy magistral quvurni almashtirish.",
    createdAt: Date.now() - 1000 * 60 * 45,
    expiresAt: Date.now() + 1000 * 60 * 60 * 24
  },
  {
    id: "out-004",
    type: "electricity",
    region: "Farg'ona",
    district: "Farg'ona shahar",
    neighborhood: "Yangi Hayot",
    lat: 40.3894, lng: 71.7869,
    startTime: "14:00",
    endTime: "17:00",
    date: "Ertaga",
    status: "scheduled",
    description: "Transformator almashtirilmoqda.",
    createdAt: Date.now() - 1000 * 60 * 60,
    expiresAt: Date.now() + 1000 * 60 * 60 * 48
  },
  {
    id: "out-005",
    type: "gas",
    region: "Samarqand",
    district: "Samarqand shahar",
    neighborhood: "Registon",
    lat: 39.6542, lng: 66.9597,
    startTime: "10:00",
    endTime: "15:00",
    date: "Ertaga",
    status: "scheduled",
    description: "Rejadagi texnik xizmat.",
    createdAt: Date.now() - 1000 * 60 * 90,
    expiresAt: Date.now() + 1000 * 60 * 60 * 48
  },
  {
    id: "out-006",
    type: "water",
    region: "Toshkent",
    district: "Shayxontohur",
    neighborhood: "Eski Shahar",
    lat: 41.3260, lng: 69.2280,
    startTime: "07:00",
    endTime: "11:00",
    date: "Bugun",
    status: "available",
    createdAt: Date.now() - 1000 * 60 * 120,
    expiresAt: Date.now() + 1000 * 60 * 60 * 24
  }
];

const SEED_DANGER_ZONES = [
  {
    id: "dz-001",
    name: "Chirchiq daryosi bo'yi",
    lat: 41.4691, lng: 69.5822,
    riskType: "flood",
    riskLevel: "high",
    probability: 78,
    startTime: "18:00",
    endTime: "23:00",
    date: "Bugun",
    description: "Kuchli yomg'ir sabab daryo suvi ko'tarilmoqda.",
    createdAt: Date.now() - 1000 * 60 * 20,
    expiresAt: Date.now() + 1000 * 60 * 60 * 24
  },
  {
    id: "dz-002",
    name: "Qamchiq dovoni",
    lat: 41.2833, lng: 70.6167,
    riskType: "landslide",
    riskLevel: "medium",
    probability: 42,
    startTime: "00:00",
    endTime: "06:00",
    date: "Ertaga",
    description: "Tuproq namligi ortishi ko'chki xavfini oshiradi.",
    createdAt: Date.now() - 1000 * 60 * 40,
    expiresAt: Date.now() + 1000 * 60 * 60 * 24
  },
  {
    id: "dz-003",
    name: "Zomin tog' oldi",
    lat: 39.9556, lng: 68.3900,
    riskType: "wind",
    riskLevel: "low",
    probability: 18,
    startTime: "12:00",
    endTime: "20:00",
    date: "Ertaga",
    description: "O'rtacha shamol tezligi kutilmoqda.",
    createdAt: Date.now() - 1000 * 60 * 60,
    expiresAt: Date.now() + 1000 * 60 * 60 * 24
  },
  {
    id: "dz-004",
    name: "Sirdaryo qirg'og'i",
    lat: 40.8500, lng: 68.6600,
    riskType: "flood",
    riskLevel: "critical",
    probability: 91,
    startTime: "15:00",
    endTime: "22:00",
    date: "Bugun",
    description: "To'g'on suv sathi tanqidiy chegaraga yetdi. Zudlik bilan ehtiyot bo'ling.",
    createdAt: Date.now() - 1000 * 60 * 10,
    expiresAt: Date.now() + 1000 * 60 * 60 * 24
  }
];

const SEED_NOTIFICATIONS = [
  {
    id: "ntf-001",
    type: "electricity",
    severity: "danger",
    title: { uz: "Elektr uzilishi", ru: "Отключение света", en: "Electricity outage" },
    body: { uz: "Ertaga hududingizda elektr uzilishi bo'ladi. 09:00–13:00", ru: "Завтра в вашем районе отключат свет. 09:00–13:00", en: "Electricity will be unavailable in your area tomorrow. 09:00–13:00" },
    timestamp: Date.now() - 1000 * 60 * 40,
    read: false
  },
  {
    id: "ntf-002",
    type: "water",
    severity: "info",
    title: { uz: "Suv ta'mirlash ishlari", ru: "Плановое обслуживание воды", en: "Water outage" },
    body: { uz: "Hududingizda suv ta'mirlash ishlari rejalashtirilgan.", ru: "В вашем районе запланировано обслуживание водопровода.", en: "Water maintenance is scheduled for your area." },
    timestamp: Date.now() - 1000 * 60 * 60 * 5,
    read: false
  },
  {
    id: "ntf-003",
    type: "emergency",
    severity: "warning",
    title: { uz: "Favqulodda ogohlantirish", ru: "Экстренное предупреждение", en: "Emergency warning" },
    body: { uz: "Joylashuvingiz yaqinida yuqori toshqin xavfi aniqlandi.", ru: "Рядом с вами обнаружен высокий риск наводнения.", en: "High flood risk detected near your location." },
    timestamp: Date.now() - 1000 * 60 * 60 * 22,
    read: true
  }
];

const MOCK_SUPPORT_RESPONSES = {
  greeting: {
    keys: ["salom", "привет", "hello", "hi", "assalom"],
    uz: "Va alaykum assalom! 👋 KommunalAlert tizimiga xush kelibsiz. Qanday yordam bera olaman?",
    ru: "Здравствуйте! 👋 Добро пожаловать в KommunalAlert. Чем могу помочь?",
    en: "Hello! 👋 Welcome to KommunalAlert. How can I help you today?"
  },
  gas: {
    keys: ["gaz", "газ", "gas"],
    uz: "Gaz uzilishlari haqida ma'lumot olish uchun bosh sahifadagi GAZ kartasini oching yoki xaritadagi 🔥 belgisini bosing.",
    ru: "Чтобы узнать об отключениях газа, откройте карточку ГАЗ на главной или нажмите на значок 🔥 на карте.",
    en: "To check gas outages, open the GAS card on the home screen or tap the 🔥 marker on the map."
  },
  electricity: {
    keys: ["elektr", "svet", "электр", "свет", "electricity", "power"],
    uz: "Elektr uzilishlari jadvalini ELEKTR kartasidan yoki xaritadan ko'rishingiz mumkin.",
    ru: "Расписание отключений света можно посмотреть в карточке СВЕТ или на карте.",
    en: "You can check the electricity outage schedule from the ELECTRICITY card or the map."
  },
  water: {
    keys: ["suv", "вода", "water"],
    uz: "Suv ta'minoti uzilishlari SUV kartasida ko'rsatiladi.",
    ru: "Информация об отключениях воды отображается в карточке ВОДА.",
    en: "Water supply interruptions are shown in the WATER card."
  },
  premium: {
    keys: ["premium", "премиум", "pul", "narx", "цена", "price"],
    uz: "Premium obuna oyiga 10 000 so'm bo'lib, uzilishlar haqida 3 kun oldin xabar beradi. Profil → Premium bo'limidan faollashtiring.",
    ru: "Премиум-подписка стоит 10 000 сум в месяц и предупреждает об отключениях за 3 дня. Активируйте в Профиль → Премиум.",
    en: "Premium costs 10,000 UZS/month and warns you about outages 3 days early. Activate it under Profile → Premium."
  },
  location: {
    keys: ["joylashuv", "локация", "местоположение", "location", "gps"],
    uz: "Ilova joylashuvingizga ruxsat so'raydi va shu hudud uchun ma'lumot ko'rsatadi. Yuqoridagi joylashuv tugmasini bosib o'zgartirishingiz mumkin.",
    ru: "Приложение запрашивает доступ к геолокации и показывает данные по вашему району. Нажмите на плашку локации сверху для смены.",
    en: "The app requests your location to show local data. Tap the location pill at the top to change or detect it."
  },
  emergency: {
    keys: ["favqulodda", "chрезвычайн", "экстренн", "emergency", "yordam kerak", "help"],
    uz: "Favqulodda holatda 101 (yong'in), 102 (ichki ishlar), 103 (tez tibbiy yordam), 104 (gaz avariya) yoki 112 raqamlariga qo'ng'iroq qiling.",
    ru: "В экстренной ситуации звоните 101 (пожарная), 102 (полиция), 103 (скорая), 104 (газ) или 112.",
    en: "In an emergency call 101 (fire), 102 (police), 103 (ambulance), 104 (gas) or 112."
  },
  fallback: {
    uz: "Kechirasiz, savolingizni to'liq tushunmadim. Gaz, elektr, suv, joylashuv, premium yoki favqulodda vaziyat haqida so'rashingiz mumkin.",
    ru: "Извините, я не совсем понял вопрос. Спросите о газе, электричестве, воде, геолокации, премиуме или экстренной ситуации.",
    en: "Sorry, I didn't quite catch that. Try asking about gas, electricity, water, location, premium, or emergencies."
  }
};

/* ------------------------------------------------------------
   LOCAL STORAGE PERSISTENCE & API SERVICE LAYER
   ------------------------------------------------------------ */
const ApiService = {
  // Clean expired items (e.g. 1 hour or 24h auto-delete)
  cleanExpiredItems() {
    const now = Date.now();
    let outages = this._getRawOutages();
    const cleanOutages = outages.filter(o => !o.expiresAt || o.expiresAt > now);
    if (cleanOutages.length !== outages.length) {
      localStorage.setItem("kommunal_outages", JSON.stringify(cleanOutages));
    }

    let dangerZones = this._getRawDangerZones();
    const cleanDanger = dangerZones.filter(z => !z.expiresAt || z.expiresAt > now);
    if (cleanDanger.length !== dangerZones.length) {
      localStorage.setItem("kommunal_danger_zones", JSON.stringify(cleanDanger));
    }
  },

  _getRawOutages() {
    const raw = localStorage.getItem("kommunal_outages") || localStorage.getItem("hudud_outages");
    if (raw) {
      try { return JSON.parse(raw); } catch (e) { /* fallback */ }
    }
    localStorage.setItem("kommunal_outages", JSON.stringify(SEED_OUTAGES));
    return SEED_OUTAGES;
  },

  _getRawDangerZones() {
    const raw = localStorage.getItem("kommunal_danger_zones") || localStorage.getItem("hudud_danger_zones");
    if (raw) {
      try { return JSON.parse(raw); } catch (e) { /* fallback */ }
    }
    localStorage.setItem("kommunal_danger_zones", JSON.stringify(SEED_DANGER_ZONES));
    return SEED_DANGER_ZONES;
  },

  // GEO -----------------------------------------------------
  getCurrentLocation() {
    return new Promise((resolve, reject) => {
      // Check saved custom user location first if set
      const savedLoc = localStorage.getItem("kommunal_custom_loc");
      if (savedLoc) {
        try {
          const loc = JSON.parse(savedLoc);
          resolve(loc);
          return;
        } catch (e) {}
      }

      if (!navigator.geolocation) {
        reject({ code: "UNSUPPORTED" });
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (pos) => {
          resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        },
        (err) => {
          // If geolocation permission denied or timeout, fallback to default Tashkent center
          resolve({ lat: APP_CONFIG.mapDefaultCenter[0], lng: APP_CONFIG.mapDefaultCenter[1], isFallback: true });
        },
        { enableHighAccuracy: true, timeout: 6000, maximumAge: 60000 }
      );
    });
  },

  resolveArea(lat, lng) {
    return new Promise((resolve) => {
      let nearest = UZ_LOCATIONS[0], best = Infinity;
      UZ_LOCATIONS.forEach(c => {
        const d = Math.hypot(c.lat - lat, c.lng - lng);
        if (d < best) { best = d; nearest = c; }
      });
      resolve(nearest);
    });
  },

  setManualLocation(region, district) {
    const found = UZ_LOCATIONS.find(l => l.region === region && l.district === district) ||
                  UZ_LOCATIONS.find(l => l.region === region) ||
                  UZ_LOCATIONS[0];
    const locObj = { lat: found.lat, lng: found.lng, manual: true };
    localStorage.setItem("kommunal_custom_loc", JSON.stringify(locObj));
    return Promise.resolve({ coords: locObj, area: found });
  },

  // UTILITY DATA ---------------------------------------------
  getAllOutages() {
    this.cleanExpiredItems();
    return Promise.resolve(this._getRawOutages());
  },

  getUtilityData(type, region) {
    return this.getAllOutages().then(list => {
      return list.filter(o => o.type === type && (!region || o.region === region));
    });
  },

  getDangerousAreas() {
    this.cleanExpiredItems();
    return Promise.resolve(this._getRawDangerZones());
  },

  // ADMIN OPERATIONS ------------------------------------------
  adminCreateOutage(entry) {
    return new Promise((resolve) => {
      const outages = this._getRawOutages();
      // If coordinates missing, infer from region/district
      let lat = entry.lat;
      let lng = entry.lng;
      if (!lat || !lng) {
        const match = UZ_LOCATIONS.find(l => l.region.toLowerCase() === (entry.region || "").toLowerCase() &&
                                             l.district.toLowerCase() === (entry.district || "").toLowerCase()) ||
                      UZ_LOCATIONS.find(l => l.region.toLowerCase() === (entry.region || "").toLowerCase()) ||
                      UZ_LOCATIONS[0];
        lat = match.lat;
        lng = match.lng;
      }

      const durationMs = entry.expiresDurationMs || (60 * 60 * 1000); // Default 1 hour
      const now = Date.now();
      const item = {
        id: "out-" + now,
        status: entry.status || "scheduled",
        createdAt: now,
        expiresAt: durationMs === -1 ? null : (now + durationMs),
        ...entry,
        lat: parseFloat(lat),
        lng: parseFloat(lng)
      };

      outages.unshift(item);
      localStorage.setItem("kommunal_outages", JSON.stringify(outages));
      setTimeout(() => resolve(item), 150);
    });
  },

  adminDeleteOutage(id) {
    return new Promise((resolve) => {
      let outages = this._getRawOutages();
      outages = outages.filter(o => o.id !== id);
      localStorage.setItem("kommunal_outages", JSON.stringify(outages));
      setTimeout(() => resolve({ success: true, id }), 150);
    });
  },

  adminCreateDangerZone(entry) {
    return new Promise((resolve) => {
      const dangerZones = this._getRawDangerZones();
      let lat = entry.lat;
      let lng = entry.lng;
      if (!lat || !lng) {
        lat = APP_CONFIG.mapDefaultCenter[0];
        lng = APP_CONFIG.mapDefaultCenter[1];
      }

      const durationMs = entry.expiresDurationMs || (60 * 60 * 1000); // Default 1 hour
      const now = Date.now();
      const item = {
        id: "dz-" + now,
        createdAt: now,
        expiresAt: durationMs === -1 ? null : (now + durationMs),
        ...entry,
        lat: parseFloat(lat),
        lng: parseFloat(lng)
      };

      dangerZones.unshift(item);
      localStorage.setItem("kommunal_danger_zones", JSON.stringify(dangerZones));
      setTimeout(() => resolve(item), 150);
    });
  },

  adminDeleteDangerZone(id) {
    return new Promise((resolve) => {
      let dangerZones = this._getRawDangerZones();
      dangerZones = dangerZones.filter(z => z.id !== id);
      localStorage.setItem("kommunal_danger_zones", JSON.stringify(dangerZones));
      setTimeout(() => resolve({ success: true, id }), 150);
    });
  },

  // PROFILE ----------------------------------------------------
  getUserProfile() {
    const raw = localStorage.getItem("kommunal_user") || localStorage.getItem("hudud_user");
    return Promise.resolve(raw ? JSON.parse(raw) : null);
  },

  registerUser(data) {
    return new Promise((resolve) => {
      const user = {
        id: "usr-" + Date.now(),
        firstName: data.firstName,
        lastName: data.lastName,
        dob: data.dob,
        email: data.email,
        premium: false,
        avatar: null,
        createdAt: new Date().toISOString()
      };
      localStorage.setItem("kommunal_user", JSON.stringify(user));
      resolve(user);
    });
  },

  updateUserProfile(patch) {
    return new Promise((resolve) => {
      const raw = localStorage.getItem("kommunal_user") || localStorage.getItem("hudud_user");
      const user = raw ? JSON.parse(raw) : {};
      const updated = { ...user, ...patch };
      localStorage.setItem("kommunal_user", JSON.stringify(updated));
      setTimeout(() => resolve(updated), 150);
    });
  },

  // PREMIUM / PAYMENTS ------------------------------------------
  processPayment(paymentDetails) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const digitsOnly = (paymentDetails.cardNumber || "").replace(/\s/g, "");
        if (digitsOnly.length < 12) {
          reject({ message: "invalid_card" });
          return;
        }
        resolve({ success: true, transactionId: "txn-" + Date.now() });
      }, 800);
    });
  },

  activatePremium() {
    return ApiService.updateUserProfile({ premium: true, premiumSince: new Date().toISOString() });
  },

  // NOTIFICATIONS -------------------------------------------------
  getNotifications() {
    const raw = localStorage.getItem("kommunal_notifications") || localStorage.getItem("hudud_notifications");
    if (raw) return Promise.resolve(JSON.parse(raw));
    localStorage.setItem("kommunal_notifications", JSON.stringify(SEED_NOTIFICATIONS));
    return Promise.resolve(SEED_NOTIFICATIONS);
  },

  markNotificationsRead() {
    return ApiService.getNotifications().then(list => {
      const updated = list.map(n => ({ ...n, read: true }));
      localStorage.setItem("kommunal_notifications", JSON.stringify(updated));
      return updated;
    });
  },

  sendNotification(notification) {
    return ApiService.getNotifications().then(list => {
      const updated = [notification, ...list];
      localStorage.setItem("kommunal_notifications", JSON.stringify(updated));
      return updated;
    });
  },

  // SUPPORT ---------------------------------------------------------
  sendSupportMessage(message) {
    return new Promise((resolve) => {
      const lang = localStorage.getItem("kommunal_lang") || localStorage.getItem("hudud_lang") || APP_CONFIG.defaultLang;
      const lower = message.toLowerCase();
      let match = null;
      for (const key in MOCK_SUPPORT_RESPONSES) {
        if (key === "fallback") continue;
        const entry = MOCK_SUPPORT_RESPONSES[key];
        if (entry.keys.some(k => lower.includes(k))) { match = entry; break; }
      }
      const reply = match ? match[lang] : MOCK_SUPPORT_RESPONSES.fallback[lang];
      setTimeout(() => resolve(reply), 400);
    });
  }
};
