import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Loader2 } from 'lucide-react';
import { ProductCard } from './ProductCard';
import { ProductSearchField } from './ProductSearchField';
import {
  fetchProducts,
  fetchProductTranslations,
  PRODUCT_CATEGORIES,
  sortProductsWithShortsFirst,
} from '@/lib/products';
import { Button } from '@/components/ui/button';
import { ProductCategory } from '@/types';
import { productMatchesQuery } from '@/lib/productSearch';
import { productPath } from '@/lib/productPaths';
import { normalizeLanguage } from '@/i18n/config';

const isProductCategory = (value: string | null): value is ProductCategory =>
  !!value && PRODUCT_CATEGORIES.includes(value as ProductCategory);

export const ProductsSection = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const categoriaParam = searchParams.get('categoria');
  const query = searchParams.get('q') ?? '';
  const categoryFromUrl: ProductCategory | 'all' = isProductCategory(categoriaParam)
    ? categoriaParam
    : 'all';
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'all'>(categoryFromUrl);
  const language = normalizeLanguage(i18n.resolvedLanguage || i18n.language);

  const {
    data: products = [],
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ['products'],
    queryFn: fetchProducts,
    staleTime: 1000 * 60,
  });

  const { data: translations = [] } = useQuery({
    queryKey: ['product-translations', language],
    queryFn: () => fetchProductTranslations(language),
    staleTime: 1000 * 60 * 5,
    enabled: language !== 'es',
  });

  const translationsById = useMemo(
    () => new Map(translations.map((row) => [row.product_id, row])),
    [translations]
  );

  const productParam = searchParams.get('product');
  useEffect(() => {
    if (!productParam) return;
    navigate(productPath(productParam), { replace: true });
  }, [navigate, productParam]);

  useEffect(() => {
    setSelectedCategory(categoryFromUrl);
  }, [categoryFromUrl]);

  const filteredProducts = useMemo(() => {
    const inCategory = products.filter(
      (product) => selectedCategory === 'all' || product.category === selectedCategory
    );
    const matched = inCategory.filter((product) => {
      const translated = translationsById.get(product.id);
      return productMatchesQuery(product, query, {
        name: translated?.name || product.name,
        description: translated?.description || product.description,
        materials: translated?.materials?.length ? translated.materials : product.materials,
        categoryLabel: t(`categories.${product.category}`, product.category),
        styleLabel: t(`styles.${product.style}`, product.style),
      });
    });
    return sortProductsWithShortsFirst(matched);
  }, [products, selectedCategory, query, translationsById, t]);

  const availableCategories = useMemo(
    () => PRODUCT_CATEGORIES.filter((category) => products.some((p) => p.category === category)),
    [products]
  );

  const selectCategory = (category: ProductCategory | 'all') => {
    setSelectedCategory(category);
    const next = new URLSearchParams(searchParams);
    next.delete('product');
    if (category === 'all') next.delete('categoria');
    else next.set('categoria', category);
    setSearchParams(next, { replace: true });
  };

  return (
    <section id="colecciones" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10 animate-fade-in-up">
          <h2 className="text-section-title">{t('products.title')}</h2>
        </div>

        <div className="mx-auto mb-8 max-w-xl">
          <ProductSearchField id="collections-search" live />
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12" role="group" aria-label={t('products.title')}>
          <button
            type="button"
            onClick={() => selectCategory('all')}
            aria-pressed={selectedCategory === 'all'}
            className={`filter-chip ${selectedCategory === 'all' ? 'active' : ''}`}
          >
            {t('products.allCategories')}
          </button>
          {availableCategories.map((category) => (
            <button
              type="button"
              key={category}
              onClick={() => selectCategory(category)}
              aria-pressed={selectedCategory === category}
              className={`filter-chip ${selectedCategory === category ? 'active' : ''}`}
            >
              {t(`categories.${category}`)}
            </button>
          ))}
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center gap-3 py-12 text-warm text-lg" role="status">
            <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
            {t('products.loading')}
          </div>
        ) : isError ? (
          <div className="text-center py-12 space-y-4" role="alert">
            <p className="text-warm text-lg">{t('products.errorLoading')}</p>
            <Button variant="outline" onClick={() => refetch()}>
              {t('common.tryAgain')}
            </Button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-12">
                <p className="text-warm text-lg">
                  {query.trim() ? t('products.noSearchResults') : t('products.noProducts')}
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
};
