import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, RADIUS } from '../theme/theme';

export default function CurrencyToggle({ moneda, onChange }) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>MOSTRAR TOTAL EN:</Text>
      <View style={styles.toggleBox}>
        {['USD', 'BS'].map((item) => {
          const active = moneda === item;
          return (
            <TouchableOpacity
              key={item}
              onPress={() => onChange(item)}
              style={[styles.btn, active && styles.btnActive]}
            >
              <Text style={[styles.btnText, active && styles.btnTextActive]}>
                {item === 'BS' ? 'Bs' : 'USD'}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  toggleBox: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.sm,
    overflow: 'hidden',
  },
  btn: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    backgroundColor: COLORS.surface,
  },
  btnActive: {
    backgroundColor: COLORS.primaryDark,
  },
  btnText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.text,
  },
  btnTextActive: {
    color: COLORS.white,
  },
});