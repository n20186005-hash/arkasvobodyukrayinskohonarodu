import type { PlaceLocale } from './places';

type Guide = [look: string, route: string, photo: string];
type VisitorExtras = [lodging: string, review: string, faq: [string, string][]];

export const guideLabels = {
  uk: ['На що звернути увагу', 'Маршрут пішки', 'Точка для фото', 'Де зупинитися', 'Відгуки відвідувачів'],
  ru: ['На что обратить внимание', 'Пеший маршрут', 'Точка для фото', 'Где остановиться', 'Отзывы посетителей'],
  en: ['What to look for', 'Walking route', 'Photo spot', 'Where to stay', 'Visitor reviews'],
  zh: ['观察重点', '分步步行路线', '拍照机位', '住宿建议', '游客评价'],
} as const;

export const nearbyGuides: Record<string, Record<PlaceLocale, Guide> | undefined> = {
  'european-square': {
    uk: ['Зіставте стриманий монументальний фасад Українського дому з оздобленням колишнього Купецького зібрання.', 'Почніть на Майдані Незалежності.|Ідіть Хрещатиком до Українського дому на площі.|Продовжіть до входу в Хрещатий парк.', 'З тротуару біля філармонії зніміть фасад разом із перспективою Володимирського узвозу.'],
    ru: ['Сравните лаконичный монументальный фасад Украинского дома с декором бывшего Купеческого собрания.', 'Начните на Майдане Незалежности.|Идите по Крещатику к Украинскому дому.|Продолжите до входа в Крещатый парк.', 'С тротуара у филармонии снимите фасад и перспективу Владимирского спуска.'],
    en: ['Compare the restrained, monumental façade of Ukrainian House with the ornament of the former Merchants’ Assembly.', 'Start at Independence Square.|Follow Khreshchatyk to Ukrainian House.|Continue to the entrance to Khreshchatyi Park.', 'From the pavement by the Philharmonic, frame its façade and the slope of Volodymyrskyi Descent.'],
    zh: ['站在广场上比较两座建筑：乌克兰之家的立面简洁厚重，原商人集会大楼的立面装饰则更细密。', '从独立广场出发。|沿赫雷夏蒂克大街走到乌克兰之家。|继续走到赫雷夏蒂公园入口。', '从爱乐乐团旁的人行道斜拍，让历史立面和弗拉基米尔坡道同时入镜。'],
  },
  'kyiv-puppet-theatre': {
    uk: ['Перед виставою знайдіть годинник на фасаді, башти й зовнішні скульптури казкових персонажів.', 'Вийдіть на Європейську площу.|Рушайте до вул. Грушевського, 1А.|Після вистави пройдіть парковою доріжкою до Музею води.', 'Відійдіть від входу вздовж паркової доріжки, щоб у кадрі були годинник і башти.'],
    ru: ['Перед спектаклем найдите часы на фасаде, башни и скульптуры сказочных персонажей.', 'Выйдите на Европейскую площадь.|Пройдите к улице Грушевского, 1А.|После спектакля идите по парковой дорожке к Музею воды.', 'Отойдите от входа по парковой дорожке, чтобы в кадр попали часы и башни.'],
    en: ['Before the show, find the clock on the façade, the towers and the fairy-tale figures outside.', 'Start at European Square.|Walk to 1A Hrushevskoho Street.|After the show, follow the park path to the Water Museum.', 'Step back along the park path to fit the clock and towers in the same frame.'],
    zh: ['看戏前先找正立面上的钟、城堡塔楼和室外童话人物雕塑，让孩子自己挑一个最喜欢的角色。', '从欧洲广场出发。|走到赫鲁舍夫斯基街 1A 号的木偶剧院。|散场后沿公园步道走到水博物馆。', '在入口前沿公园步道退几步，把钟和两侧塔楼同时纳入画面。'],
  },
  'kyiv-water-museum': {
    uk: ['Порівняйте цегляну вежу над землею з колишнім резервуаром, у якому тепер розміщено експозицію.', 'Почніть на Європейській площі.|Пройдіть Хрещатим парком до вежі на Грушевського, 1В.|Після екскурсії поверніться на доріжку до театру ляльок.', 'Зніміть вежу з повороту паркової доріжки, включивши її цоколь і верхівку.'],
    ru: ['Сравните кирпичную башню над землёй с бывшим резервуаром, где теперь находится экспозиция.', 'Начните на Европейской площади.|Пройдите через Крещатый парк к башне на Грушевского, 1В.|После экскурсии вернитесь на дорожку к театру кукол.', 'Снимите башню с поворота парковой дорожки, захватив основание и верхушку.'],
    en: ['Compare the brick tower above ground with the former reservoir that now holds the exhibition.', 'Start at European Square.|Cross Khreshchatyi Park to the tower at 1V Hrushevskoho Street.|After the tour, return to the path toward the Puppet Theatre.', 'Use the bend in the park path to fit the tower from base to top.'],
    zh: ['先看地面上的砖砌水塔，再走进原来的地下蓄水池，观察同一套城市供水设施在地上和地下的不同用途。', '从欧洲广场出发。|穿过赫雷夏蒂公园，到赫鲁舍夫斯基街 1V 号找水塔入口。|参观结束后回到步道，往木偶剧院方向走。', '在公园步道转弯处拍摄，留出足够空间，把塔基和塔顶一并拍下。'],
  },
  'ukrainian-house': {
    uk: ['Подивіться, як широкі сходи й великий фасад відкривають будівлю до площі. Усередині орієнтуйтеся на програму обраної виставки.', 'Вийдіть з Майдану на Хрещатик.|Ідіть до будинку № 2.|Після виставки перейдіть площу до філармонії.', 'З тротуару площі візьміть широкий кадр зі сходами й усім фасадом.'],
    ru: ['Посмотрите, как широкая лестница и крупный фасад раскрывают здание к площади. Внутри ориентируйтесь по программе выбранной выставки.', 'Выйдите с Майдана на Крещатик.|Идите к дому № 2.|После выставки перейдите площадь к филармонии.', 'С тротуара площади снимите широким кадром лестницу и весь фасад.'],
    en: ['Notice how the wide steps and broad façade face the square. Inside, follow the programme for the exhibition you chose.', 'Leave Independence Square via Khreshchatyk.|Walk to number 2.|After the exhibition, cross the square toward the Philharmonic.', 'From the square’s pavement, use a wide frame to include the steps and full façade.'],
    zh: ['从广场先看横向展开的立面和入口大台阶，再根据当天的展览安排进馆。', '从独立广场走上赫雷夏蒂克大街。|沿街走到 2 号的乌克兰之家。|观展后过街去看国家爱乐乐团。', '在广场人行道上用广角横拍，让入口台阶和整面建筑都入镜。'],
  },
  'bessarabskyi-market': {
    uk: ['Знайдіть арку головного фасаду, а всередині зверніть увагу, як критий зал об’єднує торгові ряди.', 'Від Майдану йдіть Хрещатиком на південь.|Увійдіть до ринку з Бессарабської площі, 2.|Після покупок рушайте бульваром Шевченка до музею поета.', 'З тротуару навпроти входу зніміть арку й декор над нею.'],
    ru: ['Найдите арку главного фасада, а внутри посмотрите, как крытый зал объединяет торговые ряды.', 'От Майдана идите по Крещатику на юг.|Войдите в рынок с Бессарабской площади, 2.|После покупок идите по бульвару Шевченко к музею поэта.', 'С тротуара напротив входа снимите арку и декор над ней.'],
    en: ['Find the arch on the main façade, then look at how the covered hall brings the rows of stalls together.', 'Walk south on Khreshchatyk from Independence Square.|Enter the market at 2 Bessarabska Square.|After shopping, follow Shevchenko Boulevard toward the poet’s museum.', 'From the pavement opposite the entrance, photograph the arch and the decoration above it.'],
    zh: ['进门前先看主立面拱门，进大厅后观察带屋顶的空间如何把成排摊位组织在一起。', '从独立广场沿赫雷夏蒂克大街向南走。|到比萨拉比亚广场 2 号进市场。|买完东西沿舍甫琴科大道前往诗人博物馆。', '在入口正对面的人行道上拍拱门，把门楣上方的装饰一起拍进去。'],
  },
  'taras-shevchenko-museum': {
    uk: ['Почніть із біографічних залів, а в художній частині порівняйте рукописи з роботами Шевченка як митця.', 'Від Бессарабського ринку вийдіть на бульвар Шевченка.|Знайдіть колишній особняк за № 12.|Після музею пройдіть до парку Шевченка.', 'З тротуару бульвару зніміть фасад особняка від входу до карнизу.'],
    ru: ['Начните с биографических залов, а в художественной части сопоставьте рукописи с работами Шевченко как художника.', 'От Бессарабского рынка выйдите на бульвар Шевченко.|Найдите бывший особняк под № 12.|После музея пройдите к парку Шевченко.', 'С тротуара бульвара снимите фасад особняка от входа до карниза.'],
    en: ['Begin with the biographical rooms, then compare the manuscripts with Shevchenko’s work as a visual artist.', 'Leave Bessarabskyi Market via Shevchenko Boulevard.|Find the former mansion at number 12.|After the museum, continue to Shevchenko Park.', 'From the boulevard pavement, frame the mansion from the doorway to the cornice.'],
    zh: ['先用生平展厅串起舍甫琴科的人生，再把手稿和绘画放在一起看，体会他作为诗人和画家的不同表达。', '从比萨拉比亚市场走上舍甫琴科大道。|到 12 号认准原捷列先科宅邸。|出馆后沿大道继续走到舍甫琴科公园。', '站在大道的人行道上，让入口和屋檐都留在画面内，拍清宅邸完整立面。'],
  },
  'st-volodymyr-cathedral': {
    uk: ['Спочатку огляньте сині бані й арки фасаду, потім знайдіть розписи головної нави.', 'Вийдіть зі станції «Університет».|Знайдіть собор на бульварі Шевченка, 20.|Після огляду пройдіть бульваром у бік парку Шевченка.', 'Відійдіть тротуаром уздовж бульвару й зніміть фасад разом із банями.'],
    ru: ['Сначала осмотрите синие купола и арки фасада, затем найдите росписи главного нефа.', 'Выйдите со станции «Университет».|Найдите собор на бульваре Шевченко, 20.|После осмотра идите по бульвару к парку Шевченко.', 'Отойдите по тротуару вдоль бульвара и снимите фасад вместе с куполами.'],
    en: ['Start with the blue domes and façade arches, then look for the murals of the main nave.', 'Exit Universytet metro station.|Find the cathedral at 20 Shevchenko Boulevard.|After the visit, continue along the boulevard toward Shevchenko Park.', 'Step back along the boulevard pavement to include the façade and domes.'],
    zh: ['先看蓝色穹顶和立面的拱券，再进中殿找壁画，对照外部的建筑轮廓与内部的绘画细节。', '从大学地铁站出站。|沿舍甫琴科大道到 20 号看主教座堂。|参观后沿大道向舍甫琴科公园走。', '沿大道的人行道退远一些，让蓝色穹顶与入口拱券同时入镜。'],
  },
  'fomin-botanical-garden': {
    uk: ['Навесні шукайте магнолії. На схилах порівняйте відкриті ділянки з доріжками під кронами дерев.', 'Вийдіть зі станції «Університет» на бульвар Шевченка.|Зайдіть у сад з боку бульвару.|Після прогулянки поверніться до бульвару для візиту в собор.', 'Фотографуйте квіти з доріжки, використовуючи листя й стежку як фон.'],
    ru: ['Весной ищите магнолии. На склонах сравните открытые участки с дорожками под кронами деревьев.', 'Выйдите со станции «Университет» на бульвар Шевченко.|Войдите в сад со стороны бульвара.|После прогулки вернитесь на бульвар к собору.', 'Снимайте цветы с дорожки, используя листву и тропу как фон.'],
    en: ['Look for magnolias in spring. On the slopes, compare the open areas with the paths beneath the tree canopy.', 'Exit Universytet metro onto Shevchenko Boulevard.|Enter the garden from the boulevard side.|Return to the boulevard for the cathedral after your walk.', 'Photograph flowers from the path, using foliage and the path as the background.'],
    zh: ['春季可沿坡地步道找木兰，同时看开阔地和林荫小径的植物布局。', '从大学站出口走到舍甫琴科大道。|从大道一侧进入植物园。|散步后回到大道，接着去看主教座堂。', '站在步道上拍花，把旁边的叶片和延伸的小径留作背景。'],
  },
};

export const venueReviews: Record<string, { score: string; count: number; url: string; text: Record<PlaceLocale, VisitorExtras> } | undefined> = {
  'national-philharmonic': {
    score: '4.7',
    count: 77,
    url: 'https://www.tripadvisor.com/Attractions-g294474-Activities-c58-t115-Kyiv.html',
    text: {
      uk: ['Для вечірнього концерту обирайте житло біля Майдану або Європейської площі, щоб повернутися пішки.', 'У відгуку про зал згадано, що до партеру й балкона ведуть сходи на різні поверхи.', [['Як вибрати місце, якщо сходи незручні?', 'Зателефонуйте до каси перед купівлею й запитайте про маршрут до місця.'], ['Що поєднати з вечірнім концертом?', 'Вдень огляньте Український дім на іншому боці площі.']]],
      ru: ['Для вечернего концерта выбирайте жильё у Майдана или Европейской площади, чтобы вернуться пешком.', 'В отзыве о зале упоминаются лестницы на разные этажи к партеру и балкону.', [['Как выбрать место, если трудно подниматься по лестнице?', 'Позвоните в кассу перед покупкой и спросите, как пройти к месту.'], ['С чем совместить вечерний концерт?', 'Днём посетите Украинский дом на другой стороне площади.']]],
      en: ['For an evening concert, stay around Independence Square or European Square for a walk back afterwards.', 'One visitor describes stairs to different levels for the stalls and balcony.', [['How do I choose a seat if stairs are difficult?', 'Call the box office before buying and ask about the route to the seat.'], ['What can I pair with an evening concert?', 'Visit Ukrainian House across the square during the day.']]],
      zh: ['看晚场可选独立广场或欧洲广场附近住宿，散场后步行返回。', '有游客提到，池座和楼座需要分别走楼梯到不同楼层。', [['上下楼梯不方便，怎么买票？', '购票前联系售票处，询问所选座位的入场动线。'], ['晚场演出适合搭配什么行程？', '白天可先逛广场对面的乌克兰之家。']]],
    },
  },
  'pinchuk-art-centre': {
    score: '4.2',
    count: 269,
    url: 'https://www.tripadvisor.com/Attractions-g294474-Activities-c49-t28-Kyiv.html',
    text: {
      uk: ['Для поєднання виставки з ринком і музеями обирайте житло біля Бессарабської площі або на початку бульвару Шевченка.', 'У відгуку відзначено різноманіття українського й міжнародного сучасного мистецтва.', [['О котрій починаються планові екскурсії?', 'Середа–п’ятниця о 18:00, субота й неділя о 14:00, 16:00 та 18:00.'], ['Чи треба записуватися на планову екскурсію?', 'Прийдіть у вибраний час до рецепції на другому поверсі.']]],
      ru: ['Чтобы совместить выставку с рынком и музеями, выбирайте жильё у Бессарабской площади или в начале бульвара Шевченко.', 'В отзыве отмечают разнообразие украинского и международного современного искусства.', [['Во сколько начинаются плановые экскурсии?', 'Среда–пятница в 18:00, суббота и воскресенье в 14:00, 16:00 и 18:00.'], ['Нужно ли записываться на плановую экскурсию?', 'Подойдите в выбранное время к стойке на втором этаже.']]],
      en: ['To combine the exhibition with the market and museums, stay near Bessarabska Square or the start of Shevchenko Boulevard.', 'One visitor highlights the range of Ukrainian and international contemporary art.', [['When do scheduled tours start?', 'Wednesday–Friday at 18:00, Saturday and Sunday at 14:00, 16:00 and 18:00.'], ['How do I join a scheduled tour?', 'Come to second-floor reception at the listed start time.']]],
      zh: ['想把看展、逛市场和博物馆排在同一天，可选比萨拉比亚广场或舍甫琴科大道起点附近住宿。', '有游客喜欢这里同时展出乌克兰和其他国家的多种当代艺术作品。', [['定时导览几点开始？', '周三至周五 18:00，周六和周日 14:00、16:00、18:00。'], ['怎么参加定时导览？', '按场次开始时间到二楼接待处集合。']]],
    },
  },
};
