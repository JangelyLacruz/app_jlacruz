import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  Platform,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS } from '../theme/theme';

const USE_NATIVE = Platform.OS !== 'web';

export default function AutoToast({
  visible,
  message,
  subtitle,
  actionLabel,
  onAction,
  onDismiss,
  duration = 3500,
  variant = 'primary',
}) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(24)).current;

  useEffect(() => {
    if (!visible) return;

    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 220,
        useNativeDriver: USE_NATIVE,
      }),
      Animated.spring(translateY, {
        toValue: 0,
        friction: 7,
        useNativeDriver: USE_NATIVE,
      }),
    ]).start();

    const timer = setTimeout(() => {
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 0,
          duration: 180,
          useNativeDriver: USE_NATIVE,
        }),
        Animated.timing(translateY, {
          toValue: 20,
          duration: 180,
          useNativeDriver: USE_NATIVE,
        }),
      ]).start(() => onDismiss?.());
    }, duration);

    return () => clearTimeout(timer);
  }, [visible, message, duration, onDismiss, opacity, translateY]);

  if (!visible || !message) return null;

  const bgColor =
    variant === 'success'
      ? COLORS.success
      : variant === 'error'
      ? COLORS.error
      : COLORS.primaryDark;

  return (
    <Animated.View
      style={[
        styles.container,
        { backgroundColor: bgColor, opacity, transform: [{ translateY }] },
      ]}
    >
      <View style={styles.textBox}>
        <Text style={styles.title} numberOfLines={1}>
          {message}
        </Text>
        {subtitle ? (
          <Text style={styles.subtitle} numberOfLines={1}>
            {subtitle}
          </Text>
        ) : null}
      </View>

      {actionLabel && onAction ? (
        <TouchableOpacity
          style={styles.actionBtn}
          onPress={() => {
            onDismiss?.();
            onAction();
          }}
        >
          <Text style={styles.actionText}>{actionLabel}</Text>
          <Ionicons name="arrow-forward" size={14} color={COLORS.white} />
        </TouchableOpacity>
      ) : (
        <TouchableOpacity onPress={onDismiss} style={styles.closeBtn}>
          <Ionicons name="close" size={18} color={COLORS.white} />
        </TouchableOpacity>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 14,
    right: 14,
    bottom: 12,
    borderRadius: RADIUS.md,
    paddingHorizontal: 14,
    paddingVertical: 11,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 8,
    zIndex: 50,
  },
  textBox: { flex: 1, paddingRight: 8 },
  title: { color: COLORS.white, fontSize: 13, fontWeight: '700' },
  subtitle: { color: '#D7E6FF', fontSize: 11, marginTop: 1 },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(255,255,255,0.22)',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: RADIUS.full,
  },
  actionText: { color: COLORS.white, fontSize: 12, fontWeight: '700' },
  closeBtn: { padding: 4 },
});