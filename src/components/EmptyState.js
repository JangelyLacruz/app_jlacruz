import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AppButton from './AppButton';
import { COLORS } from '../theme/theme';

export default function EmptyState({ icon, title, description, actionLabel, onAction }) {
  return (
    <View style={styles.box}>
      <Ionicons name={icon} size={42} color={COLORS.border} />
      <Text style={styles.title}>{title}</Text>
      {description ? <Text style={styles.desc}>{description}</Text> : null}
      {actionLabel && onAction ? (
        <AppButton
          title={actionLabel}
          variant="outline"
          onPress={onAction}
          style={styles.btn}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { alignItems: 'center', paddingVertical: 22 },
  title: { fontSize: 15, fontWeight: '700', color: COLORS.text, marginTop: 8 },
  desc: {
    fontSize: 12,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: 4,
  },
  btn: { marginTop: 14 },
});