import { getVisitorPlan } from '@/lib/kyiv-visitor-plan';
import { visitorSections } from '@/lib/expanded-nearby-visitor';
import { northEditorialLabels } from '@/lib/kyiv-north-editorial';
import ExpandedVisitorGuide from '@/components/ExpandedVisitorGuide';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getPlace, places, type PlaceLocale } from '@/lib/places';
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
 const plan = getVisitorPlan(p, locale);
 const mapLabel = (plan.north ? northEditorialLabels[locale].map : labels.map + ' ·') + ' ' + t.name;
 const faq = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: plan.visitorQuestions.map(([q, a]) => ({
   '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a },
 })) };
 const localeBase = `${SITE.baseUrl}/${locale}`;
 const placeUrl = `${localeBase}/places/${slug}`;
 const locationAddress = plan.address;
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
 return <><Header/><main><div className="relative min-h-[420px] flex items-end px-6 pb-14 pt-28 text-white" style={{background:'#24313e'}}><img src={p.photo} alt={t.name} className="absolute inset-0 w-full h-full object-cover opacity-50" style={{objectFit:['kyiv-founders-monument','berestove-church','shevchenko-park','national-opera'].includes(p.slug) ? 'contain' : 'cover',objectPosition:p.slug === 'volodymyrska-hill' ? 'center 40%' : p.slug === 'kyiv-funicular' ? 'center 53%' : ['sophia-square','trinity-gate-church'].includes(p.slug) ? 'center 30%' : p.slug === 'trukhaniv-island' ? 'center 40%' : ['motherland-monument','sophia-bell-tower'].includes(p.slug) ? 'center 25%' : ['golden-gate','volodymyr-monument'].includes(p.slug) ? 'center 0%' : 'center 72%'}}/><div className="relative max-w-5xl w-full mx-auto"><p className="mb-3"><a href={`/${locale}`}>{labels.home}</a> › <a href={`/${locale}/places`}>{labels.index}</a></p><h1 className="font-display text-4xl sm:text-5xl font-semibold [overflow-wrap:anywhere]">{t.name}</h1><p className="mt-4 max-w-2xl">{t.description}</p>{plan.rating ? <a className="inline-block mt-2 underline" href="#visitor-reviews">{plan.platform} {plan.rating.score}/5 ({plan.rating.count})</a> : <a className="inline-block mt-2 underline" href="#visitor-reviews">{visitorSections[locale].reviewLink}</a>}
 <p className="mt-2">{plan.hours}</p><a href={p.map} className="inline-block mt-4 underline" target="_blank" rel="noopener noreferrer">{mapLabel}</a></div></div>
 <ExpandedVisitorGuide place={p} locale={locale} plan={plan} mapLabel={mapLabel}>{sources}</ExpandedVisitorGuide>
</main><Footer/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(faq).replace(/</g,'\\u003c')}}/><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}/></>;
}
