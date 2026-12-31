import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';

const Contact = () => {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    const title = `${t('header.contact')} - ${t('header.brandName')}`;
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t('contact.intro'));
    return () => {
      document.title = t('meta.title');
      document.querySelector('meta[name="description"]')?.setAttribute('content', t('meta.description'));
    };
  }, [t, i18n.language]);

  return (
    <>
      <main className="min-h-screen bg-background pt-16 md:pt-20">
        <ContactSection />
      </main>
      <Footer />
    </>
  );
};

export default Contact;
