// App.js
// Punto de entrada de la aplicación StockNotify.
// Responsabilidades:
//   1. Inicializar la base de datos SQLite (crear tabla si no existe).
//   2. Registrar/solicitar permisos de notificaciones locales.
//   3. Configurar la navegación entre pantallas (Stack Navigator).

import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from './src/screens/HomeScreen';
import ProductFormScreen from './src/screens/ProductFormScreen';
import { initDatabase } from './src/database/database';
import { registrarNotificaciones } from './src/notifications/notifications';
import { colors } from './src/theme/theme';

const Stack = createNativeStackNavigator();

export default function App() {
  // Mientras se prepara la BD y los permisos, mostramos un loader.
  const [listo, setListo] = useState(false);

  useEffect(() => {
    // Tareas de arranque que deben completarse una sola vez.
    async function preparar() {
      try {
        await initDatabase(); // Crea la tabla "productos" si no existe.
        await registrarNotificaciones(); // Pide permisos de notificación.
      } catch (error) {
        console.error('Error al inicializar la app:', error);
      } finally {
        setListo(true);
      }
    }
    preparar();
  }, []);

  // Pantalla de carga simple durante la inicialización.
  if (!listo) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar style="light" />
        <Stack.Navigator
          screenOptions={{
            headerStyle: { backgroundColor: colors.primary },
            headerTintColor: '#fff',
            headerTitleStyle: { fontWeight: '800' },
            contentStyle: { backgroundColor: colors.background },
          }}
        >
          {/* Pantalla principal: listado de productos */}
          <Stack.Screen
            name="Home"
            component={HomeScreen}
            options={{ headerShown: false }}
          />
          {/* Formulario de agregar / editar */}
          <Stack.Screen
            name="ProductForm"
            component={ProductFormScreen}
            options={({ route }) => ({
              title: route.params?.producto ? 'Editar producto' : 'Nuevo producto',
            })}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loader: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
});
