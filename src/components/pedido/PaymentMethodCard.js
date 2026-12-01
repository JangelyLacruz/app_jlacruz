import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AppSelect from '../AppSelect';
import {
  METODOS_ONLINE,
  BANCOS_RECEPTORES,
  BANCOS_EMISORES,
  CUENTAS_BINANCE,
  MONEDAS_ZELLE,
  MONEDAS_BINANCE,
} from '../../utils/pagosHelper';
import { COLORS, RADIUS } from '../../theme/theme';

export default function PaymentMethodCard({ pago, index, canRemove, onChange, onRemove }) {
  const esPagoMovil = pago.metodo === 'Pago Móvil';
  const esTransf = pago.metodo === 'Transferencia';
  const esZelle = pago.metodo === 'Zelle';
  const esBinance = pago.metodo === 'Binance';

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.title}>Detalle de Pago #{index + 1}</Text>
        {canRemove ? (
          <TouchableOpacity onPress={onRemove}>
            <Ionicons name="trash-outline" size={18} color={COLORS.error} />
          </TouchableOpacity>
        ) : null}
      </View>

      <AppSelect
        label="Método de Pago *"
        value={pago.metodo}
        options={METODOS_ONLINE}
        onSelect={(val) => onChange('metodo', val)}
      />

      <View style={styles.field}>
        <Text style={styles.label}>Monto Pagado (USD) *</Text>
        <TextInput
          style={styles.input}
          keyboardType="decimal-pad"
          placeholder="0.00"
          value={pago.montoUSD}
          onChangeText={(v) => onChange('montoUSD', v)}
        />
      </View>

      {esPagoMovil || esTransf || esBinance ? (
        <AppSelect
          label={esBinance ? 'Banco / Cuenta Receptora *' : 'Banco Receptor *'}
          placeholder="Seleccione banco receptor"
          value={pago.bancoReceptor}
          options={esBinance ? CUENTAS_BINANCE : BANCOS_RECEPTORES}
          onSelect={(val) => onChange('bancoReceptor', val)}
        />
      ) : null}

      {esTransf || esBinance ? (
        <AppSelect
          label={esBinance ? 'Banco / Plataforma Emisora *' : 'Banco Emisor *'}
          placeholder="Seleccione banco emisor"
          value={pago.bancoEmisor}
          options={esBinance ? ['Binance Pay', ...BANCOS_EMISORES] : BANCOS_EMISORES}
          searchable
          onSelect={(val) => onChange('bancoEmisor', val)}
        />
      ) : null}

      {esZelle || esBinance ? (
        <AppSelect
          label="Tipo de Moneda *"
          placeholder="Seleccione tipo de moneda"
          value={pago.tipoMoneda}
          options={esZelle ? MONEDAS_ZELLE : MONEDAS_BINANCE}
          onSelect={(val) => onChange('tipoMoneda', val)}
        />
      ) : null}

      {esPagoMovil || esTransf || esBinance ? (
        <View>
          <Text style={styles.label}>
            {esBinance ? 'Número de Referencia / ID de Orden *' : 'Número de Referencia *'}
          </Text>
          <TextInput
            style={styles.input}
            keyboardType={esBinance ? 'default' : 'numeric'}
            placeholder={esBinance ? 'Ej: 28941029481' : 'Ej: 482910'}
            value={pago.referencia}
            onChangeText={(v) => onChange('referencia', v)}
          />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.sm,
    padding: 12,
    marginBottom: 12,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  title: { fontSize: 13, fontWeight: '700', color: COLORS.primaryDark },
  field: { marginBottom: 10 },
  label: { fontSize: 11, fontWeight: '600', color: COLORS.text, marginBottom: 4 },
  input: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.sm,
    paddingHorizontal: 10,
    height: 40,
    fontSize: 14,
    color: COLORS.text,
  },
});