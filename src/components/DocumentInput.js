import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Modal,
  StyleSheet,
} from 'react-native';
import { Controller } from 'react-hook-form';
import { Ionicons } from '@expo/vector-icons';
import { TIPOS_DOCUMENTO, RULES } from '../utils/validators';
import { COLORS, RADIUS, SPACING } from '../theme/theme';

export default function DocumentInput({
  control,
  prefixName = 'tipoDoc',
  numberName = 'cedulaNumero',
  label = 'Cédula o RIF *',
  maxLength = 9,
}) {
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <View style={styles.container}>
      <Controller
        control={control}
        name={numberName}
        rules={RULES.documentoNumero}
        render={({
          field: { onChange, onBlur, value },
          fieldState: { error, isDirty },
        }) => {
          const numActual = value || '';
          const esValido = !error && isDirty && numActual.length > 0;

          return (
            <>
              <View style={styles.labelRow}>
                <Text style={styles.label}>{label}</Text>
                <Text style={styles.counter}>
                  {numActual.length}/{maxLength}
                </Text>
              </View>

              <View
                style={[
                  styles.combinedBox,
                  error && styles.boxError,
                  esValido && styles.boxValid,
                ]}
              >
                {/* Selector compacto de prefijo V / E / J / G / P / C */}
                <Controller
                  control={control}
                  name={prefixName}
                  render={({ field: { value: prefijo, onChange: onChangePrefijo } }) => (
                    <>
                      <TouchableOpacity
                        style={styles.prefixBtn}
                        onPress={() => setModalVisible(true)}
                        activeOpacity={0.8}
                      >
                        <Text style={styles.prefixText}>{prefijo || 'V'}</Text>
                        <Ionicons
                          name="chevron-down"
                          size={14}
                          color={COLORS.primaryDark}
                        />
                      </TouchableOpacity>

                      <Modal
                        visible={modalVisible}
                        transparent
                        animationType="fade"
                        onRequestClose={() => setModalVisible(false)}
                      >
                        <View style={styles.overlay}>
                          <View style={styles.modalCard}>
                            <View style={styles.modalHeader}>
                              <Text style={styles.modalTitle}>Tipo de Documento</Text>
                              <TouchableOpacity onPress={() => setModalVisible(false)}>
                                <Ionicons name="close" size={20} color={COLORS.white} />
                              </TouchableOpacity>
                            </View>

                            {TIPOS_DOCUMENTO.map((item) => {
                              const activo = (prefijo || 'V') === item.code;
                              return (
                                <TouchableOpacity
                                  key={item.code}
                                  style={[styles.optionRow, activo && styles.optionActive]}
                                  onPress={() => {
                                    onChangePrefijo(item.code);
                                    setModalVisible(false);
                                  }}
                                >
                                  <View style={styles.codeBadge}>
                                    <Text style={styles.codeBadgeText}>{item.code}</Text>
                                  </View>
                                  <Text
                                    style={[
                                      styles.optionLabel,
                                      activo && styles.optionLabelActive,
                                    ]}
                                  >
                                    {item.label}
                                  </Text>
                                  {activo ? (
                                    <Ionicons
                                      name="checkmark"
                                      size={18}
                                      color={COLORS.primary}
                                    />
                                  ) : null}
                                </TouchableOpacity>
                              );
                            })}
                          </View>
                        </View>
                      </Modal>
                    </>
                  )}
                />

                <View style={styles.divider} />

                <TextInput
                  style={styles.input}
                  placeholder="Ej: 28456123"
                  placeholderTextColor="#94A3B8"
                  keyboardType="numeric"
                  maxLength={maxLength}
                  onBlur={onBlur}
                  onChangeText={(txt) => onChange(txt.replace(/[^0-9]/g, ''))}
                  value={numActual}
                />

                {esValido ? (
                  <Ionicons
                    name="checkmark-circle"
                    size={18}
                    color={COLORS.success}
                    style={{ marginRight: 10 }}
                  />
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
  combinedBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: RADIUS.sm,
    minHeight: 46,
    overflow: 'hidden',
  },
  boxError: { borderColor: COLORS.error, backgroundColor: '#FFFDFD' },
  boxValid: { borderColor: COLORS.success },
  prefixBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingHorizontal: 12,
    height: 44,
    backgroundColor: COLORS.primarySoft,
  },
  prefixText: { fontSize: 15, fontWeight: '800', color: COLORS.primaryDark },
  divider: { width: 1, height: 26, backgroundColor: COLORS.border },
  input: {
    flex: 1,
    fontSize: 15,
    color: COLORS.text,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  errorRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 },
  errorText: { color: COLORS.error, fontSize: 12, flex: 1 },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(8, 44, 102, 0.45)',
    justifyContent: 'center',
    padding: SPACING.lg,
  },
  modalCard: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.md,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  modalHeader: {
    backgroundColor: COLORS.primaryDark,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  modalTitle: { color: COLORS.white, fontSize: 14, fontWeight: '700' },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#EDF2F7',
  },
  optionActive: { backgroundColor: COLORS.primarySoft },
  codeBadge: {
    width: 28,
    height: 28,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  codeBadgeText: { color: COLORS.white, fontSize: 12, fontWeight: '800' },
  optionLabel: { flex: 1, fontSize: 13, color: COLORS.text },
  optionLabelActive: { fontWeight: '700', color: COLORS.primaryDark },
});