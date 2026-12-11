// Весь контент сайта здесь. Вёрстку трогать не нужно, меняем только этот файл.
// Длинных тире в текстах сайта нет (просьба Кати).
// Чтобы убрать сезонную категорию в архив (не удаляя фото и цены), поставьте ей archived: true.
window.SITE = {
  brand: "Королевский Пряник",
  master: "Екатерина",
  minOrder: 10, // минимальный заказ для пряников «за штуку»; у товара можно поставить своё min или noMin: true
  city: "Майкоп",

  hero: {
    kicker: "Пряничная мастерская в Майкопе",
    title: "Пряники, которых нет на маркетплейсе",
    text: "Новогодние, на день рождения, корпоративные и с вашим логотипом, мастерклассы для детей и взрослых. Каждый заказ изготавливаю под ваш запрос, по моим работам или по вашему образцу.",
    cta: "Выбрать пряники"
  },

  contacts: {
    whatsapp: "79094691278",           // только цифры, с 7 в начале
    phone: "+7 909 469-12-78",          // как показываем на сайте
    max: "https://max.ru/u/f9LHodD0cOJownLOp16LQBjNaVwmnp7cDH-n5AlJ568Pw4AiFRAWStPSyZ8",
    vk: "https://vk.ru/korol_prian",
    vkMessages: "https://vk.me/korol_prian"
  },

  // Как получить заказ. Мастерская частная, готовых пряников «на полке» нет.
  terms: [
    { t: "Только под заказ", d: "Это частная мастерская, а не магазин. Готовых пряников на витрине нет, каждый заказ делаю к вашей дате." },
    { t: "Сроки", d: "Обычный заказ - 5-7 дней. Свадебный и корпоративный - стандартно от 2х недель, но иногда можно и быстрее, нюансы обговариваются." },
    { t: "Минимальный заказ", d: "От 10 штук. Пряники для торта - от 3 штук. Наборы, открытки, раскраски и доп. товары можно заказать от одного." },
    { t: "Оплата", d: "Предоплата 30%, остаток при получении." },
    { t: "Для компаний", d: "Оформляю как самозанятая (чек) или как ИП (договор, счёт). Как вам удобнее." },
    { t: "Самовывоз", d: "г. Майкоп, ул.Шевцова, 7 (частный сектор). О готовности сообщаю и договариваемся о времени." },
    { t: "Доставка", d: "Яндекс Доставкой по вашему адресу. Стоимость доставки оплачивает заказчик." }
  ],
  address: "Майкоп, ул. Шевцова, 7",

  // Состав (прислала Катя)
  ingredients: [
    { t: "Состав теста", d: "мука, мед, яйца, сахар, сливочное масло, корица, имбирь, гвоздика, мускатный орех, сода." },
    { t: "Состав глазури", d: "сахарная пудра, яичный белок, глюкозный сироп, пищевой краситель." }
  ],

  // Метки ?src=... в ссылках: qr (наклейка на коробке), vk (группа ВК), maps (Яндекс Карты), wa (WhatsApp).
  // Номер счётчика Яндекс Метрики.
  metrika: 114849923,

  // Скриншоты отзывов (положить файлы в img/reviews/ и вписать пути сюда - раздел появится сам).
  reviews: [],

  // Сезонная витрина с автоперелистыванием (как окно-карусель на маркетплейсах).
  // Перед новым сезоном достаточно поменять фото в slides. Если очистить slides: [] - блок скроется сам.
  showcase: {
    badge: "Новогодняя витрина",
    autoMs: 4000,
    slides: [
      { img: "img/ny/nabory-1.jpg", title: "Набор «Зима»", sub: "Подарочный набор в коробке 20×20 см, цвета под ваш вкус", price: "1 000 ₽", occ: "ny", subcat: "nabory" },
      { img: "img/ny/nabory-2.jpg", title: "Набор мини-пряников (9 шт)", sub: "Коробка 15 см, готовый новогодний подарок", price: "800 ₽", occ: "ny", subcat: "nabory" },
      { img: "img/ny/rospis-2.jpg", title: "Новогодняя роспись", sub: "Ручная роспись, пряник 10 см", price: "300 ₽", occ: "ny", subcat: "rospis" },
      { img: "img/ny/otkrytki-2.jpg", title: "Пряник-открытка", sub: "Большой выбор иллюстраций, подборку пришлю в чате", price: "от 140 ₽", occ: "ny", subcat: "otkrytki" },
      { img: "img/ny/corp-1.jpg", title: "Корпоративные с логотипом", sub: "Индивидуальный дизайн для коллег и партнёров", price: "от 130 ₽", occ: "ny", subcat: "corp" },
      { img: "img/ny/samorospis-1.jpg", title: "Набор для саморосписи", sub: "Пряники, глазурь и посыпки в коробочке", price: "от 500 ₽", occ: "ny", subcat: "samorospis" }
    ]
  },

  // Оформление (демо): только цветовая гамма, тексты и фото не меняются.
  themes: [
    { id: "classic", name: "Классика" },
    { id: "ny", name: "Новый год" },
    { id: "feb23", name: "23 февраля" },
    { id: "march8", name: "8 Марта" },
    { id: "easter", name: "Пасха" },
    { id: "school", name: "Школа" }
  ],
  // Шрифты для заголовков, все с кириллицей
  fonts: [
    { id: "forum", name: "Forum", css: '"Forum", serif' },
    { id: "prata", name: "Prata", css: '"Prata", serif' },
    { id: "cormorant", name: "Cormorant", css: '"Cormorant Garamond", serif' },
    { id: "playfair", name: "Playfair", css: '"Playfair Display", serif' },
    { id: "kurale", name: "Kurale", css: '"Kurale", serif' },
    { id: "lobster", name: "Lobster", css: '"Lobster", cursive' }
  ],

  // Категории Кати (по листку от 02.12.2026).
  // Сезонную категорию можно спрятать в архив флагом archived: true - фото и цены сохранятся.
  occasions: [
    {
      id: "ny",
      archived: false,
      seasonal: true,
      seasonLabel: "Сезон",
      title: "Новогодние пряники",
      cover: "img/ny/nabory-2.jpg",
      from: "от 60 ₽",
      lead: "Наборы, корпоративные подарки, открытки, раскраски и роспись к празднику.",
      defaultSub: "nabory",
      subcats: [
        { id: "nabory", name: "Наборы" },
        { id: "corp", name: "Корпоративные" },
        { id: "otkrytki", name: "Открытки" },
        { id: "kontur", name: "Контурные" },
        { id: "raskraski", name: "Раскраски" },
        { id: "samorospis", name: "Самороспись" },
        { id: "rospis", name: "Роспись" }
      ],
      products: [
        // --- Роспись ---
        { id: "ny-rospis-1", sub: "rospis", title: "Новогодняя роспись", unit: "за штуку", noMin: true, noDesign: true,
          desc: "Ручная роспись. Размер 10 см.",
          imgs: ["img/ny/rospis-2.jpg", "img/ny/rospis-4.jpg", "img/ny/rospis-5.jpg", "img/ny/rospis-6.jpg", "img/ny/rospis-7.jpg"],
          shapes: [{ name: "Пряник", sizes: [{ s: "10 см", p: 300 }] }],
          giftBoxPrice: 50 },
        { id: "ny-rospis-2", sub: "rospis", title: "Ёлки", unit: "за штуку", noMin: true, noDesign: true,
          desc: "Ручная роспись. Размер 9 см.",
          img: "img/ny/rospis-3.jpg",
          shapes: [{ name: "Ёлка", sizes: [{ s: "9 см", p: 220 }] }],
          giftBoxPrice: 50 },
        { id: "ny-rospis-3", sub: "rospis", title: "Мухомор", unit: "за штуку", noMin: true, noDesign: true,
          desc: "Ручная роспись. Размер 10 см.",
          img: "img/ny/rospis-1.jpg",
          shapes: [{ name: "Мухомор", sizes: [{ s: "10 см", p: 270 }] }],
          giftBoxPrice: 50 },

        // --- Корпоративные (без палочки/пакетика/коробки, дизайн индивидуальный) ---
        { id: "ny-corp-round", sub: "corp", title: "Корпоративный круглый", unit: "за штуку", noOptions: true,
          desc: "С вашим логотипом или пожеланием. Дизайн обычно индивидуальный.",
          imgs: ["img/ny/corp-1.jpg", "img/ny/corp-3.jpg"],
          shapes: [{ name: "Круг", sizes: [{ s: "7 см", p: 130 }, { s: "8 см", p: 140 }] }] },
        { id: "ny-corp-ball", sub: "corp", title: "Корпоративный ёлочный шар", unit: "за штуку", noOptions: true,
          desc: "С вашим логотипом или пожеланием. Дизайн обычно индивидуальный.",
          imgs: ["img/ny/corp-2.jpg", "img/ny/corp-4.jpg"],
          shapes: [{ name: "Ёлочный шар", sizes: [{ s: "8 см", p: 150 }] }] },

        // --- Наборы ---
        { id: "ny-nabory-1", sub: "nabory", title: "Набор «Зима»", unit: "за набор", noMin: true, noOptions: true, noDesign: true,
          desc: "Подарочный набор. Цветовую гамму можно выбрать под ваш вкус. Размер коробки 20×20 см, размер пряников 9-11 см.",
          notePlaceholder: "желаемая цветовая гамма, надпись или свой вариант…",
          img: "img/ny/nabory-1.jpg",
          shapes: [{ name: "Набор", sizes: [{ s: "коробка 20×20 см", p: 1000 }] }] },
        { id: "ny-nabory-2", sub: "nabory", title: "Набор мини-пряников (9 шт)", unit: "за набор", noMin: true, noOptions: true, noDesign: true,
          desc: "Подарочный набор. Цветовую гамму можно выбрать под ваш вкус. Размер коробки 15 см, размер пряников в коробке 5 см.",
          notePlaceholder: "желаемая цветовая гамма, надпись или свой вариант…",
          imgs: ["img/ny/nabory-2.jpg", "img/ny/nabory-3.jpg"],
          shapes: [{ name: "Набор", sizes: [{ s: "коробка 15 см, 9 шт", p: 800 }] }] },

        // --- Открытки (без палочки и пакетика, только подарочная коробка) ---
        { id: "ny-otkrytki-1", sub: "otkrytki", title: "Открытка круглая", unit: "за штуку", noMin: true, onlyGiftBox: true, designMode: "illustration",
          desc: "Большой выбор иллюстраций, подборку картинок пришлю в чате. Диаметр 8 см.",
          img: "img/ny/otkrytki-1.jpg",
          shapes: [{ name: "Круг", sizes: [{ s: "8 см", p: 140 }] }],
          giftBoxPrice: 50 },
        { id: "ny-otkrytki-2", sub: "otkrytki", title: "Открытка прямоугольная", unit: "за штуку", noMin: true, onlyGiftBox: true, designMode: "illustration",
          desc: "Большой выбор иллюстраций, подборку картинок пришлю в чате. Размеры 7×10 и 10×14 см.",
          img: "img/ny/otkrytki-2.jpg",
          shapes: [{ name: "Прямоугольник", sizes: [{ s: "7×10 см", p: 170 }, { s: "10×14 см", p: 220 }] }],
          giftBoxPrice: 50 },
        { id: "ny-otkrytki-3", sub: "otkrytki", title: "Открытка квадратная", unit: "за штуку", noMin: true, onlyGiftBox: true, designMode: "illustration",
          desc: "Большой выбор иллюстраций, подборку картинок пришлю в чате. Размер 7,5 см.",
          img: "img/ny/otkrytki-3.jpg",
          shapes: [{ name: "Квадрат", sizes: [{ s: "7,5 см", p: 140 }] }],
          giftBoxPrice: 50 },

        // --- Контурные (объединены в одну карусель: выбор формы и размера с пересчётом цены) ---
        { id: "ny-kontur", sub: "kontur", title: "Контурные пряники", unit: "за штуку", noDesign: true,
          desc: "Ёлочка, домик, человечек и другие формы. Размер и форму можно выбрать при заказе.",
          notePlaceholder: "какие фигурки и сколько штук (например: 5 ёлочек, 5 домиков)…",
          imgs: ["img/ny/kontur-1.jpg", "img/ny/kontur-2.jpg", "img/ny/kontur-3.jpg"],
          shapes: [
            { name: "Ёлочка", sizes: [{ s: "Мини 5 см", p: 60 }, { s: "Большой 9-11 см", p: 130 }] },
            { name: "Домик", sizes: [{ s: "Мини 5 см", p: 60 }, { s: "Большой 9-11 см", p: 130 }] },
            { name: "Человечек", sizes: [{ s: "Мини 5 см", p: 60 }, { s: "Большой 9-11 см", p: 130 }] },
            { name: "Ассорти", sizes: [{ s: "Мини 5 см", p: 60 }, { s: "Большой 9-11 см", p: 130 }] }
          ],
          giftBoxPrice: 50 },

        // --- Раскраски (объединено в 1 позицию с каруселью) ---
        { id: "ny-raskraski", sub: "raskraski", title: "Пряник-раскраска", unit: "за штуку", noMin: true, designMode: "illustration",
          desc: "Пряник с контуром, палитра пищевых красок и кисточка. Большой выбор иллюстраций, подборку картинок пришлю в чате.",
          imgs: ["img/ny/raskraski-1.jpg", "img/ny/raskraski-2.jpg"],
          shapes: [{ name: "Раскраска", sizes: [{ s: "8,5×10,5 см", p: 250 }] }],
          noOptions: true },

        // --- Наборы для саморосписи (объединено в 1 карусель) ---
        { id: "ny-samorospis", sub: "samorospis", title: "Набор для саморосписи", unit: "за набор", noMin: true, noOptions: true, noDesign: true,
          desc: "Пряники, глазурь и посыпки в коробочке.",
          imgs: ["img/ny/samorospis-1.jpg", "img/ny/samorospis-2.jpg"],
          shapes: [{ name: "Набор", sizes: [{ s: "3 пряника", p: 500 }, { s: "5 пряников", p: 650 }] }] }
      ]
    },

    {
      id: "cake",
      title: "Пряники для торта",
      cover: "img/works/cake-1.jpg",
      from: "от 150 ₽",
      lead: "Пряники на палочке для украшения торта. Каждый набор делаю под ваш торт и тематику.",
      products: [
        { id: "cake-toppers", title: "Пряники для торта", unit: "за штуку", min: 3, noOptions: true,
          desc: "Пряники на палочке для украшения торта. Пряник по форме картинки размером 10-12 см. Пряник простой формы (круг, сердечко, рамочка...) размер 6-8 см.",
          imgs: [
            "img/works/cake-1.jpg",
            "img/works/cake-2.jpg",
            "img/works/cake-3.jpg",
            "img/works/cake-4.jpg",
            "img/works/cake-5.jpg",
            "img/works/cake-6.jpg"
          ],
          multiItems: [
            { name: "По форме картинки", sub: "10-12 см", p: 220 },
            { name: "Круг, рамочка, сердце, другая форма", sub: "6-8 см", p: 150 }
          ] }
      ]
    },

    {
      id: "logo",
      title: "С вашим логотипом",
      cover: "img/works/logo-anglo.jpg",
      from: "от 130 ₽",
      lead: "Корпоративные подарки клиентам и коллегам. Пришлите логотип, перенесу его на пряник.",
      products: [
        { id: "logo-flat", title: "Пряник с логотипом", unit: "за штуку", onlyGiftBox: true,
          desc: "Ваш логотип на круглом или квадратном прянике. Размер круга 7 см и 8 см, размер квадрата 7,5 см. Цена 130 или 140 ₽. Другая форма и размер обсуждаются индивидуально.",
          imgs: ["img/works/logo-anglo.jpg", "img/works/logo-megamozg.jpg", "img/works/logo-circle.jpg"],
          shapes: [
            { name: "Круг", sizes: [{ s: "7 см", p: 130 }, { s: "8 см", p: 140 }] },
            { name: "Квадрат", sizes: [{ s: "7,5 см", p: 140 }] }
          ],
          giftBoxPrice: 50 }
      ]
    },

    {
      id: "wedding",
      title: "Свадебные пряники",
      from: "от 130 ₽",
      lead: "С вашей датой, инициалами и в цветах свадьбы.",
      products: [
        { id: "wedding", title: "Свадебный пряник", unit: "за штуку", noOptions: true,
          desc: "Комплимент гостям с датой и именами (инициалами). Цветовая гамма и дизайн на выбор из моих образцов, либо по вашему примеру. Индивидуальная упаковка в пакетик с лентой.",
          imgs: ["img/works/wedding-heart.jpg", "img/works/wedding-2.jpg", "img/works/wedding-3.jpg", "img/works/wedding-4.jpg", "img/works/wedding-5.jpg", "img/works/wedding-6.jpg"],
          shapes: [
            { name: "Сердце", sizes: [{ s: "7 см", p: 130 }, { s: "8 см", p: 140 }] },
            { name: "Круг", sizes: [{ s: "7 см", p: 130 }, { s: "8 см", p: 140 }] },
            { name: "Шестигранник", sizes: [{ s: "7 см", p: 130 }, { s: "8 см", p: 140 }] }
          ] }
      ]
    },

    {
      id: "guests",
      title: "Комплимент гостям",
      cover: "img/works/guests-1.jpg",
      from: "от 120 ₽",
      lead: "Комплименты гостям на юбилей, день рождения или корпоратив. С именами или общей надписью.",
      products: [
        { id: "g-compliment", title: "Комплимент гостям", unit: "за штуку", priceFrom: true, sizeLabel: "Форма и размер",
          desc: "Персональное угощение для гостей на юбилее, дне рождении, в коллективе (школа, сад, работа). Форма, размер и дизайн пряника обсуждаются индивидуально.",
          imgs: ["img/works/guests-1.jpg", "img/works/guests-2.jpg", "img/works/guests-3.jpg", "img/works/guests-4.jpg", "img/works/guests-5.jpg"],
          shapes: [{ name: "Индивидуально", sizes: [{ s: "обсуждается индивидуально", p: 120 }] }],
          giftBoxPrice: 50 }
      ]
    },

    {
      id: "mk",
      title: "Мастерклассы",
      cover: "img/works/mk.jpg",
      from: "650 ₽ с человека",
      lead: "Роспись пряников для детей и взрослых. Провожу в классе, садике, студии, на дне рождения или корпоративе.",
      mk: true,
      products: [
        { id: "mk", title: "Мастеркласс по росписи пряников", unit: "с человека",
          noMin: true, noDesign: true, noOptions: true, hideConfig: true,
          qtyLabel: "Сколько человек", smallGroupThreshold: 20, smallGroupFee: 3000,
          desc: "Мастеркласс для взрослых и детей. В стоимость входит набор для каждого участника из 3х пряников и 5ти цветов глазури. Цена участия 650 ₽ (количество участников от 20 человек). Менее 20ти - плюс 3 000 ₽ за проведение МК. Вид пряников зависит от сезона и тематики мероприятия.",
          imgs: ["img/works/mk.jpg", "img/works/mk-2.jpg", "img/works/mk-3.jpg"],
          shapes: [{ name: "Мастеркласс", sizes: [{ s: "", p: 650 }] }] }
      ]
    },

    {
      id: "extra",
      title: "Доп. товары",
      cover: "img/works/lollies-pic-1.jpg",
      from: "от 70 ₽",
      lead: "Леденцы и пищевая печать на съедобной бумаге для ваших тортов и праздников.",
      products: [
        { id: "ex-paper", title: "Пищевая печать на съедобной бумаге", unit: "за лист", noMin: true, noOptions: true, noDesign: true, sizeLabel: "Бумага", qtyLabel: "Количество",
          desc: "Пищевая печать вашей картинки или надписи на сахарной или шокотрансферной бумаге.",
          imgs: ["img/works/paper-1.jpg", "img/works/paper-2.jpg", "img/works/paper-3.jpg"],
          shapes: [{ name: "Лист", sizes: [{ s: "Сахарная бумага", p: 350 }, { s: "Шокотрансферная бумага", p: 400 }] }] },
        { id: "ex-lollies", title: "Леденцы", unit: "за штуку", noMin: true, noOptions: true, noDesign: true, sizeLabel: "Для чего", notePlaceholder: "цвета",
          desc: "Прозрачные и цветные леденцы из изомальта на палочке. Размер 5 см.",
          imgs: ["img/works/lollies-1.jpg", "img/works/lollies-2.jpg"],
          shapes: [{ name: "Леденец", sizes: [{ s: "Для торта", p: 70 }, { s: "Презент", p: 70 }] }] },
        { id: "ex-lollies-pic", title: "Леденцы с картинкой", unit: "за штуку", noMin: true, noOptions: true, designMode: "illustration", sizeLabel: "Для чего", notePlaceholder: "цвета",
          desc: "Леденцы из изомальта на палочке с вашим изображением. Размер 5 см.",
          imgs: ["img/works/lollies-pic-1.jpg", "img/works/lollies-pic-2.jpg", "img/works/lollies-pic-3.jpg"],
          shapes: [{ name: "Леденец", sizes: [{ s: "Для торта", p: 80 }, { s: "Презент", p: 80 }] }] }
      ]
    },

    {
      id: "custom",
      title: "Свой вариант",
      from: "по вашей идее",
      lead: "Не нашли нужный вариант в каталоге? Опишите идею или пришлите образец, сделаю пряники под ваш запрос.",
      isCustomForm: true
    },

    // --- АРХИВ (archived: true - скрыто с сайта, можно включить в любой момент) ---
    {
      id: "3d",
      archived: true,
      title: "3Д пряники",
      from: "от 900 ₽",
      lead: "Объёмные пряники, домики, ёлочки, сборные шкатулки.",
      products: [
        { id: "house", title: "Набор «Собери домик»", unit: "за набор", noDesign: true, noOptions: true, sizeLabel: "Какой домик",
          desc: "Детали домика, глазурь для склейки и украшения. Собираете сами.",
          shape: "house",
          shapes: [{ name: "Домик", sizes: [{ s: "Для взрослых", p: 900 }, { s: "С LED-свечой", p: 950 }, { s: "Детский, с глазурью и посыпкой", p: 1150 }] }] }
      ]
    }
  ],

  // Последняя карточка: человек не нашёл нужного и сразу пишет Кате
  custom: { title: "Свой вариант", text: "В каталоге нет того, что мне нужно. Хочу рассказать подробнее и прислать образец." },

  // Дополнительные товары (съедобная бумага и леденцы)
  extras: [
    { t: "Пищевая печать на съедобной бумаге", p: "от 350 ₽" },
    { t: "Леденцы", p: "70 ₽" },
    { t: "Леденцы с картинкой", p: "80 ₽" }
  ],

  steps: [
    { t: "Выберите работу", d: "или повод, даже если нужно совсем по-своему" },
    { t: "Укажите детали", d: "сколько штук, на когда, нужна ли палочка, пакетик или коробка" },
    { t: "Напишите мне", d: "заявка откроется в WhatsApp готовым текстом, дальше обсудим детали" }
  ],

  about: {
    title: "О нас",
    text: "Мастерская «Королевский Пряник» работает в Майкопе более 10 лет. Делаю пряники под заказ, от одной штуки до тысячи, и каждый аккуратно. Люблю, когда пряник получается именно таким, как вы задумали."
  }
};
