// ProductFormScreen.js
// Formulario reutilizable para AGREGAR y EDITAR productos.
// Si recibe un "producto" por parámetros de navegación => modo edición.
// Si no => modo creación.
// Tras guardar, dispara las notificaciones locales correspondientes.

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CategorySelector from '../components/CategorySelector';
import { crearProducto, actualizarProducto } from '../services/productService';
import {
  notificarCreacion,
  notificarActualizacion,
  verificarStockMinimo,
} from '../notifications/notifications';
import { colors, CATEGORIAS } from '../theme/theme';

export default function ProductFormScreen({ route, navigation }) {
  // Producto recibido (si venimos a editar). undefined => modo crear.
  const productoEditar = route.params?.producto;
  const modoEdicion = Boolean(productoEditar);

  // Estado del formulario. Si editamos, precargamos los valores.
  const [nombre, setNombre] = useState(productoEditar?.nombre ?? '');
  const [categoria, setCategoria] = useState(
    productoEditar?.categoria ?? CATEGORIAS[0]
  );
  const [cantidad, setCantidad] = useState(
    productoEditar ? String(productoEditar.cantidad) : ''
  );
  const [precio, setPrecio] = useState(
    productoEditar ? String(productoEditar.precio) : ''
  );
  const [stockMinimo, setStockMinimo] = useState(
    productoEditar ? String(productoEditar.stockMinimo) : ''
  );
  const [guardando, setGuardando] = useState(false);

  // Valida que los datos del formulario sean correctos antes de guardar.
  const validar = () => {
    if (!nombre.trim()) {
      Alert.alert('Validación', 'El nombre es obligatorio.');
      return false;
    }
    if (cantidad === '' || isNaN(Number(cantidad)) || Number(cantidad) < 0) {
      Alert.alert('Validación', 'Ingresa una cantidad válida (0 o mayor).');
      return false;
    }
    if (precio === '' || isNaN(Number(precio)) || Number(precio) < 0) {
      Alert.alert('Validación', 'Ingresa un precio válido (0 o mayor).');
      return false;
    }
    if (
      stockMinimo === '' ||
      isNaN(Number(stockMinimo)) ||
      Number(stockMinimo) < 0
    ) {
      Alert.alert('Validación', 'Ingresa un stock mínimo válido (0 o mayor).');
      return false;
    }
    return true;
  };

  // Guarda el producto (crea o actualiza) y dispara las notificaciones.
  const handleGuardar = async () => {
    if (!validar()) return;

    // Convertimos los textos del formulario a sus tipos numéricos reales.
    const datos = {
      nombre: nombre.trim(),
      categoria,
      cantidad: parseInt(cantidad, 10),
      precio: parseFloat(precio),
      stockMinimo: parseInt(stockMinimo, 10),
    };

    try {
      setGuardando(true);

      if (modoEdicion) {
        // --- UPDATE ---
        const actualizado = await actualizarProducto(productoEditar.id, datos);
        await notificarActualizacion(actualizado); // Notificación de actualización
        await verificarStockMinimo(actualizado); // Posible alerta de stock bajo
      } else {
        // --- CREATE ---
        const creado = await crearProducto(datos);
        await notificarCreacion(creado); // Notificación de creación
        await verificarStockMinimo(creado); // Posible alerta de stock bajo
      }

      // Volvemos al listado (HomeScreen se recarga automáticamente).
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', 'No se pudo guardar el producto.');
      console.error(error);
    } finally {
      setGuardando(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          {/* Campo: Nombre */}
          <Text style={styles.label}>Nombre del producto</Text>
          <TextInput
            style={styles.input}
            placeholder="Ej. Café americano"
            placeholderTextColor={colors.textMuted}
            value={nombre}
            onChangeText={setNombre}
          />

          {/* Campo: Categoría (chips) */}
          <Text style={styles.label}>Categoría</Text>
          <CategorySelector
            categorias={CATEGORIAS}
            seleccionada={categoria}
            onSelect={setCategoria}
          />

          {/* Campos numéricos en fila: Cantidad y Precio */}
          <View style={styles.row}>
            <View style={styles.flex}>
              <Text style={styles.label}>Cantidad</Text>
              <TextInput
                style={styles.input}
                placeholder="0"
                placeholderTextColor={colors.textMuted}
                value={cantidad}
                onChangeText={setCantidad}
                keyboardType="number-pad"
              />
            </View>

            <View style={{ width: 14 }} />

            <View style={styles.flex}>
              <Text style={styles.label}>Precio ($)</Text>
              <TextInput
                style={styles.input}
                placeholder="0.00"
                placeholderTextColor={colors.textMuted}
                value={precio}
                onChangeText={setPrecio}
                keyboardType="decimal-pad"
              />
            </View>
          </View>

          {/* Campo: Stock mínimo */}
          <Text style={styles.label}>Stock mínimo</Text>
          <TextInput
            style={styles.input}
            placeholder="Ej. 5"
            placeholderTextColor={colors.textMuted}
            value={stockMinimo}
            onChangeText={setStockMinimo}
            keyboardType="number-pad"
          />
          <Text style={styles.helper}>
            Recibirás una notificación si la cantidad baja de este valor.
          </Text>

          {/* Botón principal de guardado */}
          <TouchableOpacity
            style={[styles.saveBtn, guardando && styles.saveBtnDisabled]}
            onPress={handleGuardar}
            disabled={guardando}
            activeOpacity={0.85}
          >
            <Text style={styles.saveBtnText}>
              {guardando
                ? 'Guardando...'
                : modoEdicion
                ? 'Actualizar producto'
                : 'Guardar producto'}
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  flex: { flex: 1 },
  content: { padding: 20, paddingBottom: 40 },
  label: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 8,
    marginTop: 18,
  },
  input: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 13,
    fontSize: 16,
    color: colors.text,
  },
  row: { flexDirection: 'row' },
  helper: { fontSize: 12, color: colors.textMuted, marginTop: 6 },
  saveBtn: {
    backgroundColor: colors.primary,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 32,
  },
  saveBtnDisabled: { opacity: 0.6 },
  saveBtnText: { color: '#fff', fontSize: 16, fontWeight: '800' },
});
