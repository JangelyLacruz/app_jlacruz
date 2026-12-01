import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, RADIUS, TASA_BCV } from '../../theme/theme';

export default function FinanceSummaryBanner({
  moneda,
  onChangeMoneda,
  productosUSD,
  deliveryUSD,
  totalUSD,
  canceladoUSD,
  restanteUSD,
  fmt,
}) {
  const celdas = [
    { label: 'PRODUCTOS', val: fmt(productosUSD) },
    { label: 'DELIVERY', val: fmt(deliveryUSD) },
    { label: 'TOTAL + IVA (16%)', val: fmt(totalUSD) },
    { label: 'CANCELADO', val: fmt(canceladoUSD) },
  ];

  return (
    <View style={styles.banner}>
      <View style={styles.top}>
        <Text style={styles.bcv}>Tasa BCV: {TASA_BCV} Bs/USD</Text>
        <View style={styles.toggle}>
          {['USD', 'BS'].map((m) => (
            <TouchableOpacity
              key={m}
              onPress={() => onChangeMoneda(m)}
              style={[styles.btn, moneda === m && styles.btnActive]}
            >
              <Text style={[styles.btnTxt, moneda === m && styles.btnTxtActive]}>
                {m === 'BS' ? 'Bs' : 'USD'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.grid}>
        {celdas.map((c) => (
          <View key={c.label} style={styles.cell}>
            <Text style={styles.lbl}>{c.label}</Text>
            <Text style={styles.val}>{c.val}</Text>
          </View>
        ))}
      </View>

      <View style={styles.restRow}>
        <Text style={styles.restLbl}>RESTANTE POR PAGAR:</Text>
        <Text
          style={[
            styles.restVal,
            { color: restanteUSD <= 0.05 ? '#86EFAC' : '#FDE047' },
          ]}
        >
          {fmt(Math.max(0, restanteUSD))}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: { backgroundColor: COLORS.primary, borderRadius: RADIUS.sm, padding: 12, marginBottom: 12 },
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  bcv: { color: '#D7E6FF', fontSize: 11, fontWeight: '700' },
  toggle: { flexDirection: 'row', backgroundColor: COLORS.primaryDark, borderRadius: RADIUS.xs, overflow: 'hidden' },
  btn: { paddingHorizontal: 10, paddingVertical: 4 },
  btnActive: { backgroundColor: COLORS.white },
  btnTxt: { fontSize: 11, fontWeight: '700', color: COLORS.white },
  btnTxtActive: { color: COLORS.primaryDark },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  cell: { width: '48%', backgroundColor: 'rgba(255,255,255,0.12)', padding: 8, borderRadius: RADIUS.xs },
  lbl: { color: '#BFD7FF', fontSize: 9, fontWeight: '700' },
  val: { color: COLORS.white, fontSize: 13, fontWeight: '800', marginTop: 2 },
  restRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.25)',
  },
  restLbl: { color: COLORS.white, fontSize: 12, fontWeight: '700' },
  restVal: { fontSize: 15, fontWeight: '800' },
});