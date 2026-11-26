import { about } from '../data/siteData';
import { asset } from '../lib/asset';
import { Eyebrow } from './SectionHeader';

export default function About() {
  return (
    <section id="sobre" className="bg-white py-24 lg:py-32">
      <div className="wrap grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <div data-reveal>
            <Eyebrow>{about.eyebrow}</Eyebrow>
            <h2 className="mt-5 max-w-[14ch] font-display text-[clamp(2.4rem,5vw,4.25rem)] font-semibold leading-[1.02] tracking-tight">
              {about.title}
            </h2>
            <p className="mt-7 max-w-[46ch] text-lg leading-relaxed text-navy/70">{about.description}</p>
          </div>
          <dl className="mt-10 border-t border-navy/10" data-reveal>
            {about.areas.map(({ title, text }) => (
              <div key={title} className="grid gap-1 border-b border-navy/10 py-5 sm:grid-cols-[11rem_1fr] sm:gap-6">
                <dt className="font-display text-lg font-semibold">{title}</dt>
                <dd className="text-navy/70">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="lg:col-span-6 lg:col-start-7" data-reveal>
          <div className="overflow-hidden rounded-lg bg-ocean">
            <img
              src={asset(about.image)}
              alt={about.alt}
              width={about.size[0]}
              height={about.size[1]}
              loading="lazy"
              decoding="async"
              className="aspect-[4/5] size-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
