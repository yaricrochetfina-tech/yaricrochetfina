/** Ruta pública de la ficha de un producto. */
export const productPath = (productId: string): string =>
  `/colecciones/${encodeURIComponent(productId)}`;
