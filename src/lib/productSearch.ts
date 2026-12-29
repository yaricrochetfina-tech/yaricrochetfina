import type { Product } from '@/types';

export interface SearchableProductText {
  name: string;
  description: string;
  materials: string[];
  categoryLabel?: string;
  styleLabel?: string;
}

const normalize = (value: string): string =>
  value
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .trim();

/** Coincide si todas las palabras de la búsqueda aparecen en el texto de la pieza. */
export const productMatchesQuery = (
  product: Pick<Product, 'name' | 'description' | 'materials' | 'category' | 'style'>,
  query: string,
  localized?: SearchableProductText
): boolean => {
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  if (terms.length === 0) return true;

  const haystack = normalize(
    [
      product.name,
      product.description,
      product.category,
      product.style,
      ...product.materials,
      localized?.name,
      localized?.description,
      localized?.categoryLabel,
      localized?.styleLabel,
      ...(localized?.materials ?? []),
    ]
      .filter(Boolean)
      .join(' ')
  );

  return terms.every((term) => haystack.includes(term));
};
