import type { ReactNode } from 'react';
import { getPlace, type Place, type PlaceLocale } from '@/lib/places';
import { expandedNearbyLabels, expandedNearbyPhoto, nearbyOperators } from '@/lib/expanded-nearby';
import { accessByKind, attractionKinds, expandedVisitors, lodgingAreas, visitorSchedules, visitorSections, type VisitorRating } from '@/lib/expanded-nearby-visitor';
import { northAdditionalPhoto, northEditorialLabels, northVisitNote } from '@/lib/kyiv-north-editorial';
import { cityGuideDetails, northOriginalMap } from '@/lib/kyiv-surroundings';
import { guideLabels } from '@/lib/nearby-guide-details';
import { itineraryLabels } from '@/lib/nearby-itineraries';
import { podilWalkLinks } from '@/lib/podil-walk';
import { visitDetails, visitLabels } from '@/lib/place-visit';
import { ui } from '@/lib/place-ui';

type VisitorGuideProps = {
  place: Place;
  locale: PlaceLocale;
  manager?: string | null;
  questions: [string, string][];
  mapLabel: string;
  rating?: VisitorRating;
  children: ReactNode;
};

export default function ExpandedVisitorGuide({ place, locale, manager, questions, mapLabel, rating, children }: VisitorGuideProps) {
  const data = expandedVisitors[place.slug];
  const details = visitDetails[place.slug];
  if (!data || !details) return null;

  const t = place.text[locale];
  const content = data.text[locale];
  const labels = visitorSections[locale];
  const [information, addressLabel, operatorLabel, arrivalLabel, , website] = visitLabels[locale];
  const [hoursLabel, priceLabel, , routeLabel, tipsLabel, photoLabel] = itineraryLabels[locale];
  const [, , , lodgingLabel, reviewsLabel] = guideLabels[locale];
  const [, arrival, admission] = details.text[locale];
  const schedule = visitorSchedules[place.slug];
  const access = accessByKind[data.kind];
  const cityGuide = cityGuideDetails[place.slug];
  const cityVisit = cityGuide?.text[locale];
  const cityHours = cityVisit && 'hours' in cityVisit ? cityVisit.hours : undefined;
  const cityPrice = cityVisit && 'price' in cityVisit ? cityVisit.price : undefined;
  const accessDescription = cityGuide?.visitType === 'closed' ? admission : undefined;
  const freeAdmission = cityGuide?.visitType === 'gallery' ? admission : undefined;
  const address = locale === 'en' ? details.address : data.addresses[locale];
  const photoTip = expandedNearbyPhoto(place.slug, locale);
  const nearby = (podilWalkLinks[place.slug] ?? []).map(getPlace).filter((stop): stop is Place => Boolean(stop));
  const operatorSource = nearbyOperators[place.slug]?.source ?? (cityGuide?.manager ? ('managementSource' in cityGuide ? cityGuide.managementSource ?? cityGuide.website : cityGuide.website) : undefined);
  const northNote = northVisitNote(place.slug, locale);
  const editorial = northEditorialLabels[locale];
  const originalMap = northNote ? northOriginalMap(place.slug) : undefined;
  const additionalPhoto = northNote ? northAdditionalPhoto(place.slug) : undefined;
  const nextStop = northNote && cityGuide ? getPlace(cityGuide.nearby) : undefined;
  const headingClass = 'font-display text-2xl font-semibold mb-4';
  const mapLink = <a className="underline" href={place.map} target="_blank" rel="noopener noreferrer">{mapLabel}</a>;

  const aboutPlace = (
    <section id="about-place" className="rounded-xl p-6 space-y-3" style={{ background: 'var(--bg-secondary)' }}>
      <h2 className="font-display text-2xl font-semibold">
        {expandedNearbyLabels[locale].about} {t.name}
      </h2>
      {manager && (
        <p>
          <strong>{expandedNearbyLabels[locale].management}</strong>{' · '}
          {operatorSource ? <a className="underline" href={operatorSource}>{manager}</a> : manager}
        </p>
      )}
      <p className="leading-relaxed">{t.history}</p>
      {northNote && !manager && (
        <p className="text-sm">
          <a className="underline" href={details.website}>{editorial.infoSource}</a>
        </p>
      )}
    </section>
  );

  return (
    <article className="section-padding">
      <div className="max-w-4xl mx-auto space-y-10">
        {northNote && aboutPlace}
        <section>
          <h2 className={headingClass}>{labels.intro} {t.name}</h2>
          {northNote ? (
            <>
              <h3 className="font-semibold mb-2">{labels.suggestion}</h3>
              <p className="leading-relaxed">{northNote.note}</p>
            </>
          ) : (
            <>
              <p className="leading-relaxed">{t.visit}</p>
              {content.tip !== t.visit && (
                <>
                  <h3 className="font-semibold mt-4 mb-2">{labels.suggestion}</h3>
                  <p className="leading-relaxed">{content.tip}</p>
                </>
              )}
            </>
          )}
        </section>

        {!northNote && aboutPlace}

        <section>
          <h2 className={headingClass}>{information}</h2>
          <dl className="grid gap-3 sm:grid-cols-2">
            {[
              [addressLabel, address],
              [labels.kind, attractionKinds[data.kind][locale]],
              ...(manager ? [[operatorLabel, manager]] : []),
            ].map(([label, value]) => (
              <div key={label} className="p-3 rounded-lg" style={{ background: 'var(--bg-secondary)' }}>
                <dt className="font-semibold">{label}</dt><dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="visitor-hours">
          <h2 className={headingClass}>{hoursLabel}</h2>
          <p>{schedule?.hours?.[locale] ?? accessDescription ?? cityHours ?? access.hours[locale]}</p>
          <a className="underline inline-block mt-2" href={schedule?.url ?? details.website}>{labels.venueLink}</a>
        </section>

        <section>
          <h2 className={headingClass}>{priceLabel}</h2>
          <p>{schedule?.price?.[locale] ?? accessDescription ?? cityPrice ?? freeAdmission ?? access.price[locale]}</p>
          {schedule?.ticketUrl && <a className="underline inline-block mt-2" href={schedule.ticketUrl}>{labels.venueLink}</a>}
        </section>

        <section>
          <h2 className={headingClass}>{arrivalLabel}</h2>
          <p className="leading-relaxed">{arrival}</p>
        </section>

        {!northNote && <section>
          <h2 className={headingClass}>{labels.feature}</h2>
          <h3 className="font-semibold mb-2">{labels.merit}</h3>
          <p className="leading-relaxed">{content.highlight}</p>
        </section>}

        <section>
          <h2 className={headingClass}>{routeLabel}</h2>
          <ol className="list-decimal pl-6 space-y-2">
            <li>{arrival}</li>
            <li>{northNote?.route ?? content.highlight}</li>
            {nextStop && <li>
              {({ zh: '接着游览', en: 'Continue to', uk: 'Далі відвідайте', ru: 'Дальше посетите' })[locale]}{' '}
              <a className="underline" href={`/${locale}/places/${nextStop.slug}`}>{nextStop.text[locale].name}</a>
            </li>}
            {!northNote && nearby.length > 0 && <li>
              {({ zh: '接着走到', en: 'Continue to', uk: 'Далі пройдіть до', ru: 'Дальше пройдите к' })[locale]}{' '}
              {nearby.map((stop, index) => <span key={stop.slug}>
                {index > 0 ? ' · ' : ''}<a className="underline" href={`/${locale}/places/${stop.slug}`}>{stop.text[locale].name}</a>
              </span>)}
            </li>}
          </ol>
        </section>

        <section>
          <h2 className={headingClass}>{tipsLabel}</h2>
          <p className="leading-relaxed">{admission}</p>
        </section>

        {photoTip && <section>
          <h2 className={headingClass}>{photoLabel}</h2>
          {northNote ? (
            <>
              <p className="mb-4 leading-relaxed">{photoTip}</p>
              <figure className="space-y-2">
                <img className="w-full rounded-xl max-h-[38rem] object-contain" src={place.photo} alt={t.name} loading="lazy" decoding="async" />
                <figcaption className="text-sm">
                  <a className="underline" href={place.photoSource}>{editorial.photoSource}</a>
                </figcaption>
              </figure>
              {additionalPhoto && (
                <figure className="mt-6 space-y-2">
                  <img className="w-full rounded-xl max-h-[38rem] object-contain" src={additionalPhoto.src}
                    alt={additionalPhoto.caption[locale]} loading="lazy" decoding="async" />
                  <figcaption className="text-sm">
                    {additionalPhoto.caption[locale]}{' · '}
                    <a className="underline" href={additionalPhoto.source}>{editorial.photoSource}</a>
                  </figcaption>
                </figure>
              )}
            </>
          ) : <p className="leading-relaxed">{photoTip}</p>}
        </section>}

        <section>
          <h2 className={headingClass}>{lodgingLabel}</h2>
          <p className="leading-relaxed">{lodgingAreas[data.area][locale]}</p>
        </section>

        <section id="visitor-reviews">
          <h2 className={headingClass}>{reviewsLabel}</h2>
          <a className="underline" href={rating?.url ?? place.map} target="_blank" rel="noopener noreferrer">
            {rating ? `${rating.platform ?? 'Tripadvisor'} ${rating.score}/5 (${rating.count})` : labels.reviewLink}
          </a>
          {rating?.checked && <p className="mt-2 text-sm">{ui[locale].checked}{' · '}<time dateTime={rating.checked}>{rating.checked}</time></p>}
        </section>

        <section>
          <h2 className={headingClass}>{ui[locale].faq}</h2>
          <div className="space-y-4">
            {questions.map(([q, a]) => <div key={q}><h3 className="font-semibold">{q}</h3><p>{a}</p></div>)}
          </div>
        </section>

        <section id="visitor-map">
          <h2 className={headingClass}>{labels.finalMap}</h2>
          <p>{address}</p>
          <div className="flex flex-wrap gap-4 mt-3">
            {mapLink}
            {originalMap && originalMap !== place.map && (
              <a className="underline" href={originalMap} target="_blank" rel="noopener noreferrer">{editorial.mapListing}</a>
            )}
            <a className="underline" href={details.website}>{website}</a>
          </div>
        </section>

        {children}
      </div>
    </article>
  );
}
