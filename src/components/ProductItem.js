// ProductItem.js
// Tarjeta que representa un producto en el listado.
// Muestra los datos clave e incluye botones de Editar y Eliminar.
// Si la cantidad es menor al stock mínimo, muestra una etiqueta de "Stock bajo".

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors, shadow } from '../theme/theme';

export default function ProductItem({ producto, onEdit, onDelete }) {
  // Bandera para resaltar productos con stock por debajo del mínimo.
  const stockBajo = Number(producto.cantidad) < Number(producto.stockMinimo);

  return (
    <View style={styles.card}>
      {/* Encabezado: nombre + categoría */}
      <View style={styles.headerRow}>
        <View style={styles.flex}>
          <Text style={styles.nombre} numberOfLines={1}>
            {producto.nombre}
          </Text>
          <View style={styles.categoriaChip}>
            <Text style={styles.categoriaText}>{producto.categoria}</Text>
          </View>
        </View>

        {/* Precio destacado a la derecha */}
        <Text style={styles.precio}>${Number(producto.precio).toFixed(2)}</Text>
      </View>

      {/* Datos de inventario */}
      <View style={styles.infoRow}>
        <Text style={styles.infoLabel}>
          Cantidad: <Text style={styles.infoValue}>{producto.cantidad}</Text>
        </Text>
        <Text style={styles.infoLabel}>
          Mínimo: <Text style={styles.infoValue}>{producto.stockMinimo}</Text>
        </Text>
      </View>

      {/* Aviso visual de stock bajo */}
      {stockBajo && (
        <View style={styles.alertBadge}>
          <Text style={styles.alertText}>⚠️ Stock bajo</Text>
        </View>
      )}

      {/* Botones de acción */}
      <View style={styles.actions}>
        <TouchableOpacity
          style={[styles.btn, styles.btnEdit]}
          onPress={() => onEdit(producto)}
        >
          <Text style={styles.btnEditText}>✏️ Editar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.btn, styles.btnDelete]}
          onPress={() => onDelete(producto)}
        >
          <Text style={styles.btnDeleteText}>🗑️ Eliminar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadow,
  },
  flex: { flex: 1, paddingRight: 10 },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  nombre: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 6,
  },
  categoriaChip: {
    alignSelf: 'flex-start',
    backgroundColor: colors.background,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 20,
  },
  categoriaText: {
    fontSize: 12,
    color: colors.primary,
    fontWeight: '600',
  },
  precio: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.primary,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 14,
  },
  infoLabel: { fontSize: 14, color: colors.textMuted },
  infoValue: { color: colors.text, fontWeight: '700' },
  alertBadge: {
    marginTop: 12,
    alignSelf: 'flex-start',
    backgroundColor: '#FCEEC9',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 8,
  },
  alertText: { color: colors.warning, fontWeight: '700', fontSize: 13 },
  actions: {
    flexDirection: 'row',
    marginTop: 16,
    gap: 10,
  },
  btn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  btnEdit: { backgroundColor: colors.primary },
  btnEditText: { color: '#fff', fontWeight: '700' },
  btnDelete: { backgroundColor: '#FBEAE8' },
  btnDeleteText: { color: colors.danger, fontWeight: '700' },
});
