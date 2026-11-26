import { gallery } from '../data/siteData';
import { asset } from '../lib/asset';
import SectionHeader from './SectionHeader';

export default function Gallery() {
  return (
    <section id="projectos" className="bg-navy py-24 text-white lg:py-32">
      <div className="wrap">
        <SectionHeader dark eyebrow={gallery.eyebrow} title={gallery.title} description={gallery.description}>
          {gallery.illustrative && <p className="mt-5 max-w-[44ch] text-sm text-white/60">{gallery.illustrativeNote}</p>}
        </SectionHeader>
        <ul className="mt-14 grid auto-rows-[8.5rem] grid-cols-2 gap-3 sm:auto-rows-[11rem] sm:gap-4 lg:mt-20 lg:auto-rows-[3.25rem] lg:grid-cols-12">
          {gallery.items.map(({ src, size, alt, className }) => (
            <li key={src} className={`group overflow-hidden rounded-lg bg-ocean ${className}`} data-reveal>
              <img
                src={asset(src)}
                alt={alt}
                width={size[0]}
                height={size[1]}
                loading="lazy"
                decoding="async"
                className="size-full object-cover transition-transform duration-700 ease-soft group-hover:scale-[1.03]"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
