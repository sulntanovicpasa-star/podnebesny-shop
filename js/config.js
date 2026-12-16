
/* =========================================
   ZYRION SMP
   CENTRAL CONFIGURATION
   STAGE 1 / 20
========================================= */

export const CONFIG = Object.freeze({

  // BRAND
  brand: "ZYRION SMP",
  subtitle: "Minecraft Network",
  slogan: "Твой мир. Твои правила.",
  version: "2.0.0",

  // CONTACTS
  telegramUsername: "CVKME",
  telegramUrl: "https://t.me/CVKME",

  // JAVA EDITION
  java: Object.freeze({
    host: "zyrion-smp.mc.mcfreehost.com",
    edition: "Java Edition",
    platform: "PC",
    available: true,
    status: "online"
  }),

  // BEDROCK EDITION
  bedrock: Object.freeze({
    edition: "Bedrock Edition",
    available: false,
    status: "maintenance",
    message: "На технических работах"
  }),

  // NAVIGATION
  routes: Object.freeze([
    "home",
    "server",
    "donate",
    "payments",
    "news",
    "rules",
    "profile",
    "orders",
    "support",
    "faq"
  ]),

  // PAGE TITLES
  titles: Object.freeze({
    home: "Главная",
    server: "Как играть",
    donate: "Магазин донатов",
    payments: "Оплата",
    news: "Новости",
    rules: "Правила сервера",
    profile: "Личный кабинет",
    orders: "Мои заказы",
    support: "Поддержка",
    faq: "Вопросы и ответы"
  }),

  // APPEARANCE
  appearance: Object.freeze({
    defaultTheme: "dark",
    accent: "#a855f7",
    accentSecondary: "#7c3aed",
    background: "#100d19",
    snowEnabled: true,
    smoothTransitions: true,
    christmasDecorations: true
  }),

  // CHRISTMAS
  christmas: Object.freeze({
    enabled: true,
    snowflakes: true,
    profileTree: true,
    profileGifts: true,
    lights: true,
    decorations: true
  }),

  // STORAGE
  storagePrefix: "zyrion.smp.v2.",

  // SHOP
  shop: Object.freeze({
    currency: "₽",
    allowMultipleRanks: true,
    requireAdminConfirmation: true,
    automaticDelivery: false
  }),

  // ORDERS
  orders: Object.freeze({
    saveLocally: true,
    requirePaymentConfirmation: true,

    statusList: Object.freeze([
      "Новый",
      "Ожидает оплаты",
      "Проверяется",
      "Оплачен",
      "Выполнен",
      "Отменён"
    ])
  })

});

// STARTUP MESSAGE
console.info(
  `%c${CONFIG.brand} v${CONFIG.version}`,
  "color:#a855f7;font-weight:bold;font-size:16px"
);
