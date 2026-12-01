import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import StatusBadge from './StatusBadge';
import { COLORS, RADIUS, formatUSD, formatBS } from '../theme/theme';

export default function ProductCard({ item, onAdd }) {
  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <Text style={styles.specTag} numberOfLines={1}>
          {item.especificacion}
        </Text>
        <Ionicons name="shield-checkmark-outline" size={15} color={COLORS.primary} />
      </View>

      <View style={styles.imgBox}>
        <Image
          source={require('../../assets/images/producto_default.png')}
          style={styles.img}
          resizeMode="contain"
        />
      </View>

      <Text style={styles.title} numberOfLines={2}>
        {item.nombre}
      </Text>
      <Text style={styles.sub}>{item.presentacion}</Text>
      <StatusBadge status="Disponible" />

      <View style={styles.priceRow}>
        <View>
          <Text style={styles.usd}>{formatUSD(item.precio)}</Text>
          <Text style={styles.bs}>Ref. {formatBS(item.precio)}</Text>
        </View>
        <TouchableOpacity style={styles.addBtn} onPress={() => onAdd(item)}>
          <Ionicons name="add" size={20} color={COLORS.white} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.sm,
    padding: 10,
    marginBottom: 10,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  specTag: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.primary,
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: RADIUS.xs,
    maxWidth: '82%',
  },
  imgBox: {
    height: 92,
    backgroundColor: COLORS.background,
    borderRadius: RADIUS.xs,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  img: { width: '80%', height: '80%' },
  title: { fontSize: 13, fontWeight: '700', color: COLORS.text, minHeight: 34 },
  sub: { fontSize: 11, color: COLORS.textSecondary, marginBottom: 6 },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#EDF2F7',
  },
  usd: { fontSize: 15, fontWeight: '800', color: COLORS.primaryDark },
  bs: { fontSize: 10, color: COLORS.textSecondary },
  addBtn: {
    backgroundColor: COLORS.primaryBright,
    width: 34,
    height: 34,
    borderRadius: RADIUS.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
});