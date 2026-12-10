import type { PlaceLocale } from './places';

type Localized = Record<PlaceLocale, string>;
type Operator = { names: Localized; source: string };

const sophia: Operator = {
  names: { zh: '基辅圣索菲亚国家保护区', en: 'Saint Sophia of Kyiv National Conservation Area', uk: 'Національний заповідник «Софія Київська»', ru: 'Национальный заповедник «София Киевская»' },
  source: 'https://st-sophia.org.ua/',
};

const lavra: Operator = {
  names: { zh: '基辅佩乔尔斯克修道院国家保护区', en: 'Kyiv-Pechersk Lavra National Preserve', uk: 'Національний заповідник «Києво-Печерська лавра»', ru: 'Национальный заповедник «Киево-Печерская лавра»' },
  source: 'https://kplavra.kyiv.ua/',
};

const parkRegister = 'https://ecodep-2023.kyivcity.gov.ua/files/2023/10/11/ekopasport.pdf#page=92';

const operators = {
  centralPark: {
    names: { zh: '基辅市中央文化休闲公园管理机构', en: 'Kyiv Central Park of Culture and Recreation', uk: 'Центральний парк культури і відпочинку м. Києва', ru: 'Центральный парк культуры и отдыха города Киева' },
    source: parkRegister,
  },
  shevchenkivskyiGreenSpace: {
    names: { zh: '基辅舍甫琴科区市政绿化养护企业', en: 'Shevchenkivskyi District Municipal Green Space Maintenance Enterprise', uk: 'КП УЗН Шевченківського району', ru: 'Коммунальное предприятие по содержанию зелёных насаждений Шевченковского района' },
    source: parkRegister,
  },
  sophia,
  lavra,
  transport: {
    names: { zh: '基辅公共交通公司', en: 'Kyivpastrans Municipal Transport Company', uk: 'КП «Київпастранс»', ru: 'КП «Киевпастранс»' },
    source: 'https://kpt.kyiv.ua/',
  },
  warMuseum: {
    names: { zh: '乌克兰第二次世界大战史国家博物馆', en: 'National Museum of the History of Ukraine in the Second World War', uk: 'Національний музей історії України у Другій світовій війні', ru: 'Национальный музей истории Украины во Второй мировой войне' },
    source: 'https://warmuseum.kyiv.ua/about-us',
  },
  university: {
    names: { zh: '塔拉斯·舍甫琴科基辅国立大学', en: 'Taras Shevchenko National University of Kyiv', uk: 'Київський національний університет імені Тараса Шевченка', ru: 'Киевский национальный университет имени Тараса Шевченко' },
    source: 'https://knu.ua/',
  },
  pinchuk: {
    names: { zh: '平丘克艺术中心', en: 'PinchukArtCentre', uk: 'ПінчукАртЦентр', ru: 'ПинчукАртЦентр' },
    source: 'https://pinchukartcentre.org/',
  },
  botanical: {
    names: { zh: '塔拉斯·舍甫琴科基辅国立大学福明植物园', en: 'O. V. Fomin Botanical Garden, Taras Shevchenko National University of Kyiv', uk: 'Ботанічний сад імені О. В. Фоміна КНУ імені Тараса Шевченка', ru: 'Ботанический сад имени А. В. Фомина Киевского национального университета имени Тараса Шевченко' },
    source: 'https://botanic.knu.ua/',
  },
  ukrainianHouse: {
    names: { zh: '乌克兰之家国家中心', en: 'Ukrainian House National Centre', uk: 'Національний центр «Український Дім»', ru: 'Национальный центр «Украинский дом»' },
    source: 'https://uadim.in.ua/',
  },
  shevchenkoMuseum: {
    names: { zh: '塔拉斯·舍甫琴科国家博物馆', en: 'Taras Shevchenko National Museum', uk: 'Національний музей Тараса Шевченка', ru: 'Национальный музей Тараса Шевченко' },
    source: 'https://museumshevchenko.org.ua/',
  },
} satisfies Record<string, Operator>;

const locationRows: Record<string, [string, keyof typeof stations, (keyof typeof operators)?]> = {
  'pinchuk-art-centre': ['1/3–2 Baseina Street', 'heroiv', 'pinchuk'],
  'mariinskyi-palace': ['5A Mykhaila Hrushevskoho Street', 'arsenalna'],
  'st-andrews-church': ['23 Andriivskyi Descent', 'kontraktova', 'sophia'],
  'st-michaels-monastery': ['Triohsvyatytelska Street, Mykhailivska Square', 'maidan'],
  'saint-sophia-cathedral': ['24 Volodymyrska Street', 'goldenGate', 'sophia'],
  'andriivskyi-descent': ['Andriivskyi Descent', 'kontraktova'],
  'kyiv-pechersk-lavra': ['9 Lavrska Street', 'arsenalna', 'lavra'],
  'independence-square': ['Maidan Nezalezhnosti', 'maidan'],
  'richards-castle': ['15 Andriivskyi Descent', 'kontraktova'],
  'parkovyi-pedestrian-bridge': ['Naberezhne Highway, Trukhaniv Island pedestrian bridge', 'poshtova'],
  'kontraktova-square': ['Kontraktova Square', 'kontraktova'],
  'podhorsky-house': ['1 Yaroslaviv Val Street', 'goldenGate'],
  'st-nicholas-church': ['77 Velyka Vasylkivska Street', 'olimpiiska'],
  'mariinskyi-park': ['Mykhaila Hrushevskoho Street', 'arsenalna', 'centralPark'],
  'volodymyrska-hill': ['Volodymyrskyi Descent, Upper Town', 'maidan', 'shevchenkivskyiGreenSpace'],
  'kyiv-funicular': ['3 Poshtova Square, lower station', 'poshtova', 'transport'],
  'khreshchatyi-park': ['Volodymyrskyi Descent, European Square entrance', 'maidan'],
  'khreshchatyk-street': ['Khreshchatyk Street', 'khreshchatyk'],
  'golden-gate': ['40A Volodymyrska Street', 'goldenGate', 'sophia'],
  'sophia-square': ['Sofiiska Square, Volodymyrska Street', 'goldenGate'],
  'volodymyr-monument': ['Volodymyrska Hill Park', 'maidan'],
  'trukhaniv-island': ['Trukhaniv Island, access via Parkovyi Pedestrian Bridge', 'poshtova'],
  'trinity-gate-church': ['9 Lavrska Street, Upper Lavra entrance', 'arsenalna', 'lavra'],
  'sophia-bell-tower': ['24 Volodymyrska Street, Sophia Square entrance', 'goldenGate', 'sophia'],
  'motherland-monument': ['27 Lavrska Street', 'arsenalna', 'warMuseum'],
  'kyiv-founders-monument': ['Naberezhne Highway, Navodnytskyi Park', 'dnipro'],
  'red-university-building': ['60 Volodymyrska Street', 'heroiv', 'university'],
  'berestove-church': ['Lavrska Street, beside the Upper Lavra', 'arsenalna', 'lavra'],
  'shevchenko-park': ['Volodymyrska Street, opposite the Red University Building', 'heroiv'],
  'fomin-botanical-garden': ['Symona Petliury Street, Universytet metro entrance', 'universytet', 'botanical'],
  'ukrainian-house': ['2 Khreshchatyk Street', 'maidan', 'ukrainianHouse'],
  'taras-shevchenko-museum': ['12 Tarasa Shevchenka Boulevard', 'teatralna', 'shevchenkoMuseum'],
};

const stations: Record<'heroiv' | 'arsenalna' | 'kontraktova' | 'maidan' | 'goldenGate' | 'poshtova' | 'olimpiiska' | 'khreshchatyk' | 'dnipro' | 'universytet' | 'teatralna', Localized> = {
  heroiv: { zh: '乌克兰英雄广场', en: 'Ploshcha Ukrainskykh Heroiv', uk: 'Площа Українських Героїв', ru: 'Площадь Украинских Героев' },
  arsenalna: { zh: '兵工厂', en: 'Arsenalna', uk: 'Арсенальна', ru: 'Арсенальная' },
  kontraktova: { zh: '契约广场', en: 'Kontraktova Ploshcha', uk: 'Контрактова площа', ru: 'Контрактовая площадь' },
  maidan: { zh: '独立广场', en: 'Maidan Nezalezhnosti', uk: 'Майдан Незалежності', ru: 'Майдан Незалежности' },
  goldenGate: { zh: '金门', en: 'Zoloti Vorota', uk: 'Золоті ворота', ru: 'Золотые ворота' },
  poshtova: { zh: '邮政广场', en: 'Poshtova Ploshcha', uk: 'Поштова площа', ru: 'Почтовая площадь' },
  olimpiiska: { zh: '奥林匹克', en: 'Olimpiiska', uk: 'Олімпійська', ru: 'Олимпийская' },
  khreshchatyk: { zh: '赫雷夏蒂克', en: 'Khreshchatyk', uk: 'Хрещатик', ru: 'Крещатик' },
  dnipro: { zh: '第聂伯河', en: 'Dnipro', uk: 'Дніпро', ru: 'Днепр' },
  universytet: { zh: '大学', en: 'Universytet', uk: 'Університет', ru: 'Университет' },
  teatralna: { zh: '剧院', en: 'Teatralna', uk: 'Театральна', ru: 'Театральная' },
};

const routeText: Record<PlaceLocale, (station: string) => string> = {
  zh: station => `可从${station}地铁站出发，沿本页景点地图导航。`,
  en: station => `Start at ${station} metro station and follow the map for this stop.`,
  uk: station => `Почніть від станції метро «${station}» і пройдіть до місця за картою.`,
  ru: station => `Начните от станции метро «${station}» и ориентируйтесь по карте этого места.`,
};

export function legacyVisit(slug: string, locale: PlaceLocale) {
  const entry = locationRows[slug];
  if (!entry) return undefined;
  const [address, station, operator] = entry;
  return {
    address: `${address}, Kyiv`,
    arrival: routeText[locale](stations[station][locale]),
    operator: operator ? operators[operator] : undefined,
  };
}
