// productService.js
// Servicio que centraliza todas las operaciones CRUD sobre la tabla "productos".
// Las pantallas y componentes NUNCA hablan directamente con SQLite:
// siempre pasan por aquí. Así el código queda ordenado y fácil de mantener.

import { getDatabase } from '../database/database';

/**
 * CREATE -> Inserta un nuevo producto.
 * @param {Object} producto { nombre, categoria, cantidad, precio, stockMinimo }
 * @returns {Promise<Object>} el producto creado, incluyendo su id generado.
 */
export async function crearProducto({ nombre, categoria, cantidad, precio, stockMinimo }) {
  const db = await getDatabase();
  const fechaRegistro = new Date().toISOString();

  const result = await db.runAsync(
    `INSERT INTO productos (nombre, categoria, cantidad, precio, stockMinimo, fechaRegistro)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [nombre, categoria, cantidad, precio, stockMinimo, fechaRegistro]
  );

  return {
    id: result.lastInsertRowId,
    nombre,
    categoria,
    cantidad,
    precio,
    stockMinimo,
    fechaRegistro,
  };
}

/**
 * READ -> Devuelve todos los productos ordenados por fecha de registro (más recientes primero).
 * @returns {Promise<Array>} lista de productos.
 */
export async function listarProductos() {
  const db = await getDatabase();
  return await db.getAllAsync(
    `SELECT * FROM productos ORDER BY datetime(fechaRegistro) DESC`
  );
}

/**
 * READ -> Devuelve un único producto por su id.
 * @param {number} id
 * @returns {Promise<Object|null>}
 */
export async function obtenerProductoPorId(id) {
  const db = await getDatabase();
  return await db.getFirstAsync(`SELECT * FROM productos WHERE id = ?`, [id]);
}

/**
 * UPDATE -> Actualiza los datos de un producto existente.
 * @param {number} id
 * @param {Object} producto { nombre, categoria, cantidad, precio, stockMinimo }
 * @returns {Promise<Object>} el producto actualizado.
 */
export async function actualizarProducto(id, { nombre, categoria, cantidad, precio, stockMinimo }) {
  const db = await getDatabase();

  await db.runAsync(
    `UPDATE productos
       SET nombre = ?, categoria = ?, cantidad = ?, precio = ?, stockMinimo = ?
     WHERE id = ?`,
    [nombre, categoria, cantidad, precio, stockMinimo, id]
  );

  return { id, nombre, categoria, cantidad, precio, stockMinimo };
}

/**
 * DELETE -> Elimina un producto por su id.
 * @param {number} id
 */
export async function eliminarProducto(id) {
  const db = await getDatabase();
  await db.runAsync(`DELETE FROM productos WHERE id = ?`, [id]);
}
