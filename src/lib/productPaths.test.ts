import { describe, expect, it } from 'vitest';
import { productPath } from './productPaths';

describe('productPath', () => {
  it('arma la URL propia de la ficha', () => {
    expect(productPath('abc-123')).toBe('/colecciones/abc-123');
  });

  it('codifica identificadores con caracteres especiales', () => {
    expect(productPath('a b')).toBe('/colecciones/a%20b');
  });
});
