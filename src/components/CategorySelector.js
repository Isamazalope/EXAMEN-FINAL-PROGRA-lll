// CategorySelector.js
// Selector de categoría a base de "chips" tocables.
// Evita dependencias nativas extra (como un Picker) y se ve moderno.

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { colors } from '../theme/theme';

export default function CategorySelector({ categorias, seleccionada, onSelect }) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {categorias.map((cat) => {
        const activa = cat === seleccionada;
        return (
          <TouchableOpacity
            key={cat}
            style={[styles.chip, activa && styles.chipActiva]}
            onPress={() => onSelect(cat)}
          >
            <Text style={[styles.chipText, activa && styles.chipTextActiva]}>
              {cat}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { paddingVertical: 4, gap: 8 },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 22,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipActiva: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  chipText: { color: colors.textMuted, fontWeight: '600' },
  chipTextActiva: { color: '#fff' },
});
