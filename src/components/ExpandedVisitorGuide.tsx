import type { ReactNode } from 'react';
import type { Place, PlaceLocale } from '@/lib/places';
import type { VisitorPlan } from '@/lib/kyiv-visitor-plan';
import { expandedNearbyLabels } from '@/lib/expanded-nearby';
import { attractionKinds, visitorSections } from '@/lib/expanded-nearby-visitor';
import { northAdditionalPhoto, northEditorialLabels } from '@/lib/kyiv-north-editorial';
import { northOriginalMap } from '@/lib/kyiv-surroundings';
import { guideLabels } from '@/lib/nearby-guide-details';
import { itineraryLabels } from '@/lib/nearby-itineraries';
import { visitLabels } from '@/lib/place-visit';
import { ui } from '@/lib/place-ui';

type VisitorGuideProps = {
  place: Place;
  locale: PlaceLocale;
  plan: VisitorPlan;
  mapLabel: string;
  children: ReactNode;
};

export default function ExpandedVisitorGuide({ place, locale, plan, mapLabel, children }: VisitorGuideProps) {
  const t = place.text[locale];
  const labels = visitorSections[locale];
  const [information, addressLabel, operatorLabel, arrivalLabel, , website] = visitLabels[locale];
  const [hoursLabel, priceLabel, highlightsLabel, routeLabel, tipsLabel, photoLabel] = itineraryLabels[locale];
  const [, walkLabel, , lodgingLabel, reviewsLabel] = guideLabels[locale];
  const { manager, north: northNote, rating } = plan;
  const editorial = northEditorialLabels[locale];
  const originalMap = northOriginalMap(place.slug);
  const additionalPhoto = northAdditionalPhoto(place.slug);
  const nextStop = plan.nearby[0];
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
          {plan.managementSource ? <a className="underline" href={plan.managementSource}>{manager}</a> : manager}
        </p>
      )}
      {plan.summaries.map(summary => <p className="leading-relaxed" key={summary}>{summary}</p>)}
      {!manager && (
        <p className="text-sm">
          <a className="underline" href={plan.visitorSource}>{editorial.infoSource}</a>
        </p>
      )}
    </section>
  );

  return (
    <article className="section-padding">
      <div className="max-w-4xl mx-auto space-y-10">
        {northNote && aboutPlace}
        <section id="visitor-intro">
          <h2 className={headingClass}>{labels.intro} {t.name}</h2>
          <p className="leading-relaxed">{northNote ? t.description : t.visit}</p>
        </section>
        <section id="visitor-suggestions">
          <h2 className={headingClass}>{labels.suggestion}</h2>
          <p className="leading-relaxed">{plan.suggestion ?? plan.tips ?? plan.arrival}</p>
        </section>
        <section id="visitor-features">
          <h2 className={headingClass}>{labels.feature}</h2>
          <p className="leading-relaxed">{plan.feature}</p>
        </section>

        {!northNote && aboutPlace}

        <section id="visitor-basics">
          <h2 className={headingClass}>{information}</h2>
          <table className="w-full border-separate border-spacing-y-2 text-left">
            <tbody>
              {[
                [addressLabel, plan.address],
                [labels.kind, attractionKinds[plan.kind][locale]],
                ...(plan.manager ? [[operatorLabel, plan.manager]] : []),
              ].map(([label, value]) => (
                <tr key={label} style={{ background: 'var(--bg-secondary)' }}>
                  <th scope="row" className="p-3 align-top font-semibold rounded-l-lg">{label}</th>
                  <td className="p-3 rounded-r-lg break-words">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="flex flex-wrap gap-4 mt-4">
            <a href="#visitor-hours" className="underline">{hoursLabel}</a>
            <a href="#visitor-tickets" className="underline">{priceLabel}</a>
            {mapLink}
          </div>
        </section>

        <section id="visitor-hours">
          <h2 className={headingClass}>{hoursLabel}</h2>
          <p>{plan.hours}</p>
          <a className="underline inline-block mt-2" href={plan.visitorSource}>{editorial.infoSource}</a>
        </section>

        <section id="visitor-tickets">
          <h2 className={headingClass}>{priceLabel}</h2>
          <p>{plan.price}</p>
          {plan.ticketUrl && <a className="underline inline-block mt-2" href={plan.ticketUrl}>{labels.venueLink}</a>}
        </section>

        <section id="visitor-transport">
          <h2 className={headingClass}>{arrivalLabel}</h2>
          <p className="leading-relaxed">{plan.arrival}</p>
        </section>

        <section id="visitor-highlights">
          <h2 className={headingClass}>{highlightsLabel}</h2>
          <p className="leading-relaxed">{plan.additionalHighlights ?? (plan.feature === plan.photo ? t.history : plan.photo)}</p>
        </section>

        <section id="visitor-route">
          <h2 className={headingClass}>{routeLabel}</h2>
          <ol className="list-decimal pl-6 space-y-2">
            {plan.steps.map(step => <li key={step}>{step}</li>)}
            {nextStop && <li>
              {({ zh: '接着游览', en: 'Continue to', uk: 'Далі відвідайте', ru: 'Дальше посетите' })[locale]}{' '}
              <a className="underline" href={`/${locale}/places/${nextStop.slug}`}>{nextStop.text[locale].name}</a>
            </li>}
          </ol>
          {plan.additionalRoute && (
            <>
              <h3 className="font-semibold mt-4 mb-2">{walkLabel}</h3>
              <ol className="list-decimal pl-6 space-y-2">
                {plan.additionalRoute.map(step => <li key={step}>{step}</li>)}
              </ol>
            </>
          )}
        </section>

        <section id="visitor-tips">
          <h2 className={headingClass}>{tipsLabel}</h2>
          <p className="leading-relaxed">{plan.tips ?? plan.admission ?? [plan.hours, plan.price].join(' ')}</p>
          {plan.tips && plan.admission && plan.admission !== plan.tips && <p className="mt-3">{plan.admission}</p>}
        </section>

        <section id="visitor-photos">
          <h2 className={headingClass}>{photoLabel}</h2>
          <p className="mb-4 leading-relaxed">{plan.photo}</p>
          {plan.additionalPhotoTip && <p className="mb-4 leading-relaxed">{plan.additionalPhotoTip}</p>}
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
        </section>

        <section id="visitor-lodging">
          <h2 className={headingClass}>{lodgingLabel}</h2>
          <p className="leading-relaxed">{plan.lodging}</p>
        </section>

        <section id="visitor-reviews">
          <h2 className={headingClass}>{reviewsLabel}</h2>
          <a className="underline" href={rating?.url ?? place.map} target="_blank" rel="noopener noreferrer">
            {rating ? `${plan.platform} ${rating.score}/5 (${rating.count})` : labels.reviewLink}
          </a>
          {plan.checked && <p className="mt-2 text-sm">{ui[locale].checked}{' · '}<time dateTime={plan.checked}>{plan.checked}</time></p>}
          {plan.reviewSummary && <p className="mt-3">{plan.reviewSummary}</p>}
        </section>

        <section id="visitor-faq">
          <h2 className={headingClass}>{ui[locale].faq}</h2>
          <div className="space-y-4">
            {plan.visitorQuestions.map(([q, a]) => <div key={q}><h3 className="font-semibold">{q}</h3><p>{a}</p></div>)}
          </div>
        </section>

        <section id="visitor-map">
          <h2 className={headingClass}>{labels.finalMap}</h2>
          <p>{plan.address}</p>
          <div className="flex flex-wrap gap-4 mt-3">
            {mapLink}
            {originalMap && originalMap !== place.map && (
              <a className="underline" href={originalMap} target="_blank" rel="noopener noreferrer">{editorial.mapListing}</a>
            )}
            <a className="underline" href={plan.visitorSource}>{website}</a>
            {plan.otherVisitorSources.map(url => <a className="underline" href={url} key={url}>{editorial.infoSource} · {new URL(url).hostname}</a>)}
          </div>
        </section>

        {plan.related.length > 0 && <nav aria-label={ui[locale].index} className="flex flex-wrap gap-4">
          {plan.related.map(stop => <a className="underline" key={stop.slug} href={'/' + locale + '/places/' + stop.slug}>{stop.text[locale].name}</a>)}
        </nav>}
        {children}
      </div>
    </article>
  );
}
