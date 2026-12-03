import type { PlaceLocale } from './places';

type VisitDetails = {
  address: string;
  website: string;
  text: Record<PlaceLocale, [manager: string, arrival: string, tickets: string]>;
};

export const visitLabels = {
  uk: ['Основна інформація', 'Адреса', 'Установа', 'Як дістатися', 'Квитки та години', 'План відвідування'],
  ru: ['Основная информация', 'Адрес', 'Учреждение', 'Как добраться', 'Билеты и часы', 'План посещения'],
  en: ['Visitor information', 'Address', 'Operator', 'Getting there', 'Tickets and hours', 'Plan your visit'],
  zh: ['基础信息', '地址', '管理主体', '交通方式', '门票与开放时间', '查看参观安排'],
} as const;

export const visitDetails: Record<string, VisitDetails | undefined> = {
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
