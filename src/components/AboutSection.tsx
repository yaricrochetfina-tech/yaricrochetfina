import { useTranslation } from 'react-i18next';
import { Play } from 'lucide-react';
import portraitYaritza from '@/assets/yaritza-salgado.jpg';
import { Button } from '@/components/ui/button';

const RUNWAY_VIDEO_URL = 'https://youtu.be/FXOMRCV1M4A';

export const AboutSection = () => {
  const { t } = useTranslation();

  return (
    <section id="sobre-yaritza" className="bg-background py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-[minmax(0,18rem)_1fr] lg:gap-16">
          <div className="mx-auto w-full max-w-[18rem] overflow-hidden rounded-2xl shadow-earth">
            <img
              src={portraitYaritza}
              alt={t('about.portraitAlt')}
              className="aspect-[3/4] w-full object-cover object-[center_12%]"
            />
          </div>

          <div>
            <h1 className="mb-6 text-left font-playfair text-3xl font-semibold text-foreground md:text-4xl">
              {t('about.pageTitle')}
            </h1>
            <p className="mb-8 text-lg text-warm">{t('about.pageBody')}</p>
            <Button asChild className="btn-hero">
              <a
                href={RUNWAY_VIDEO_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t('about.runwayAria')}
              >
                <Play className="h-4 w-4" aria-hidden="true" />
                {t('about.watchRunway')}
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
