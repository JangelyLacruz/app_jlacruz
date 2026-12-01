import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import QuantityStepper from '../QuantityStepper';
import { COLORS, RADIUS } from '../../theme/theme';

export default function CartItemCard({ item, fmt, onChangeQty, onDelete }) {
  const unitario = item.cantidad >= 6 ? item.precio * 0.9 : item.precio;

  return (
    <View style={styles.card}>
      <View style={styles.top}>
        <Image
          source={require('../../../assets/images/producto_default.png')}
          style={styles.thumb}
          resizeMode="contain"
        />
        <View style={{ flex: 1 }}>
          <Text style={styles.name} numberOfLines={2}>
            {item.nombre}
          </Text>
          <Text style={styles.base}>Base: {fmt(item.precio)}</Text>
          <Text style={styles.mayor}>Mayor 6+ (-10%): {fmt(item.precio * 0.9)}</Text>
        </View>
        <TouchableOpacity onPress={onDelete} style={styles.trash}>
          <Ionicons name="trash-outline" size={18} color={COLORS.error} />
        </TouchableOpacity>
      </View>

      <View style={styles.bottom}>
        <QuantityStepper
          value={item.cantidad}
          onDecrease={() => onChangeQty(-1)}
          onIncrease={() => onChangeQty(1)}
        />
        <View style={{ alignItems: 'flex-end' }}>
          <Text style={styles.subLbl}>SUBTOTAL</Text>
          <Text style={styles.subAmt}>{fmt(unitario * item.cantidad)}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.sm,
    padding: 10,
    marginBottom: 10,
    backgroundColor: COLORS.background,
  },
  top: { flexDirection: 'row', gap: 10, alignItems: 'flex-start' },
  thumb: { width: 48, height: 48, backgroundColor: COLORS.white, borderRadius: RADIUS.xs },
  name: { fontSize: 13, fontWeight: '700', color: COLORS.text },
  base: { fontSize: 11, color: COLORS.textSecondary, marginTop: 2 },
  mayor: { fontSize: 11, fontWeight: '700', color: COLORS.success },
  trash: { padding: 4 },
  bottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  subLbl: { fontSize: 9, fontWeight: '700', color: COLORS.textSecondary },
  subAmt: { fontSize: 14, fontWeight: '800', color: COLORS.primaryDark },
});