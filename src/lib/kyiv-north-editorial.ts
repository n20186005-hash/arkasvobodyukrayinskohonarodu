import type { PlaceLocale } from './places';
import guides from './kyiv-north-guides.json';
import notes from './kyiv-north-visit-notes.json';

type Localized = Record<PlaceLocale, string>;
type AdditionalPhoto = { src: string; source: string; caption: Localized };

const visitNotes: Record<string, { note: Localized; route: Localized } | undefined> = notes;

const obolonPhotoSource = 'https://obolon.kyivcity.gov.ua/news/sohodni-vidkryly-novyi-pishokhidnyi-mist-na-obolonskyi-ostriv-shcho-ziednuiu-naberezhnu-ta-park-natalka';
const photos: Record<string, AdditionalPhoto | undefined> = {
  'obolonskyi-island': {
    src: '/places/obolonskyi-island-walking-path.jpg',
    source: obolonPhotoSource,
    caption: { zh: '奥博隆岛的步道与导向标识', en: 'Paths and signs on Obolonskyi Island', uk: 'Доріжки та вказівники на Оболонському острові', ru: 'Дорожки и указатели на Оболонском острове' },
  },
  'azov-wave-bridge': {
    src: '/places/azov-wave-bridge-deck.jpg',
    source: obolonPhotoSource,
    caption: { zh: '亚速之浪桥的步行桥面', en: 'Pedestrian deck of the Azov Wave Bridge', uk: 'Пішохідна частина мосту «Хвиля Азову»', ru: 'Пешеходная часть моста «Волна Азова»' },
  },
};

export const northGuideSlugs = new Set(guides.map(({ slug }) => slug));

export function northVisitNote(slug: string, locale: PlaceLocale) {
  const entry = visitNotes[slug];
  return entry && { note: entry.note[locale], route: entry.route[locale] };
}

export function northAdditionalPhoto(slug: string) {
  return photos[slug];
}

export const northEditorialLabels = {
  zh: { home: '波迪尔、波恰伊纳与奥博隆河岸周边游览', infoSource: '参访资料', photoSource: '实景照片来源', mapListing: '查看原地图地点', faq: '怎样把这里排进行程？', map: '在 Google Maps 搜索' },
  en: { home: 'Explore Podil, Pochaina and the Obolon waterfront', infoSource: 'Visitor information', photoSource: 'Photo source', mapListing: 'View the original map listing', faq: 'How do I fit this stop into a visit?', map: 'Search Google Maps for' },
  uk: { home: 'Поділ, Почайна й Оболонська набережна', infoSource: 'Інформація для відвідувачів', photoSource: 'Джерело фото', mapListing: 'Переглянути вихідну позначку', faq: 'Як включити цю зупинку до прогулянки?', map: 'Знайти на Google Maps' },
  ru: { home: 'Подол, Почайна и Оболонская набережная', infoSource: 'Информация для посетителей', photoSource: 'Источник фото', mapListing: 'Открыть исходную отметку', faq: 'Как включить эту остановку в прогулку?', map: 'Найти на Google Maps' },
} as const;
