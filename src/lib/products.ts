import { supabase } from '@/integrations/supabase/client';
import type { Database } from '@/integrations/supabase/types';
import type { Product, ProductCategory, ProductStyle } from '@/types';
import { getProductShortUrl } from '@/lib/youtube';

type ProductRow = Database['public']['Tables']['products']['Row'];

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  'Blusas',
  'Gilets',
  'Chalecos',
  'Túnicas',
  'Vestidos',
  'Abrigo',
  'Ponchos',
  'Tops',
];

/** Convierte una fila de la tabla `products` al tipo `Product` usado por la interfaz. */
export const mapDbProduct = (row: ProductRow): Product => ({
  id: row.id,
  name: row.name,
  price: Number(row.price),
  style: row.style as ProductStyle,
  category: row.category as ProductCategory,
  image: row.image,
  description: row.description,
  materials: row.materials ?? [],
  inStock: row.in_stock && (row.stock_quantity ?? 1) > 0,
  stockQuantity: row.stock_quantity ?? 1,
  images: row.images && row.images.length > 0 ? row.images : undefined,
  videoUrl: row.video_url || undefined,
  youtubeShortUrl: row.youtube_short_url || undefined,
});

export const fetchProducts = async (): Promise<Product[]> => {
  const { data, error } = await supabase.from('products').select('*').order('created_at', { ascending: false });
  if (error) throw error;
  return (data ?? []).map(mapDbProduct);
};

const PRODUCT_ID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export const isProductId = (id: string): boolean => PRODUCT_ID_PATTERN.test(id);

export const fetchProduct = async (id: string): Promise<Product | null> => {
  if (!isProductId(id)) return null;
  const { data, error } = await supabase.from('products').select('*').eq('id', id).maybeSingle();
  if (error) throw error;
  return data ? mapDbProduct(data) : null;
};

export interface ProductTranslationRow {
  product_id: string;
  name: string;
  description: string;
  materials: string[] | null;
}

export const fetchProductTranslations = async (language: string): Promise<ProductTranslationRow[]> => {
  if (language === 'es') return [];
  const { data, error } = await supabase
    .from('product_translations')
    .select('product_id, name, description, materials')
    .eq('language', language);
  if (error) throw error;
  return data ?? [];
};

type ShortSortable = Pick<Product, 'name' | 'youtubeShortUrl' | 'videoUrl'>;

/** El producto tiene un Short de YouTube usable. */
export const productHasShort = (product: ShortSortable): boolean => Boolean(getProductShortUrl(product));

/**
 * Dentro de una categoría, las piezas con video promocional van primero.
 * El orden relativo del resto se conserva.
 */
export const sortProductsWithShortsFirst = <T extends ShortSortable>(products: T[]): T[] =>
  [...products].sort((a, b) => Number(productHasShort(b)) - Number(productHasShort(a)));
