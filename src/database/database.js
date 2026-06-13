// database.js
// Capa de acceso a la base de datos SQLite local.
// Usa la API asíncrona moderna de expo-sqlite (openDatabaseAsync).

import * as SQLite from 'expo-sqlite';

// Nombre del archivo físico de la base de datos en el dispositivo.
const DB_NAME = 'stocknotify.db';

// Guardamos una única instancia (patrón singleton) para no abrir
// la base de datos varias veces durante el ciclo de vida de la app.
let dbInstance = null;

/**
 * Devuelve la instancia abierta de la base de datos.
 * Si aún no existe, la abre y la almacena en caché.
 */
export async function getDatabase() {
  if (dbInstance) return dbInstance;
  dbInstance = await SQLite.openDatabaseAsync(DB_NAME);
  return dbInstance;
}

/**
 * Crea la tabla "productos" si todavía no existe.
 * Debe ejecutarse una sola vez al iniciar la aplicación.
 *
 * Campos de la entidad Producto:
 *  - id            -> entero autoincremental (clave primaria)
 *  - nombre        -> texto
 *  - categoria     -> texto
 *  - cantidad      -> entero (stock actual)
 *  - precio        -> real (precio unitario)
 *  - stockMinimo   -> entero (umbral para alertas)
 *  - fechaRegistro -> texto ISO con la fecha de creación
 */
export async function initDatabase() {
  const db = await getDatabase();

  // WAL mejora el rendimiento de lectura/escritura concurrente.
  await db.execAsync(`
    PRAGMA journal_mode = WAL;

    CREATE TABLE IF NOT EXISTS productos (
      id            INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre        TEXT    NOT NULL,
      categoria     TEXT    NOT NULL,
      cantidad      INTEGER NOT NULL DEFAULT 0,
      precio        REAL    NOT NULL DEFAULT 0,
      stockMinimo   INTEGER NOT NULL DEFAULT 0,
      fechaRegistro TEXT    NOT NULL
    );
  `);
}
