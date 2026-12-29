import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ShoppingCart, Share2, Check, Zap, ArrowLeft } from 'lucide-react';
import { Product } from '@/types';
import { useCart } from '@/hooks/useCart';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ShippingCalculator } from './ShippingCalculator';
import { OptimizedImage } from './ImageOptimization';
import { useProductTranslation } from '@/hooks/useProductTranslation';
import { useAddToCart } from '@/hooks/useAddToCart';
import { useShareProduct } from '@/hooks/useShareProduct';
import { resolveProductImage } from '@/lib/imageResolver';
import { getStyleBadgeColor } from '@/lib/productStyles';
import { formatPrice } from '@/lib/store';
import { getProductShortUrl } from '@/lib/youtube';
import { YouTubeShortButton } from './YouTubeShortButton';

interface ProductDetailProps {
  product: Product;
}

export const ProductDetail = ({ product }: ProductDetailProps) => {
  const { t } = useTranslation();
  const addToCart = useAddToCart();
  const addItem = useCart((state) => state.addItem);
  const openCart = useCart((state) => state.openCart);
  const translatedProduct = useProductTranslation(product);
  const { share, linkCopied } = useShareProduct(
    product.id,
    translatedProduct.name,
    translatedProduct.description
  );
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const shortUrl = getProductShortUrl(product);

  const displayImages =
    product.images && product.images.length > 0 ? product.images : [product.image];

  const handleAddToCart = () => {
    addToCart(product, translatedProduct.name);
  };

  const handleBuyNow = () => {
    if (addItem(product) !== 'unavailable') {
      openCart();
    }
  };

  return (
    <article className="space-y-8">
      <div>
        <Button asChild variant="ghost" className="-ml-3 text-muted-foreground hover:text-primary">
          <Link to="/colecciones">
            <ArrowLeft className="mr-2 h-4 w-4" aria-hidden="true" />
            {t('products.backToCollections')}
          </Link>
        </Button>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <div className="min-w-0 space-y-4">
          <div className="relative">
            <OptimizedImage
              src={displayImages[selectedImageIndex]}
              alt={t('products.imageAlt', {
                name: translatedProduct.name,
                index: selectedImageIndex + 1,
              })}
              thumbnailClassName="aspect-[3/4] w-full rounded-lg bg-card-warm object-contain object-center p-3"
              enableFullView={true}
            />
            <Badge
              className={`absolute top-4 left-4 pointer-events-none ${getStyleBadgeColor(product.style)}`}
            >
              {t(`styles.${product.style}`, product.style)}
            </Badge>
            {!product.inStock && (
              <Badge
                variant="secondary"
                className="absolute top-4 right-4 bg-red-500 text-white pointer-events-none"
              >
                {t('products.soldOut')}
              </Badge>
            )}
          </div>

          {displayImages.length > 1 && (
            <div className="flex gap-2 overflow-x-auto pb-1">
              {displayImages.map((img, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setSelectedImageIndex(index)}
                  aria-label={t('products.imageView', { index: index + 1 })}
                  aria-pressed={selectedImageIndex === index}
                  className={`relative flex-shrink-0 overflow-hidden rounded-lg border-2 transition-all ${
                    selectedImageIndex === index
                      ? 'border-primary shadow-lg'
                      : 'border-transparent hover:border-primary/50'
                  }`}
                >
                  <img
                    src={resolveProductImage(img)}
                    alt=""
                    className="h-20 w-20 bg-card-warm object-contain object-center p-1"
                    loading="lazy"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-black/50 py-1 text-center text-xs text-white">
                    {t('products.imageView', { index: index + 1 })}
                  </div>
                </button>
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {shortUrl && (
              <YouTubeShortButton
                url={shortUrl}
                productName={translatedProduct.name}
                className="w-full"
              />
            )}
            <Button
              variant="outline"
              onClick={share}
              className={`w-full text-muted-foreground hover:text-primary ${
                shortUrl ? '' : 'sm:col-span-2'
              }`}
            >
              {linkCopied ? (
                <>
                  <Check className="mr-2 h-4 w-4 text-green-600" aria-hidden="true" />
                  {t('products.linkCopied')}
                </>
              ) : (
                <>
                  <Share2 className="mr-2 h-4 w-4" aria-hidden="true" />
                  {t('products.share')}
                </>
              )}
            </Button>
          </div>
        </div>

        <div className="min-w-0 space-y-6">
          <div>
            <p className="mb-1 text-xs uppercase tracking-wide text-muted-foreground">
              {t(`categories.${product.category}`, product.category)}
            </p>
            <h1 className="font-playfair text-3xl font-semibold text-foreground md:text-4xl">
              {translatedProduct.name}
            </h1>
            <div className="mt-3 text-3xl font-bold text-primary">{formatPrice(product.price)}</div>
          </div>

          <div>
            <h2 className="mb-2 text-lg font-semibold">{t('products.descriptionLabel')}</h2>
            <p className="leading-relaxed text-warm">{translatedProduct.description}</p>
          </div>

          <div>
            <h2 className="mb-2 text-lg font-semibold">{t('products.materials')}</h2>
            <div className="flex flex-wrap gap-2">
              {translatedProduct.materials.map((material, index) => (
                <Badge key={index} variant="outline" className="text-muted-foreground">
                  {material}
                </Badge>
              ))}
            </div>
          </div>

          {product.inStock ? (
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <Button onClick={handleAddToCart} variant="outline" size="lg" className="w-full">
                  <ShoppingCart className="mr-2 h-5 w-5" aria-hidden="true" />
                  {t('products.addToCart')}
                </Button>
                <Button
                  onClick={handleBuyNow}
                  size="lg"
                  className="btn-hero w-full !px-4 !py-2 hover:!scale-100"
                >
                  <Zap className="mr-2 h-5 w-5" aria-hidden="true" />
                  {t('products.buy')}
                </Button>
              </div>

              <div className="rounded-lg border border-primary/20 bg-primary/5 p-4">
                <h2 className="mb-2 text-lg font-semibold text-primary">
                  {t('products.uniquePieceTitle')}
                </h2>
                <p className="text-sm leading-relaxed text-warm">
                  {t('products.uniquePieceDescription')}
                </p>
                <p className="mt-2 text-xs italic text-muted-foreground">{t('products.madeIn')}</p>
              </div>

              <ShippingCalculator productPrice={product.price} />
            </div>
          ) : (
            <div className="rounded-lg border border-red-200 bg-red-50 p-4">
              <p className="font-medium text-red-700">{t('products.temporarilyOutOfStock')}</p>
            </div>
          )}
        </div>
      </div>
    </article>
  );
};
