export const TIPOS_DOCUMENTO = [
  { code: 'V', label: 'V - Venezolano' },
  { code: 'E', label: 'E - Extranjero' },
  { code: 'J', label: 'J - Jurídico (RIF)' },
  { code: 'G', label: 'G - Gubernamental' },
  { code: 'P', label: 'P - Pasaporte' },
  { code: 'C', label: 'C - Comuna / Consejo' },
];

export const RULES = {
  soloLetras: (campo) => ({
    required: `${campo} es obligatorio`,
    minLength: { value: 2, message: 'Mínimo 2 caracteres' },
    maxLength: { value: 35, message: 'Máximo 35 caracteres' },
    pattern: {
      value: /^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s]+$/,
      message: `${campo} solo debe contener letras`,
    },
  }),
  documentoNumero: {
    required: 'El número de documento es obligatorio',
    minLength: { value: 6, message: 'Debe tener mínimo 6 dígitos' },
    maxLength: { value: 9, message: 'Máximo 9 dígitos permitidos' },
    pattern: {
      value: /^[0-9]{6,9}$/,
      message: 'Ingresa solo números (entre 6 y 9 dígitos)',
    },
  },
  telefonoVE: {
    required: 'El teléfono es obligatorio',
    minLength: { value: 11, message: 'Debe tener exactamente 11 dígitos' },
    maxLength: { value: 11, message: 'Máximo 11 dígitos (ej: 04121234567)' },
    pattern: {
      value: /^04(12|14|16|24|26)[0-9]{7}$/,
      message: 'Prefijo inválido (usa 0412, 0414, 0416, 0424 o 0426)',
    },
  },
  correo: {
    required: 'El correo es obligatorio',
    maxLength: { value: 60, message: 'Máximo 60 caracteres' },
    pattern: {
      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message: 'Formato de correo inválido (ej: usuario@dominio.com)',
    },
  },
  usuario: {
    required: 'El nombre de usuario es obligatorio',
    minLength: { value: 4, message: 'Mínimo 4 caracteres' },
    maxLength: { value: 20, message: 'Máximo 20 caracteres' },
    pattern: {
      value: /^[a-zA-Z0-9._-]+$/,
      message: 'Solo letras, números, punto o guion (sin espacios)',
    },
  },
  clave: {
    required: 'La contraseña es obligatoria',
    minLength: { value: 6, message: 'Mínimo 6 caracteres' },
    maxLength: { value: 25, message: 'Máximo 25 caracteres' },
  },
  direccion: {
    required: 'La dirección es obligatoria',
    minLength: { value: 8, message: 'Indica una dirección más detallada (mín. 8)' },
    maxLength: { value: 120, message: 'Máximo 120 caracteres' },
  },
};