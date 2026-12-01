import { View, Text, StyleSheet } from 'react-native';
import { COLORS, RADIUS } from '../theme/theme';

const MAPA_ESTADOS = {
  'Pendiente por Confirmar': { bg: COLORS.warningSoft, text: COLORS.warning },
  Confirmado: { bg: COLORS.primarySoft, text: COLORS.primary },
  Entregado: { bg: COLORS.successSoft, text: COLORS.success },
  Rechazado: { bg: COLORS.errorSoft, text: COLORS.error },
  Disponible: { bg: COLORS.successSoft, text: COLORS.success },
};

export default function StatusBadge({ status }) {
  const palette = MAPA_ESTADOS[status] || {
    bg: COLORS.primarySoft,
    text: COLORS.primary,
  };

  return (
    <View style={[styles.badge, { backgroundColor: palette.bg }]}>
      <Text style={[styles.text, { color: palette.text }]}>{status}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: RADIUS.xs,
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: 11,
    fontWeight: '700',
  },
});