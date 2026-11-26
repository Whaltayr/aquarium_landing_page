import { useEffect, useRef, useState } from 'react';
import { asset } from '../lib/asset';
import { hero } from '../data/siteData';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import Button from './Button';
import Icon from './Icons';

export default function Hero() {
  const reduced = usePrefersReducedMotion();
  const videoRef = useRef(null);
  const [videoFailed, setVideoFailed] = useState(false);
  const showVideo = !reduced && !videoFailed;

  // Autoplay can still be refused (e.g. data saver): keep the still image then.
  useEffect(() => {
    if (!showVideo) return;
    videoRef.current?.play().catch(() => setVideoFailed(true));
  }, [showVideo]);

  return (
    <section id="inicio" className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden bg-navy text-white">
      {/* The still is always present, so a missing or blocked video never leaves a gap. */}
      <img src={asset(hero.poster)} alt="" fetchPriority="high" className="absolute inset-0 -z-30 size-full object-cover" />
      {showVideo && (
        <video
          ref={videoRef}
          className="absolute inset-0 -z-20 size-full object-cover"
          src={asset(hero.video)}
          poster={asset(hero.poster)}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
          onError={() => setVideoFailed(true)}
        />
      )}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-r from-navy/85 via-navy/45 to-navy/5" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-navy/70 via-transparent to-transparent" />

      <div className="wrap pb-[clamp(3.5rem,11vh,7rem)] pt-36">
        <h1
          className="max-w-[13ch] font-display text-[clamp(2.9rem,8.2vw,7rem)] font-semibold leading-[0.96] tracking-tight"
          data-reveal
        >
          {hero.title}
        </h1>
        <p className="mt-7 max-w-[34rem] text-lg leading-relaxed text-white/85 md:text-xl" data-reveal>
          {hero.text}
        </p>
        <div className="mt-10" data-reveal>
          <Button href={hero.cta.href} className="w-full sm:w-auto">
            {hero.cta.label}
            <Icon name="arrowDown" className="size-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
