import { View, Text, Image, StyleSheet } from 'react-native';
import { useSelector } from 'react-redux';

import ScreenLayout from '../components/ScreenLayout';
import AppCard from '../components/AppCard';
import StatusBadge from '../components/StatusBadge';
import EmptyState from '../components/EmptyState';
import AppButton from '../components/AppButton';
import { COLORS, RADIUS, TASA_BCV, formatUSD, formatBS } from '../theme/theme';

export default function DetallePedidoScreen({ route, navigation }) {
  const { pedidoId } = route.params;
  const pedido = useSelector((state) =>
    state.tienda.pedidos.find((p) => p.id === pedidoId)
  );

  return (
    <ScreenLayout
      title={pedido ? `Pedido #${pedido.id}` : 'Detalle de Pedido'}
      subtitle="Comprobante y Desglose de Pago"
      showBack
      onBack={() => navigation.goBack()}
    >
      {!pedido ? (
        <AppCard>
          <EmptyState
            icon="alert-circle-outline"
            title="Pedido no encontrado"
            actionLabel="Volver"
            onAction={() => navigation.goBack()}
          />
        </AppCard>
      ) : (
        <>
          <AppCard>
            <View style={styles.row}>
              <Text style={styles.code}>#{pedido.id}</Text>
              <StatusBadge status={pedido.estado} />
            </View>
            <Text style={styles.meta}>Fecha: {pedido.fecha}</Text>
            <Text style={styles.meta}>Dirección: {pedido.direccionEntrega}</Text>
            <Text style={styles.meta}>Observaciones: {pedido.observaciones}</Text>
          </AppCard>

          <AppCard>
            <Text style={styles.lbl}>MONTO TOTAL DE TU PEDIDO</Text>
            <Text style={styles.bigUsd}>{formatUSD(pedido.totalUSD)} USD</Text>
            <View style={styles.bcvBox}>
              <Text style={styles.bcvTxt}>
                Equivalente Oficial BCV: {formatBS(pedido.totalUSD)}
              </Text>
              <Text style={styles.meta}>Tasa referencial: {TASA_BCV} Bs/$</Text>
            </View>
          </AppCard>

          <AppCard>
            <Text style={styles.sectionTitle}>Productos</Text>
            {pedido.items.map((it) => (
              <View key={it.id} style={styles.itemRow}>
                <Text style={styles.itemLbl}>
                  {it.cantidad}x {it.nombre}
                </Text>
                <Text style={styles.itemAmt}>{formatUSD(it.precio * it.cantidad)}</Text>
              </View>
            ))}
            {pedido.deliveryUSD !== undefined ? (
              <View style={styles.itemRow}>
                <Text style={styles.itemLbl}>
                  Delivery ({pedido.distanciaKm || 0} km) + IVA (16%)
                </Text>
                <Text style={styles.itemAmt}>
                  {formatUSD((pedido.deliveryUSD || 0) + (pedido.ivaUSD || 0))}
                </Text>
              </View>
            ) : null}
          </AppCard>

          <AppCard>
            <Text style={styles.sectionTitle}>Pagos Registrados</Text>
            {(pedido.pagos || []).map((pg, idx) => (
              <View key={pg.id || idx} style={styles.pagoBox}>
                <View style={styles.row}>
                  <Text style={styles.pagoMetodo}>
                    #{idx + 1} · {pg.metodo}
                  </Text>
                  <Text style={styles.pagoMonto}>{formatUSD(pg.montoUSD)}</Text>
                </View>
                {pg.bancoReceptor ? <Text style={styles.meta}>Receptor: {pg.bancoReceptor}</Text> : null}
                {pg.bancoEmisor ? <Text style={styles.meta}>Emisor: {pg.bancoEmisor}</Text> : null}
                {pg.tipoMoneda ? <Text style={styles.meta}>Moneda: {pg.tipoMoneda}</Text> : null}
                {pg.referencia ? <Text style={styles.meta}>Referencia: {pg.referencia}</Text> : null}
              </View>
            ))}
            {pedido.comprobantes?.length > 0 ? (
              <View style={styles.compRow}>
                {pedido.comprobantes.map((c) => (
                  <Image key={c.id} source={{ uri: c.uri }} style={styles.thumb} />
                ))}
              </View>
            ) : null}
          </AppCard>

          <AppButton
            title="Volver"
            variant="outline"
            iconName="arrow-back"
            onPress={() => navigation.goBack()}
          />
        </>
      )}
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  code: { fontSize: 16, fontWeight: '800', color: COLORS.primaryDark },
  meta: { fontSize: 12, color: COLORS.textSecondary, marginBottom: 3 },
  lbl: { fontSize: 11, fontWeight: '700', color: COLORS.textSecondary },
  bigUsd: { fontSize: 26, fontWeight: '800', color: COLORS.primaryDark, marginVertical: 4 },
  bcvBox: { backgroundColor: COLORS.primarySoft, padding: 10, borderLeftWidth: 3, borderLeftColor: COLORS.primary, marginTop: 6 },
  bcvTxt: { fontSize: 13, fontWeight: '700', color: COLORS.text },
  sectionTitle: { fontSize: 14, fontWeight: '700', color: COLORS.text, marginBottom: 8 },
  itemRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6, borderBottomWidth: 1, borderBottomColor: '#EDF2F7' },
  itemLbl: { fontSize: 12, color: COLORS.text, flex: 1, paddingRight: 8 },
  itemAmt: { fontSize: 12, fontWeight: '700', color: COLORS.primaryDark },
  pagoBox: { backgroundColor: COLORS.background, borderWidth: 1, borderColor: COLORS.border, borderRadius: RADIUS.sm, padding: 10, marginBottom: 8 },
  pagoMetodo: { fontSize: 13, fontWeight: '700', color: COLORS.primaryDark },
  pagoMonto: { fontSize: 13, fontWeight: '800', color: COLORS.success },
  compRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 6 },
  thumb: { width: 64, height: 64, borderRadius: RADIUS.xs, borderWidth: 1, borderColor: COLORS.border },
});