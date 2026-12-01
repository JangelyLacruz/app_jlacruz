import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AppCard from '../AppCard';
import { COLORS, RADIUS, formatBS, formatUSD } from '../../theme/theme';

const DATOS_PAGO_MOVIL = [
  { key: 'banco', label: 'BANCO DESTINO', value: 'Banesco (0134)', sub: 'Banco Universal' },
  { key: 'rif', label: 'RIF JURÍDICO', value: 'J-412-92701', sub: 'J. Lacruz C.A.' },
  { key: 'telefono', label: 'TELÉFONO PAGO MÓVIL', value: '0424-5085666', sub: 'Pago Móvil Interbancario' },
  { key: 'cuenta', label: 'CUENTA CORRIENTE', value: '0134-0982-11-0001892014', sub: 'Para transferencias' },
];

export default function PagoMovilInfoCard({ montoUSD = 0 }) {
  const [copiadoKey, setCopiadoKey] = useState('');

  const copiarDato = async (key, texto) => {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(texto);
      }
    } catch (_err) {}

    setCopiadoKey(key);
    setTimeout(() => {
      setCopiadoKey((actual) => (actual === key ? '' : actual));
    }, 1800);
  };

  return (
    <AppCard style={styles.card}>
      <View style={styles.header}>
        <View style={styles.iconBox}>
          <Ionicons name="phone-portrait-outline" size={20} color={COLORS.primary} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>Datos para Pago Móvil</Text>
          <Text style={styles.subtitle}>Realiza el pago exacto y reporta tu referencia</Text>
        </View>
      </View>

      <View style={styles.amountStrip}>
        <Text style={styles.amountLbl}>MONTO A PAGAR EN BS:</Text>
        <View style={{ alignItems: 'flex-end' }}>
          <Text style={styles.amountBs}>{formatBS(montoUSD)}</Text>
          <Text style={styles.amountUsd}>Equivalente: {formatUSD(montoUSD)}</Text>
        </View>
      </View>

      {DATOS_PAGO_MOVIL.map((dato) => {
        const esCopiado = copiadoKey === dato.key;
        return (
          <View key={dato.key} style={styles.dataRow}>
            <View style={{ flex: 1, paddingRight: 8 }}>
              <Text style={styles.fieldLabel}>{dato.label}</Text>
              <Text style={styles.fieldValue}>{dato.value}</Text>
              <Text style={styles.fieldSub}>{dato.sub}</Text>
            </View>

            <TouchableOpacity
              style={[styles.copyBtn, esCopiado && styles.copyBtnDone]}
              onPress={() => copiarDato(dato.key, dato.value)}
              activeOpacity={0.75}
            >
              <Ionicons
                name={esCopiado ? 'checkmark' : 'copy-outline'}
                size={14}
                color={esCopiado ? COLORS.success : COLORS.primary}
              />
              <Text style={[styles.copyText, esCopiado && styles.copyTextDone]}>
                {esCopiado ? 'Copiado' : 'Copiar'}
              </Text>
            </TouchableOpacity>
          </View>
        );
      })}
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    borderColor: '#C9DCF7',
    backgroundColor: COLORS.white,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 12,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { fontSize: 14, fontWeight: '800', color: COLORS.primaryDark },
  subtitle: { fontSize: 11, color: COLORS.textSecondary, marginTop: 1 },
  amountStrip: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.primarySoft,
    borderRadius: RADIUS.sm,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 10,
  },
  amountLbl: { fontSize: 11, fontWeight: '700', color: COLORS.primaryDark },
  amountBs: { fontSize: 15, fontWeight: '800', color: COLORS.primaryDark },
  amountUsd: { fontSize: 10, color: COLORS.textSecondary },
  dataRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    borderRadius: RADIUS.sm,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#E5ECF5',
  },
  fieldLabel: { fontSize: 9, fontWeight: '700', color: COLORS.textSecondary },
  fieldValue: { fontSize: 13, fontWeight: '800', color: COLORS.text, marginTop: 2 },
  fieldSub: { fontSize: 10, color: COLORS.textSecondary, marginTop: 1 },
  copyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: RADIUS.full,
  },
  copyBtnDone: {
    backgroundColor: COLORS.successSoft,
  },
  copyText: { fontSize: 11, fontWeight: '700', color: COLORS.primary },
  copyTextDone: { color: COLORS.success },
});