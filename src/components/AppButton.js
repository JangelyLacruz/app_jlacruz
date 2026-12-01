import React, { useRef } from 'react';
import { Pressable, Text, Animated, Platform, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS, SPACING } from '../theme/theme';

const USE_NATIVE = Platform.OS !== 'web';

export default function AppButton({
  title,
  onPress,
  variant = 'primary',
  iconName,
  style,
}) {
  const scale = useRef(new Animated.Value(1)).current;
  const isOutline = variant === 'outline';
  const isDanger = variant === 'danger';

  const animar = (toValue) => {
    Animated.spring(scale, {
      toValue,
      friction: 6,
      tension: 140,
      useNativeDriver: USE_NATIVE,
    }).start();
  };

  return (
    <Animated.View style={[{ width: '100%', transform: [{ scale }] }, style]}>
      <Pressable
        onPress={onPress}
        onPressIn={() => animar(0.96)}
        onPressOut={() => animar(1)}
        style={[
          styles.button,
          isOutline && styles.outlineButton,
          isDanger && styles.dangerButton,
        ]}
      >
        {iconName ? (
          <Ionicons
            name={iconName}
            size={18}
            color={isOutline ? COLORS.primary : COLORS.white}
            style={styles.icon}
          />
        ) : null}
        <Text style={[styles.text, isOutline && styles.outlineText]}>{title}</Text>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    paddingHorizontal: SPACING.md,
    borderRadius: RADIUS.md,
    width: '100%',
    elevation: 2,
    shadowColor: '#082C66',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.14,
    shadowRadius: 4,
  },
  outlineButton: {
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    elevation: 0,
  },
  dangerButton: {
    backgroundColor: COLORS.error,
  },
  icon: { marginRight: 8 },
  text: { color: COLORS.white, fontSize: 15, fontWeight: '700' },
  outlineText: { color: COLORS.primary },
});