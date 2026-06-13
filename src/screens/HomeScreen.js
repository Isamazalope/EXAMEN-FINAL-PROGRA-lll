// HomeScreen.js
// Pantalla principal: muestra el listado de productos del inventario.
// Permite agregar (botón flotante), editar y eliminar (con confirmación).

import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';

import ProductItem from '../components/ProductItem';
import EmptyState from '../components/EmptyState';
import { listarProductos, eliminarProducto } from '../services/productService';
import { colors } from '../theme/theme';

export default function HomeScreen({ navigation }) {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(false);

  // Lee todos los productos desde SQLite y actualiza el estado.
  const cargarProductos = useCallback(async () => {
    try {
      setCargando(true);
      const data = await listarProductos();
      setProductos(data);
    } catch (error) {
      Alert.alert('Error', 'No se pudieron cargar los productos.');
      console.error(error);
    } finally {
      setCargando(false);
    }
  }, []);

  // useFocusEffect recarga la lista cada vez que la pantalla vuelve a estar
  // visible (por ejemplo, al regresar del formulario tras crear/editar).
  useFocusEffect(
    useCallback(() => {
      cargarProductos();
    }, [cargarProductos])
  );

  // Navega al formulario en modo "editar", pasando el producto seleccionado.
  const handleEditar = (producto) => {
    navigation.navigate('ProductForm', { producto });
  };

  // Pide confirmación antes de eliminar definitivamente un producto.
  const handleEliminar = (producto) => {
    Alert.alert(
      'Eliminar producto',
      `¿Seguro que deseas eliminar "${producto.nombre}"? Esta acción no se puede deshacer.`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: async () => {
            try {
              await eliminarProducto(producto.id);
              await cargarProductos();
            } catch (error) {
              Alert.alert('Error', 'No se pudo eliminar el producto.');
              console.error(error);
            }
          },
        },
      ]
    );
  };

  // Total de unidades en inventario (pequeño resumen en el encabezado).
  const totalUnidades = productos.reduce(
    (acc, p) => acc + Number(p.cantidad),
    0
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      {/* Encabezado con título y resumen */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>StockNotify ☕</Text>
          <Text style={styles.subtitle}>
            {productos.length} productos · {totalUnidades} unidades
          </Text>
        </View>
      </View>

      {/* Listado de productos */}
      <FlatList
        data={productos}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <ProductItem
            producto={item}
            onEdit={handleEditar}
            onDelete={handleEliminar}
          />
        )}
        ListEmptyComponent={!cargando ? <EmptyState /> : null}
        refreshControl={
          <RefreshControl
            refreshing={cargando}
            onRefresh={cargarProductos}
            colors={[colors.primary]}
            tintColor={colors.primary}
          />
        }
      />

      {/* Botón flotante para agregar un nuevo producto */}
      <TouchableOpacity
        style={styles.fab}
        activeOpacity={0.85}
        onPress={() => navigation.navigate('ProductForm')}
      >
        <Text style={styles.fabText}>＋</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  header: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 16,
  },
  title: { fontSize: 28, fontWeight: '800', color: colors.primaryDark },
  subtitle: { fontSize: 14, color: colors.textMuted, marginTop: 2 },
  listContent: { paddingHorizontal: 20, paddingBottom: 120 },
  fab: {
    position: 'absolute',
    right: 22,
    bottom: 30,
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 6,
  },
  fabText: { color: '#fff', fontSize: 34, marginTop: -2, fontWeight: '300' },
});
