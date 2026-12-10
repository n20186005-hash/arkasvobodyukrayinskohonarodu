import type { PlaceLocale } from './places';
import { cityGuideDetails, cityGuideSlugs } from './kyiv-surroundings';
import tips from './nearby-photo-tips.json';

const photoTips: Record<string, Record<PlaceLocale, string> | undefined> = tips;
export const expandedNearbySlugs = new Set([...Object.keys(tips), ...cityGuideSlugs]);

export const expandedNearbyLabels = {
  "zh": {
    "heading": "周边游览",
    "about": "关于",
    "management": "管理或使用单位",
    "visiting": "参观安排",
    "map": "地图导航至"
  },
  "en": {
    "heading": "Explore nearby",
    "about": "About",
    "management": "Operator or site occupant",
    "visiting": "Visitor access",
    "map": "Directions to"
  },
  "uk": {
    "heading": "Що відвідати поруч",
    "about": "Про місце",
    "management": "Установа або користувач",
    "visiting": "Умови відвідування",
    "map": "Маршрут до місця"
  },
  "ru": {
    "heading": "Что посетить рядом",
    "about": "Об объекте",
    "management": "Организация или пользователь",
    "visiting": "Условия посещения",
    "map": "Маршрут к объекту"
  }
} satisfies Record<PlaceLocale, Record<string, string>>;

export const nearbyOperators: Record<string, { names: Record<PlaceLocale, string>; source: string } | undefined> = {
  "eternal-glory-park": {
    "names": {
      "zh": "基辅佩切尔斯克区市政绿化养护企业",
      "en": "Pechersk District Municipal Green Space Maintenance Enterprise",
      "uk": "КП з утримання зелених насаджень Печерського району",
      "ru": "Коммунальное предприятие по содержанию зелёных насаждений Печерского района"
    },
    "source": "https://pechersk.kyivzelenbud.com/place/"
  },
  "askolds-grave": {
    "names": {
      "zh": "基辅佩切尔斯克区市政绿化养护企业",
      "en": "Pechersk District Municipal Green Space Maintenance Enterprise",
      "uk": "КП з утримання зелених насаджень Печерського району",
      "ru": "Коммунальное предприятие по содержанию зелёных насаждений Печерского района"
    },
    "source": "https://pechersk.kyivzelenbud.com/place/"
  },
  "kyiv-hydropark": {
    "names": {
      "zh": "基辅市水上文化休闲公园管理机构",
      "en": "Kyiv municipal institution Hydropark Culture and Recreation Park",
      "uk": "Комунальний заклад «Парк культури та відпочинку «Гідропарк»",
      "ru": "Киевское коммунальное учреждение «Парк культуры и отдыха „Гидропарк“»"
    },
    "source": "https://dk.kyivcity.gov.ua/parky-kultury-ta-vidpochynku/komunalnyi-zaklad-park-kultury-ta-vidpochynku-hidropark"
  },
  "hryshko-botanical-garden": {
    "names": {
      "zh": "乌克兰国家科学院赫里什科国家植物园",
      "en": "Hryshko National Botanical Garden of the National Academy of Sciences of Ukraine",
      "uk": "Національний ботанічний сад імені М. М. Гришка НАН України",
      "ru": "Национальный ботанический сад имени Н. Н. Гришко НАН Украины"
    },
    "source": "https://nbg.kyiv.ua/ua/grafik-roboti.html"
  },
  "florivskyi-monastery": {
    "names": {
      "zh": "圣升天弗洛里夫斯基女修道院",
      "en": "Holy Ascension Florivskyi Convent",
      "uk": "Свято-Вознесенський Флорівський жіночий монастир",
      "ru": "Свято-Вознесенский Флоровский женский монастырь"
    },
    "source": "https://guide.kyivcity.gov.ua/en/places/florivskyy-monastyr"
  },
  "chocolate-house": {
    "names": {
      "zh": "基辅国立画廊",
      "en": "Kyiv National Picture Gallery",
      "uk": "Національний музей «Київська картинна галерея»",
      "ru": "Национальный музей «Киевская картинная галерея»"
    },
    "source": "https://visitkyiv.com/sights-and-landmarks/chocolate-house/"
  }
};

export function expandedNearbyPhoto(slug: string, locale: PlaceLocale) {
  return photoTips[slug]?.[locale] ?? cityGuideDetails[slug]?.text[locale].focus;
}
