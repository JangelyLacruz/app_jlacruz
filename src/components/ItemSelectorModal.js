import { useState, useMemo } from 'react';
import {
  View,
  Text,
  Modal,
  TextInput,
  FlatList,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS, SPACING, formatUSD } from '../theme/theme';

export default function ItemSelectorModal({
  visible,
  titulo,
  items = [],
  seleccionados = [],
  onAdjustItem,
  onClose,
}) {
  const [busqueda, setBusqueda] = useState('');
  const [categoria, setCategoria] = useState('Todas');

  const categorias = useMemo(() => {
    const unicas = Array.from(new Set(items.map((i) => i.categoria)));
    return ['Todas', ...unicas];
  }, [items]);

  const filtrados = useMemo(() => {
    return items.filter((it) => {
      const okTexto =
        it.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
        it.presentacion.toLowerCase().includes(busqueda.toLowerCase());
      const okCat = categoria === 'Todas' || it.categoria === categoria;
      return okTexto && okCat;
    });
  }, [items, busqueda, categoria]);

  const cerrar = () => {
    setBusqueda('');
    setCategoria('Todas');
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={cerrar}
    >
      <View style={styles.overlay}>
        <View style={styles.sheet}>
          <View style={styles.header}>
            <Text style={styles.title}>{titulo}</Text>
            <TouchableOpacity onPress={cerrar} style={styles.closeBtn}>
              <Ionicons name="close" size={22} color={COLORS.white} />
            </TouchableOpacity>
          </View>

          <View style={styles.controls}>
            <View style={styles.searchBar}>
              <Ionicons
                name="search-outline"
                size={18}
                color={COLORS.textSecondary}
              />
              <TextInput
                style={styles.searchInput}
                placeholder="Buscar por nombre o presentación..."
                placeholderTextColor="#94A3B8"
                value={busqueda}
                onChangeText={setBusqueda}
              />
              {busqueda.length > 0 ? (
                <TouchableOpacity onPress={() => setBusqueda('')}>
                  <Ionicons
                    name="close-circle"
                    size={18}
                    color={COLORS.textSecondary}
                  />
                </TouchableOpacity>
              ) : null}
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.chipsRow}
            >
              {categorias.map((cat) => {
                const active = categoria === cat;
                return (
                  <TouchableOpacity
                    key={cat}
                    onPress={() => setCategoria(cat)}
                    style={[styles.chip, active && styles.chipActive]}
                  >
                    <Text
                      style={[styles.chipText, active && styles.chipTextActive]}
                    >
                      {cat}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>

          <FlatList
            data={filtrados}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            renderItem={({ item }) => {
              const encontrado = seleccionados.find((s) => s.id === item.id);
              const cant = encontrado ? encontrado.cantidad : 0;

              return (
                <View style={styles.row}>
                  <View style={{ flex: 1, paddingRight: 10 }}>
                    <Text style={styles.itemName}>{item.nombre}</Text>
                    <Text style={styles.itemMeta}>
                      {item.categoria} · {item.presentacion}
                    </Text>
                    <Text style={styles.itemPrice}>{formatUSD(item.precio)}</Text>
                  </View>

                  {cant === 0 ? (
                    <TouchableOpacity
                      style={styles.addBtn}
                      onPress={() => onAdjustItem(item, 1)}
                    >
                      <Ionicons name="add" size={16} color={COLORS.white} />
                      <Text style={styles.addBtnText}>Añadir</Text>
                    </TouchableOpacity>
                  ) : (
                    <View style={styles.counter}>
                      <TouchableOpacity
                        style={styles.counterBtn}
                        onPress={() => onAdjustItem(item, -1)}
                      >
                        <Ionicons name="remove" size={16} color={COLORS.text} />
                      </TouchableOpacity>
                      <Text style={styles.counterVal}>{cant}</Text>
                      <TouchableOpacity
                        style={[styles.counterBtn, styles.counterPlus]}
                        onPress={() => onAdjustItem(item, 1)}
                      >
                        <Ionicons name="add" size={16} color={COLORS.white} />
                      </TouchableOpacity>
                    </View>
                  )}
                </View>
              );
            }}
            ListEmptyComponent={
              <Text style={styles.empty}>No se encontraron resultados.</Text>
            }
          />

          <View style={styles.footer}>
            <TouchableOpacity style={styles.doneBtn} onPress={cerrar}>
              <Text style={styles.doneBtnText}>Listo</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(8, 44, 102, 0.5)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: COLORS.white,
    height: '82%',
    borderTopLeftRadius: RADIUS.sm,
    borderTopRightRadius: RADIUS.sm,
    overflow: 'hidden',
  },
  header: {
    backgroundColor: COLORS.primaryDark,
    paddingHorizontal: SPACING.md,
    paddingVertical: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: '700',
  },
  closeBtn: {
    padding: 2,
  },
  controls: {
    padding: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    backgroundColor: COLORS.background,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.sm,
    paddingHorizontal: 10,
    height: 40,
    marginBottom: 8,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 13,
    color: COLORS.text,
  },
  chipsRow: {
    gap: 6,
  },
  chip: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.xs,
    backgroundColor: COLORS.white,
  },
  chipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  chipText: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  chipTextActive: {
    color: COLORS.white,
  },
  listContent: {
    padding: SPACING.md,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#EDF2F7',
  },
  itemName: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.text,
  },
  itemMeta: {
    fontSize: 11,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  itemPrice: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.primary,
    marginTop: 3,
  },
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: RADIUS.sm,
  },
  addBtnText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '700',
  },
  counter: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.xs,
  },
  counterBtn: {
    paddingHorizontal: 8,
    paddingVertical: 6,
    backgroundColor: COLORS.background,
  },
  counterPlus: {
    backgroundColor: COLORS.primaryBright,
  },
  counterVal: {
    paddingHorizontal: 10,
    fontWeight: '700',
    color: COLORS.text,
  },
  empty: {
    textAlign: 'center',
    marginTop: 30,
    color: COLORS.textSecondary,
    fontSize: 13,
  },
  footer: {
    padding: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    backgroundColor: COLORS.white,
  },
  doneBtn: {
    backgroundColor: COLORS.primaryDark,
    paddingVertical: 12,
    borderRadius: RADIUS.sm,
    alignItems: 'center',
  },
  doneBtnText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '700',
  },
});