import type { PlaceLocale } from './places';
import { cityGuides } from './kyiv-surroundings';
import data from './expanded-nearby-visitor-data.json';

type Localized = Record<PlaceLocale, string>;
type VisitKind = 'outdoor' | 'venue' | 'worship' | 'exterior' | 'market' | 'restricted';
type Area = 'podil' | 'upper' | 'pechersk' | 'centre' | 'river' | 'north' | 'east' | 'west';
type VisitorEntry = {
  kind: VisitKind;
  area: Area;
  addresses: Record<Exclude<PlaceLocale, 'en'>, string>;
  text: Record<PlaceLocale, { highlight: string; tip: string }>;
};

const cityVisitors = Object.fromEntries(cityGuides.map(place => [
  place.slug,
  {
    kind: place.kind as VisitKind,
    area: place.area as Area,
    addresses: { zh: place.address, uk: place.address, ru: place.address },
    text: Object.fromEntries(Object.entries(place.text).map(([locale, content]) => [
      locale, { highlight: content.history, tip: content.focus },
    ])) as VisitorEntry['text'],
  },
]));

export const expandedVisitors: Record<string, VisitorEntry | undefined> = { ...(data as Record<string, VisitorEntry>), ...cityVisitors };

export const visitorSections = {
  zh: { intro: '探索', suggestion: '游览建议', feature: '景区特色', merit: '值得细看的地方', finalMap: '交通指南与地图', kind: '景点类型', venueLink: '查看开放与票务', reviewLink: '查看评分与游客评价', faqAccess: '到场后先从哪里开始？', faqTip: '怎样把这一站排进当天行程？' },
  en: { intro: 'Explore', suggestion: 'Plan your visit', feature: 'Highlights', merit: 'What to look for', finalMap: 'Getting there and map', kind: 'Type of attraction', venueLink: 'Check hours and tickets', reviewLink: 'See ratings and visitor reviews', faqAccess: 'Where do I start on arrival?', faqTip: 'How should I fit this stop into my day?' },
  uk: { intro: 'Знайомство', suggestion: 'Як спланувати візит', feature: 'Особливості місця', merit: 'На що звернути увагу', finalMap: 'Як дістатися й карта', kind: 'Тип пам’ятки', venueLink: 'Години роботи та квитки', reviewLink: 'Оцінки й відгуки відвідувачів', faqAccess: 'З чого почати на місці?', faqTip: 'Як включити цю зупинку до маршруту дня?' },
  ru: { intro: 'Знакомство с местом', suggestion: 'Как спланировать визит', feature: 'Особенности места', merit: 'На что обратить внимание', finalMap: 'Как добраться и карта', kind: 'Тип достопримечательности', venueLink: 'Режим работы и билеты', reviewLink: 'Оценки и отзывы посетителей', faqAccess: 'С чего начать на месте?', faqTip: 'Как включить эту остановку в маршрут дня?' },
} as const;

export const attractionKinds: Record<VisitKind, Localized> = {
  outdoor: { zh: '露天公共景点', en: 'Outdoor public attraction', uk: 'Відкрита громадська пам’ятка', ru: 'Открытая общественная достопримечательность' },
  venue: { zh: '独立参观场馆', en: 'Visitor venue', uk: 'Заклад для відвідувачів', ru: 'Учреждение для посетителей' },
  worship: { zh: '宗教建筑或修道院', en: 'Place of worship or monastery', uk: 'Храм або монастир', ru: 'Храм или монастырь' },
  exterior: { zh: '历史建筑，街边观赏', en: 'Historic building, exterior stop', uk: 'Історична будівля, огляд з вулиці', ru: 'Историческое здание, осмотр с улицы' },
  restricted: { zh: '政府区历史建筑', en: 'Historic building in the government quarter', uk: 'Історична будівля в урядовому кварталі', ru: 'Историческое здание в правительственном квартале' },
  market: { zh: '历史市场', en: 'Historic market', uk: 'Історичний ринок', ru: 'Исторический рынок' },
};

export const lodgingAreas: Record<Area, Localized> = {
  podil: { zh: '住契约广场附近，方便把市场、博物馆和波迪尔老街排在同一天。想把第聂伯河岸放在早上，可选近邮政广场地铁站的住宿。', en: 'Stay near Kontraktova Square to group the market, museums and old Podil on one day. For an early Dnipro walk, look near Poshtova Ploshcha metro.', uk: 'Житло біля Контрактової площі зручне для ринку, музеїв і старих вулиць Подолу в один день. Для ранньої прогулянки над Дніпром обирайте район метро «Поштова площа».', ru: 'Жильё у Контрактовой площади удобно для рынка, музеев и старых улиц Подола в один день. Для ранней прогулки у Днепра выбирайте район метро «Почтовая площадь».' },
  upper: { zh: '住圣索菲亚广场一带，可以先逛上城区，再沿安德烈坡道下去。带大件行李时，选靠近有车行出入口的住宿。', en: 'Stay near Sophia Square to explore the upper town before descending Andriivskyi Descent. With large luggage, choose accommodation with street vehicle access.', uk: 'Зупиніться біля Софійської площі, щоб спочатку оглянути Верхнє місто, а потім спуститися узвозом. З валізами шукайте житло з автомобільним під’їздом.', ru: 'Остановитесь у Софийской площади, чтобы сначала осмотреть Верхний город, а затем спуститься по спуску. С чемоданами ищите жильё с автомобильным подъездом.' },
  pechersk: { zh: '住兵工厂站附近，方便把纪念公园、修道院和艺术场馆安排在一条线上。若两天主要往返植物园或要塞，可比较佩切尔斯卡站周边。', en: 'Stay near Arsenalna for the memorial park, Lavra and art venues on one route. Compare options around Pecherska if the botanical garden or fortress is a major part of the stay.', uk: 'Житло біля «Арсенальної» зручне для меморіального парку, лаври й мистецьких закладів. Якщо основні цілі — ботсад або фортеця, порівняйте варіанти біля «Печерської».', ru: 'Жильё у «Арсенальной» удобно для мемориального парка, лавры и художественных площадок. Если главные цели — ботсад или крепость, сравните варианты у «Печерской».' },
  centre: { zh: '住剧院站或赫雷夏蒂克大街附近，白天可串联展馆和步行街，晚间从地铁站步行回住处。参观政府区建筑时优先选临开放主街的住处。', en: 'Stay near Teatralna or Khreshchatyk to combine galleries and pedestrian streets by day and walk back from the metro. For government-quarter exteriors, look for access from an open main street.', uk: 'Зупиніться біля «Театральної» або Хрещатика для виставок і пішохідних вулиць. Для огляду урядового кварталу обирайте житло з виходом на відкриту головну вулицю.', ru: 'Остановитесь у «Театральной» или Крещатика для выставок и пешеходных улиц. Для осмотра правительственного квартала выбирайте жильё с выходом на открытую главную улицу.' },
  north: { zh: '想在清晨走奥博隆河岸，可选奥博隆地铁站附近的住宿。兼顾老城时，可住同线的契约广场。', en: 'Stay near Obolon metro for an early river walk or near Kontraktova Square on the same line if you are also exploring the old town.', uk: 'Для ранньої прогулянки набережною зупиніться біля метро «Оболонь», а для поєднання з Подолом — біля «Контрактової площі» на тій самій лінії.', ru: 'Для ранней прогулки по набережной живите у метро «Оболонь», а для совмещения с Подолом — у «Контрактовой площади» на той же линии.' },
  east: { zh: '可住红线上的市中心地铁站附近，早上搭地铁到切尔尼希夫斯卡，散步后从利索瓦站返回。', en: 'Stay near a central station on the red metro line, ride to Chernihivska in the morning, and return from Lisova after the walk.', uk: 'Зупиніться біля станції червоної лінії в центрі. Вранці їдьте до «Чернігівської», а після прогулянки повертайтеся з «Лісової».', ru: 'Остановитесь у станции красной линии в центре. Утром езжайте до «Черниговской», а после прогулки возвращайтесь с «Лесной».' },
  west: { zh: '从绿线市中心站直达多罗霍日奇，住宿可选金门站步行范围内。', en: 'A stay within walking distance of Zoloti Vorota gives direct green-line access to Dorohozhychi.', uk: 'Житло біля «Золотих воріт» дає змогу доїхати до «Дорогожичів» зеленою лінією без пересадки.', ru: 'Жильё у «Золотых ворот» позволяет доехать до «Дорогожичей» по зелёной линии без пересадки.' },
  river: { zh: '把水上公园安排成地铁往返的半日游。住在同一条地铁线的市中心，散步后可直接搭车回去，再安排街区晚餐。', en: 'Make Hydropark a half-day metro outing. Stay in the centre on the same metro line so you can return directly after the waterfront walk.', uk: 'Заплануйте гідропарк як поїздку на пів дня на метро. Житло в центрі на цій самій лінії дає змогу повернутися без пересадки.', ru: 'Запланируйте гидропарк как поездку на полдня на метро. Жильё в центре на той же линии позволит вернуться без пересадок.' },
};

const exteriorPrice = { zh: '公共人行道上的外观参观免费。', en: 'Exterior viewing from the public pavement is free.', uk: 'Огляд зовні з громадського тротуару безкоштовний.', ru: 'Осмотр с общественного тротуара бесплатный.' };
const venuePrice = { zh: '按所选展览、活动或导览购票，票价和适用优惠见场馆安排。', en: 'Choose a ticket for the exhibition, event or tour; the venue lists its admission and concessions.', uk: 'Обирайте квиток на виставку, подію або екскурсію. Ціни й пільги публікує заклад.', ru: 'Выбирайте билет на выставку, событие или экскурсию. Цены и льготы публикует площадка.' };
export const accessByKind: Record<VisitKind, { hours: Localized; price: Localized }> = {
  outdoor: {
    hours: { zh: '按露天线路安排，白天更适合识别地标、台阶和岸线。沿线独立场馆按自己的时段开放。', en: 'Plan this as an outdoor stop in daylight, when landmarks, steps and the waterfront are easiest to see. Nearby venues keep their own hours.', uk: 'Плануйте відкриту зупинку у світлу пору, коли краще видно орієнтири, сходи й берег. Сусідні заклади мають власний графік.', ru: 'Планируйте открытую остановку засветло, когда хорошо видны ориентиры, ступени и берег. Соседние заведения работают по своему графику.' },
    price: { zh: '公共步道或广场免费步行，沿线独立场馆另按各自票务安排。', en: 'The public paths or square are free to use. Separate venues have their own admission.', uk: 'Громадські доріжки або площа безкоштовні. Окремі заклади мають власні квитки.', ru: 'Общественные дорожки или площадь бесплатны. У отдельных заведений свои билеты.' },
  },
  exterior: {
    hours: { zh: '将街边外观排在白天，校内或堂区空间按入口安排。', en: 'Visit the street exterior in daylight. Campus or parish access follows the entrance arrangements.', uk: 'Оглядайте фасад з вулиці у світлу пору. Доступ до кампусу чи парафії визначають правила при вході.', ru: 'Осматривайте фасад с улицы засветло. Доступ в кампус или приход определяется правилами у входа.' },
    price: exteriorPrice,
  },
  restricted: {
    hours: { zh: '按街区当天开放的公共路段安排白天外观停留。', en: 'Plan a daylight exterior stop on public streets open that day.', uk: 'Заплануйте огляд зовні у світлу пору з відкритих на цей день вулиць.', ru: 'Запланируйте дневной осмотр с открытых в этот день улиц.' },
    price: exteriorPrice,
  },
  worship: {
    hours: { zh: '按堂区礼拜与院门开放安排入内，街边外观适合排在白天。', en: 'Follow service times and the gate notice for entry. Plan the street exterior in daylight.', uk: 'Для входу орієнтуйтеся на розклад служб та оголошення біля брами. Фасад оглядайте вдень.', ru: 'Для входа ориентируйтесь на расписание служб и объявление у ворот. Фасад осматривайте днём.' },
    price: exteriorPrice,
  },
  market: {
    hours: { zh: '购物按市场当天营业安排，外观可排入白天的街区路线。', en: 'Use the market’s daily trading notice for shopping. The exterior fits a daytime walk.', uk: 'Для покупок звірте оголошення ринку. Фасад включіть у денну прогулянку.', ru: 'Для покупок сверяйтесь с объявлением рынка. Осмотр фасада включите в дневную прогулку.' },
    price: { zh: '外观观赏免费，购物按摊位标价。', en: 'The exterior is free to see. Pay individual stall prices for purchases.', uk: 'Огляд фасаду безкоштовний. Покупки оплачують за цінами продавців.', ru: 'Осмотр фасада бесплатный. Покупки оплачивают по ценам продавцов.' },
  },
  venue: {
    hours: { zh: '按所选展览或导览的开放时段到场，出发前查看场馆当期安排。', en: 'Arrive within the hours for your exhibition or tour. Check the venue’s current programme before setting out.', uk: 'Приходьте в години обраної виставки чи екскурсії. Перед виїздом перегляньте програму закладу.', ru: 'Приходите в часы выбранной выставки или экскурсии. Перед выездом посмотрите программу площадки.' },
    price: venuePrice,
  },
};

type Schedule = { hours?: Localized; price?: Localized; url?: string; ticketUrl?: string };
export const visitorSchedules: Record<string, Schedule | undefined> = {
  'one-street-museum': {
    hours: { zh: '每日 12:00–18:00。', en: 'Daily 12:00–18:00.', uk: 'Щодня 12:00–18:00.', ru: 'Ежедневно 12:00–18:00.' },
    price: { zh: '现场售票，备好现金。', en: 'Buy tickets at the museum and bring cash.', uk: 'Квитки продають на місці. Візьміть готівку.', ru: 'Билеты продают на месте. Возьмите наличные.' },
    url: 'https://visitkyiv.com/activities-and-leisure/one-street-museum/',
  },
  'bulgakov-museum': {
    hours: { zh: '周三至周日 12:00–18:00，售票至 17:15；周一、周二闭馆。', en: 'Wed–Sun 12:00–18:00, ticket office until 17:15. Closed Monday and Tuesday.', uk: 'Ср–нд 12:00–18:00, каса до 17:15. Понеділок і вівторок — вихідні.', ru: 'Ср–вс 12:00–18:00, касса до 17:15. Понедельник и вторник — выходные.' },
    url: 'https://kyivhistorymuseum.org.ua/en/branch/literary-and-memorial-museum-of-m-bulgakov/',
  },
  'pharmacy-museum': {
    hours: { zh: '周一至周五 10:00–18:00；周六、周日 10:30–19:00。', en: 'Mon–Fri 10:00–18:00; Sat–Sun 10:30–19:00.', uk: 'Пн–пт 10:00–18:00; сб–нд 10:30–19:00.', ru: 'Пн–пт 10:00–18:00; сб–вс 10:30–19:00.' },
    price: { zh: '团队导览 300 格里夫纳一组，个人门票另计。', en: 'Group tours cost 300 UAH per group, with admission separate.', uk: 'Групова екскурсія — 300 грн за групу, вхідні квитки окремо.', ru: 'Групповая экскурсия — 300 грн за группу, входные билеты отдельно.' },
    url: 'https://apteka-museum.com/contact/',
    ticketUrl: 'https://visitkyiv.com/activities-and-leisure/pharmacy-museum/',
  },
  'hetmanship-museum': {
    hours: { zh: '10:00–17:00，周五闭馆。', en: '10:00–17:00, closed Fridays.', uk: '10:00–17:00, п’ятниця — вихідний.', ru: '10:00–17:00, пятница — выходной.' },
  },
  'hryshko-botanical-garden': {
    hours: { zh: '园区每日开放，5–8 月 08:30–21:00，9–4 月 08:30 至黄昏。温室周三至周日 11:00–16:00。', en: 'Garden daily: May–Aug 08:30–21:00, September–April 08:30 to dusk. Greenhouses Wed–Sun 11:00–16:00.', uk: 'Сад щодня: травень–серпень 08:30–21:00, вересень–квітень 08:30 до сутінків. Оранжереї ср–нд 11:00–16:00.', ru: 'Сад ежедневно: май–август 08:30–21:00, сентябрь–апрель с 08:30 до сумерек. Оранжереи ср–вс 11:00–16:00.' },
    price: { zh: '园区成人和大学生票 150 格里夫纳，中小学生 100 格里夫纳；温室另计 100 格里夫纳。', en: 'Garden admission is 150 UAH for adults and university students and 100 UAH for school pupils. Greenhouses cost 100 UAH separately.', uk: 'Вхід до саду: дорослі й студенти — 150 грн, школярі — 100 грн. Оранжереї окремо — 100 грн.', ru: 'Вход в сад: взрослые и студенты — 150 грн, школьники — 100 грн. Оранжереи отдельно — 100 грн.' },
    url: 'https://nbg.kyiv.ua/ua/grafik-roboti.html',
    ticketUrl: 'https://nbg.kyiv.ua/ua/vhidni-kvitki.html',
  },
  'holodomor-museum': {
    hours: { zh: '周三至周日 10:00–18:00。', en: 'Wednesday–Sunday 10:00–18:00.', uk: 'Середа–неділя 10:00–18:00.', ru: 'Среда–воскресенье 10:00–18:00.' },
    url: 'https://holodomormuseum.org.ua/en/visit-the-museum-2/',
  },
  'kyiv-history-museum': {
    hours: { zh: '周三至周日 12:00–19:00，售票至 18:30；周一、周二闭馆。', en: 'Wed–Sun 12:00–19:00, ticket office until 18:30. Closed Monday and Tuesday.', uk: 'Ср–нд 12:00–19:00, каса до 18:30. Понеділок і вівторок — вихідні.', ru: 'Ср–вс 12:00–19:00, касса до 18:30. Понедельник и вторник — выходные.' },
    url: 'https://kyivhistorymuseum.org.ua/en/branch/museum-and-exhibition-center/',
  },
};

export type VisitorRating = { score: string | number; count: number; url: string; checked?: string; platform?: 'Google Maps' | 'Tripadvisor' };
export const expandedVisitorRatings: Record<string, VisitorRating | undefined> = {
  'the-syrotkin-house': { score: '4.7', count: 101, platform: 'Google Maps', url: 'https://maps.app.goo.gl/RzWHoGqRDXYDCF286', checked: '2026-12-10' },
  'ivan-franko-theater': { score: '4.7', count: 30, url: 'https://www.tripadvisor.com/Attraction_Review-g294474-d3728138-Reviews-Ivan_Franko_National_Academic_Drama_Theatre-Kyiv.html', checked: '2026-12-10' },
  'kyiv-funicular': { score: '4.3', count: 1466, url: 'https://www.tripadvisor.com.sg/Attraction_Review-g294474-d2283869-Reviews-Kiev_Funicular-Kyiv.html', checked: '2026-12-10' },
  'kyiv-planetarium': { score: '4.1', count: 76, url: 'https://www.tripadvisor.com/Attractions-g294474-Activities-c49-t40-Kyiv.html', checked: '2026-12-10' },
  'one-street-museum': { score: '4.4', count: 114, url: 'https://www.tripadvisor.com/Attraction_Review-g294474-d2249403-Reviews-One_Street_Museum-Kyiv.html' },
  'podil-st-elijah-church': { score: '3.9', count: 11, url: 'https://www.tripadvisor.com/Attraction_Review-g294474-d3242086-Reviews-St_Elijah_Church-Kyiv.html' },
  'hryshko-botanical-garden': { score: '4.5', count: 353, url: 'https://www.tripadvisor.com/Attraction_Review-g294474-d2233528-Reviews-Grishko_Central_Botanical_Garden-Kyiv.html' },
};
