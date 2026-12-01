import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { Ionicons } from '@expo/vector-icons';

import {
  cambiarCantidadCarrito,
  eliminarDelCarrito,
  vaciarCarrito,
  registrarPedido,
} from '../store/tiendaSlice';
import { RULES } from '../utils/validators';
import { crearPagoInicial, validarPagosOnline } from '../utils/pagosHelper';
import ScreenLayout from '../components/ScreenLayout';
import AppCard from '../components/AppCard';
import AppInput from '../components/AppInput';
import AppButton from '../components/AppButton';
import CurrencyToggle from '../components/CurrencyToggle';
import StepProgress from '../components/StepProgress';
import MapPicker from '../components/MapPicker';
import ComprobantePicker from '../components/ComprobantePicker';
import EmptyState from '../components/EmptyState';
import AlertBanner from '../components/AlertBanner';
import CartItemCard from '../components/pedido/CartItemCard';
import FinanceSummaryBanner from '../components/pedido/FinanceSummaryBanner';
import PaymentMethodCard from '../components/pedido/PaymentMethodCard';
import PagoMovilInfoCard from '../components/pedido/PagoMovilInfoCard';
import { COLORS, RADIUS, formatUSD, formatBS } from '../theme/theme';

const SUBTITULOS = [
  'Pedido Actual · Solo Productos',
  'Paso 1 · Dirección de Envío',
  'Paso 2 · Detalles del Pago Online',
];

export default function RegistroPedidoScreen({ navigation }) {
  const dispatch = useDispatch();
  const carrito = useSelector((state) => state.tienda.carrito);
  const usuario = useSelector((state) => state.auth.usuarioActivo);

  const [paso, setPaso] = useState(0);
  const [moneda, setMoneda] = useState('USD');
  const [ubicacion, setUbicacion] = useState(
    usuario?.ubicacion || { lat: 10.0678, lng: -69.3467 }
  );
  const [distanciaKm, setDistanciaKm] = useState(0);
  const [deliveryUSD, setDeliveryUSD] = useState(0);
  const [pagos, setPagos] = useState([crearPagoInicial('1')]);
  const [comprobantes, setComprobantes] = useState([]);
  const [errorPago, setErrorPago] = useState('');
  const [toastMsg, setToastMsg] = useState('');

  const { control, handleSubmit, setValue, getValues, reset } = useForm({
    defaultValues: { direccionEntrega: usuario?.direccion || '', observaciones: '' },
  });

  const subtotalProductosUSD = carrito.reduce((sum, it) => {
    const unit = it.cantidad >= 6 ? it.precio * 0.9 : it.precio;
    return sum + unit * it.cantidad;
  }, 0);
  const ivaUSD = subtotalProductosUSD * 0.16;
  const totalConIvaUSD = Number((subtotalProductosUSD + deliveryUSD + ivaUSD).toFixed(2));
  const canceladoUSD = pagos.reduce((s, p) => s + (parseFloat(p.montoUSD) || 0), 0);
  const restanteUSD = Number((totalConIvaUSD - canceladoUSD).toFixed(2));
  const fmt = (val) => (moneda === 'USD' ? formatUSD(val) : formatBS(val));

  const actualizarPago = (id, campo, valor) => {
    setErrorPago('');
    setPagos((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        if (campo === 'metodo') {
          return {
            ...p,
            metodo: valor,
            bancoReceptor: '',
            bancoEmisor: '',
            referencia: '',
            tipoMoneda: valor === 'Zelle' ? 'USD ($)' : valor === 'Binance' ? 'USDT' : '',
          };
        }
        return { ...p, [campo]: valor };
      })
    );
  };

  const irAPaso2 = handleSubmit(() => {
    setPagos((prev) =>
      prev.length === 1 && !prev[0].montoUSD
        ? [{ ...prev[0], montoUSD: String(totalConIvaUSD) }]
        : prev
    );
    setPaso(2);
  });

  const confirmarPedido = () => {
    const error = validarPagosOnline(pagos, restanteUSD, fmt);
    if (error) return setErrorPago(error);

    const nuevoId = `ORD-2026-${Math.floor(100 + Math.random() * 900)}`;
    const formVals = getValues();

    dispatch(
      registrarPedido({
        id: nuevoId,
        fecha: new Date().toLocaleString('es-VE'),
        estado: 'Pendiente por Confirmar',
        metodoPago: pagos.map((p) => p.metodo).join(' + '),
        referencia: pagos.map((p) => p.referencia).filter(Boolean).join(', ') || 'Pago Zelle',
        direccionEntrega: formVals.direccionEntrega.trim(),
        observaciones: formVals.observaciones.trim() || 'Sin observaciones',
        ubicacion,
        distanciaKm,
        deliveryUSD,
        ivaUSD: Number(ivaUSD.toFixed(2)),
        totalUSD: totalConIvaUSD,
        pagos,
        comprobantes,
        items: carrito.map(({ id, nombre, precio, cantidad }) => ({
          id,
          nombre,
          precio: cantidad >= 6 ? Number((precio * 0.9).toFixed(2)) : precio,
          cantidad,
        })),
      })
    );

    setPaso(0);
    setComprobantes([]);
    setPagos([crearPagoInicial('1')]);
    reset({ direccionEntrega: usuario?.direccion || '', observaciones: '' });
    navigation.navigate('DetallePedido', { pedidoId: nuevoId });
  };

  return (
    <ScreenLayout
      title="Registro de Pedidos"
      subtitle={SUBTITULOS[paso]}
      toast={{
        visible: Boolean(toastMsg),
        message: toastMsg,
        onDismiss: () => setToastMsg(''),
      }}
    >
      {carrito.length === 0 ? (
        <AppCard>
          <EmptyState
            icon="cart-outline"
            title="Tu pedido está vacío"
            description="Agrega productos desde el Catálogo para calcular envío y registrar tu pago online."
            actionLabel="Ir al Catálogo"
            onAction={() => navigation.navigate('Catalogo')}
          />
        </AppCard>
      ) : paso === 0 ? (
        <AppCard>
          <CurrencyToggle moneda={moneda} onChange={setMoneda} />
          {carrito.map((item) => (
            <CartItemCard
              key={item.id}
              item={item}
              fmt={fmt}
              onChangeQty={(delta) =>
                dispatch(cambiarCantidadCarrito({ id: item.id, delta }))
              }
              onDelete={() => dispatch(eliminarDelCarrito(item.id))}
            />
          ))}
          <View style={styles.totalBar}>
            <Text style={styles.totalLbl}>SUBTOTAL PRODUCTOS:</Text>
            <Text style={styles.totalAmt}>{fmt(subtotalProductosUSD)}</Text>
          </View>
          <AppButton
            title="Procesar Pedido"
            iconName="arrow-forward"
            onPress={() => setPaso(1)}
            style={{ marginTop: 12 }}
          />
        </AppCard>
      ) : paso === 1 ? (
        <>
          <StepProgress
            pasoActual={1}
            titulo="Dirección de Envío"
            descripcion="Ubica tu punto exacto en el mapa para calcular el delivery"
          />
          <AppCard>
            <CurrencyToggle moneda={moneda} onChange={setMoneda} />
            <MapPicker
              coords={ubicacion}
              showShippingStats
              moneda={moneda}
              onSelectLocation={(loc) => {
                setUbicacion({ lat: loc.lat, lng: loc.lng });
                setDistanciaKm(loc.distanciaKm);
                setDeliveryUSD(loc.costoEnvioUSD);
                setValue('direccionEntrega', loc.direccionSugerida, {
                  shouldValidate: true,
                });
              }}
            />
            <AppInput
              control={control}
              name="direccionEntrega"
              label="Dirección de Envío *"
              placeholder="Ubica en el mapa o escribe tu dirección exacta"
              iconName="location-outline"
              rules={RULES.direccion}
            />
            <AppInput
              control={control}
              name="observaciones"
              label="Referencias / Observaciones (Opcional)"
              placeholder="Edificio, local, horario de recepción..."
              multiline
            />
            <View style={styles.rowBtns}>
              <AppButton title="Atrás" variant="outline" onPress={() => setPaso(0)} style={{ flex: 1 }} />
              <AppButton title="Siguiente" iconName="arrow-forward" onPress={irAPaso2} style={{ flex: 1 }} />
            </View>
          </AppCard>
        </>
      ) : (
        <>
          <StepProgress
            pasoActual={2}
            titulo="Detalles del Pago Online"
            descripcion="Selecciona tu método de pago digital y adjunta comprobantes"
          />
          <FinanceSummaryBanner
            moneda={moneda}
            onChangeMoneda={setMoneda}
            productosUSD={subtotalProductosUSD}
            deliveryUSD={deliveryUSD}
            totalUSD={totalConIvaUSD}
            canceladoUSD={canceladoUSD}
            restanteUSD={restanteUSD}
            fmt={fmt}
          />
          <PagoMovilInfoCard montoUSD={totalConIvaUSD} />
          <AppCard>
            <AlertBanner message={errorPago} type="error" />
            {pagos.map((pago, index) => (
              <PaymentMethodCard
                key={pago.id}
                pago={pago}
                index={index}
                canRemove={pagos.length > 1}
                onChange={(campo, val) => actualizarPago(pago.id, campo, val)}
                onRemove={() => setPagos((prev) => prev.filter((p) => p.id !== pago.id))}
              />
            ))}

            <TouchableOpacity
              style={styles.addPagoBtn}
              onPress={() =>
                setPagos((prev) => [
                  ...prev,
                  crearPagoInicial(String(Date.now()), restanteUSD > 0 ? String(restanteUSD) : ''),
                ])
              }
            >
              <Ionicons name="add-circle-outline" size={18} color={COLORS.primary} />
              <Text style={styles.addPagoTxt}>Agregar otro detalle de pago</Text>
            </TouchableOpacity>

            <ComprobantePicker
              comprobantes={comprobantes}
              onAdd={(img) => setComprobantes((prev) => [...prev, img])}
              onRemove={(id) => setComprobantes((prev) => prev.filter((c) => c.id !== id))}
            />

            <View style={styles.rowBtns}>
              <AppButton title="Volver" variant="outline" onPress={() => setPaso(1)} style={{ flex: 1 }} />
              <AppButton
                title="Eliminar"
                variant="danger"
                iconName="trash-outline"
                onPress={() => {
                  dispatch(vaciarCarrito());
                  setPaso(0);
                  setToastMsg('Pedido eliminado correctamente.');
                }}
                style={{ flex: 1 }}
              />
            </View>
            <AppButton
              title="Confirmar Pedido"
              iconName="checkmark-circle-outline"
              onPress={confirmarPedido}
              style={{ marginTop: 10 }}
            />
          </AppCard>
        </>
      )}
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  totalBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 10,
    borderTopWidth: 1.5,
    borderTopColor: COLORS.primaryDark,
  },
  totalLbl: { fontSize: 13, fontWeight: '800', color: COLORS.text },
  totalAmt: { fontSize: 18, fontWeight: '800', color: COLORS.primaryDark },
  rowBtns: { flexDirection: 'row', gap: 10 },
  addPagoBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: COLORS.primary,
    borderRadius: RADIUS.sm,
    paddingVertical: 10,
    marginBottom: 10,
  },
  addPagoTxt: { fontSize: 13, fontWeight: '700', color: COLORS.primary },
});