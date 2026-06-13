# StockNotify ☕📦

Aplicación móvil para **gestionar el inventario** de una cafetería o tienda, desarrollada con **React Native + Expo**, **SQLite** (almacenamiento local) y **notificaciones locales** (Expo Notifications).

---

## ✨ Funcionalidades

- **CRUD completo de productos** con SQLite:
  - Crear, listar, editar y eliminar productos.
- **Entidad Producto** con los campos:
  `id`, `nombre`, `categoria`, `cantidad`, `precio`, `stockMinimo`, `fechaRegistro`.
- **Notificaciones locales**:
  - ✅ Al **crear** un producto.
  - ✏️ Al **actualizar** un producto.
  - ⚠️ Cuando la **cantidad < stock mínimo** (alerta de stock bajo).
- **Interfaz moderna**:
  - Pantalla principal con listado de productos.
  - Formulario para agregar/editar.
  - Confirmación antes de eliminar.
  - Resaltado visual de productos con stock bajo.

---

## 📁 Estructura del proyecto

```
StockNotify/
├── App.js                      # Punto de entrada: navegación + arranque
├── app.json                    # Configuración de Expo
├── babel.config.js
├── package.json
└── src/
    ├── components/             # Componentes reutilizables de UI
    │   ├── ProductItem.js      #   Tarjeta de producto (con editar/eliminar)
    │   ├── CategorySelector.js #   Selector de categoría (chips)
    │   └── EmptyState.js       #   Mensaje cuando no hay productos
    ├── database/
    │   └── database.js         # Conexión SQLite + creación de tabla
    ├── notifications/
    │   └── notifications.js    # Permisos y envío de notificaciones locales
    ├── screens/
    │   ├── HomeScreen.js       # Listado de productos
    │   └── ProductFormScreen.js# Formulario agregar/editar
    ├── services/
    │   └── productService.js   # Operaciones CRUD (capa de datos)
    └── theme/
        └── theme.js            # Colores, sombras y categorías
```

---

## 🛠️ Requisitos previos

- **Node.js** 18 o superior → https://nodejs.org
- **Expo Go** instalado en tu celular (Android o iOS), desde la Play Store / App Store.
- (Opcional) Un emulador de Android (Android Studio) o simulador de iOS (Xcode, solo Mac).

---

## 🚀 Cómo ejecutar el proyecto (paso a paso)

### 1. Abrir una terminal dentro de la carpeta del proyecto

```bash
cd "EXAMENFINAL PROGRA lll"
```

### 2. Instalar las dependencias

```bash
npm install
```

> 💡 Si ves advertencias de versiones, ejecuta este comando para que Expo
> ajuste automáticamente las versiones nativas compatibles:
>
> ```bash
> npx expo install expo-sqlite expo-notifications expo-device \
>   react-native-screens react-native-safe-area-context
> ```

### 3. Iniciar el servidor de Expo

```bash
npx expo start
```

Esto abrirá el **Expo Dev Tools** y mostrará un **código QR** en la terminal.

### 4. Abrir la app en tu dispositivo

- **Celular físico (recomendado para las notificaciones):**
  Abre la app **Expo Go** y escanea el código QR.
  - Android: escanéalo desde la propia app Expo Go.
  - iOS: escanéalo con la cámara del teléfono.
- **Emulador Android:** presiona la tecla `a` en la terminal.
- **Simulador iOS (Mac):** presiona la tecla `i` en la terminal.

### 5. Conceder permisos de notificación

La primera vez, la app pedirá permiso para enviar notificaciones. **Acepta**
para poder ver los avisos de creación, actualización y stock bajo.

---

## 📲 Cómo probar las notificaciones

1. Pulsa el botón **“＋”** (abajo a la derecha) → completa el formulario → **Guardar**.
   👉 Verás la notificación **“✅ Producto creado”**.
2. Si la **cantidad** que ingresaste es **menor al stock mínimo**, también
   aparecerá **“⚠️ Stock bajo”**.
3. Edita un producto (botón **✏️ Editar**) y guarda.
   👉 Verás la notificación **“✏️ Producto actualizado”**.

> ⚠️ Las notificaciones locales funcionan de forma fiable en un **dispositivo
> físico** con **Expo Go**. En emuladores pueden no mostrarse.

---

## 🧱 Tecnologías usadas

| Tecnología                 | Uso                                   |
| -------------------------- | ------------------------------------- |
| React Native + Expo        | Framework de la app móvil             |
| expo-sqlite                | Base de datos local (CRUD)            |
| expo-notifications         | Notificaciones locales                |
| expo-device                | Detectar dispositivo físico           |
| @react-navigation/native   | Navegación entre pantallas            |

---

## 📝 Notas

- Toda la información se guarda **localmente** en el dispositivo (archivo
  `stocknotify.db`), sin necesidad de internet ni servidores.
- El código está **comentado** y organizado por capas
  (UI ↔ servicios ↔ base de datos) siguiendo buenas prácticas.
