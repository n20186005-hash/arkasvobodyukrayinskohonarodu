import { getPlace, type Place, type PlaceLocale } from './places';
import { legacyVisit } from './kyiv-legacy-visit';
import { cityGuideDetails, surroundingsLinks } from './kyiv-surroundings';
import { northVisitNote } from './kyiv-north-editorial';
import { nearbyAbout } from './nearby-about';
import { nearbyAccess } from './nearby-access';
import { nearbyGuides, venueReviews } from './nearby-guide-details';
import { nearbyItineraries } from './nearby-itineraries';
import { expandedNearbyPhoto, nearbyOperators } from './expanded-nearby';
import { accessByKind, expandedVisitorRatings, expandedVisitors, lodgingAreas, visitorSchedules, type Area, type VisitKind } from './expanded-nearby-visitor';
import { podilWalkLinks } from './podil-walk';
import { visitDetails } from './place-visit';
import observations from './kyiv-heritage-observations.json';

type Localized = Record<PlaceLocale, string>;
const heritageObservations: Record<string, Localized | undefined> = observations;

const olderPlaces: Record<string, [VisitKind, Area]> = {
  'national-philharmonic': ['venue', 'centre'],
  'kyiv-puppet-theatre': ['venue', 'centre'],
  'kyiv-water-museum': ['venue', 'centre'],
  'ukrainian-house': ['venue', 'centre'],
  'bessarabskyi-market': ['market', 'centre'],
  'taras-shevchenko-museum': ['venue', 'centre'],
  'pinchuk-art-centre': ['venue', 'centre'],
  'st-volodymyr-cathedral': ['worship', 'centre'],
  'fomin-botanical-garden': ['venue', 'centre'],
  'european-square': ['outdoor', 'centre'],
  'mariinskyi-palace': ['restricted', 'pechersk'],
  'st-andrews-church': ['venue', 'upper'],
  'st-michaels-monastery': ['worship', 'upper'],
  'saint-sophia-cathedral': ['venue', 'upper'],
  'andriivskyi-descent': ['outdoor', 'upper'],
  'kyiv-pechersk-lavra': ['venue', 'pechersk'],
  'independence-square': ['outdoor', 'centre'],
  'richards-castle': ['exterior', 'upper'],
  'parkovyi-pedestrian-bridge': ['outdoor', 'podil'],
  'kontraktova-square': ['outdoor', 'podil'],
  'podhorsky-house': ['exterior', 'upper'],
  'st-nicholas-church': ['worship', 'centre'],
  'mariinskyi-park': ['outdoor', 'pechersk'],
  'volodymyrska-hill': ['outdoor', 'upper'],
  'kyiv-funicular': ['venue', 'podil'],
  'khreshchatyi-park': ['outdoor', 'centre'],
  'khreshchatyk-street': ['outdoor', 'centre'],
  'golden-gate': ['venue', 'upper'],
  'sophia-square': ['outdoor', 'upper'],
  'volodymyr-monument': ['outdoor', 'upper'],
  'trukhaniv-island': ['outdoor', 'podil'],
  'trinity-gate-church': ['venue', 'pechersk'],
  'sophia-bell-tower': ['venue', 'upper'],
  'motherland-monument': ['venue', 'pechersk'],
  'kyiv-founders-monument': ['outdoor', 'pechersk'],
  'red-university-building': ['exterior', 'centre'],
  'berestove-church': ['venue', 'pechersk'],
  'shevchenko-park': ['outdoor', 'centre'],
  'khanenko-museum': ['venue', 'centre'],
  'national-opera': ['venue', 'centre'],
};

const europeanSquareStops = [
  'national-philharmonic', 'kyiv-puppet-theatre', 'kyiv-water-museum',
  'ukrainian-house', 'bessarabskyi-market', 'taras-shevchenko-museum',
  'pinchuk-art-centre', 'st-volodymyr-cathedral', 'fomin-botanical-garden',
];
const cityWalks = [
  ['national-philharmonic', 'european-square', 'ukrainian-house', 'khreshchatyi-park', 'kyiv-water-museum', 'kyiv-puppet-theatre'],
  ['independence-square', 'khreshchatyk-street', 'bessarabskyi-market', 'pinchuk-art-centre'],
  ['golden-gate', 'podhorsky-house', 'yaroslaviv-val'],
  ['sophia-square', 'sophia-bell-tower', 'saint-sophia-cathedral'],
  ['st-michaels-monastery', 'volodymyrska-hill', 'volodymyr-monument'],
  ['st-andrews-church', 'andriivskyi-descent', 'richards-castle'],
  ['kontraktova-square', 'hostynnyi-dvir', 'museum-the-house-of-the-kyiv-voyt'],
  ['kyiv-funicular', 'river-station', 'parkovyi-pedestrian-bridge', 'trukhaniv-island'],
  ['mariinskyi-palace', 'mariinskyi-park', 'spivoche-park'],
  ['kyiv-pechersk-lavra', 'trinity-gate-church', 'berestove-church'],
  ['kyiv-founders-monument', 'motherland-monument'],
  ['red-university-building', 'shevchenko-park', 'khanenko-museum', 'national-opera', 'taras-shevchenko-museum', 'st-volodymyr-cathedral'],
  ['st-nicholas-church', 'kyiv-operetta-theater'],
];

const questions = {
  zh: { arrival: '导航后从哪里开始走？', first: '到场先看什么？', access: '入场时间和票务怎么安排？', next: '看完后可以顺路去哪？', photo: '拍照从哪个位置开始？', status: '哪里能查看当天安排？' },
  en: { arrival: 'Where should I start on arrival?', first: 'What should I look for first?', access: 'How do I plan admission and timing?', next: 'What is a good next stop?', photo: 'Where should I start taking photos?', status: 'Where can I check the day’s arrangements?' },
  uk: { arrival: 'Звідки почати після прибуття?', first: 'На що звернути увагу спочатку?', access: 'Як спланувати час і вхід?', next: 'Куди піти далі?', photo: 'Звідки почати зйомку?', status: 'Де переглянути розклад на день?' },
  ru: { arrival: 'Откуда начать после прибытия?', first: 'Что посмотреть в первую очередь?', access: 'Как спланировать время и вход?', next: 'Куда пойти дальше?', photo: 'Откуда начать съёмку?', status: 'Где посмотреть расписание на день?' },
} as const;

const sourceAdvice: Localized = {
  zh: '先打开交通指南里的参访资料，再按当日开放入口安排路线。',
  en: 'Open the visitor source in the map section before choosing the route for the day.',
  uk: 'Відкрийте джерело в розділі карти й оберіть маршрут за доступними входами на цей день.',
  ru: 'Откройте источник в разделе карты и выберите маршрут по доступным входам на этот день.',
};

export function getVisitorPlan(place: Place, locale: PlaceLocale) {
  const { slug, text } = place;
  const t = text[locale];
  const details = visitDetails[slug];
  const city = cityGuideDetails[slug];
  const cityText = city?.text[locale];
  const legacy = legacyVisit(slug, locale);
  const data = expandedVisitors[slug];
  const [kind, area] = data ? [data.kind, data.area] : olderPlaces[slug] ?? ['outdoor', 'centre'];
  const north = northVisitNote(slug, locale);
  const guide = nearbyGuides[slug]?.[locale];
  const itinerary = nearbyItineraries[slug]?.[locale];
  const access = nearbyAccess[slug];
  const schedule = visitorSchedules[slug];
  const operator = nearbyOperators[slug] ?? legacy?.operator;
  const localAccess = access?.text[locale];
  const opening = accessByKind[kind];
  const review = venueReviews[slug];
  const extras = review?.text[locale];
  const historicalObservation = heritageObservations[slug]?.[locale];
  const photo = itinerary?.photo ?? guide?.[2] ?? expandedNearbyPhoto(slug, locale) ?? historicalObservation ?? t.visit;
  const translatedAddress = locale === 'en' ? undefined : data?.addresses[locale];
  const address = localAccess?.[0] ?? translatedAddress ?? details?.address ?? legacy?.address ?? t.name;
  const arrival = details?.text[locale][1] ?? legacy?.arrival ?? guide?.[1].split('|')[0] ?? t.visit;
  const admission = details?.text[locale][2];
  const hours = schedule?.hours?.[locale] ?? itinerary?.hours ?? localAccess?.[1] ?? (city?.visitType === 'closed' ? admission : undefined)
    ?? (cityText && 'hours' in cityText ? cityText.hours : undefined) ?? opening.hours[locale];
  const price = schedule?.price?.[locale] ?? itinerary?.price ?? localAccess?.[2] ?? (city?.visitType === 'closed' || city?.visitType === 'gallery' ? admission : undefined)
    ?? (cityText && 'price' in cityText ? cityText.price : undefined) ?? opening.price[locale];
  const nearby = [...new Set([
    ...(city ? [city.nearby] : []),
    ...(podilWalkLinks[slug] ?? []),
    ...(surroundingsLinks[slug] ?? []),
    ...(cityWalks.find(group => group.includes(slug)) ?? []),
  ])].filter(stop => stop !== slug).map(getPlace).filter((stop): stop is Place => Boolean(stop));
  const related = [...new Set([
    ...nearby.map(stop => stop.slug),
    ...(['european-square', 'khreshchatyi-park', 'shevchenko-park', ...europeanSquareStops].includes(slug) ? europeanSquareStops : []),
  ])].filter(stop => stop !== slug).map(getPlace).filter((stop): stop is Place => Boolean(stop));
  const visitorSource = schedule?.url ?? access?.url ?? details?.website ?? place.extraSource ?? place.source;
  const otherVisitorSources = [...new Set([access?.url, details?.website].filter((url): url is string => Boolean(url)))].filter(url => url !== visitorSource);
  const steps = itinerary?.steps ?? guide?.[1].split('|') ?? [...new Set([arrival, north?.route ?? t.visit])];

  const q = questions[locale];
  const visitorQuestions: [string, string][] = [...t.faq, ...(extras?.[2] ?? [])];
  const questionKeys = new Set(visitorQuestions.map(([question]) => question.trim().toLowerCase()));
  const addQuestion = (question: string, answer: string) => {
    if (!questionKeys.has(question.toLowerCase())) {
      visitorQuestions.push([question, answer]);
      questionKeys.add(question.toLowerCase());
    }
  };

  // Keep existing answers and add questions only where they serve a distinct planning need.
  if (!visitorQuestions.some(([question]) => /怎么到|如何到|交通|前往|How (do|can) I (get|reach)|дістатися|доїхати|добраться|доехать/i.test(question))) {
    addQuestion(q.arrival, arrival);
  }
  if (nearby.length && !visitorQuestions.some(([question]) => /下一站|还能看|顺路|next|nearby|далі|поруч|дальше|рядом/i.test(question))) {
    addQuestion(q.next, new Intl.ListFormat(locale).format(nearby.slice(0, 2).map(stop => stop.text[locale].name)));
  }
  if (!visitorQuestions.some(([question]) => /拍|摄影|photo|фото|знімати|снимать/i.test(question))) addQuestion(q.photo, photo);
  if (visitorQuestions.length < 6) addQuestion(q.first, guide?.[0] ?? itinerary?.highlights ?? historicalObservation ?? t.description);
  if (visitorQuestions.length < 6) addQuestion(q.access, [hours, price].filter((value, i, items) => items.indexOf(value) === i).join(' '));
  if (visitorQuestions.length < 6) addQuestion(q.status, sourceAdvice[locale]);
  if (visitorQuestions.length < 6) addQuestion(q.arrival, arrival);

  return {
    address,
    hours, price, arrival, kind, photo, nearby, related, steps, north, visitorQuestions,
    admission,
    summaries: [...new Set([nearbyAbout[slug]?.[locale], t.history].filter((value): value is string => Boolean(value)))],
    feature: itinerary?.highlights ?? guide?.[0] ?? historicalObservation ?? t.description,
    additionalHighlights: guide && itinerary && guide[0] !== itinerary.highlights ? guide[0] : undefined,
    additionalRoute: guide && itinerary && guide[1] !== itinerary.steps.join('|') ? guide[1].split('|') : undefined,
    additionalPhotoTip: guide && itinerary && guide[2] !== itinerary.photo ? guide[2] : undefined,
    suggestion: north?.note ?? (data?.text[locale].tip !== t.visit ? data?.text[locale].tip : undefined),
    tips: itinerary?.tips,
    lodging: extras?.[0] ?? lodgingAreas[area][locale],
    rating: review ?? expandedVisitorRatings[slug],
    platform: review ? 'Tripadvisor' : expandedVisitorRatings[slug]?.platform ?? 'Tripadvisor',
    checked: review ? undefined : expandedVisitorRatings[slug]?.checked,
    reviewSummary: extras?.[1],
    manager: operator?.names[locale] ?? details?.text[locale][0],
    managementSource: operator?.source ?? (city?.manager ? ('managementSource' in city ? city.managementSource ?? city.website : city.website) : undefined),
    visitorSource, otherVisitorSources,
    ticketUrl: schedule?.ticketUrl,
  };
}

export type VisitorPlan = ReturnType<typeof getVisitorPlan>;
