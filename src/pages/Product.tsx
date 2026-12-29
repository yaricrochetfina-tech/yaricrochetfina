import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useQuery } from '@tanstack/react-query';
import { Loader2 } from 'lucide-react';
import { ProductDetail } from '@/components/ProductDetail';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { fetchProduct } from '@/lib/products';
import { useProductTranslation } from '@/hooks/useProductTranslation';
import type { Product as ProductType } from '@/types';

const ProductMeta = ({ product }: { product: ProductType }) => {
  const { t, i18n } = useTranslation();
  const translated = useProductTranslation(product);

  useEffect(() => {
    const title = `${translated.name} - ${t('header.brandName')}`;
    const description = translated.description.slice(0, 160);
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description);
    return () => {
      document.title = t('meta.title');
      document.querySelector('meta[name="description"]')?.setAttribute('content', t('meta.description'));
      document.querySelector('meta[property="og:title"]')?.setAttribute('content', t('meta.title'));
      document
        .querySelector('meta[property="og:description"]')
        ?.setAttribute('content', t('meta.description'));
    };
  }, [translated.name, translated.description, t, i18n.language]);

  return null;
};

const ProductPage = () => {
  const { productId = '' } = useParams();
  const { t } = useTranslation();
  const {
    data: product,
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ['product', productId],
    queryFn: () => fetchProduct(productId),
    enabled: Boolean(productId),
  });

  return (
    <main className="bg-background pt-16 md:pt-20">
      <div className="container mx-auto px-4 py-10 md:py-14">
        {isLoading ? (
          <div className="flex items-center justify-center gap-3 py-20 text-lg text-warm" role="status">
            <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
            {t('products.loading')}
          </div>
        ) : isError ? (
          <div className="space-y-4 py-20 text-center" role="alert">
            <p className="text-lg text-warm">{t('products.errorLoading')}</p>
            <Button variant="outline" onClick={() => refetch()}>
              {t('common.tryAgain')}
            </Button>
          </div>
        ) : !product ? (
          <div className="space-y-4 py-20 text-center">
            <h1 className="font-playfair text-3xl font-semibold">{t('products.notFoundTitle')}</h1>
            <p className="text-warm">{t('products.notFoundMessage')}</p>
            <Button asChild className="btn-hero">
              <Link to="/colecciones">{t('products.backToCollections')}</Link>
            </Button>
          </div>
        ) : (
          <>
            <ProductMeta product={product} />
            <ProductDetail product={product} />
          </>
        )}
      </div>
      <Footer />
    </main>
  );
};

export default ProductPage;
