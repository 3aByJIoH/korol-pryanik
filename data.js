// Весь контент сайта здесь. Вёрстку трогать не нужно, меняем только этот файл.
// Длинных тире в текстах сайта нет (просьба Кати).
// Чтобы убрать сезонную категорию в архив (не удаляя фото и цены), поставьте ей archived: true.
window.SITE = {
  brand: "Королевский Пряник",
  master: "Екатерина",
  minOrder: 10, // минимальный заказ для пряников «за штуку»; у товара можно поставить своё min или noMin: true
  city: "Майкоп",

  hero: {
    kicker: "Пряничная мастерская в Майкопе · более 10 лет",
    title: "Пряники ручной росписи на заказ в Майкопе",
    text: "Новогодние наборы, пряники для торта, корпоративные с вашим логотипом и подарки гостям. Изготавливаю под вашу дату, по моим работам или вашему образцу.",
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
  // Номер счётчика Яндекс Метрики. Пока null, статистика выключена.
  metrika: null,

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
      title: "Новогодние пряники",
      cover: "img/ny/rospis-3.jpg",
      from: "к Новому году",
      lead: "Новогодняя коллекция: выберите нужный раздел ниже.",
      defaultSub: "rospis",
      subcats: [
        { id: "rospis", name: "Роспись" },
        { id: "corp", name: "Корпоративные" },
        { id: "nabory", name: "Наборы" },
        { id: "otkrytki", name: "Открытки" },
        { id: "kontur", name: "Контурные" },
        { id: "raskraski", name: "Раскраски" },
        { id: "samorospis", name: "Самороспись" }
      ],
      products: [
        // --- Роспись (названия и цены уточняет Катя) ---
        { id: "ny-rospis-1", sub: "rospis", title: "Роспись №1", unit: "за штуку", noMin: true, noDesign: true,
          desc: "Ручная роспись.",
          img: "img/ny/rospis-2.jpg",
          shapes: [{ name: "Пряник", sizes: [{ s: "стандарт", p: null }] }],
          giftBoxPrice: 50 },
        { id: "ny-rospis-2", sub: "rospis", title: "Роспись №2", unit: "за штуку", noMin: true, noDesign: true,
          desc: "Ручная роспись.",
          img: "img/ny/rospis-3.jpg",
          shapes: [{ name: "Пряник", sizes: [{ s: "стандарт", p: null }] }],
          giftBoxPrice: 50 },
        { id: "ny-rospis-3", sub: "rospis", title: "Роспись №3", unit: "за штуку", noMin: true, noDesign: true,
          desc: "Ручная роспись.",
          img: "img/ny/rospis-1.jpg",
          shapes: [{ name: "Пряник", sizes: [{ s: "стандарт", p: null }] }],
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
        { id: "ny-nabory-1", sub: "nabory", title: "Новогодний набор №1", unit: "за набор", noMin: true, noOptions: true, noDesign: true,
          desc: "Подарочный набор. Цветовую гамму можно выбрать под ваш вкус.",
          notePlaceholder: "желаемая цветовая гамма, надпись или свой вариант…",
          img: "img/ny/nabory-1.jpg",
          shapes: [{ name: "Набор", sizes: [{ s: "в подарочной коробке", p: null }] }] },
        { id: "ny-nabory-2", sub: "nabory", title: "Новогодний набор №2", unit: "за набор", noMin: true, noOptions: true, noDesign: true,
          desc: "Подарочный набор. Цветовую гамму можно выбрать под ваш вкус.",
          notePlaceholder: "желаемая цветовая гамма, надпись или свой вариант…",
          img: "img/ny/nabory-2.jpg",
          shapes: [{ name: "Набор", sizes: [{ s: "в подарочной коробке", p: null }] }] },
        { id: "ny-nabory-3", sub: "nabory", title: "Новогодний набор №3", unit: "за набор", noMin: true, noOptions: true, noDesign: true,
          desc: "Подарочный набор. Цветовую гамму можно выбрать под ваш вкус.",
          notePlaceholder: "желаемая цветовая гамма, надпись или свой вариант…",
          img: "img/ny/nabory-3.jpg",
          shapes: [{ name: "Набор", sizes: [{ s: "в подарочной коробке", p: null }] }] },

        // --- Открытки ---
        { id: "ny-otkrytki-1", sub: "otkrytki", title: "Пряник-открытка №1", unit: "за штуку", noMin: true, designMode: "illustration",
          desc: "Большой выбор иллюстраций, подборку картинок пришлю в чате.",
          img: "img/ny/otkrytki-1.jpg",
          shapes: [{ name: "Открытка", sizes: [{ s: "стандарт", p: null }] }],
          giftBoxPrice: 50 },
        { id: "ny-otkrytki-2", sub: "otkrytki", title: "Пряник-открытка №2", unit: "за штуку", noMin: true, designMode: "illustration",
          desc: "Большой выбор иллюстраций, подборку картинок пришлю в чате.",
          img: "img/ny/otkrytki-2.jpg",
          shapes: [{ name: "Открытка", sizes: [{ s: "стандарт", p: null }] }],
          giftBoxPrice: 50 },
        { id: "ny-otkrytki-3", sub: "otkrytki", title: "Пряник-открытка №3", unit: "за штуку", noMin: true, designMode: "illustration",
          desc: "Большой выбор иллюстраций, подборку картинок пришлю в чате.",
          img: "img/ny/otkrytki-3.jpg",
          shapes: [{ name: "Открытка", sizes: [{ s: "стандарт", p: null }] }],
          giftBoxPrice: 50 },

        // --- Контурные ---
        { id: "ny-kontur-1", sub: "kontur", title: "Контурные пряники №1", unit: "за штуку", noDesign: true,
          desc: "Ёлочка, шарик, человечек и другие формы. В форме укажите, каких сколько нужно.",
          notePlaceholder: "какие фигурки и сколько штук (например: 5 ёлочек, 5 шариков)…",
          img: "img/ny/kontur-1.jpg",
          shapes: [{ name: "Размер", sizes: [{ s: "Мини", p: null }, { s: "Маленький", p: null }, { s: "Большой", p: null }] }],
          giftBoxPrice: 50 },
        { id: "ny-kontur-2", sub: "kontur", title: "Контурные пряники №2", unit: "за штуку", noDesign: true,
          desc: "Ёлочка, шарик, человечек и другие формы. В форме укажите, каких сколько нужно.",
          notePlaceholder: "какие фигурки и сколько штук (например: 5 ёлочек, 5 шариков)…",
          img: "img/ny/kontur-2.jpg",
          shapes: [{ name: "Размер", sizes: [{ s: "Мини", p: null }, { s: "Маленький", p: null }, { s: "Большой", p: null }] }],
          giftBoxPrice: 50 },
        { id: "ny-kontur-3", sub: "kontur", title: "Контурные пряники №3", unit: "за штуку", noDesign: true,
          desc: "Ёлочка, шарик, человечек и другие формы. В форме укажите, каких сколько нужно.",
          notePlaceholder: "какие фигурки и сколько штук (например: 5 ёлочек, 5 шариков)…",
          img: "img/ny/kontur-3.jpg",
          shapes: [{ name: "Размер", sizes: [{ s: "Мини", p: null }, { s: "Маленький", p: null }, { s: "Большой", p: null }] }],
          giftBoxPrice: 50 },

        // --- Раскраски ---
        { id: "ny-raskraski-1", sub: "raskraski", title: "Пряник-раскраска №1", unit: "за штуку", noMin: true, designMode: "illustration",
          desc: "Пряник с контуром, палитра пищевых красок и кисточка.",
          img: "img/ny/raskraski-1.jpg",
          shapes: [{ name: "Раскраска", sizes: [{ s: "8,5×10,5 см", p: 250 }] }],
          noOptions: true },
        { id: "ny-raskraski-2", sub: "raskraski", title: "Пряник-раскраска №2", unit: "за штуку", noMin: true, designMode: "illustration",
          desc: "Пряник с контуром, палитра пищевых красок и кисточка.",
          img: "img/ny/raskraski-2.jpg",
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
    title: "Привет, я Екатерина",
    text: "Мастерская «Королевский Пряник» работает в Майкопе более 10 лет. Делаю пряники под заказ, от одной штуки до тысячи, и каждый аккуратно. Люблю, когда пряник получается именно таким, как вы задумали."
  }
};
