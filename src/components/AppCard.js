import React from 'react';
import { StyleSheet } from 'react-native';
import FadeInView from './FadeInView';
import { COLORS, RADIUS, SPACING } from '../theme/theme';

export default function AppCard({ children, style, delay = 0 }) {
  return (
    <FadeInView delay={delay} distance={10} style={[styles.card, style]}>
      {children}
    </FadeInView>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    elevation: 3,
    shadowColor: '#0A2540',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
});