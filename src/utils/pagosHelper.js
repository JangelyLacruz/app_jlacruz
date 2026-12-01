export const METODOS_ONLINE = ['Pago Móvil', 'Transferencia', 'Zelle', 'Binance'];

export const BANCOS_RECEPTORES = [
  'Banesco (0134)',
  'Banco de Venezuela (0102)',
  'Mercantil (0105)',
  'Bancamiga (0172)',
  'Provincial (0108)',
];

export const BANCOS_EMISORES = [
  'Banesco (0134)',
  'Banco de Venezuela (0102)',
  'Mercantil (0105)',
  'Provincial (0108)',
  'Bancamiga (0172)',
  'BNC (0191)',
  'Banco del Tesoro (0163)',
  'Banco Exterior (0115)',
  'Bancaribe (0114)',
];

export const CUENTAS_BINANCE = [
  'Binance Pay (J. Lacruz Oficial)',
  'Banesco (0134)',
  'Mercantil (0105)',
  'Bancamiga (0172)',
];

export const MONEDAS_ZELLE = ['USD ($)', 'EUR (€)'];
export const MONEDAS_BINANCE = ['USDT', 'USDC', 'USD ($)', 'BTC', 'BNB'];

export const crearPagoInicial = (id = '1', monto = '') => ({
  id,
  metodo: 'Pago Móvil',
  montoUSD: monto,
  bancoReceptor: '',
  bancoEmisor: '',
  referencia: '',
  tipoMoneda: '',
});

export function validarPagosOnline(pagos, restanteUSD, fmt) {
  for (let i = 0; i < pagos.length; i++) {
    const p = pagos[i];
    const nro = i + 1;

    if (!(parseFloat(p.montoUSD) > 0)) {
      return `Pago #${nro}: ingresa un monto válido mayor a 0.`;
    }
    if (p.metodo === 'Pago Móvil') {
      if (!p.bancoReceptor) return `Pago #${nro}: selecciona el banco receptor.`;
      if (p.referencia.trim().length < 4)
        return `Pago #${nro}: ingresa una referencia válida (mín. 4 dígitos).`;
    }
    if (p.metodo === 'Transferencia') {
      if (!p.bancoReceptor) return `Pago #${nro}: selecciona el banco receptor.`;
      if (!p.bancoEmisor) return `Pago #${nro}: selecciona el banco emisor.`;
      if (p.referencia.trim().length < 4)
        return `Pago #${nro}: ingresa una referencia válida (mín. 4 dígitos).`;
    }
    if (p.metodo === 'Zelle' && !p.tipoMoneda) {
      return `Pago #${nro}: selecciona el tipo de moneda.`;
    }
    if (p.metodo === 'Binance') {
      if (!p.bancoReceptor) return `Pago #${nro}: selecciona la cuenta receptora.`;
      if (!p.bancoEmisor) return `Pago #${nro}: selecciona el banco/plataforma emisora.`;
      if (!p.tipoMoneda) return `Pago #${nro}: selecciona el tipo de moneda.`;
      if (p.referencia.trim().length < 4)
        return `Pago #${nro}: ingresa la referencia o ID de orden.`;
    }
  }

  if (restanteUSD > 0.05) {
    return `Falta por cubrir ${fmt(restanteUSD)} para completar el total del pedido.`;
  }
  return null;
}