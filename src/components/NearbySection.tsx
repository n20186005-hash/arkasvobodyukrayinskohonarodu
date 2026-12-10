import { expandedNearbyLabels, expandedNearbySlugs } from '@/lib/expanded-nearby';
import { useTranslations, useMessages, useLocale } from 'next-intl';
import { northEditorialLabels, northGuideSlugs } from '@/lib/kyiv-north-editorial';
import { places, type PlaceLocale } from '@/lib/places';
import { nearbyAbout } from '@/lib/nearby-about';
import RichText from './RichText';

export default function NearbySection() {
  const t = useTranslations('nearby');
  const locale = useLocale() as PlaceLocale;
  const expandedPlaces = places.filter(({ slug }) => nearbyAbout[slug] && !expandedNearbySlugs.has(slug));
  const northGuides = places.filter(({ slug }) => northGuideSlugs.has(slug));
  const newGuides = places.filter(({ slug }) => expandedNearbySlugs.has(slug) && !northGuideSlugs.has(slug));
  const messages = useMessages() as any;
  const items: Array<{ name: string; desc: string }> = messages?.nearby?.items || [];

  return (
    <section id="nearby" className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
      <div className="max-w-5xl mx-auto">
        <h2
          className="font-display text-3xl sm:text-4xl font-semibold mb-2 break-words"
          style={{ color: 'var(--text-primary)' }}
        >
          {t('title')}
        </h2>
        <div className="w-12 h-0.5 mb-8" style={{ background: 'var(--accent)' }} />

        {/* 周边语义集群描述 */}
        <p className="text-lg leading-relaxed mb-10" style={{ color: 'var(--text-secondary)' }}>
          <RichText text={t('lead')} />
        </p>

        <a href={`/${locale}/places`} className="inline-block mb-8 underline" style={{ color: 'var(--accent)' }}>
          {locale === 'uk' ? 'Переглянути місця поруч' : locale === 'ru' ? 'Посмотреть места рядом' : locale === 'zh' ? '查看周边景点' : 'Explore nearby places'}
        </a>

        <nav aria-labelledby="north-guides-heading" className="mb-8">
          <h3 id="north-guides-heading" className="font-display text-xl font-semibold mb-4">
            {northEditorialLabels[locale].home}
          </h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {northGuides.map(({ slug, text }) => (
              <li key={slug}>
                <a className="underline" style={{ color: 'var(--accent)' }} href={`/${locale}/places/${slug}`}>
                  {text[locale].name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-labelledby="nearby-guides-heading" className="mb-8">
          <h3 id="nearby-guides-heading" className="font-display text-xl font-semibold mb-4">
            {expandedNearbyLabels[locale].heading}
          </h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {newGuides.map(({ slug, text }) => (
              <li key={slug}>
                <a className="underline" style={{ color: 'var(--accent)' }} href={`/${locale}/places/${slug}`}>
                  {text[locale].name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
          {expandedPlaces.map(({ slug, text }) => (
            <li key={slug}>
              <a className="underline" style={{ color: 'var(--accent)' }} href={`/${locale}/places/${slug}`}>
                {text[locale].name}
              </a>
            </li>
          ))}
        </ul>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {items.map((item, i) => (
            <div
              key={i}
              className="rounded-xl p-6"
              style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)' }}
            >
              <h3
                className="font-display text-lg font-semibold mb-2"
                style={{ color: 'var(--text-primary)' }}
              >
                {item.name}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
