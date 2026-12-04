import type { PlaceLocale } from './places';

export const aboutTitle = {
  uk: 'Про це місце',
  ru: 'Об этом месте',
  en: 'About this place',
  zh: '关于这处景点',
};

export const nearbyAbout: Record<string, Record<PlaceLocale, string> | undefined> = {
  'european-square': {
    uk: 'Європейська площа — громадський простір Києва. Український дім і Національна філармонія самостійно організовують відвідування своїх будівель.',
    ru: 'Европейская площадь — общественное пространство Киева. Украинский дом и Национальная филармония самостоятельно организуют посещение своих зданий.',
    en: 'European Square is a public space in Kyiv. Ukrainian House and the National Philharmonic each manage visits to their own building.',
    zh: '欧洲广场是基辅的城市公共空间。广场两侧的乌克兰之家和国家爱乐乐团分别负责各自场馆的展览和演出接待。',
  },
  'national-philharmonic': {
    uk: 'Національна філармонія України проводить концерти й організовує роботу каси у колишньому будинку Купецького зібрання.',
    ru: 'Национальная филармония Украины проводит концерты и организует работу кассы в бывшем здании Купеческого собрания.',
    en: 'The National Philharmonic of Ukraine runs the concerts and box office in the former Merchants’ Assembly building.',
    zh: '乌克兰国家爱乐乐团负责这座历史场馆的音乐会和售票。原商人集会大楼如今仍以现场演出迎接观众。',
  },
  'kyiv-puppet-theatre': {
    uk: 'Київський академічний театр ляльок організовує вистави та приймає глядачів у будівлі в Хрещатому парку.',
    ru: 'Киевский академический театр кукол организует спектакли и принимает зрителей в здании в Крещатом парке.',
    en: 'Kyiv Academic Puppet Theatre stages the shows and welcomes audiences in its Khreshchatyi Park building.',
    zh: '基辅学术木偶剧院负责公园内这座城堡式剧场的演出和观众接待。亲子游可以先按孩子的年龄选场次，再留时间看外面的童话雕塑。',
  },
  'kyiv-water-museum': {
    uk: 'Водно-інформаційний центр організовує екскурсії та експозицію в історичних спорудах київського водогону.',
    ru: 'Водно-информационный центр организует экскурсии и экспозицию в исторических сооружениях киевского водопровода.',
    en: 'The Water Information Centre runs the exhibition and guided visits in Kyiv’s historic waterworks.',
    zh: '基辅水博物馆由水信息中心负责展览和导览。参观从历史水塔开始，主展厅设在原有的地下蓄水池里。',
  },
  'ukrainian-house': {
    uk: 'Національний центр «Український дім» організовує виставки та культурні події у будівлі на Хрещатику, 2.',
    ru: 'Национальный центр «Украинский дом» организует выставки и культурные события в здании на Крещатике, 2.',
    en: 'The Ukrainian House national centre organises exhibitions and cultural events at 2 Khreshchatyk.',
    zh: '乌克兰之家国家中心负责赫雷夏蒂克大街 2 号场馆的展览和文化活动。进馆前可先选好当天想看的展览。',
  },
  'bessarabskyi-market': {
    uk: 'Ринком керує комунальне підприємство «Бессарабський ринок». Торгові ряди працюють у критій будівлі на Бессарабській площі.',
    ru: 'Рынком управляет коммунальное предприятие «Бессарабский рынок». Торговые ряды расположены в крытом здании на Бессарабской площади.',
    en: 'The municipal Bessarabskyi Market enterprise operates the covered market hall on Bessarabska Square.',
    zh: '比萨拉比亚市场由基辅市同名市属企业运营。市场的摊位集中在比萨拉比亚广场的历史室内大厅里。',
  },
  'taras-shevchenko-museum': {
    uk: 'Національний музей Тараса Шевченка зберігає колекцію й організовує її показ у колишньому особняку Терещенка.',
    ru: 'Национальный музей Тараса Шевченко хранит коллекцию и организует её показ в бывшем особняке Терещенко.',
    en: 'The Taras Shevchenko National Museum cares for the collection and presents it in the former Tereshchenko mansion.',
    zh: '塔拉斯·舍甫琴科国家博物馆负责收藏、研究和展出舍甫琴科的作品。馆舍位于原捷列先科宅邸。',
  },
  'pinchuk-art-centre': {
    uk: 'PinchukArtCentre організовує виставки, екскурсії та освітні заняття у відновленому Бессарабському кварталі.',
    ru: 'ПинчукАртЦентр организует выставки, экскурсии и образовательные занятия в восстановленном Бессарабском квартале.',
    en: 'PinchukArtCentre runs the exhibitions, tours and education programme in the restored Bessarabian quarter.',
    zh: '平丘克艺术中心负责比萨拉比亚街区馆舍的当代艺术展、导览和教育活动。展览免费入场，导览从二楼接待处出发。',
  },
  'st-volodymyr-cathedral': {
    uk: 'За богослужіння відповідає громада Володимирського собору Православної Церкви України. У храмі продовжують проводити служби.',
    ru: 'Богослужения проводит община Владимирского собора Православной церкви Украины. Собор остаётся действующим храмом.',
    en: 'The cathedral congregation of the Orthodox Church of Ukraine conducts worship here. The building remains an active church.',
    zh: '圣弗拉基米尔主教座堂由乌克兰正教会的座堂堂区主持礼拜。参观中殿壁画时，请为参加礼拜的会众留出通道。',
  },
  'fomin-botanical-garden': {
    uk: 'Сад належить Київському національному університету імені Тараса Шевченка, який утримує наукові колекції рослин.',
    ru: 'Сад принадлежит Киевскому национальному университету имени Тараса Шевченко, который поддерживает научные коллекции растений.',
    en: 'Taras Shevchenko National University of Kyiv runs the garden and maintains its research plant collections.',
    zh: '福明植物园由基辅塔拉斯·舍甫琴科国立大学管理，并维护园内的科研植物收藏。散步走公园步道，温室导览可另行联系园方。',
  },
};
