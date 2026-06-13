// notifications.js
// Manejo de notificaciones locales con expo-notifications.
// Funciones:
//   - registrarNotificaciones(): pide permisos y configura el canal Android.
//   - notificarCreacion(producto): aviso al crear un producto.
//   - notificarActualizacion(producto): aviso al actualizar un producto.
//   - verificarStockMinimo(producto): aviso si la cantidad < stock mínimo.

import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import { Platform } from 'react-native';

// Define cómo se comporta la notificación cuando la app está en primer plano.
// (Se muestra banner, lista y sonido).
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true, // Mostrar como banner cuando la app está abierta
    shouldShowList: true, // Mostrar en la bandeja/lista de notificaciones
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

/**
 * Solicita permisos de notificación al usuario y, en Android,
 * crea un canal por defecto (requisito de Android 8+).
 * Debe llamarse una vez al iniciar la app.
 * @returns {Promise<boolean>} true si los permisos fueron concedidos.
 */
export async function registrarNotificaciones() {
  // En Android se debe declarar un canal para que suenen/aparezcan.
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('default', {
      name: 'StockNotify',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#6F4E37',
    });
  }

  // Las notificaciones locales reales solo funcionan en dispositivos físicos.
  if (!Device.isDevice) {
    console.warn('Las notificaciones funcionan mejor en un dispositivo físico.');
  }

  // Revisa el permiso actual y, si no está concedido, lo solicita.
  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;

  if (existingStatus !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }

  return finalStatus === 'granted';
}

/**
 * Envía una notificación local instantánea (trigger: null = ahora mismo).
 * @param {string} titulo
 * @param {string} cuerpo
 */
export async function enviarNotificacionInstantanea(titulo, cuerpo) {
  await Notifications.scheduleNotificationAsync({
    content: {
      title: titulo,
      body: cuerpo,
      sound: true,
    },
    trigger: null, // null = se muestra inmediatamente.
  });
}

/**
 * Notificación al CREAR un producto.
 * @param {Object} producto
 */
export async function notificarCreacion(producto) {
  await enviarNotificacionInstantanea(
    '✅ Producto creado',
    `"${producto.nombre}" se agregó al inventario (${producto.cantidad} uds).`
  );
}

/**
 * Notificación al ACTUALIZAR un producto.
 * @param {Object} producto
 */
export async function notificarActualizacion(producto) {
  await enviarNotificacionInstantanea(
    '✏️ Producto actualizado',
    `"${producto.nombre}" se actualizó correctamente.`
  );
}

/**
 * Verifica el stock y, si la cantidad es menor al stock mínimo,
 * lanza una notificación de alerta.
 * @param {Object} producto
 * @returns {Promise<boolean>} true si se disparó la alerta de stock bajo.
 */
export async function verificarStockMinimo(producto) {
  if (Number(producto.cantidad) < Number(producto.stockMinimo)) {
    await enviarNotificacionInstantanea(
      '⚠️ Stock bajo',
      `"${producto.nombre}" tiene ${producto.cantidad} uds (mínimo: ${producto.stockMinimo}). ¡Reabastece pronto!`
    );
    return true;
  }
  return false;
}
