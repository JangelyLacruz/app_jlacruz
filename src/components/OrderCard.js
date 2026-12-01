import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AppCard from './AppCard';
import StatusBadge from './StatusBadge';
import { COLORS, formatUSD, formatBS } from '../theme/theme';

export default function OrderCard({ item, onPress }) {
  return (
    <TouchableOpacity activeOpacity={0.85} onPress={onPress}>
      <AppCard>
        <View style={styles.topRow}>
          <Text style={styles.orderId}>#{item.id}</Text>
          <StatusBadge status={item.estado} />
        </View>

        <Text style={styles.muted}>{item.fecha}</Text>
        <Text style={styles.meta}>
          {item.items.length} ítem(s) · {item.metodoPago}
        </Text>

        <View style={styles.bottomRow}>
          <View>
            <Text style={styles.usd}>{formatUSD(item.totalUSD)}</Text>
            <Text style={styles.muted}>{formatBS(item.totalUSD)}</Text>
          </View>
          <View style={styles.link}>
            <Text style={styles.linkText}>Ver detalle</Text>
            <Ionicons name="chevron-forward" size={16} color={COLORS.primary} />
          </View>
        </View>
      </AppCard>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  orderId: { fontSize: 15, fontWeight: '800', color: COLORS.primaryDark },
  muted: { fontSize: 11, color: COLORS.textSecondary },
  meta: { fontSize: 12, color: COLORS.text, marginTop: 4 },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginTop: 10,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#EDF2F7',
  },
  usd: { fontSize: 16, fontWeight: '800', color: COLORS.text },
  link: { flexDirection: 'row', alignItems: 'center' },
  linkText: { fontSize: 12, fontWeight: '700', color: COLORS.primary },
});