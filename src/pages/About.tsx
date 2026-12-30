import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { AboutSection } from '@/components/AboutSection';
import { Footer } from '@/components/Footer';

const About = () => {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    const title = `${t('header.about')} - ${t('header.brandName')}`;
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t('about.pageBody'));
    return () => {
      document.title = t('meta.title');
      document.querySelector('meta[name="description"]')?.setAttribute('content', t('meta.description'));
    };
  }, [t, i18n.language]);

  return (
    <>
      <main className="min-h-screen bg-background pt-16 md:pt-20">
        <AboutSection />
      </main>
      <Footer />
    </>
  );
};

export default About;
