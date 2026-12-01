import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Controller } from 'react-hook-form';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS, SPACING } from '../theme/theme';

export default function AppInput({
  control,
  name,
  label,
  placeholder,
  rules = {},
  secureTextEntry = false,
  keyboardType = 'default',
  multiline = false,
  iconName,
  maxLength,
  onlyNumbers = false,
  showCounter = false,
}) {
  const [ocultarTexto, setOcultarTexto] = useState(secureTextEntry);

  return (
    <View style={styles.container}>
      <View style={styles.labelRow}>
        {label ? <Text style={styles.label}>{label}</Text> : <View />}
        {showCounter && maxLength ? (
          <Controller
            control={control}
            name={name}
            render={({ field: { value } }) => (
              <Text style={styles.counter}>
                {(value || '').length}/{maxLength}
              </Text>
            )}
          />
        ) : null}
      </View>

      <Controller
        control={control}
        name={name}
        rules={rules}
        render={({
          field: { onChange, onBlur, value },
          fieldState: { error, isDirty },
        }) => {
          const textoActual = value || '';
          const esValido = !error && isDirty && textoActual.length > 0;

          const manejarCambio = (txt) => {
            const limpio = onlyNumbers ? txt.replace(/[^0-9]/g, '') : txt;
            onChange(limpio);
          };

          return (
            <>
              <View
                style={[
                  styles.inputWrapper,
                  multiline && styles.multilineWrapper,
                  error && styles.inputError,
                  esValido && styles.inputValid,
                ]}
              >
                {iconName ? (
                  <Ionicons
                    name={iconName}
                    size={18}
                    color={
                      error
                        ? COLORS.error
                        : esValido
                        ? COLORS.success
                        : COLORS.textSecondary
                    }
                    style={styles.leftIcon}
                  />
                ) : null}

                <TextInput
                  style={[styles.input, multiline && styles.multilineInput]}
                  placeholder={placeholder}
                  placeholderTextColor="#94A3B8"
                  onBlur={onBlur}
                  onChangeText={manejarCambio}
                  value={textoActual}
                  secureTextEntry={ocultarTexto}
                  keyboardType={keyboardType}
                  multiline={multiline}
                  maxLength={maxLength}
                  autoCapitalize={
                    keyboardType === 'email-address' ? 'none' : 'sentences'
                  }
                />

                {esValido && !secureTextEntry ? (
                  <Ionicons
                    name="checkmark-circle"
                    size={18}
                    color={COLORS.success}
                    style={{ marginLeft: 6 }}
                  />
                ) : null}

                {secureTextEntry ? (
                  <TouchableOpacity
                    onPress={() => setOcultarTexto((prev) => !prev)}
                    style={styles.eyeButton}
                  >
                    <Ionicons
                      name={ocultarTexto ? 'eye-off-outline' : 'eye-outline'}
                      size={20}
                      color={COLORS.textSecondary}
                    />
                  </TouchableOpacity>
                ) : null}
              </View>

              {error ? (
                <View style={styles.errorRow}>
                  <Ionicons name="alert-circle-outline" size={14} color={COLORS.error} />
                  <Text style={styles.errorText}>{error.message}</Text>
                </View>
              ) : null}
            </>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: SPACING.md, width: '100%' },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  label: { fontSize: 13, fontWeight: '600', color: COLORS.text },
  counter: { fontSize: 11, fontWeight: '600', color: COLORS.textSecondary },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: RADIUS.sm,
    paddingHorizontal: SPACING.sm,
    minHeight: 46,
  },
  multilineWrapper: {
    alignItems: 'flex-start',
    paddingVertical: SPACING.xs,
    minHeight: 88,
  },
  inputError: { borderColor: COLORS.error, backgroundColor: '#FFFDFD' },
  inputValid: { borderColor: COLORS.success },
  leftIcon: { marginRight: 8 },
  input: { flex: 1, fontSize: 15, color: COLORS.text, paddingVertical: 8 },
  multilineInput: { textAlignVertical: 'top' },
  eyeButton: { padding: 4 },
  errorRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 },
  errorText: { color: COLORS.error, fontSize: 12, flex: 1 },
});