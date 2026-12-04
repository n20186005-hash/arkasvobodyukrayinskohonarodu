import type { PlaceLocale } from './places';

type Access = {
  url: string;
  text: Record<PlaceLocale, [address: string, hours: string, tickets: string]>;
};

export const nearbyAccess: Record<string, Access | undefined> = {
  'european-square': {
    url: 'https://guide.kyivcity.gov.ua/en/places/yevropeyska-ploshcha',
    text: {
      uk: ['Європейська площа, Київ', 'Відкритий міський простір. Заклади на площі працюють за власними графіками.', 'Вхід на площу вільний.'],
      ru: ['Европейская площадь, Киев', 'Открытое городское пространство. У учреждений на площади свои часы работы.', 'Вход на площадь свободный.'],
      en: ['European Square, Kyiv', 'Open public square. Venues on the square keep their own hours.', 'Free access to the square.'],
      zh: ['基辅欧洲广场', '开放式城市广场。周边场馆按各自的时段开放。', '广场免费进入。'],
    },
  },
  'kyiv-puppet-theatre': {
    url: 'https://akadempuppet.com/teatr/hodyny-roboty-kasy/',
    text: {
      uk: ['вул. Михайла Грушевського, 1А, Київ', 'Каса ср–нд 10:00–17:00. Час вистави дивіться в афіші.', 'Дитячі вистави 200–350 грн, дорослі 200–400 грн залежно від зали й місця. Окремий квиток на кожного глядача.'],
      ru: ['ул. Михаила Грушевского, 1А, Киев', 'Касса ср–вс 10:00–17:00. Время спектакля смотрите в афише.', 'Детские спектакли 200–350 грн, взрослые 200–400 грн в зависимости от зала и места. Отдельный билет для каждого зрителя.'],
      en: ['1A Mykhaila Hrushevskoho Street, Kyiv', 'Box office Wed–Sun 10:00–17:00. See the programme for show times.', 'Children’s shows UAH 200–350, adult shows UAH 200–400 depending on hall and seat. Each attendee needs a ticket.'],
      zh: ['基辅米哈伊洛·赫鲁舍夫斯基街 1A 号', '售票处周三至周日 10:00–17:00。开演时间见演出日历。', '儿童剧 200–350 格里夫纳，成人剧 200–400 格里夫纳，按厅和座位定价。每位观众均需单独购票。'],
    },
  },
  'kyiv-water-museum': {
    url: 'https://leov96.wixsite.com/aqua1?lang=en',
    text: {
      uk: ['вул. Михайла Грушевського, 1В, Київ', 'Ср–пт 10:00–16:00, сб–нд 10:00–17:00. З вересня до травня на будні записуйтеся заздалегідь.', 'Дорослі 200 грн, діти 150 грн. Діти до 6 років у супроводі батьків безкоштовно.'],
      ru: ['ул. Михаила Грушевского, 1В, Киев', 'Ср–пт 10:00–16:00, сб–вс 10:00–17:00. С сентября по май на будни записывайтесь заранее.', 'Взрослые 200 грн, дети 150 грн. Дети до 6 лет в сопровождении родителей бесплатно.'],
      en: ['1V Mykhaila Hrushevskoho Street, Kyiv', 'Wed–Fri 10:00–16:00, Sat–Sun 10:00–17:00. Book weekday visits in advance from September through May.', 'Adults UAH 200, children UAH 150. Children under 6 enter free with a parent.'],
      zh: ['基辅米哈伊洛·赫鲁舍夫斯基街 1V 号', '馆方时段为周三至周五 10:00–16:00，周六、周日 10:00–17:00。9 月至次年 5 月的工作日需提前预约。', '成人 200 格里夫纳、儿童 150 格里夫纳。未满 6 岁儿童由家长陪同可免费参观。'],
    },
  },
  'ukrainian-house': {
    url: 'https://www.uadim.in.ua/faq',
    text: {
      uk: ['вул. Хрещатик, 2, Київ', 'Під час виставок вт–нд 11:00–19:00, понеділок вихідний.', 'Звичайний квиток 180 грн, для школярів і студентів 90 грн.'],
      ru: ['ул. Крещатик, 2, Киев', 'Во время выставок вт–вс 11:00–19:00, понедельник выходной.', 'Обычный билет 180 грн, для школьников и студентов 90 грн.'],
      en: ['2 Khreshchatyk Street, Kyiv', 'During exhibitions Tue–Sun 11:00–19:00, closed Monday.', 'Standard exhibition ticket UAH 180, pupils and students UAH 90.'],
      zh: ['基辅赫雷夏蒂克大街 2 号', '展览期间周二至周日 11:00–19:00，周一闭馆。', '展览普通票 180 格里夫纳，中小学生及大学生优惠票 90 格里夫纳。'],
    },
  },
  'bessarabskyi-market': {
    url: 'https://visitkyiv.com/activities-and-leisure/bessarabskyi-market/',
    text: {
      uk: ['Бессарабська площа, 2, Київ', 'Visit Kyiv подає щоденний графік 07:00–22:00. Час роботи окремих продавців уточнюйте на місці.', 'Вхід вільний. Покупки оплачуйте у продавців.'],
      ru: ['Бессарабская площадь, 2, Киев', 'Visit Kyiv указывает ежедневный график 07:00–22:00. Часы отдельных продавцов уточняйте на месте.', 'Вход свободный. Покупки оплачивайте у продавцов.'],
      en: ['2 Bessarabska Square, Kyiv', 'Visit Kyiv lists daily hours of 07:00–22:00. Ask individual vendors about their trading hours.', 'Free entry. Pay vendors for purchases.'],
      zh: ['基辅比萨拉比亚广场 2 号', 'Visit Kyiv 列出的市场时段为每天 07:00–22:00，各摊位营业时间以现场为准。', '免费进入市场。商品在各摊位单独付款。'],
    },
  },
  'taras-shevchenko-museum': {
    url: 'https://visitkyiv.com/uk/rozvahy-ta-vidpochynok/natsionalnyi-muzei-tarasa-shevchenka/',
    text: {
      uk: ['бульвар Тараса Шевченка, 12, Київ', 'Ср–нд 10:00–18:00. Екскурсію замовляйте заздалегідь.', 'Дорослі 200 грн, діти 100 грн. Екскурсії оплачуються за тарифом обраної програми.'],
      ru: ['бульвар Тараса Шевченко, 12, Киев', 'Ср–вс 10:00–18:00. Экскурсию заказывайте заранее.', 'Взрослые 200 грн, дети 100 грн. Стоимость экскурсии зависит от программы.'],
      en: ['12 Taras Shevchenko Boulevard, Kyiv', 'Wed–Sun 10:00–18:00. Book guided tours in advance.', 'Adults UAH 200, children UAH 100. Guided tours are priced by programme.'],
      zh: ['基辅塔拉斯·舍甫琴科大道 12 号', '周三至周日 10:00–18:00。讲解导览需提前预约。', '成人 200 格里夫纳、儿童 100 格里夫纳。讲解导览按所选项目另收费。'],
    },
  },
  'st-volodymyr-cathedral': {
    url: 'https://katedral.org.ua/rozklad.html',
    text: {
      uk: ['бульвар Тараса Шевченка, 20, Київ', 'Пн–пт і нд 06:30–19:00, сб 06:30–20:00. Розклад богослужінь дивіться на сайті собору.', 'Вхід вільний.'],
      ru: ['бульвар Тараса Шевченко, 20, Киев', 'Пн–пт и вс 06:30–19:00, сб 06:30–20:00. Расписание богослужений смотрите на сайте собора.', 'Вход свободный.'],
      en: ['20 Taras Shevchenko Boulevard, Kyiv', 'Mon–Fri and Sun 06:30–19:00, Sat 06:30–20:00. See the cathedral website for services.', 'Free admission.'],
      zh: ['基辅塔拉斯·舍甫琴科大道 20 号', '周一至周五及周日 06:30–19:00，周六 06:30–20:00。礼拜时间见座堂日程。', '免费进入。'],
    },
  },
  'fomin-botanical-garden': {
    url: 'https://visitkyiv.com/activities-and-leisure/fomin-botanical-garden/',
    text: {
      uk: ['вул. Симона Петлюри, 1, Київ', 'Сад щодня 08:00–21:00. Екскурсії за попереднім записом.', 'Вхід до саду вільний. Екскурсія: дорослі 100 грн, діти до 14 років 50 грн, діти до 6 років безкоштовно.'],
      ru: ['ул. Симона Петлюры, 1, Киев', 'Сад ежедневно 08:00–21:00. Экскурсии по предварительной записи.', 'Вход в сад свободный. Экскурсия: взрослые 100 грн, дети до 14 лет 50 грн, дети до 6 лет бесплатно.'],
      en: ['1 Symon Petliura Street, Kyiv', 'Garden daily 08:00–21:00. Book tours in advance.', 'Free garden entry. Tours: adults UAH 100, children under 14 UAH 50, children under 6 free.'],
      zh: ['基辅西蒙·彼得留拉街 1 号', '园区每天 08:00–21:00 开放，导览需提前预约。', '园区免费。导览成人 100 格里夫纳，未满 14 岁儿童 50 格里夫纳，未满 6 岁免费。'],
    },
  },
};
