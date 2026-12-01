import { useState } from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  FlatList,
  TextInput,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS, SPACING } from '../theme/theme';

export default function AppSelect({
  label,
  value,
  options = [],
  placeholder = 'Seleccione una opción',
  onSelect,
  searchable = false,
}) {
  const [abierto, setAbierto] = useState(false);
  const [filtro, setFiltro] = useState('');

  const opcionesFiltradas = options.filter((op) =>
    op.toLowerCase().includes(filtro.toLowerCase())
  );

  const seleccionar = (opcion) => {
    onSelect(opcion);
    setFiltro('');
    setAbierto(false);
  };

  return (
    <View style={styles.container}>
      {label ? <Text style={styles.label}>{label}</Text> : null}

      <TouchableOpacity
        style={styles.trigger}
        activeOpacity={0.8}
        onPress={() => setAbierto(true)}
      >
        <Text
          style={[styles.valueText, !value && styles.placeholderText]}
          numberOfLines={1}
        >
          {value || placeholder}
        </Text>
        <Ionicons name="chevron-down" size={18} color={COLORS.textSecondary} />
      </TouchableOpacity>

      <Modal
        visible={abierto}
        transparent
        animationType="fade"
        onRequestClose={() => setAbierto(false)}
      >
        <View style={styles.overlay}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{label || placeholder}</Text>
              <TouchableOpacity onPress={() => setAbierto(false)}>
                <Ionicons name="close" size={22} color={COLORS.white} />
              </TouchableOpacity>
            </View>

            {searchable || options.length > 5 ? (
              <View style={styles.searchBox}>
                <Ionicons
                  name="search-outline"
                  size={16}
                  color={COLORS.textSecondary}
                />
                <TextInput
                  style={styles.searchInput}
                  placeholder="Buscar opción..."
                  placeholderTextColor="#94A3B8"
                  value={filtro}
                  onChangeText={setFiltro}
                />
              </View>
            ) : null}

            <FlatList
              data={opcionesFiltradas}
              keyExtractor={(item) => item}
              style={styles.list}
              renderItem={({ item }) => {
                const selected = item === value;
                return (
                  <TouchableOpacity
                    style={[styles.optionRow, selected && styles.optionSelected]}
                    onPress={() => seleccionar(item)}
                  >
                    <Text
                      style={[
                        styles.optionText,
                        selected && styles.optionTextSelected,
                      ]}
                    >
                      {item}
                    </Text>
                    {selected ? (
                      <Ionicons
                        name="checkmark"
                        size={18}
                        color={COLORS.primary}
                      />
                    ) : null}
                  </TouchableOpacity>
                );
              }}
              ListEmptyComponent={
                <Text style={styles.emptyText}>Sin resultados</Text>
              }
            />
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 10,
    width: '100%',
  },
  label: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 4,
  },
  trigger: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.sm,
    paddingHorizontal: 10,
    height: 40,
  },
  valueText: {
    fontSize: 13,
    color: COLORS.text,
    flex: 1,
    paddingRight: 8,
  },
  placeholderText: {
    color: '#94A3B8',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(8, 44, 102, 0.45)',
    justifyContent: 'center',
    padding: SPACING.md,
  },
  modalCard: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.sm,
    maxHeight: '70%',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  modalHeader: {
    backgroundColor: COLORS.primaryDark,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  modalTitle: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '700',
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    margin: 10,
    paddingHorizontal: 10,
    height: 38,
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.sm,
  },
  searchInput: {
    flex: 1,
    marginLeft: 6,
    fontSize: 13,
    color: COLORS.text,
  },
  list: {
    maxHeight: 300,
  },
  optionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#EDF2F7',
  },
  optionSelected: {
    backgroundColor: COLORS.primarySoft,
  },
  optionText: {
    fontSize: 13,
    color: COLORS.text,
  },
  optionTextSelected: {
    fontWeight: '700',
    color: COLORS.primaryDark,
  },
  emptyText: {
    textAlign: 'center',
    padding: 16,
    color: COLORS.textSecondary,
    fontSize: 12,
  },
});