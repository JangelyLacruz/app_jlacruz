import { useState, useCallback, useMemo } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { Ionicons } from '@expo/vector-icons';

import { agregarAlCarrito } from '../store/tiendaSlice';
import ScreenLayout from '../components/ScreenLayout';
import FilterChips from '../components/FilterChips';
import ProductCard from '../components/ProductCard';
import { COLORS, RADIUS, SPACING } from '../theme/theme';

export default function CatalogoScreen({ navigation }) {
  const dispatch = useDispatch();
  const catalogo = useSelector((state) => state.tienda.productos);
  const carrito = useSelector((state) => state.tienda.carrito);
  const usuario = useSelector((state) => state.auth.usuarioActivo);

  const [busqueda, setBusqueda] = useState('');
  const [categoria, setCategoria] = useState('Todos');
  const [toast, setToast] = useState({ visible: false, message: '', subtitle: '' });

  const soloProductos = useMemo(
    () => catalogo.filter((item) => item.tipo === 'producto'),
    [catalogo]
  );
  const categorias = useMemo(
    () => ['Todos', ...new Set(soloProductos.map((p) => p.categoria))],
    [soloProductos]
  );

  useFocusEffect(
    useCallback(() => () => setToast((p) => ({ ...p, visible: false })), [])
  );

  const filtrados = soloProductos.filter(
    (p) =>
      p.nombre.toLowerCase().includes(busqueda.toLowerCase()) &&
      (categoria === 'Todos' || p.categoria === categoria)
  );

  const handleAgregar = (item) => {
    dispatch(agregarAlCarrito(item));
    const total = carrito.reduce((acc, c) => acc + c.cantidad, 0) + 1;
    setToast({
      visible: true,
      message: `Añadido: ${item.nombre}`,
      subtitle: `${total} producto(s) en tu pedido actual`,
    });
  };

  return (
    <ScreenLayout
      title="Catálogo de Productos"
      subtitle={`Hola, ${usuario?.nombre || 'Cliente'} · Pedidos Online`}
      scrollable={false}
      toast={{
        ...toast,
        actionLabel: 'Ver Pedido',
        onAction: () => navigation.navigate('Pedido'),
        onDismiss: () => setToast((p) => ({ ...p, visible: false })),
      }}
    >
      <View style={styles.controls}>
        <View style={styles.searchBar}>
          <Ionicons name="search-outline" size={18} color={COLORS.textSecondary} />
          <TextInput
            style={styles.input}
            placeholder="Buscar cloro, desinfectante, jabón..."
            placeholderTextColor="#94A3B8"
            value={busqueda}
            onChangeText={setBusqueda}
          />
          {busqueda ? (
            <TouchableOpacity onPress={() => setBusqueda('')}>
              <Ionicons name="close-circle" size={18} color={COLORS.textSecondary} />
            </TouchableOpacity>
          ) : null}
        </View>
        <FilterChips options={categorias} selected={categoria} onSelect={setCategoria} />
      </View>

      <FlatList
        data={filtrados}
        keyExtractor={(item) => item.id}
        numColumns={2}
        renderItem={({ item }) => <ProductCard item={item} onAdd={handleAgregar} />}
        contentContainerStyle={styles.list}
        columnWrapperStyle={styles.row}
        ListEmptyComponent={<Text style={styles.empty}>No se encontraron productos.</Text>}
      />
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  controls: {
    backgroundColor: COLORS.surface,
    padding: SPACING.md,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.sm,
    paddingHorizontal: 10,
    height: 42,
    marginBottom: 10,
  },
  input: { flex: 1, marginLeft: 8, fontSize: 14, color: COLORS.text },
  list: { padding: SPACING.sm, paddingBottom: 24 },
  row: { justifyContent: 'space-between', gap: 10 },
  empty: { textAlign: 'center', marginTop: 40, color: COLORS.textSecondary },
});