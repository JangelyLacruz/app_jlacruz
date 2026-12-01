export const TASA_BCV = 919.82;

export const COLORS = {
  primary: '#0D47A1',
  primaryDark: '#082C66',
  primaryBright: '#1565C0',
  primarySoft: '#E8F1FC',
  background: '#F3F6FA',
  surface: '#FFFFFF',
  text: '#102033',
  textSecondary: '#5A6B80',
  border: '#D8E2EE',
  error: '#C62828',
  errorSoft: '#FDECEC',
  success: '#1B7A43',
  successSoft: '#E8F7EE',
  warning: '#C76A00',
  warningSoft: '#FFF4E5',
  white: '#FFFFFF',
};

export const SPACING = {
  xs: 6,
  sm: 10,
  md: 16,
  lg: 22,
};

export const RADIUS = {
  none: 0,
  xs: 8,
  sm: 14,
  md: 18,
  lg: 24,
  full: 999,
};

export const formatUSD = (monto) => `$${Number(monto || 0).toFixed(2)}`;
export const formatBS = (montoUSD) =>
  `Bs. ${(Number(montoUSD || 0) * TASA_BCV).toFixed(2)}`;