import { describe, expect, it } from 'vitest';
import { productMatchesQuery } from './productSearch';
import type { Product } from '@/types';

const product: Pick<Product, 'name' | 'description' | 'materials' | 'category' | 'style'> = {
  name: 'Gilet Granny Negro con Franjas',
  description: 'Gilet negro con técnica granny square y franjas decorativas.',
  materials: ['Hilo negro', 'Fibras recicladas'],
  category: 'Gilets',
  style: 'Vintage',
};

describe('productMatchesQuery', () => {
  it('encuentra por nombre, material o categoría', () => {
    expect(productMatchesQuery(product, 'granny')).toBe(true);
    expect(productMatchesQuery(product, 'hilo negro')).toBe(true);
    expect(productMatchesQuery(product, 'gilets')).toBe(true);
  });

  it('ignora acentos y exige todas las palabras', () => {
    expect(productMatchesQuery(product, 'tecnica')).toBe(true);
    expect(productMatchesQuery(product, 'granny vestido')).toBe(false);
  });

  it('también busca en el texto traducido', () => {
    expect(
      productMatchesQuery(product, 'fil noir', {
        name: 'Gilet Granny Noir à Franges',
        description: 'Gilet noir en technique granny square.',
        materials: ['Fil noir', 'Fibres recyclées'],
      })
    ).toBe(true);
  });

  it('una búsqueda vacía no filtra', () => {
    expect(productMatchesQuery(product, '   ')).toBe(true);
  });
});
