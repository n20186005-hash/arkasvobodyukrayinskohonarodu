import type { PlaceLocale } from './places';

type Itinerary = {
  hours: string;
  price: string;
  highlights: string;
  steps: [string, string, string];
  tips: string;
  photo: string;
};

export const itineraryLabels = {
  uk: ['Години', 'Квитки', 'Що подивитися', 'Маршрут', 'Поради', 'Де фотографувати'],
  ru: ['Часы', 'Билеты', 'Что посмотреть', 'Маршрут', 'Советы', 'Где фотографировать'],
  en: ['Hours', 'Tickets', 'What to see', 'Walking route', 'Visit tips', 'Photo spots'],
  zh: ['开放时间', '门票价格', '参观重点', '步行路线', '游览须知', '拍照机位'],
} as const;

export const nearbyItineraries: Record<string, Record<PlaceLocale, Itinerary> | undefined> = {
  'national-philharmonic': {
    uk: {
      hours: 'Каса щодня 12:00–19:30, перерва 15:00–15:30. Початок концерту зазначено у квитку.',
      price: 'Ціна залежить від концерту й місця в залі. Виберіть місце в афіші філармонії.',
      highlights: 'Порівняйте фасад колишнього Купецького зібрання з Українським домом навпроти. Усередині зверніть увагу на колони Колонного залу імені Миколи Лисенка.',
      steps: ['Від Майдану Незалежності йдіть Хрещатиком до Європейської площі.', 'Перейдіть вулицю пішохідним переходом до будинку на Володимирському узвозі, 2.', 'Знайдіть вхід філармонії та займіть своє місце до початку концерту.'],
      tips: 'Приходьте до початку концерту. Під час виконання вимкніть звук телефона.',
      photo: 'З тротуару біля Європейської площі зніміть фасад під кутом, щоб показати і вхід, і бічну стіну.',
    },
    ru: {
      hours: 'Касса ежедневно 12:00–19:30, перерыв 15:00–15:30. Время начала концерта указано в билете.',
      price: 'Цена зависит от концерта и места в зале. Выберите место в афише филармонии.',
      highlights: 'Сравните фасад бывшего Купеческого собрания с Украинским домом напротив. Внутри обратите внимание на колонны Колонного зала имени Николая Лысенко.',
      steps: ['От Майдана Незалежности идите по Крещатику до Европейской площади.', 'По пешеходному переходу пройдите к зданию на Владимирском спуске, 2.', 'Найдите вход в филармонию и займите своё место до начала концерта.'],
      tips: 'Приходите до начала концерта. Во время исполнения отключите звук телефона.',
      photo: 'С тротуара у Европейской площади снимите фасад под углом, чтобы показать вход и боковую стену.',
    },
    en: {
      hours: 'Box office daily 12:00–19:30, with a break from 15:00 to 15:30. Concert start times are on the ticket.',
      price: 'Prices depend on the concert and seat. Select your seat from the Philharmonic programme.',
      highlights: 'Compare the former Merchants’ Assembly façade with Ukrainian House across the square. Inside, look for the columns in the Mykola Lysenko Column Hall.',
      steps: ['Walk along Khreshchatyk from Independence Square to European Square.', 'Use the pedestrian crossing to reach 2 Volodymyrskyi Descent.', 'Find the Philharmonic entrance and take your seat before the performance.'],
      tips: 'Arrive before the concert starts and silence your phone during the performance.',
      photo: 'From the pavement by European Square, frame the entrance and side wall from an angle.',
    },
    zh: {
      hours: '售票处每日 12:00–19:30 开放，15:00–15:30 休息。开演时间见演出票。',
      price: '票价按场次和座位而定，可在乐团演出日历中选座购票。',
      highlights: '站在欧洲广场，比较原商人集会大楼与对面乌克兰之家的立面。入场后留意米科拉·李森科柱厅内的立柱。',
      steps: ['从独立广场沿赫雷夏蒂克大街走到欧洲广场。', '由人行横道过街，走到弗拉基米尔坡道 2 号。', '找到爱乐乐团入口，在开演前入座。'],
      tips: '开演前到场，演出期间把手机调成静音。',
      photo: '站在欧洲广场旁的人行道上斜拍，把入口和侧墙一起收入画面。',
    },
  },
  'pinchuk-art-centre': {
    uk: {
      hours: 'Середа–неділя 12:00–21:00. Останній вхід о 20:30.',
      price: 'Вхід і планові екскурсії безкоштовні.',
      highlights: 'Почніть із поточної виставки. Порівняйте, як відео, інсталяції та інші роботи використовують простір галереї.',
      steps: ['Від Бессарабського ринку дійдіть до рогу Великої Васильківської та Басейної.', 'Знайдіть вхід до артцентру за адресою 1/3–2.', 'Підніміться до рецепції на другому поверсі, якщо хочете приєднатися до екскурсії.'],
      tips: 'Для сімейного візиту перегляньте вікові обмеження залів і розклад занять. Під час повітряної тривоги дотримуйтеся вказівок персоналу.',
      photo: 'З тротуару біля входу зніміть вивіску разом із фасадом. У залах дотримуйтеся правил поточної виставки.',
    },
    ru: {
      hours: 'Среда–воскресенье 12:00–21:00. Последний вход в 20:30.',
      price: 'Вход и плановые экскурсии бесплатны.',
      highlights: 'Начните с текущей выставки. Сравните, как видео, инсталляции и другие работы используют пространство галереи.',
      steps: ['От Бессарабского рынка дойдите до угла Большой Васильковской и Бассейной.', 'Найдите вход в арт-центр по адресу 1/3–2.', 'Поднимитесь к стойке на втором этаже, если хотите присоединиться к экскурсии.'],
      tips: 'Для семейного визита посмотрите возрастные ограничения в залах и расписание занятий. Во время воздушной тревоги следуйте указаниям сотрудников.',
      photo: 'С тротуара у входа снимите вывеску вместе с фасадом. В залах соблюдайте правила текущей выставки.',
    },
    en: {
      hours: 'Wednesday–Sunday 12:00–21:00. Last admission at 20:30.',
      price: 'Admission and scheduled guided tours are free.',
      highlights: 'Start with the current exhibition. Notice how video, installations and other works make different uses of the gallery space.',
      steps: ['From Bessarabskyi Market, walk to the corner of Velyka Vasylkivska and Baseyna streets.', 'Find the art centre entrance at 1/3–2.', 'Go to second-floor reception if you want to join a guided tour.'],
      tips: 'For family visits, check gallery age limits and the workshop schedule. Follow staff directions during an air alert.',
      photo: 'Frame the sign and façade from the pavement by the entrance. In the galleries, follow the current exhibition’s photography rules.',
    },
    zh: {
      hours: '周三至周日 12:00–21:00，20:30 停止入场。',
      price: '入场和定时导览免费。',
      highlights: '从当期展览看起，留意影像、装置和其他作品怎样利用展厅的光线、墙面与动线。',
      steps: ['从比萨拉比亚市场走到大瓦西里基夫街与巴塞纳街交会处。', '找到 1/3–2 号的艺术中心入口。', '参加定时导览的话，到二楼接待处集合。'],
      tips: '带孩子可先查看各展厅的年龄限制和工作坊时间。遇空袭警报请听从馆方工作人员指引。',
      photo: '在入口旁的人行道上把招牌和建筑立面一起拍进去。进展厅后按当期展览的拍摄规定操作。',
    },
  },
};
