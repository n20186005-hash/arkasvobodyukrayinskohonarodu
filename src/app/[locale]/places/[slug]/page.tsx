import ExpandedVisitorGuide from '@/components/ExpandedVisitorGuide';
import { expandedVisitorRatings, expandedVisitors, visitorSchedules, visitorSections } from '@/lib/expanded-nearby-visitor';
import { expandedNearbyLabels, expandedNearbyPhoto, nearbyOperators } from '@/lib/expanded-nearby';
import { podilWalkLinks } from '@/lib/podil-walk';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getPlace, places, type PlaceLocale } from '@/lib/places';
import { aboutTitle, nearbyAbout } from '@/lib/nearby-about';
import { itineraryLabels, nearbyItineraries } from '@/lib/nearby-itineraries';
import { guideLabels, nearbyGuides, venueReviews } from '@/lib/nearby-guide-details';
import { nearbyAccess } from '@/lib/nearby-access';
import { northEditorialLabels, northVisitNote } from '@/lib/kyiv-north-editorial';
import { cityGuideDetails } from '@/lib/kyiv-surroundings';
import { legacyVisit } from '@/lib/kyiv-legacy-visit';
import { visitDetails, visitLabels } from '@/lib/place-visit';
import { SITE } from '@/lib/seo';
import { pageMetadata, ui } from '@/lib/place-ui';

export function generateStaticParams() { return places.map(p=>({slug:p.slug})); }
type Params = Promise<{locale:PlaceLocale; slug:string}>;
export async function generateMetadata({params}:{params:Params}) {
 const {locale,slug}=await params; const p=getPlace(slug); if(!p) return {}; const t=p.text[locale];
 return pageMetadata(locale,`/places/${slug}`,t.name,t.description,p.photo);
}
export default async function PlacePage({params}:{params:Params}) {
 const {locale,slug}=await params; const p=getPlace(slug); if(!p) notFound(); setRequestLocale(locale);
 const t=p.text[locale], labels=ui[locale];
 const about = nearbyAbout[slug]?.[locale];
 const itinerary = nearbyItineraries[slug]?.[locale];
 const [hoursLabel, priceLabel, highlightsLabel, routeLabel, tipsLabel, photoLabel] = itineraryLabels[locale];
 const [lookLabel, walkLabel, cameraLabel, lodgingLabel, reviewsLabel] = guideLabels[locale];
 const guide = nearbyGuides[slug]?.[locale];
 const review = venueReviews[slug];
 const extras = review?.text[locale];
 const access = nearbyAccess[slug];
 const accessText = access?.text[locale];
 const details = visitDetails[slug];
 const photoTip = expandedNearbyPhoto(slug, locale);
 const visitorData = expandedVisitors[slug];
 const expandedRating = expandedVisitorRatings[slug];
 const cityGuideText = cityGuideDetails[slug]?.text[locale];
 const cityHours = cityGuideText && 'hours' in cityGuideText ? cityGuideText.hours : undefined;
 const heroHours = visitorSchedules[slug]?.hours?.[locale] ?? itinerary?.hours ?? cityHours;
 const expandedLabels = expandedNearbyLabels[locale];
 const nearbyNames = (podilWalkLinks[slug] ?? []).slice(0, 2).map(stop => getPlace(stop)?.text[locale].name).filter((name): name is string => Boolean(name));
 const localizedAddress = visitorData && locale !== 'en' ? visitorData.addresses[locale] : undefined;
 const questions: [string, string][] = [...t.faq, ...(extras?.[2] ?? [])].map(([question, answer]) => [
   question,
   localizedAddress && answer === details?.address ? localizedAddress : answer,
 ]);
 if (photoTip && nearbyNames.length && !t.faq.some(([question]) => /下一站|还能看|然后|next|nearby|далі|поруч|дальше|рядом/i.test(question))) {
   questions.push([
     { zh: '看完可以接哪一站？', en: 'What can I visit next?', uk: 'Куди піти далі після огляду?', ru: 'Куда пойти дальше после осмотра?' }[locale],
     new Intl.ListFormat(locale).format(nearbyNames),
   ]);
 }
 const legacy = legacyVisit(slug, locale);
 const siteOperator = nearbyOperators[slug] ?? legacy?.operator;
 const manager = siteOperator?.names[locale] ?? details?.text[locale][0];
 const northNote = northVisitNote(slug, locale);
 if (northNote) {
   questions.push([northEditorialLabels[locale].faq, northNote.route]);
 } else if (visitorData) {
   const labels = visitorSections[locale];
   const content = visitorData.text[locale];
   questions.push([labels.faqAccess, content.highlight], [labels.faqTip, content.tip]);
 }
 const mapLabel = northNote ? `${northEditorialLabels[locale].map} ${t.name}` : photoTip ? `${expandedLabels.map} ${t.name}` : labels.map;
 const visitSteps = [...new Set([details?.text[locale][1], t.visit].filter((step): step is string => Boolean(step)))];
 const [information, address, operator, arrival, tickets, website] = visitLabels[locale];
 const faq={'@context':'https://schema.org','@type':'FAQPage',mainEntity:questions.map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))};
 const localeBase = `${SITE.baseUrl}/${locale}`;
 const placeUrl = `${localeBase}/places/${slug}`;
 const locationAddress = localizedAddress ?? details?.address ?? legacy?.address ?? accessText?.[0];
 const structuredData = {
   '@context': 'https://schema.org',
   '@graph': [
     {
       '@type': 'TouristAttraction',
       '@id': `${placeUrl}#attraction`,
       name: t.name,
       description: t.description,
       url: placeUrl,
       image: `${SITE.baseUrl}${p.photo}`,
       hasMap: p.map,
       ...(locationAddress && { address: locationAddress }),
     },
     {
       '@type': 'BreadcrumbList',
       itemListElement: [
         { '@type': 'ListItem', position: 1, name: labels.home, item: localeBase },
         { '@type': 'ListItem', position: 2, name: labels.index, item: `${localeBase}/places` },
         { '@type': 'ListItem', position: 3, name: t.name, item: placeUrl },
       ],
     },
   ],
 };
 const sources = (<section className="text-sm"><p><a className="underline" href={p.source} target="_blank" rel="noopener noreferrer">{labels.sources}: {(p.source.includes('philarmonia.com.ua') || p.source.includes('pinchukartcentre.org')) ? t.name : p.source.includes('/trips/') ? 'Kyiv city route' : (p.source.includes('vm.ukma.edu.ua') || p.source.includes('kyivhistorymuseum.org.ua') || p.source.includes('apteka-museum.com') || p.source.includes('nmiu.org') || p.source.includes('onestreet.kiev.ua')) ? t.name : (p.source.includes('visitkyiv.com') || p.source.includes('app.visit.kyiv.ua')) ? 'Visit Kyiv' : p.source.includes('wikipedia.org') ? 'Wikipedia' : p.source.includes('unesco.org') ? 'UNESCO' : p.source.includes('kplavra.kyiv.ua') ? 'Kyiv-Pechersk Lavra National Preserve' : p.source.includes('travels.in.ua') ? 'Travels in Ukraine' : p.source.includes('knuba.edu.ua') ? 'Kyiv National University of Construction and Architecture' : 'Kyiv city guide'}</a>{p.extraSource && <> · <a className="underline" href={p.extraSource} target="_blank" rel="noopener noreferrer">{p.extraSource.includes('visitkyiv.com') ? 'Visit Kyiv' : p.extraSource.includes('khanenko.museum') ? 'Khanenko Museum' : p.extraSource.includes('opera.com.ua') ? 'National Opera of Ukraine' : p.extraSource.includes('warmuseum.kyiv.ua') ? 'National Museum of the History of Ukraine in the Second World War' : p.extraSource.includes('/trips/') ? 'Kyiv city route' : 'Kyiv city guide'}</a></>}</p><p className="mt-2">{labels.photo}: <a className="underline" href={p.photoSource} target="_blank" rel="noopener noreferrer">{p.photographer}</a>{p.slug !== 'pinchuk-art-centre' && (p.photoLicense || /pexels\.com|unsplash\.com/.test(p.photoSource)) && <> · {!p.photoLicense && <>{labels.edited} · </>}<a className="underline" href={p.photoLicense ?? (p.photoSource.includes("unsplash.com") ? "https://unsplash.com/license" : "https://www.pexels.com/license/")}>{p.photoLicense ? (p.photoLicense.includes("/by-sa/") ? (p.photoLicense.includes("/3.0/") ? "CC BY-SA 3.0" : "CC BY-SA 4.0") : "CC BY 4.0") : p.photoSource.includes("unsplash.com") ? "Unsplash License" : "Pexels License"}</a></>}</p></section>);
 return <><Header/><main><div className="relative min-h-[420px] flex items-end px-6 pb-14 pt-28 text-white" style={{background:'#24313e'}}><img src={p.photo} alt={t.name} className="absolute inset-0 w-full h-full object-cover opacity-50" style={{objectFit:['kyiv-founders-monument','berestove-church','shevchenko-park','national-opera'].includes(p.slug) ? 'contain' : 'cover',objectPosition:p.slug === 'volodymyrska-hill' ? 'center 40%' : p.slug === 'kyiv-funicular' ? 'center 53%' : ['sophia-square','trinity-gate-church'].includes(p.slug) ? 'center 30%' : p.slug === 'trukhaniv-island' ? 'center 40%' : ['motherland-monument','sophia-bell-tower'].includes(p.slug) ? 'center 25%' : ['golden-gate','volodymyr-monument'].includes(p.slug) ? 'center 0%' : 'center 72%'}}/><div className="relative max-w-5xl w-full mx-auto"><p className="mb-3"><a href={`/${locale}`}>{labels.home}</a> › <a href={`/${locale}/places`}>{labels.index}</a></p><h1 className="font-display text-4xl sm:text-5xl font-semibold [overflow-wrap:anywhere]">{t.name}</h1><p className="mt-4 max-w-2xl">{t.description}</p>{(review || expandedRating) ? <a className="inline-block mt-2 underline" href="#visitor-reviews">{expandedRating?.platform ?? 'Tripadvisor'} {(review ?? expandedRating)?.score}/5 ({(review ?? expandedRating)?.count})</a> : visitorData && <a className="inline-block mt-2 underline" href="#visitor-reviews">{visitorSections[locale].reviewLink}</a>}
 {heroHours ? <p className="mt-2">{heroHours}</p> : visitorData && <a className="block mt-2 underline" href="#visitor-hours">{hoursLabel}</a>}<a href={p.map} className="inline-block mt-4 underline" target="_blank" rel="noopener noreferrer">{mapLabel}</a></div></div>
 {visitorData && details ? (
   <ExpandedVisitorGuide place={p} locale={locale} manager={manager} mapLabel={mapLabel} questions={questions} rating={review ?? expandedRating}>
     {sources}
   </ExpandedVisitorGuide>
 ) : <article className="section-padding"><div className="max-w-4xl mx-auto space-y-10">
 {photoTip && (
   <section id="about-place" className="rounded-xl p-6 space-y-3" style={{ background: 'var(--bg-secondary)' }}>
     <h2 className="font-display text-2xl font-semibold">{expandedLabels.about} {t.name}</h2>
     {manager && (
       <p><strong>{expandedLabels.management}</strong>{' · '}
         {siteOperator ? <a className="underline" href={siteOperator.source}>{manager}</a> : manager}
       </p>
     )}
     <p className="leading-relaxed">{about ?? t.history}</p>
     {details && <p><strong>{expandedLabels.visiting}</strong>{' · '}{details.text[locale][2]}</p>}
   </section>
 )}
 {(about || manager) && !photoTip && (
   <section className="rounded-xl p-6" style={{ background: 'var(--bg-secondary)' }}>
     <h2 className="font-display text-2xl font-semibold mb-4">{aboutTitle[locale]}</h2>
     {manager && <p className="mb-3"><strong>{expandedLabels.management}</strong>{' · '}
       {siteOperator ? <a className="underline" href={siteOperator.source}>{manager}</a> : manager}
     </p>}
     <p className="leading-relaxed">{about ?? t.history}</p>
   </section>
 )}
 {legacy && !access && !details && (
   <section>
     <h2 className="font-display text-2xl font-semibold mb-4">{information}</h2>
     <dl className="grid gap-4">
       <div><dt className="font-semibold">{address}</dt><dd>{legacy.address}</dd></div>
       <div><dt className="font-semibold">{arrival}</dt><dd>{legacy.arrival}</dd></div>
       <div><dt className="font-semibold">{tickets}</dt><dd><a className="underline" href={siteOperator?.source ?? p.source}>{website}</a></dd></div>
     </dl>
   </section>
 )}
 {access && accessText && (
   <section>
     <h2 className="font-display text-2xl font-semibold mb-4">{information}</h2>
     <dl className="grid gap-4">
       <div><dt className="font-semibold">{address}</dt><dd>{accessText[0]}</dd></div>
       <div><dt className="font-semibold">{hoursLabel}</dt><dd>{accessText[1]}</dd></div>
       <div><dt className="font-semibold">{priceLabel}</dt><dd>{accessText[2]}</dd></div>
       {details?.text[locale][0] && <div><dt className="font-semibold">{operator}</dt><dd>{details.text[locale][0]}</dd></div>}
       <div>
         <dt className="font-semibold">{arrival}</dt>
         <dd>{details && <p>{details.text[locale][1]}</p>}<a className="underline" href={p.map}>{mapLabel}</a></dd>
       </div>
     </dl>
     <a className="inline-block mt-4 underline" href={access.url}>{website}</a>
   </section>
 )}
 {details && !access && (
   <section>
     <h2 className="font-display text-2xl font-semibold mb-4">{information}</h2>
     <dl className="grid gap-4">
       <div><dt className="font-semibold">{address}</dt><dd>{details.address}</dd></div>
       {details.text[locale][0] && <div><dt className="font-semibold">{operator}</dt><dd>{details.text[locale][0]}</dd></div>}
       <div><dt className="font-semibold">{arrival}</dt><dd>{details.text[locale][1]}</dd></div>
       <div><dt className="font-semibold">{tickets}</dt><dd>{details.text[locale][2]}</dd></div>
     </dl>
     <a className="inline-block mt-4 underline" href={details.website}>{website}</a>
   </section>
 )}
 {['european-square', 'khreshchatyi-park', 'kyiv-puppet-theatre', 'kyiv-water-museum', 'ukrainian-house', 'khreshchatyk-street', 'bessarabskyi-market', 'shevchenko-park', 'taras-shevchenko-museum', 'pinchuk-art-centre', 'st-volodymyr-cathedral', 'fomin-botanical-garden'].includes(slug) && (
   <nav aria-label={labels.index} className="flex flex-wrap gap-4">
     {['national-philharmonic', 'kyiv-puppet-theatre', 'kyiv-water-museum', 'ukrainian-house', 'bessarabskyi-market', 'taras-shevchenko-museum', 'pinchuk-art-centre', 'st-volodymyr-cathedral', 'fomin-botanical-garden'].filter(venue => venue !== slug).map(venue => (
       <a className="underline" key={venue} href={`/${locale}/places/${venue}`}>{getPlace(venue)?.text[locale].name}</a>
     ))}
   </nav>
 )}
 {guide && (
   <section className="space-y-4">
     <h2 className="font-display text-2xl font-semibold">{lookLabel}</h2>
     <p className="leading-relaxed">{guide[0]}</p>
     <h3 className="font-semibold">{walkLabel}</h3>
     <ol className="list-decimal pl-6 space-y-2">
       {guide[1].split('|').map(step => <li key={step}>{step}</li>)}
     </ol>
     <h3 className="font-semibold">{cameraLabel}</h3>
     <p>{guide[2]}</p>
   </section>
 )}
 {!review && (
   <section className="space-y-4" id="visitor-reviews">
     <h2 className="font-display text-2xl font-semibold">{reviewsLabel}</h2>
     <a className="underline" href={expandedRating?.url ?? p.map} target="_blank" rel="noopener noreferrer">
       {expandedRating ? `${expandedRating.platform ?? 'Tripadvisor'} ${expandedRating.score}/5 (${expandedRating.count})` : { uk: 'Відгуки на Google Maps', ru: 'Отзывы на Google Maps', en: 'Reviews on Google Maps', zh: '在 Google 地图查看游客评价' }[locale]}
     </a>
     {expandedRating?.checked && <p className="text-sm">{labels.checked}{' · '}<time dateTime={expandedRating.checked}>{expandedRating.checked}</time></p>}
   </section>
 )}
 {review && extras && (
   <section className="space-y-4" id="visitor-reviews">
     <h2 className="font-display text-2xl font-semibold">{reviewsLabel}</h2>
     <a className="underline" href={review.url} target="_blank" rel="noopener noreferrer">
       Tripadvisor {review.score}/5 ({review.count})
     </a>
     <p>{extras[1]}</p>
     <h3 className="font-semibold">{lodgingLabel}</h3>
     <p>{extras[0]}</p>
   </section>
 )}
 {itinerary && (
   <>
     <section>
       <h2 className="font-display text-2xl font-semibold mb-4">{highlightsLabel}</h2>
       <p className="leading-relaxed">{itinerary.highlights}</p>
     </section>
     <section>
       <h2 className="font-display text-2xl font-semibold mb-4">{hoursLabel}</h2>
       <p>{itinerary.hours}</p>
       <h3 className="font-semibold mt-4">{priceLabel}</h3>
       <p>{itinerary.price}</p>
     </section>
     <section>
       <h2 className="font-display text-2xl font-semibold mb-4">{routeLabel}</h2>
       <ol className="list-decimal pl-6 space-y-2">
         {itinerary.steps.map(step => <li key={step}>{step}</li>)}
       </ol>
     </section>
     <section>
       <h2 className="font-display text-2xl font-semibold mb-4">{tipsLabel}</h2>
       <p>{itinerary.tips}</p>
       <h3 className="font-semibold mt-4">{photoLabel}</h3>
       <p>{itinerary.photo}</p>
     </section>
   </>
 )}
 {(!photoTip || about) && <section><h2 className="font-display text-2xl font-semibold mb-4">{labels.history}</h2><p className="leading-relaxed">{t.history}</p></section>}
 <section>
   <h2 className="font-display text-2xl font-semibold mb-4">{labels.visit}</h2>
   {photoTip ? (
     <div className="space-y-4">
       <h3 className="font-semibold">{walkLabel}</h3>
       <ol className="list-decimal pl-6 space-y-2">
         {visitSteps.map(step => <li key={step}>{step}</li>)}
       </ol>
       <h3 className="font-semibold">{cameraLabel}</h3>
       <p>{photoTip}</p>
     </div>
   ) : <p className="leading-relaxed">{t.visit}</p>}{podilWalkLinks[slug] && (
   <p className="mt-3 leading-relaxed">
     {{ uk: 'Зупинки на цій прогулянці', ru: 'Остановки на этой прогулке', en: 'Stops along this walk', zh: '这条步行路线上的其他景点' }[locale]}{' · '}
     {podilWalkLinks[slug].map((stop, index) => (
       <span key={stop}>{index > 0 && ' · '}<a className="underline" href={`/${locale}/places/${stop}`}>{getPlace(stop)?.text[locale].name}</a></span>
     ))}
   </p>
 )}<a className="inline-block mt-4 underline" href={p.map} target="_blank" rel="noopener noreferrer">{mapLabel}</a></section><section><h2 className="font-display text-2xl font-semibold mb-4">{labels.faq}</h2><div className="space-y-4">{questions.map(([q,a])=><div key={q}><h3 className="font-semibold">{q}</h3><p>{a}</p></div>)}</div></section>{sources}</div></article>}</main><Footer/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(faq).replace(/</g,'\\u003c')}}/><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}/></>;
}
