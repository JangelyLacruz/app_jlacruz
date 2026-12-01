import { useState } from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { useSelector } from 'react-redux';

import ScreenLayout from '../components/ScreenLayout';
import FilterChips from '../components/FilterChips';
import OrderCard from '../components/OrderCard';
import EmptyState from '../components/EmptyState';
import { COLORS, SPACING } from '../theme/theme';

const FILTROS = ['Todos', 'Pendiente por Confirmar', 'Entregado'];
const ETIQUETAS = { 'Pendiente por Confirmar': 'Pendientes' };

export default function HistorialScreen({ navigation }) {
  const pedidos = useSelector((state) => state.tienda.pedidos);
  const [filtro, setFiltro] = useState('Todos');

  const filtrados = pedidos.filter(
    (p) => filtro === 'Todos' || p.estado === filtro
  );

  return (
    <ScreenLayout
      title="Historial de Pedidos"
      subtitle={`${pedidos.length} pedidos registrados`}
      scrollable={false}
    >
      <View style={styles.filterBar}>
        <FilterChips
          options={FILTROS}
          selected={filtro}
          onSelect={setFiltro}
          labelMap={ETIQUETAS}
        />
      </View>

      <FlatList
        data={filtrados}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <OrderCard
            item={item}
            onPress={() => navigation.navigate('DetallePedido', { pedidoId: item.id })}
          />
        )}
        ListEmptyComponent={
          <EmptyState
            icon="receipt-outline"
            title="Sin pedidos en esta categoría"
            description="Cuando registres un pedido aparecerá listado aquí."
          />
        }
      />
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  filterBar: {
    backgroundColor: COLORS.surface,
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  list: { padding: SPACING.md },
});