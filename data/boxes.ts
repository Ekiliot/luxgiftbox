export type Language = "ru" | "ro";

export type CategoryFilter = "all" | "her" | "him" | "corporate";
export type BudgetFilter = "all" | "under600" | "mid" | "premium";

export interface GiftBox {
  id: string;
  image: string;
  category: Exclude<CategoryFilter, "all">;
  budget: Exclude<BudgetFilter, "all">;
  price: number; // MDL
  tag?: { ru: string; ro: string };
  name: { ru: string; ro: string };
  shortSummary: { ru: string; ro: string };
  contents: { ru: string[]; ro: string[] };
}

export const CONTACT = {
  telegramUsername: "luxegiftboxmd",
  instagramUrl: "https://instagram.com/luxegiftbox.md",
  phone: "+373 69 440 880",
};

export function buildTelegramUrl(message: string): string {
  return `https://t.me/${CONTACT.telegramUsername}?text=${encodeURIComponent(message)}`;
}

export const GIFT_BOXES: GiftBox[] = [
  {
    id: "velvet-evening",
    image: "/boxes/velvet-evening.jpg",
    category: "her",
    budget: "under600",
    price: 550,
    tag: { ru: "Хит", ro: "Hit" },
    name: { ru: "Velvet Evening", ro: "Velvet Evening" },
    shortSummary: {
      ru: "Соевая свеча ваниль-сандал, шёлковая лента, мини-открытка",
      ro: "Lumânare din soia vanilie-santal, panglică de mătase, felicitare",
    },
    contents: {
      ru: [
        "Ароматическая соевая свеча ручной работы (ваниль и сандал, 200 мл)",
        "Бельгийские трюфели ручной работы (6 шт.)",
        "Ароматный листовой чай с лепестками розы",
        "Премиальная чёрная коробка с атласной лентой шампань",
        "Бесплатная дизайнерская открытка с вашим текстом",
      ],
      ro: [
        "Lumânare parfumată din ceară de soia (vanilie și santal, 200 ml)",
        "Trufe belgiene artizanale (6 buc.)",
        "Ceai aromat cu petale de trandafir",
        "Cutie neagră premium cu panglică satinată champagne",
        "Felicitare gratuită cu mesajul tău personalizat",
      ],
    },
  },
  {
    id: "botanical-amber",
    image: "/boxes/botanical-amber.jpg",
    category: "her",
    budget: "mid",
    price: 890,
    tag: { ru: "Бестселлер", ro: "Bestseller" },
    name: { ru: "Botanical Amber", ro: "Botanical Amber" },
    shortSummary: {
      ru: "Сухое масло для тела, аромадиффузор, крем с ши и трюфели",
      ro: "Ulei uscat pentru corp, difuzor de aromă, cremă cu shea și trufe",
    },
    contents: {
      ru: [
        "Ботаническое сухое масло для тела в янтарном стекле (100 мл)",
        "Диффузор для дома «Тёплый амбер и бергамот»",
        "Питательный крем для рук с маслом ши",
        "Шоколадные конфеты с фисташковым пралине",
        "Матовая подарочная коробка с тишью и открыткой",
      ],
      ro: [
        "Ulei botanic uscat pentru corp în sticlă chihlimbar (100 ml)",
        "Difuzor de aromă pentru casă «Ambră caldă și bergamotă»",
        "Cremă nutritivă de mâini cu unt de shea",
        "Praline fine cu fistic",
        "Cutie mată de cadou cu hârtie de mătase și felicitare",
      ],
    },
  },
  {
    id: "noir-reserve",
    image: "/boxes/noir-reserve.jpg",
    category: "him",
    budget: "mid",
    price: 1150,
    tag: { ru: "Выбор клиентов", ro: "Alegerea clienților" },
    name: { ru: "Noir Reserve", ro: "Noir Reserve" },
    shortSummary: {
      ru: "Камни для охлаждения, хрустальный бокал, тёмный шоколад, орехи",
      ro: "Pietre de răcire, pahar de cristal, ciocolată neagră și nuci",
    },
    contents: {
      ru: [
        "Тяжёлый хрустальный бокал Old Fashioned",
        "Набор гранитных камней для охлаждения напитков в бархатном мешочке",
        "Крафтовый тёмный шоколад 75% с морской солью",
        "Обжаренный миндаль и пекан в медовой глазури",
        "Чёрная жёсткая коробка на магнитной застёжке + открытка",
      ],
      ro: [
        "Pahar greu din cristal Old Fashioned",
        "Set de pietre din granit pentru răcire în săculeț de catifea",
        "Ciocolată neagră artizanală 75% cu sare de mare",
        "Migdale și nuci pecan prăjite cu miere",
        "Cutie neagră rigidă cu închidere magnetică + felicitare",
      ],
    },
  },
  {
    id: "cacao-espresso",
    image: "/boxes/cacao-espresso.jpg",
    category: "him",
    budget: "under600",
    price: 580,
    name: { ru: "Cacao & Espresso", ro: "Cacao & Espresso" },
    shortSummary: {
      ru: "Спешелти кофе в зёрнах, крафтовый шоколад 80%, керамическая чашка",
      ro: "Cafea specialty boabe, ciocolată 80%, ceașcă din ceramică",
    },
    contents: {
      ru: [
        "Свежеобжаренный кофе 100% арабика (250 г, Эфиопия / Бразилия)",
        "Ремесленный тёмный шоколад 80% без добавок",
        "Минималистичная матовая керамическая чашка",
        "Медовый крем с корицей (120 г)",
        "Крафтовая тёмная упаковка и открытка в подарок",
      ],
      ro: [
        "Cafea proaspăt prăjită 100% arabica (250 g, Etiopia / Brazilia)",
        "Ciocolată neagră artizanală 80%",
        "Ceașcă minimalistă din ceramică mată",
        "Cremă de miere cu scorțișoară (120 g)",
        "Ambalaj negru premium și felicitare cadou",
      ],
    },
  },
  {
    id: "artisan-spa",
    image: "/boxes/artisan-spa.jpg",
    category: "her",
    budget: "premium",
    price: 1490,
    tag: { ru: "Премиум", ro: "Premium" },
    name: { ru: "Artisan Spa Ritual", ro: "Artisan Spa Ritual" },
    shortSummary: {
      ru: "Натуральное мыло, шёлковая маска для сна, свеча, скраб и игристое",
      ro: "Săpun natural, mască de mătase, lumânare, scrub și spumant",
    },
    contents: {
      ru: [
        "Набор органического мыла ручной работы (лаванда и эвкалипт)",
        "Маска для сна из 100% натурального шёлка оттенка шампань",
        "Сахарный скраб для тела с маслом сладкого миндаля",
        "Премиальная свеча с деревянным фитилём",
        "Мини-бутылка сухого игристого Cricova / Prosecco (200 мл)",
        "Большая люксовая коробка + персональная открытка",
      ],
      ro: [
        "Set de săpunuri organice lucrate manual (lavandă și eucalipt)",
        "Mască de somn din mătase naturală 100%, nuanță champagne",
        "Scrub de corp cu zahăr și ulei de migdale dulci",
        "Lumânare premium cu fitil din lemn",
        "Mini-sticlă de spumant brut Cricova / Prosecco (200 ml)",
        "Cutie mare de lux + felicitare personalizată",
      ],
    },
  },
  {
    id: "corporate-prestige",
    image: "/boxes/corporate-prestige.jpg",
    category: "corporate",
    budget: "premium",
    price: 1350,
    tag: { ru: "Для бизнеса", ro: "Pentru afaceri" },
    name: { ru: "Corporate Prestige", ro: "Corporate Prestige" },
    shortSummary: {
      ru: "Коллекционное вино, трюфели, ежедневник, брендирование логотипом",
      ro: "Vin de colecție, trufe, agendă premium, personalizare cu logo",
    },
    contents: {
      ru: [
        "Молдавское коллекционное сухое вино (0.75 л)",
        "Ассорти бельгийских конфет в золотой упаковке",
        "Минималистичный ежедневник в твёрдой обложке soft-touch",
        "Элитный листовой чай в стеклянной баночке",
        "Возможность брендирования ленты и открытки логотипом компании",
      ],
      ro: [
        "Vin sec de colecție din Moldova (0.75 l)",
        "Asortiment de praline belgiene în ambalaj auriu",
        "Agendă minimalistă cu copertă soft-touch",
        "Ceai select din frunze întregi în borcan de sticlă",
        "Posibilitate de personalizare cu logo-ul companiei pe panglică și felicitare",
      ],
    },
  },
];

export const UI_TEXT = {
  ru: {
    nav: {
      catalog: "Каталог",
      delivery: "Доставка",
      reviews: "Отзывы",
      orderBtn: "Заказать",
    },
    hero: {
      eyebrow: "Премиальные подарки • Кишинёв",
      titleStart: "Подарочные боксы с доставкой по Кишинёву",
      titleAccent: "за 2 часа",
      subtitle:
        "Собираем каждый набор вручную в день заказа — стильная матовая упаковка и дизайнерская открытка с вашим текстом в подарок.",
      cta: "Выбрать бокс",
      secondaryCta: "Подобрать индивидуально",
    },
    catalog: {
      title: "Коллекция боксов",
      subtitle: "Выберите категорию и комфортный бюджет",
      categories: [
        { key: "all" as CategoryFilter, label: "Все" },
        { key: "her" as CategoryFilter, label: "Для неё" },
        { key: "him" as CategoryFilter, label: "Для него" },
        { key: "corporate" as CategoryFilter, label: "Корпоративные" },
      ],
      budgets: [
        { key: "all" as BudgetFilter, label: "Любой бюджет" },
        { key: "under600" as BudgetFilter, label: "До 600 MDL" },
        { key: "mid" as BudgetFilter, label: "600–1200 MDL" },
        { key: "premium" as BudgetFilter, label: "Премиум" },
      ],
      detailsBtn: "Подробнее",
      emptyTitle: "По этим фильтрам боксы не найдены",
      emptyReset: "Сбросить фильтры",
      modalIncludes: "Внутри этого бокса",
      modalCardGift: "Бесплатная открытка с вашим текстом включена",
      modalOrderBtn: "Заказать этот бокс в Telegram",
      modalOrderPrefix: "Здравствуйте! Хочу заказать подарочный бокс:",
      close: "Закрыть",
    },
    advantages: {
      title: "Сервис без хлопот",
      items: [
        {
          title: "Сборка в день заказа",
          text: "Собираем свежий набор за 40 минут и отправляем фото готового бокса перед доставкой.",
        },
        {
          title: "Бесплатная открытка",
          text: "Подпишем дизайнерскую открытку вашим текстом или вложим чистую в конверте.",
        },
        {
          title: "Доставка по всей Молдове",
          text: "Экспресс-курьером по Кишинёву за 2 часа и на следующий день в любой город Молдовы.",
        },
      ],
    },
    reviews: {
      title: "Отзывы клиентов",
      items: [
        {
          name: "Елена В.",
          box: "Botanical Amber",
          text: "Заказала подруге утром — через полтора часа курьер уже вручил коробку. Упаковка выглядит как люксовый бутик!",
        },
        {
          name: "Андрей Д.",
          box: "Noir Reserve",
          text: "Брали бокс руководителю. Очень солидное наполнение, ничего лишнего, фото перед отправкой — отдельный плюс.",
        },
        {
          name: "Кристина Р.",
          box: "Corporate Prestige",
          text: "Заказывали 15 корпоративных наборов с нашей открыткой. Всё привезли точно в срок и идеально упакованным.",
        },
      ],
    },
    quiz: {
      eyebrow: "Персональный подбор",
      title: "Не знаете, что выбрать?",
      subtitle:
        "Укажите повод и бюджет — предложим 2–3 готовых варианта с фото в Telegram за 5 минут.",
      whoLabel: "Кому подарок",
      whoOptions: ["Для неё", "Для него", "Коллеге / партнёру"],
      budgetLabel: "Бюджет",
      budgetOptions: ["До 600 MDL", "600–1200 MDL", "Премиум 1200+ MDL"],
      contactLabel: "Ваш Telegram или телефон",
      contactPlaceholder: "@username или +373...",
      submitBtn: "Подобрать бокс",
      telegramTemplate: (who: string, budget: string, contact: string) =>
        `Здравствуйте! Помогите подобрать подарочный бокс.\n• Кому: ${who}\n• Бюджет: ${budget}${contact ? `\n• Контакт: ${contact}` : ""}`,
    },
    footer: {
      deliveryTerms:
        "Доставка по Кишинёву: 2 часа (бесплатно от 1 000 MDL) • По Молдове: 24 часа",
      hours: "Принимаем заказы ежедневно, 09:00–21:00",
      copyright: "© 2026 LUXE BOX Chișinău",
    },
  },
  ro: {
    nav: {
      catalog: "Catalog",
      delivery: "Livrare",
      reviews: "Recenzii",
      orderBtn: "Comandă",
    },
    hero: {
      eyebrow: "Cadouri premium • Chișinău",
      titleStart: "Cutii cadou cu livrare în Chișinău",
      titleAccent: "în 2 ore",
      subtitle:
        "Asamblăm manual fiecare set în ziua comenzii — ambalaj mat de lux și felicitare personalizată gratuită.",
      cta: "Alege o cutie",
      secondaryCta: "Selectare personalizată",
    },
    catalog: {
      title: "Colecția de cutii",
      subtitle: "Selectează categoria și bugetul potrivit",
      categories: [
        { key: "all" as CategoryFilter, label: "Toate" },
        { key: "her" as CategoryFilter, label: "Pentru ea" },
        { key: "him" as CategoryFilter, label: "Pentru el" },
        { key: "corporate" as CategoryFilter, label: "Corporate" },
      ],
      budgets: [
        { key: "all" as BudgetFilter, label: "Orice buget" },
        { key: "under600" as BudgetFilter, label: "Până la 600 MDL" },
        { key: "mid" as BudgetFilter, label: "600–1200 MDL" },
        { key: "premium" as BudgetFilter, label: "Premium" },
      ],
      detailsBtn: "Detalii",
      emptyTitle: "Nu am găsit cutii pentru aceste filtre",
      emptyReset: "Resetează filtrele",
      modalIncludes: "Ce conține această cutie",
      modalCardGift: "Felicitare gratuită cu mesajul tău inclusă",
      modalOrderBtn: "Comandă această cutie pe Telegram",
      modalOrderPrefix: "Bună ziua! Doresc să comand cutia cadou:",
      close: "Închide",
    },
    advantages: {
      title: "Serviciu fără griji",
      items: [
        {
          title: "Asamblare în ziua comenzii",
          text: "Pregătim setul în 40 de minute și trimitem o fotografie reală înainte de livrare.",
        },
        {
          title: "Felicitare gratuită",
          text: "Scriem mesajul tău pe o felicitare elegantă sau o adăugăm curată în plic.",
        },
        {
          title: "Livrare în toată Moldova",
          text: "Curier express în Chișinău în 2 ore și a doua zi în orice oraș din Moldova.",
        },
      ],
    },
    reviews: {
      title: "Recenziile clienților",
      items: [
        {
          name: "Elena V.",
          box: "Botanical Amber",
          text: "Am comandat dimineața pentru o prietenă — într-o oră și jumătate curierul era deja la ușă. Ambalaj impecabil!",
        },
        {
          name: "Andrei D.",
          box: "Noir Reserve",
          text: "Un cadou solid și rafinat pentru coleg. Foarte plăcut că trimit poză reală înainte de expediere.",
        },
        {
          name: "Cristina R.",
          box: "Corporate Prestige",
          text: "Am comandat 15 seturi corporate cu felicitarea noastră. Totul a ajuns la timp și impecabil aranjat.",
        },
      ],
    },
    quiz: {
      eyebrow: "Selectare personalizată",
      title: "Nu știi ce să alegi?",
      subtitle:
        "Alege destinatarul și bugetul — îți trimitem 2–3 propuneri cu poze pe Telegram în 5 minute.",
      whoLabel: "Pentru cine este cadoul",
      whoOptions: ["Pentru ea", "Pentru el", "Coleg / partener"],
      budgetLabel: "Buget",
      budgetOptions: ["Până la 600 MDL", "600–1200 MDL", "Premium 1200+ MDL"],
      contactLabel: "Telegram sau telefon",
      contactPlaceholder: "@username sau +373...",
      submitBtn: "Selectează cutia",
      telegramTemplate: (who: string, budget: string, contact: string) =>
        `Bună ziua! Ajutați-mă să aleg o cutie cadou.\n• Pentru cine: ${who}\n• Buget: ${budget}${contact ? `\n• Contact: ${contact}` : ""}`,
    },
    footer: {
      deliveryTerms:
        "Livrare în Chișinău: 2 ore (gratuit de la 1 000 MDL) • În Moldova: 24 ore",
      hours: "Preluăm comenzi zilnic, 09:00–21:00",
      copyright: "© 2026 LUXE BOX Chișinău",
    },
  },
};
