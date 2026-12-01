import { useState, useMemo } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { Ionicons } from '@expo/vector-icons';

import { guardarPresupuesto } from '../store/tiendaSlice';
import ScreenLayout from '../components/ScreenLayout';
import AppCard from '../components/AppCard';
import AppInput from '../components/AppInput';
import AppButton from '../components/AppButton';
import EmptyState from '../components/EmptyState';
import QuantityStepper from '../components/QuantityStepper';
import ItemSelectorModal from '../components/ItemSelectorModal';
import { COLORS, RADIUS, formatUSD, formatBS } from '../theme/theme';

export default function PresupuestoScreen() {
  const dispatch = useDispatch();
  const catalogo = useSelector((state) => state.tienda.productos);
  const presupuestos = useSelector((state) => state.tienda.presupuestos);
  const usuario = useSelector((state) => state.auth.usuarioActivo);

  const [tabTipo, setTabTipo] = useState('producto');
  const [modalVisible, setModalVisible] = useState(false);
  const [seleccionados, setSeleccionados] = useState([]);
  const [toast, setToast] = useState({ visible: false, message: '', variant: 'success' });

  const { control, handleSubmit, reset } = useForm({
    defaultValues: { titulo: '', notas: '' },
  });

  const disponiblesModal = useMemo(
    () => catalogo.filter((c) => c.tipo === tabTipo),
    [catalogo, tabTipo]
  );
  const prods = seleccionados.filter((s) => s.tipo === 'producto');
  const servs = seleccionados.filter((s) => s.tipo === 'servicio');
  const enTab = tabTipo === 'producto' ? prods : servs;

  const ajustarItem = (item, delta) => {
    setSeleccionados((prev) => {
      const existe = prev.find((x) => x.id === item.id);
      if (!existe && delta > 0) return [...prev, { ...item, cantidad: 1 }];
      return prev
        .map((x) => (x.id === item.id ? { ...x, cantidad: x.cantidad + delta } : x))
        .filter((x) => x.cantidad > 0);
    });
  };

  const subtotal = seleccionados.reduce((s, it) => s + it.precio * it.cantidad, 0);
  const iva = subtotal * 0.16;
  const totalGeneral = subtotal + iva;

  const onGuardar = (data) => {
    if (seleccionados.length === 0) {
      return setToast({
        visible: true,
        message: 'Agrega al menos un producto o servicio.',
        variant: 'error',
      });
    }

    dispatch(
      guardarPresupuesto({
        id: `PRES-${Math.floor(1000 + Math.random() * 9000)}`,
        fecha: new Date().toLocaleDateString('es-VE'),
        cliente: `${usuario?.nombre} ${usuario?.apellido}`,
        titulo: data.titulo.trim(),
        notas: data.notas.trim(),
        subtotal,
        iva,
        totalGeneral,
        cantidadItems: seleccionados.reduce((a, b) => a + b.cantidad, 0),
      })
    );

    setSeleccionados([]);
    reset({ titulo: '', notas: '' });
    setToast({ visible: true, message: 'Presupuesto guardado.', variant: 'success' });
  };

  return (
    <ScreenLayout
      title="Presupuesto Inteligente"
      subtitle="Cotiza productos y servicios con IVA (16%)"
      toast={{
        ...toast,
        onDismiss: () => setToast((p) => ({ ...p, visible: false })),
      }}
    >
      <View style={styles.tabsRow}>
        {[
          { key: 'producto', label: 'Productos', count: prods.length, icon: 'cube-outline' },
          { key: 'servicio', label: 'Servicios', count: servs.length, icon: 'construct-outline' },
        ].map((t) => {
          const active = tabTipo === t.key;
          return (
            <TouchableOpacity
              key={t.key}
              onPress={() => setTabTipo(t.key)}
              style={[styles.tabBtn, active && styles.tabBtnActive]}
            >
              <Ionicons name={t.icon} size={16} color={active ? COLORS.white : COLORS.primary} />
              <Text style={[styles.tabTxt, active && styles.tabTxtActive]}>{t.label}</Text>
              <Text style={[styles.pill, active && styles.pillActive]}>{t.count}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <AppCard>
        <View style={styles.headerRow}>
          <Text style={styles.sectionTitle}>
            {tabTipo === 'producto' ? 'Productos agregados' : 'Servicios agregados'}
          </Text>
          <TouchableOpacity style={styles.addBtn} onPress={() => setModalVisible(true)}>
            <Ionicons name="add" size={16} color={COLORS.white} />
            <Text style={styles.addTxt}>
              {tabTipo === 'producto' ? 'Agregar Producto' : 'Agregar Servicio'}
            </Text>
          </TouchableOpacity>
        </View>

        {enTab.length === 0 ? (
          <EmptyState
            icon={tabTipo === 'producto' ? 'cube-outline' : 'construct-outline'}
            title={`Sin ${tabTipo === 'producto' ? 'productos' : 'servicios'} agregados`}
          />
        ) : (
          enTab.map((item) => (
            <View key={item.id} style={styles.itemRow}>
              <View style={{ flex: 1, paddingRight: 8 }}>
                <Text style={styles.itemTitle}>{item.nombre}</Text>
                <Text style={styles.itemPrice}>
                  {formatUSD(item.precio)} c/u · {formatUSD(item.precio * item.cantidad)}
                </Text>
              </View>
              <QuantityStepper
                value={item.cantidad}
                accentPlus
                onDecrease={() => ajustarItem(item, -1)}
                onIncrease={() => ajustarItem(item, 1)}
              />
              <TouchableOpacity
                onPress={() =>
                  setSeleccionados((prev) => prev.filter((x) => x.id !== item.id))
                }
                style={{ paddingLeft: 8 }}
              >
                <Ionicons name="trash-outline" size={17} color={COLORS.error} />
              </TouchableOpacity>
            </View>
          ))
        )}
      </AppCard>

      <AppCard>
        <Text style={styles.sectionTitle}>Resumen del Presupuesto</Text>
        <View style={styles.line}>
          <Text style={styles.muted}>Subtotal:</Text>
          <Text style={styles.val}>{formatUSD(subtotal)}</Text>
        </View>
        <View style={styles.line}>
          <Text style={styles.muted}>IVA (16%):</Text>
          <Text style={styles.val}>{formatUSD(iva)}</Text>
        </View>
        <View style={[styles.line, styles.totalLine]}>
          <Text style={styles.totalLbl}>Total General:</Text>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={styles.totalUsd}>{formatUSD(totalGeneral)}</Text>
            <Text style={styles.muted}>{formatBS(totalGeneral)}</Text>
          </View>
        </View>
      </AppCard>

      <AppCard>
        <AppInput
          control={control}
          name="titulo"
          label="Nombre o Referencia del Presupuesto *"
          placeholder="Ej: Limpieza mensual Oficina Principal"
          iconName="document-text-outline"
          rules={{
            required: 'Indica un nombre para identificar el presupuesto',
            minLength: { value: 4, message: 'Mínimo 4 caracteres' },
          }}
        />
        <AppInput
          control={control}
          name="notas"
          label="Detalles adicionales (Opcional)"
          placeholder="Frecuencia, metros cuadrados o horario requerido"
          multiline
        />
        <AppButton
          title="Guardar como Presupuesto"
          iconName="save-outline"
          onPress={handleSubmit(onGuardar)}
        />
      </AppCard>

      {presupuestos.length > 0 ? (
        <AppCard>
          <Text style={styles.sectionTitle}>
            Presupuestos Guardados ({presupuestos.length})
          </Text>
          {presupuestos.map((pr) => (
            <View key={pr.id} style={styles.itemRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.itemTitle}>
                  {pr.id} · {pr.titulo}
                </Text>
                <Text style={styles.itemPrice}>
                  {pr.fecha} · {pr.cantidadItems} ítems
                </Text>
              </View>
              <Text style={styles.savedAmt}>{formatUSD(pr.totalGeneral)}</Text>
            </View>
          ))}
        </AppCard>
      ) : null}

      <ItemSelectorModal
        visible={modalVisible}
        titulo={tabTipo === 'producto' ? 'Seleccionar Productos' : 'Seleccionar Servicios'}
        items={disponiblesModal}
        seleccionados={seleccionados}
        onAdjustItem={ajustarItem}
        onClose={() => setModalVisible(false)}
      />
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  tabsRow: {
    flexDirection: 'row',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderRadius: RADIUS.sm,
    overflow: 'hidden',
  },
  tabBtn: {
    flex: 1,
    flexDirection: 'row',
    gap: 6,
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.surface,
  },
  tabBtnActive: { backgroundColor: COLORS.primary },
  tabTxt: { fontSize: 13, fontWeight: '700', color: COLORS.primary },
  tabTxtActive: { color: COLORS.white },
  pill: {
    backgroundColor: COLORS.primarySoft,
    color: COLORS.primary,
    fontSize: 11,
    fontWeight: '800',
    paddingHorizontal: 6,
    borderRadius: RADIUS.xs,
  },
  pillActive: { backgroundColor: 'rgba(255,255,255,0.25)', color: COLORS.white },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  sectionTitle: { fontSize: 14, fontWeight: '700', color: COLORS.text, marginBottom: 6 },
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: COLORS.primaryBright,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: RADIUS.sm,
  },
  addTxt: { color: COLORS.white, fontSize: 12, fontWeight: '700' },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 9,
    borderBottomWidth: 1,
    borderBottomColor: '#EDF2F7',
  },
  itemTitle: { fontSize: 13, fontWeight: '600', color: COLORS.text },
  itemPrice: { fontSize: 11, color: COLORS.textSecondary, marginTop: 2 },
  line: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  muted: { fontSize: 12, color: COLORS.textSecondary },
  val: { fontSize: 13, fontWeight: '600', color: COLORS.text },
  totalLine: {
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1.5,
    borderTopColor: COLORS.primaryDark,
  },
  totalLbl: { fontSize: 14, fontWeight: '800', color: COLORS.text },
  totalUsd: { fontSize: 18, fontWeight: '800', color: COLORS.primaryDark },
  savedAmt: { fontSize: 13, fontWeight: '800', color: COLORS.primary },
});