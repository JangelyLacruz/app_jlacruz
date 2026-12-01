import { ScrollView, KeyboardAvoidingView, Platform, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ScreenHeader from './ScreenHeader';
import AutoToast from './AutoToast';
import { COLORS, SPACING } from '../theme/theme';

export default function ScreenLayout({
  title,
  subtitle,
  showBack = false,
  onBack,
  showBcv = true,
  scrollable = true,
  toast,
  children,
}) {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScreenHeader
        title={title}
        subtitle={subtitle}
        showBack={showBack}
        onBack={onBack}
        showBcv={showBcv}
      />

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {scrollable ? (
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
          >
            {children}
          </ScrollView>
        ) : (
          children
        )}
      </KeyboardAvoidingView>

      {toast ? <AutoToast {...toast} /> : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.background },
  flex: { flex: 1 },
  scrollContent: { padding: SPACING.md, paddingBottom: 28 },
});