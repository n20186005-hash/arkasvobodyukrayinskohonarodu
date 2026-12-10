import type { Place, PlaceLocale } from './places';
import previousEntries from './kyiv-surroundings-data.json';
import centralGuides from './kyiv-city-guides.json';
import northGuides from './kyiv-north-guides.json';

export const cityGuides = [...centralGuides, ...northGuides];

const entries = [...previousEntries, ...cityGuides];
const northernEntries = new Map(northGuides.map(guide => [guide.slug, guide]));

const questions: Record<PlaceLocale, [string, string, string, string, string]> = {
  zh: ['导航地址是什么？', '从哪里走过去？', '到场后先看什么？', '开放和门票怎么安排？', '这处景点有什么历史？'],
  en: ['What address should I use?', 'How do I get there?', 'What should I look for?', 'What about access and tickets?', 'What is the history of this place?'],
  uk: ['Яку адресу ввести?', 'Як дістатися?', 'На що звернути увагу?', 'Які умови входу й квитків?', 'Яка історія цього місця?'],
  ru: ['Какой адрес использовать?', 'Как добраться?', 'На что обратить внимание?', 'Каковы условия входа и покупки билетов?', 'Какова история этого места?'],
};

function localize<T>(build: (locale: PlaceLocale) => T): Record<PlaceLocale, T> {
  return { zh: build('zh'), en: build('en'), uk: build('uk'), ru: build('ru') };
}

export function northOriginalMap(slug: string) {
  return northernEntries.get(slug)?.map;
}

function guideMap(place: (typeof entries)[number]) {
  const guide = northernEntries.get(place.slug);
  if (guide) {
    const address = guide.slug === 'dream-mall' ? '1B Obolonskyi Avenue, Kyiv' : guide.address;
    const query = encodeURIComponent(`${guide.text.uk.name}, ${address}`);
    return `https://www.google.com/maps/search/?api=1&query=${query}`;
  }
  return ('map' in place ? place.map : undefined) ?? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${place.text.en.name}, ${place.address}`)}`;
}

export const surroundingsPlaces: Place[] = entries.map(place => ({
  slug: place.slug,
  photo: `/places/${place.slug}.jpg`,
  photoSource: place.photoSource,
  photographer: place.photographer,
  photoLicense: 'photoLicense' in place ? place.photoLicense : undefined,
  source: place.source,
  map: guideMap(place),
  text: localize<Place['text'][PlaceLocale]>(locale => {
    const content = place.text[locale];
    const answers = [place.address, content.arrival, content.focus, content.admission, content.history];
    return {
      name: content.name,
      description: content.history.match(/^.*?[。.!?](?=\s|$)|^.*?。/u)?.[0] ?? content.history,
      history: content.history,
      visit: content.focus,
      faq: questions[locale].map((question, index) => [question, answers[index]]),
    };
  }),
}));

export const surroundingsVisits = Object.fromEntries(entries.map(place => [
  place.slug,
  {
    address: place.address,
    website: place.website,
    text: localize<[string | null, string, string]>(locale => {
      const content = place.text[locale];
      return ['manager' in place ? place.manager?.[locale] ?? null : 'operator' in place && place.operator ? content.name : null, content.arrival, content.admission];
    }),
  },
]));

export const surroundingsLinks: Record<string, string[]> = {};
for (const { slug, nearby } of entries) {
  (surroundingsLinks[slug] ??= []).push(nearby);
  (surroundingsLinks[nearby] ??= []).push(slug);
}

export const cityGuideSlugs = new Set(cityGuides.map(({ slug }) => slug));

export const cityGuideDetails = Object.fromEntries(cityGuides.map(place => [place.slug, place])) as
  Record<string, (typeof cityGuides)[number] | undefined>;
