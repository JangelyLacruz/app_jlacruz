import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS } from '../theme/theme';

export default function QuantityStepper({ value, onDecrease, onIncrease, accentPlus = false }) {
  return (
    <View style={styles.box}>
      <TouchableOpacity style={styles.btn} onPress={onDecrease}>
        <Ionicons name="remove" size={16} color={COLORS.text} />
      </TouchableOpacity>
      <Text style={styles.val}>{value}</Text>
      <TouchableOpacity
        style={[styles.btn, accentPlus && styles.plusBtn]}
        onPress={onIncrease}
      >
        <Ionicons
          name="add"
          size={16}
          color={accentPlus ? COLORS.white : COLORS.text}
        />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.xs,
    backgroundColor: COLORS.white,
    overflow: 'hidden',
  },
  btn: { paddingHorizontal: 8, paddingVertical: 6, backgroundColor: COLORS.background },
  plusBtn: { backgroundColor: COLORS.primaryBright },
  val: { paddingHorizontal: 10, fontWeight: '700', color: COLORS.text, fontSize: 13 },
});