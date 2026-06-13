// theme.js
// Paleta de colores y estilos base reutilizables en toda la app.
// Inspirado en una cafetería: tonos café, crema y dorado.

export const colors = {
  primary: '#6F4E37', // Café principal
  primaryDark: '#4E3424',
  accent: '#C8A165', // Dorado / crema tostada
  background: '#F5F0E8', // Fondo crema suave
  surface: '#FFFFFF', // Tarjetas
  text: '#2E2A26',
  textMuted: '#8A8178',
  danger: '#C0392B', // Eliminar / stock crítico
  success: '#2E7D32',
  warning: '#E08E0B', // Stock bajo
  border: '#E5DDD0',
};

// Sombra estándar para tarjetas (compatible iOS y Android).
export const shadow = {
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.1,
  shadowRadius: 6,
  elevation: 3,
};

// Categorías disponibles para clasificar productos.
export const CATEGORIAS = [
  'Bebidas',
  'Café',
  'Panadería',
  'Snacks',
  'Postres',
  'Insumos',
  'Otros',
];
