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
    { t: "Минимальный заказ", d: "От 10 штук. Наборы, пряники для торта и мастерклассы можно заказать от одного." },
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
      from: "от 220 ₽",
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

        // --- Корпоративные ---
        { id: "ny-corp-1", sub: "corp", title: "Корпоративный №1", unit: "за штуку",
          desc: "С вашим логотипом или пожеланием.",
          img: "img/ny/corp-1.jpg",
          shapes: [{ name: "Пряник", sizes: [{ s: "стандарт", p: null }] }],
          giftBoxPrice: 50 },
        { id: "ny-corp-2", sub: "corp", title: "Корпоративный №2", unit: "за штуку",
          desc: "С вашим логотипом или пожеланием.",
          img: "img/ny/corp-2.jpg",
          shapes: [{ name: "Пряник", sizes: [{ s: "стандарт", p: null }] }],
          giftBoxPrice: 50 },
        { id: "ny-corp-3", sub: "corp", title: "Корпоративный №3", unit: "за штуку",
          desc: "С вашим логотипом или пожеланием.",
          img: "img/ny/corp-3.jpg",
          shapes: [{ name: "Пряник", sizes: [{ s: "стандарт", p: null }] }],
          giftBoxPrice: 50 },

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
        { id: "ny-otkrytki-1", sub: "otkrytki", title: "Пряник-открытка №1", unit: "за штуку", noMin: true, onlyGiftBox: true, designMode: "illustration",
          desc: "Большой выбор иллюстраций, подборку картинок пришлю в чате.",
          img: "img/ny/otkrytki-1.jpg",
          shapes: [{ name: "Открытка", sizes: [{ s: "стандарт", p: null }] }],
          giftBoxPrice: 50 },
        { id: "ny-otkrytki-2", sub: "otkrytki", title: "Пряник-открытка №2", unit: "за штуку", noMin: true, onlyGiftBox: true, designMode: "illustration",
          desc: "Большой выбор иллюстраций, подборку картинок пришлю в чате.",
          img: "img/ny/otkrytki-2.jpg",
          shapes: [{ name: "Открытка", sizes: [{ s: "стандарт", p: null }] }],
          giftBoxPrice: 50 },
        { id: "ny-otkrytki-3", sub: "otkrytki", title: "Пряник-открытка №3", unit: "за штуку", noMin: true, onlyGiftBox: true, designMode: "illustration",
          desc: "Большой выбор иллюстраций, подборку картинок пришлю в чате.",
          img: "img/ny/otkrytki-3.jpg",
          shapes: [{ name: "Открытка", sizes: [{ s: "стандарт", p: null }] }],
          giftBoxPrice: 50 },

        // --- Контурные (первые два фото каруселью, третье отдельно - мини-пряники) ---
        { id: "ny-kontur-1", sub: "kontur", title: "Контурные пряники", unit: "за штуку", noDesign: true,
          desc: "Ёлочка, шарик, человечек и другие формы. Размер и форму можно выбрать при заказе.",
          notePlaceholder: "какие фигурки и сколько штук (например: 5 ёлочек, 5 шариков)…",
          imgs: ["img/ny/kontur-1.jpg", "img/ny/kontur-2.jpg"],
          shapes: [
            { name: "Ёлочка", sizes: [{ s: "Маленький", p: null }, { s: "Большой", p: null }] },
            { name: "Шарик", sizes: [{ s: "Маленький", p: null }, { s: "Большой", p: null }] },
            { name: "Человечек", sizes: [{ s: "Маленький", p: null }, { s: "Большой", p: null }] },
            { name: "Ассорти", sizes: [{ s: "Маленький", p: null }, { s: "Большой", p: null }] }
          ],
          giftBoxPrice: 50 },
        { id: "ny-kontur-mini", sub: "kontur", title: "Мини-пряники", unit: "за штуку", noDesign: true,
          desc: "Маленькие контурные пряники разных форм.",
          notePlaceholder: "какие фигурки и сколько штук нужно…",
          img: "img/ny/kontur-3.jpg",
          shapes: [{ name: "Мини", sizes: [{ s: "мини", p: null }] }],
          giftBoxPrice: 50 },

        // --- Раскраски (объединено в 1 позицию с каруселью) ---
        { id: "ny-raskraski", sub: "raskraski", title: "Пряник-раскраска", unit: "за штуку", noMin: true, designMode: "illustration",
          desc: "Пряник с контуром, палитра пищевых красок и кисточка. Большой выбор иллюстраций, подборку картинок пришлю в чате.",
          imgs: ["img/ny/raskraski-1.jpg", "img/ny/raskraski-2.jpg"],
          shapes: [{ name: "Раскраска", sizes: [{ s: "8,5×10,5 см", p: 250 }] }],
          noOptions: true },

        // --- Наборы для саморосписи ---
        { id: "ny-samorospis-1", sub: "samorospis", title: "Набор для саморосписи №1", unit: "за набор", noMin: true, noOptions: true, noDesign: true,
          desc: "Пряники, глазурь и посыпки в коробочке.",
          img: "img/ny/samorospis-1.jpg",
          shapes: [{ name: "Набор", sizes: [{ s: "3 пряника, 4 цвета глазури", p: 500 }, { s: "5 пряников, 6 цветов", p: 650 }] }] },
        { id: "ny-samorospis-2", sub: "samorospis", title: "Набор для саморосписи №2", unit: "за набор", noMin: true, noOptions: true, noDesign: true,
          desc: "Пряники, глазурь и посыпки в коробочке.",
          img: "img/ny/samorospis-2.jpg",
          shapes: [{ name: "Набор", sizes: [{ s: "стандарт", p: 650 }] }] }
      ]
    },

    {
      id: "cake",
      title: "Пряники для торта",
      cover: "img/works/holiday-donut.jpg",
      from: "индивидуально",
      lead: "Пряники для торта почти никогда не повторяются, каждый набор делаю под ваш торт и тематику. Посмотрите примеры моего стиля и сразу напишите, что нужно, или пришлите образец.",
      directOrder: {
        btnText: "Заказать пряники для торта",
        title: "Пряники для торта",
        desc: "Опишите идею или пришлите образец в чате, подскажу стоимость и сроки.",
        defaultStick: true
      },
      works: [
        { title: "Пример работы для торта", img: "img/works/holiday-donut.jpg", defaultStick: true },
        { title: "Пример пряника с картинкой", img: "img/works/holiday-printed.jpg", defaultStick: true }
      ]
    },

    {
      id: "logo",
      title: "С вашим логотипом",
      cover: "img/works/logo-anglo.jpg",
      from: "от 130 ₽",
      lead: "Корпоративные подарки клиентам и коллегам. Пришлите логотип, перенесу его на пряник.",
      products: [
        { id: "logo-flat", title: "Пряник с логотипом", unit: "за штуку",
          desc: "Ваш логотип на круглом прянике или ёлочном шаре.",
          img: "img/works/logo-circle.jpg",
          shapes: [
            { name: "Круг", sizes: [{ s: "7 см", p: 130 }, { s: "8 см", p: 140 }] },
            { name: "Ёлочный шар", sizes: [{ s: "7 см", p: 140 }, { s: "8 см", p: 150 }] }
          ],
          giftBoxPrice: 50 },
        { id: "logo-shape", title: "Пряник по форме логотипа", unit: "за штуку",
          desc: "Пряник вырезаю по контуру вашего логотипа.",
          shape: "rect",
          shapes: [{ name: "По форме логотипа", sizes: [{ s: "10 см", p: 200 }] }],
          giftBoxPrice: 50 }
      ]
    },

    {
      id: "wedding",
      title: "Свадебные пряники",
      from: "от 110 ₽",
      lead: "С вашей датой, инициалами и в цветах свадьбы.",
      products: [
        { id: "wedding", title: "Свадебный пряник", unit: "за штуку",
          desc: "Комплимент гостям с датой и инициалами, в цветах вашей свадьбы.",
          img: "img/works/wedding-heart.jpg",
          shapes: [
            { name: "Сердце", sizes: [{ s: "6 см", p: 110 }, { s: "7 см", p: 130 }, { s: "8 см", p: 140 }] },
            { name: "Круг", sizes: [{ s: "6 см", p: 110 }, { s: "7 см", p: 130 }, { s: "8 см", p: 140 }] },
            { name: "Шестигранник", sizes: [{ s: "6 см", p: 110 }, { s: "7 см", p: 130 }, { s: "8 см", p: 140 }] }
          ],
          giftBoxPrice: 50 }
      ]
    },

    {
      id: "guests",
      title: "Комплимент гостям",
      from: "от 60 ₽",
      lead: "Комплименты гостям на свадьбу, юбилей, день рождения или корпоратив. С именами или общей надписью.",
      products: [
        { id: "g-mini", title: "Мини-пряники", unit: "за штуку", min: 10,
          desc: "Маленькие пряники с рисунком или общей надписью. От 10 штук.",
          shape: "circle",
          shapes: [{ name: "Мини", sizes: [{ s: "5-8 см", p: 60 }] }],
          giftBoxPrice: 80 },
        { id: "g-name", title: "Пряник-комплимент с именем", unit: "за штуку",
          desc: "Именной пряник каждому гостю, можно вместо карточки рассадки.",
          img: "img/works/guests-name.jpg",
          shapes: [{ name: "Круг", sizes: [{ s: "7 см", p: 130 }, { s: "8 см", p: 140 }] }],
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
        { id: "mk", title: "Мастеркласс по росписи пряников", unit: "с человека", sizeLabel: "Для кого",
          noDesign: true, noOptions: true, qtyLabel: "Сколько человек",
          desc: "Привожу пряники, глазурь и всё нужное. Пряники забираете с собой.",
          img: "img/works/mk.jpg",
          shapes: [{ name: "Мастеркласс", sizes: [{ s: "Для детей", p: 650 }, { s: "Для взрослых", p: 650 }] }] }
      ]
    },

    {
      id: "extra",
      title: "Доп. товары",
      from: "от 70 ₽",
      lead: "Леденцы и печать на сахарной бумаге для ваших тортов и праздников.",
      products: [
        { id: "ex-paper", title: "Печать на сахарной бумаге", unit: "за лист", noMin: true, noOptions: true, designMode: "illustration",
          desc: "Пищевая печать вашей картинки или надписи на сахарной бумаге.",
          shape: "rect",
          shapes: [{ name: "Лист", sizes: [{ s: "А4", p: null }] }] },
        { id: "ex-lollies", title: "Леденцы", unit: "за штуку", noMin: true, noOptions: true, noDesign: true,
          desc: "Прозрачные и цветные леденцы на палочке.",
          shape: "circle",
          shapes: [{ name: "Леденец", sizes: [{ s: "стандарт", p: 70 }] }] },
        { id: "ex-lollies-pic", title: "Леденцы с картинкой", unit: "за штуку", noMin: true, noOptions: true, designMode: "illustration",
          desc: "Леденцы на палочке с вашей картинкой или логотипом внутри.",
          shape: "circle",
          shapes: [{ name: "Леденец", sizes: [{ s: "стандарт", p: 80 }] }] }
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

  // Дополнительные товары (сахарная бумага и леденцы)
  extras: [
    { t: "Печать на сахарной бумаге", p: "по запросу" },
    { t: "Леденцы", p: "от 70 ₽" },
    { t: "Леденцы с картинкой", p: "от 80 ₽" }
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
