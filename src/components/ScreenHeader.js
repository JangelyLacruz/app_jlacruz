import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, TASA_BCV } from '../theme/theme';

export default function ScreenHeader({
  title,
  subtitle,
  showBack = false,
  onBack,
  showBcv = true,
}) {
  return (
    <View style={styles.header}>
      <View style={styles.leftRow}>
        {showBack ? (
          <TouchableOpacity onPress={onBack} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={22} color={COLORS.white} />
          </TouchableOpacity>
        ) : (
          <View style={styles.logoBox}>
            <Image
              source={require('../../assets/images/logo_sistema.png')}
              style={styles.logo}
              resizeMode="contain"
            />
          </View>
        )}

        <View style={styles.titleBox}>
          <Text style={styles.title} numberOfLines={1}>
            {title}
          </Text>
          {subtitle ? (
            <Text style={styles.subtitle} numberOfLines={1}>
              {subtitle}
            </Text>
          ) : null}
        </View>
      </View>

      {showBcv ? (
        <View style={styles.bcvBadge}>
          <Text style={styles.bcvLabel}>BCV</Text>
          <Text style={styles.bcvValue}>Bs. {TASA_BCV}</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: COLORS.primaryDark,
    paddingHorizontal: SPACING.md,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 2,
    borderBottomColor: COLORS.primaryBright,
  },
  leftRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 8,
  },
  backBtn: {
    padding: 6,
    marginRight: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.35)',
    borderRadius: 12,
  },
  logoBox: {
    width: 36,
    height: 36,
    backgroundColor: COLORS.white,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  logo: {
    width: 28,
    height: 28,
  },
  titleBox: {
    flex: 1,
  },
  title: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '700',
  },
  subtitle: {
    color: '#BFD7FF',
    fontSize: 11,
  },
  bcvBadge: {
    backgroundColor: COLORS.primary,
    borderWidth: 1,
    borderColor: '#4A8FE7',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    alignItems: 'flex-end',
  },
  bcvLabel: {
    color: '#BFD7FF',
    fontSize: 9,
    fontWeight: '700',
  },
  bcvValue: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: '700',
  },
});