import { asset } from '../lib/asset';

export default function ServiceCard({ item }) {
  const [width, height] = item.size;
  return (
    <article
      className={`group relative isolate aspect-[4/5] overflow-hidden rounded-lg bg-ocean sm:aspect-[4/3] lg:aspect-auto ${item.className}`}
      data-reveal
    >
      <img
        src={asset(item.image)}
        alt={item.alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 -z-20 size-full object-cover transition-transform duration-700 ease-soft group-hover:scale-[1.03]"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-navy/90 via-navy/40 to-transparent" />
      <div className="flex h-full flex-col justify-end p-6 text-white md:p-7">
        <p className="flex items-center gap-3 font-display text-sm font-medium text-aqua">
          {item.number}
          <span className="h-px w-8 bg-aqua/60 transition-all duration-500 ease-soft group-hover:w-16" />
        </p>
        <h3 className="mt-3 font-display text-2xl font-semibold leading-tight tracking-tight md:text-[1.7rem]">{item.title}</h3>
        <p className="mt-3 max-w-[38ch] text-[0.95rem] leading-relaxed text-white/80">{item.description}</p>
      </div>
    </article>
  );
}
