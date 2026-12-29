import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { BrandMark } from '@/components/BrandMark';

const HERO_VIDEO_SRC = '/hero-loop.mp4';
const HERO_POSTER_SRC = '/hero-poster.jpg';

export const HeroSection = () => {
  const { t } = useTranslation();
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncPlayback = () => {
      if (media.matches) {
        video.pause();
        return;
      }
      void video.play().catch(() => {
        // El navegador puede bloquear autoplay; el póster sigue visible.
      });
    };
    syncPlayback();
    media.addEventListener('change', syncPlayback);
    return () => media.removeEventListener('change', syncPlayback);
  }, []);

  const scrollToCollections = () => {
    document.getElementById('colecciones')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden text-white">
      <div className="hero-video-wrap" aria-hidden="true">
        <video
          ref={videoRef}
          className="hero-video-frame"
          poster={HERO_POSTER_SRC}
          muted
          loop
          playsInline
          autoPlay
          preload="metadata"
        >
          <source src={HERO_VIDEO_SRC} type="video/mp4" />
        </video>
      </div>
      <div className="absolute inset-0 bg-black/35" aria-hidden="true" />

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-4 pt-16 text-center">
        <BrandMark alt={t('header.logoAlt')} className="mb-6 h-32 w-32 md:h-44 md:w-44" />
        <p className="mb-8 font-playfair text-3xl font-bold leading-tight drop-shadow-lg md:text-5xl">
          {t('hero.tagline')}
        </p>
        <Button onClick={scrollToCollections} className="btn-hero text-lg">
          {t('hero.cta')}
        </Button>
      </div>
    </section>
  );
};
