import { useEffect } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { HeroSection } from '@/components/HeroSection';
import { VisualBurstSection } from '@/components/VisualBurstSection';
import { CollectionsExploreSection } from '@/components/CollectionsExploreSection';
import { Footer } from '@/components/Footer';
import { productPath } from '@/lib/productPaths';

const Index = () => {
  const { hash } = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const product = searchParams.get('product');
    if (!product) return;
    navigate(productPath(product), { replace: true });
  }, [navigate, searchParams]);

  useEffect(() => {
    if (!hash) return;
    const id = decodeURIComponent(hash.slice(1));
    if (id === 'sobre-yaritza') {
      navigate('/acerca', { replace: true });
      return;
    }
    if (id === 'contacto') {
      navigate('/contacto', { replace: true });
      return;
    }
    const timer = setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
    return () => clearTimeout(timer);
  }, [hash, navigate]);

  return (
    <main>
      <HeroSection />
      <VisualBurstSection />
      <CollectionsExploreSection />
      <Footer />
    </main>
  );
};

export default Index;
