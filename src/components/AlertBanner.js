import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/theme';

export default function AlertBanner({ message, type = 'error' }) {
  if (!message) return null;
  const isSuccess = type === 'success';
  const color = isSuccess ? COLORS.success : COLORS.error;
  const bg = isSuccess ? COLORS.successSoft : COLORS.errorSoft;

  return (
    <View style={[styles.box, { backgroundColor: bg, borderLeftColor: color }]}>
      <Ionicons
        name={isSuccess ? 'checkmark-circle' : 'alert-circle'}
        size={18}
        color={color}
      />
      <Text style={[styles.text, { color }]}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderLeftWidth: 3,
    padding: 10,
    marginBottom: 12,
  },
  text: { fontSize: 12, fontWeight: '600', flex: 1 },
});