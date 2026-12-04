import { surroundingsVisits } from './kyiv-surroundings';
import type { PlaceLocale } from './places';

type VisitDetails = {
  address: string;
  website: string;
  text: Record<PlaceLocale, [manager: string | null, arrival: string, tickets: string]>;
};

export const visitLabels = {
  uk: ['Основна інформація', 'Адреса', 'Установа', 'Як дістатися', 'Квитки та години', 'План відвідування'],
  ru: ['Основная информация', 'Адрес', 'Учреждение', 'Как добраться', 'Билеты и часы', 'План посещения'],
  en: ['Visitor information', 'Address', 'Operator', 'Getting there', 'Tickets and hours', 'Plan your visit'],
  zh: ['基础信息', '地址', '管理主体', '交通方式', '门票与开放时间', '查看参观安排'],
} as const;

export const visitDetails: Record<string, VisitDetails | undefined> = {
  ...surroundingsVisits,
  'podil-st-elijah-church': {
    address: '2 Pochaynynska St., Kyiv',
    website: 'https://knmc.kyivcity.gov.ua/illinska-tserkva/',
    text: {
      zh: [null, '从邮政广场地铁站沿河岸向北走到波恰伊宁斯卡街口。', '从公共人行道看外观免费，入内按现场安排。'],
      en: [null, 'Walk north from Poshtova Ploshcha metro along the waterfront to Pochaynynska Street.', 'Viewing from the public pavement is free. Follow on-site directions for entry.'],
      uk: [null, 'Від метро «Поштова площа» йдіть на північ набережною до Почайнинської.', 'Огляд із тротуару безкоштовний. Вхід — за правилами на місці.'],
      ru: [null, 'От метро «Почтовая площадь» идите на север по набережной до Почайнинской.', 'Осмотр с тротуара бесплатный. Вход — по правилам на месте.'],
    },
  },
  'podil-old-contract-house': {
    address: '4 Pokrovska St., Kyiv',
    website: 'https://guide.kyivcity.gov.ua/en/places/staryy-kontraktovyy-budynok',
    text: {
      zh: ['波迪尔第 100 中学', '从契约广场地铁站步行到波克罗夫斯卡街 4 号。', '从公共人行道看外观免费。'],
      en: ['Podil Lyceum No. 100', 'Walk from Kontraktova Ploshcha metro to 4 Pokrovska Street.', 'Viewing the façade from the public pavement is free.'],
      uk: ['Ліцей № 100 «Поділ»', 'Від метро «Контрактова площа» пройдіть до Покровської, 4.', 'Огляд фасаду з громадського тротуару безкоштовний.'],
      ru: ['Лицей № 100 «Подол»', 'От метро «Контрактовая площадь» пройдите на Покровскую, 4.', 'Осмотр фасада с общественного тротуара бесплатный.'],
    },
  },
  'mohyla-old-academic-building': {
    address: '2 Hryhoriia Skovorody St., Kyiv',
    website: 'https://vm.ukma.edu.ua/en/architecture/old-academy-building/',
    text: {
      zh: ['基辅莫希拉学院国立大学', '从契约广场地铁站步行至斯科沃罗达街 2 号。', '进校参观按大学现场安排。虚拟博物馆可在线浏览。'],
      en: ['National University of Kyiv-Mohyla Academy', 'Walk from Kontraktova Ploshcha metro to 2 Skovorody Street.', 'Campus access follows university instructions. The virtual museum is available online.'],
      uk: ['Національний університет «Києво-Могилянська академія»', 'Від метро «Контрактова площа» пройдіть до вул. Сковороди, 2.', 'Доступ до кампусу — за правилами університету. Віртуальний музей доступний онлайн.'],
      ru: ['Национальный университет «Киево-Могилянская академия»', 'От метро «Контрактовая площадь» пройдите на улицу Сковороды, 2.', 'Вход в кампус — по правилам университета. Виртуальный музей доступен онлайн.'],
    },
  },
  'podil-contract-house': {
    address: '1 Mezhyhirska St., Kyiv',
    website: 'https://app.visit.kyiv.ua/en/locations/the-contract-house/',
    text: {
      zh: [null, '从契约广场地铁站步行至梅日希尔斯卡街 1 号。', '从公共广场看外观免费。'],
      en: [null, 'Walk from Kontraktova Ploshcha metro to 1 Mezhyhirska Street.', 'Viewing the façade from the public square is free.'],
      uk: [null, 'Від метро «Контрактова площа» пройдіть до Межигірської, 1.', 'Огляд фасаду з громадської площі безкоштовний.'],
      ru: [null, 'От метро «Контрактовая площадь» пройдите до Межигорской, 1.', 'Осмотр фасада с общественной площади бесплатный.'],
    },
  },
  'samson-fountain': {
    address: '1 Kontraktova Square, Kyiv',
    website: 'https://visitkyiv.com/sights-and-landmarks/samson-fountain/',
    text: {
      zh: [null, '从契约广场地铁站步行至广场上的圆亭。', '位于露天公共广场，外观免费。'],
      en: [null, 'Walk from Kontraktova Ploshcha metro to the rotunda on the square.', 'The fountain is outdoors on a public square and free to view.'],
      uk: [null, 'Від метро «Контрактова площа» йдіть до ротонди на площі.', 'Фонтан просто неба на громадській площі, огляд вільний.'],
      ru: [null, 'От метро «Контрактовая площадь» пройдите к ротонде на площади.', 'Фонтан под открытым небом на общественной площади, осмотр бесплатный.'],
    },
  },
  'st-nicholas-dobryi-bell-tower': {
    address: '6 Pokrovska St., Kyiv',
    website: 'https://app.visit.kyiv.ua/en/locations/bell-tower-of-the-church-of-st-nicholas-dobryi/',
    text: {
      zh: ['圣尼古拉希腊礼天主教堂区', '从契约广场地铁站步行至波克罗夫斯卡街 6 号。', '从公共人行道看外观免费。礼拜期间请保持安静。'],
      en: ['Greek Catholic parish of St Nicholas', 'Walk from Kontraktova Ploshcha metro to 6 Pokrovska Street.', 'Viewing from the pavement is free. Keep voices low during worship.'],
      uk: ['Греко-католицька парафія святого Миколая', 'Від метро «Контрактова площа» ідіть до Покровської, 6.', 'Огляд із тротуару безкоштовний. Під час богослужіння зберігайте тишу.'],
      ru: ['Грекокатолический приход Святого Николая', 'От метро «Контрактовая площадь» идите на Покровскую, 6.', 'Осмотр с тротуара бесплатный. Во время службы соблюдайте тишину.'],
    },
  },
  'st-nicholas-on-water': {
    address: '8A Naberezhno-Khreshchatytska St., Kyiv',
    website: 'https://travels.in.ua/en-us/object/1194/nicholas-the-wonderworker-church-church-on-the-water',
    text: {
      zh: [null, '从邮政广场地铁站步行至河运码头，再沿河岸向北。', '从公共堤岸看外观免费。入内按教堂现场安排。'],
      en: [null, 'Walk from Poshtova Ploshcha metro to the river terminal, then north along the embankment.', 'The exterior is free to view from the embankment. Follow the church’s directions for entry.'],
      uk: [null, 'Від метро «Поштова площа» дійдіть до річкового вокзалу, потім ідіть на північ набережною.', 'Огляд із набережної вільний. Вхід — за правилами церкви.'],
      ru: [null, 'От метро «Почтовая площадь» дойдите до речного вокзала, затем идите на север по набережной.', 'Осмотр с набережной бесплатный. Вход — по правилам церкви.'],
    },
  },
  'podil-intercession-church': {
    address: '7 Pokrovska St., Kyiv',
    website: 'https://guide.kyivcity.gov.ua/en/places/pokrovska-tserkva',
    text: {
      zh: [null, '从契约广场地铁站步行至波克罗夫斯卡街 7 号。', '街上看外观免费。入内参观按教堂现场安排。'],
      en: [null, 'Walk from Kontraktova Ploshcha metro to 7 Pokrovska Street.', 'The street view is free. Follow the church’s directions for entry.'],
      uk: [null, 'Від метро «Контрактова площа» пройдіть до Покровської, 7.', 'Огляд із вулиці вільний. Вхід — за правилами церкви.'],
      ru: [null, 'От метро «Контрактовая площадь» пройдите на Покровскую, 7.', 'Осмотр с улицы бесплатный. Вход — по правилам церкви.'],
    },
  },
  'hetmanship-museum': {
    address: '16B Spaska St., Kyiv',
    website: 'https://kyivcity.gov.ua/kultura_sport__dozvillia/muzei/muzei_hetmanstva/',
    text: {
      zh: ['盖特曼博物馆', '从契约广场地铁站沿斯帕斯卡街步行至 16B 号。', '10:00–17:00，周五闭馆。票价和导览可致电 +380 44 425 55 49。'],
      en: ['Hetmanship Museum', 'Follow Spaska Street from Kontraktova Ploshcha metro to No. 16B.', '10:00–17:00, closed Fridays. Call +380 44 425 55 49 for ticket prices and tours.'],
      uk: ['Музей гетьманства', 'Від метро «Контрактова площа» йдіть Спаською до 16Б.', '10:00–17:00, п’ятниця — вихідний. Квитки й екскурсії: +380 44 425 55 49.'],
      ru: ['Музей гетманства', 'От метро «Контрактовая площадь» идите по Спасской до дома 16Б.', '10:00–17:00, пятница — выходной. Билеты и экскурсии: +380 44 425 55 49.'],
    },
  },
  'bulgakov-museum': {
    address: '13A Andriivskyi Descent, Kyiv',
    website: 'https://kyivhistorymuseum.org.ua/en/branch/literary-and-memorial-museum-of-m-bulgakov/',
    text: {
      zh: ['基辅城市历史博物馆', '从圣安德烈教堂沿安德烈坡道下行至 13A 号。', '周三至周日 12:00–18:00，售票至 17:15。票价可致电馆方 +380 44 425 31 88。'],
      en: ['Museum of Kyiv History', 'Walk downhill from St Andrew’s Church to 13A Andriivskyi Descent.', 'Wednesday–Sunday 12:00–18:00. Ticket office closes at 17:15. Call +380 44 425 31 88 for admission prices.'],
      uk: ['Музей історії міста Києва', 'Від Андріївської церкви спускайтеся узвозом до 13А.', 'Середа–неділя 12:00–18:00, каса до 17:15. Вартість квитків: +380 44 425 31 88.'],
      ru: ['Музей истории города Киева', 'От Андреевской церкви спускайтесь по улице до дома 13А.', 'Среда–воскресенье 12:00–18:00, касса до 17:15. Цены на билеты: +380 44 425 31 88.'],
    },
  },
  'pyrohoshcha-church': {
    address: '1 Kontraktova Square, Kyiv',
    website: 'https://app.visit.kyiv.ua/en/locations/church-of-the-dormition-of-the-virgin-pyrohoshcha/',
    text: {
      zh: [null, '从契约广场地铁站走到广场西北侧。', '从广场看外观无需门票。入内按教堂现场安排。'],
      en: [null, 'Walk from Kontraktova Ploshcha metro to the northwest side of the square.', 'The exterior is free to view from the square. Follow the church’s directions for entry.'],
      uk: [null, 'Від метро «Контрактова площа» йдіть до північно-західного боку площі.', 'Огляд фасаду з площі вільний. Вхід — за правилами церкви.'],
      ru: [null, 'От метро «Контрактовая площадь» идите к северо-западной стороне площади.', 'Фасад можно посмотреть с площади бесплатно. Вход — по правилам церкви.'],
    },
  },
  'pharmacy-museum': {
    address: '7 Prytysko-Mykilska St., Kyiv',
    website: 'https://apteka-museum.com/contact/',
    text: {
      zh: ['基辅市属药房博物馆', '从契约广场地铁站步行至普里蒂斯科-米基尔斯卡街 7 号。', '周一至周五 10:00–18:00，周末 10:30–19:00。导览安排可致电 +380 44 425 24 37。'],
      en: ['Kyiv municipal Pharmacy Museum', 'Walk from Kontraktova Ploshcha metro station to 7 Prytysko-Mykilska Street.', 'Weekdays 10:00–18:00, weekends 10:30–19:00. Call +380 44 425 24 37 for tours.'],
      uk: ['Комунальний заклад «Аптека-музей»', 'Від метро «Контрактова площа» йдіть до вул. Притисько-Микільської, 7.', 'Будні 10:00–18:00, вихідні 10:30–19:00. Екскурсії: +380 44 425 24 37.'],
      ru: ['Киевское муниципальное учреждение «Аптека-музей»', 'От метро «Контрактовая площадь» пройдите до Притисско-Никольской, 7.', 'Будни 10:00–18:00, выходные 10:30–19:00. Экскурсии: +380 44 425 24 37.'],
    },
  },
  'national-history-museum': {
    address: '2 Volodymyrska St., Kyiv',
    website: 'https://nmiu.org/en/planvisit',
    text: {
      uk: ['Національний музей історії України', 'Від Михайлівської площі йдіть до вул. Володимирської, 2.', 'Перед поїздкою звірте статус відкриття й умови продажу квитків у музею.'],
      ru: ['Национальный музей истории Украины', 'От Михайловской площади идите к дому 2 по Владимирской улице.', 'Перед поездкой проверьте у музея, открыт ли главный корпус и как купить билет.'],
      en: ['National Museum of the History of Ukraine', 'Walk from Mykhailivska Square to 2 Volodymyrska Street.', 'Check the museum’s current opening status and ticket arrangements before setting out.'],
      zh: ['乌克兰国家历史博物馆', '从圣米迦勒广场步行至弗拉基米尔街 2 号。', '出发前查看馆方公布的主馆开放状态与售票安排。'],
    },
  },
  'poshtova-square': {
    address: '2 Naberezhne Highway, Kyiv',
    website: 'https://guide.kyivcity.gov.ua/en/places/poshtova-ploshcha',
    text: {
      uk: [null, 'Метро «Поштова площа» або пішки вулицею Петра Сагайдачного від Контрактової площі.', 'Відкрита міська площа, вхід вільний.'],
      ru: [null, 'Метро «Почтовая площадь» или пешком по улице Петра Сагайдачного от Контрактовой площади.', 'Открытая городская площадь, вход свободный.'],
      en: [null, 'Take the metro to Poshtova Ploshcha or walk along Petro Sahaidachnyi Street from Kontraktova Square.', 'The outdoor public square is free to enter.'],
      zh: [null, '乘地铁在邮政广场站下车，或从契约广场沿彼得罗·萨海达奇内街步行。', '露天公共广场，免费进入。'],
    },
  },
  'landscape-alley': {
    address: '2 Volodymyrska St., Kyiv',
    website: 'https://visitkyiv.com/activities-and-leisure/landscape-alley/',
    text: {
      uk: [null, 'Від Михайлівської площі йдіть до початку Володимирської вулиці.', 'Вхід на алею вільний.'],
      ru: [null, 'От Михайловской площади идите к началу Владимирской улицы.', 'Вход на аллею свободный.'],
      en: [null, 'Walk from Mykhailivska Square to the north end of Volodymyrska Street.', 'The outdoor path is free to enter.'],
      zh: [null, '从圣米迦勒广场步行到弗拉基米尔街北端。', '露天步道免费进入。'],
    },
  },
  'one-street-museum': {
    address: '2B Andriivskyi Descent, Kyiv',
    website: 'https://onestreet.kiev.ua/',
    text: {
      uk: ['Музей однієї вулиці', 'Від метро «Контрактова площа» йдіть до нижньої частини Андріївського узвозу.', 'Звірте години роботи перед поїздкою. Для квитка візьміть готівку.'],
      ru: ['Музей одной улицы', 'От метро «Контрактовая площадь» идите к нижней части Андреевского спуска.', 'Посмотрите часы работы перед поездкой. Для билета возьмите наличные.'],
      en: ['One Street Museum', 'From Kontraktova Ploshcha metro station, walk to the lower end of Andriivskyi Descent.', 'Check opening hours before heading over and bring cash for the ticket.'],
      zh: ['一条街博物馆', '从契约广场地铁站步行到安德烈坡道下段。', '出发前查看开放时间，购票请带现金。'],
    },
  },
  'national-philharmonic': {
    address: '2 Volodymyrskyi Descent, Kyiv',
    website: 'https://philarmonia.com.ua/en/contact-information-3/',
    text: {
      uk: ['Національна філармонія України', 'Ідіть Хрещатиком від Майдану до Європейської площі.', 'Виберіть концерт в афіші. Каса працює щодня 12:00–19:30, перерва 15:00–15:30.'],
      ru: ['Национальная филармония Украины', 'Идите по Крещатику от Майдана к Европейской площади.', 'Выберите концерт в афише. Касса открыта ежедневно 12:00–19:30, перерыв 15:00–15:30.'],
      en: ['National Philharmonic of Ukraine', 'Follow Khreshchatyk from Independence Square to European Square.', 'Choose a concert from the programme. The box office opens daily 12:00–19:30, with a break from 15:00 to 15:30.'],
      zh: ['乌克兰国家爱乐乐团', '从独立广场沿赫雷夏蒂克大街步行到欧洲广场。', '先在演出日历选场次。售票处每天 12:00–19:30 开放，15:00–15:30 休息。'],
    },
  },
  'kyiv-puppet-theatre': {
    address: '1A Hrushevskoho St., Kyiv',
    website: 'https://guide.kyivcity.gov.ua/en/places/teatralno-vydovyshchnyy-zaklad-kultury-kyyivskyy-akademichnyy-teatr-lyalok',
    text: {
      uk: ['Київський академічний театр ляльок', 'Від Європейської площі йдіть до входу в Хрещатий парк з боку вул. Грушевського.', 'Для відвідування вистави виберіть сеанс в афіші театру.'],
      ru: ['Киевский академический театр кукол', 'От Европейской площади идите к входу в Крещатый парк со стороны улицы Грушевского.', 'Для посещения спектакля выберите сеанс в афише театра.'],
      en: ['Kyiv Academic Puppet Theatre', 'From European Square, walk to the Khreshchatyi Park entrance off Hrushevskoho Street.', 'Choose a performance from the theatre programme.'],
      zh: ['基辅学术木偶剧院', '从欧洲广场走向赫鲁舍夫斯基街一侧的赫雷夏蒂公园入口。', '看木偶戏请按剧院演出日历选择场次。'],
    },
  },
  'national-opera': {
    address: '50 Volodymyrska St., Kyiv',
    website: 'https://www.opera.com.ua/node/2',
    text: {
      uk: ['Національна опера України імені Тараса Шевченка', 'Від Золотих воріт пройдіть Володимирською вулицею до будинку № 50.', 'Виберіть виставу в афіші й купіть квиток онлайн або в касі біля входу № 9.'],
      ru: ['Национальная опера Украины имени Тараса Шевченко', 'От Золотых ворот пройдите по Владимирской улице до дома № 50.', 'Выберите спектакль в афише и купите билет онлайн или в кассе у входа № 9.'],
      en: ['Taras Shevchenko National Opera of Ukraine', 'From the Golden Gate, follow Volodymyrska Street to number 50.', 'Choose a performance from the programme and buy tickets online or at the box office by entrance 9.'],
      zh: ['乌克兰塔拉斯·舍甫琴科国家歌剧院', '从金门沿弗拉基米尔街步行到 50 号。', '先在演出日历选定场次，再在线购票或到 9 号入口旁的售票处买票。'],
    },
  },
  'khanenko-museum': {
    address: '15–17 Tereshchenkivska St., Kyiv',
    website: 'https://khanenko.museum/en/visit-the-museum/',
    text: {
      uk: ['Національний музей мистецтв імені Богдана та Варвари Ханенків', 'Від парку Шевченка вийдіть на Терещенківську вулицю до будинків № 15–17.', 'Музей працює із середи до неділі. Виберіть актуальну виставку або подію й перегляньте ціну квитка на сайті музею.'],
      ru: ['Национальный музей искусств имени Богдана и Варвары Ханенко', 'От парка Шевченко выйдите на Терещенковскую улицу к домам № 15–17.', 'Музей открыт со среды по воскресенье. Выберите действующую выставку или мероприятие и проверьте цену билета на сайте музея.'],
      en: ['Bohdan and Varvara Khanenko National Museum of Arts', 'From Shevchenko Park, walk to 15–17 Tereshchenkivska Street.', 'The museum opens Wednesday through Sunday. Pick a current exhibition or event and check its ticket price on the museum website.'],
      zh: ['博赫丹与瓦尔瓦拉·哈年科国家艺术博物馆', '从舍甫琴科公园走到捷列先科夫斯卡街 15–17 号。', '博物馆周三至周日开放。到馆前先选好当期展览或活动，再在馆方网站查看对应票价。'],
    },
  },
};
