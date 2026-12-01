import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  usuarios: [
    {
      cedula: 'V28456123',
      usuario: 'calo',
      nombre: 'Carlos',
      apellido: 'Hurtado',
      telefono: '04125551234',
      correo: 'cliente@jlacruz.com',
      clave: '123456',
      rol: 'CLIENTE',
      direccion: 'Av. Lara, Barquisimeto',
      ubicacion: { lat: 10.0678, lng: -69.3467 },
      foto: null,
    },
    {
      cedula: 'V30485684',
      usuario: 'Ander123',
      nombre: 'Anderson',
      apellido: 'Freitez',
      telefono: '04169484649',
      correo: 'anderson@jlacruz.com',
      clave: '123456',
      rol: 'CLIENTE',
      direccion: 'Sanare, Edo. Lara',
      ubicacion: { lat: 9.7501, lng: -69.6542 },
      foto: null,
    },
  ],
  usuarioActivo: null,
  errorAuth: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    iniciarSesion: (state, action) => {
      const { identificador, clave } = action.payload;
      const valor = identificador.trim().toLowerCase();

      const encontrado = state.usuarios.find(
        (u) =>
          (u.correo.toLowerCase() === valor ||
            u.usuario.toLowerCase() === valor ||
            u.cedula.toLowerCase() === valor) &&
          u.clave === clave
      );

      if (encontrado) {
        state.usuarioActivo = encontrado;
        state.errorAuth = null;
      } else {
        state.usuarioActivo = null;
        state.errorAuth =
          'Credenciales inválidas. Verifica tu usuario/correo y contraseña.';
      }
    },
    registrarUsuario: (state, action) => {
      const nuevo = action.payload;
      const yaExiste = state.usuarios.some(
        (u) =>
          u.correo.toLowerCase() === nuevo.correo.trim().toLowerCase() ||
          u.usuario.toLowerCase() === nuevo.usuario.trim().toLowerCase()
      );

      if (yaExiste) {
        state.errorAuth = 'Ya existe una cuenta con ese usuario o correo.';
        return;
      }

      state.usuarios.push({
        id: `CLI-${String(state.usuarios.length + 1).padStart(3, '0')}`,
        usuario: nuevo.usuario.trim(),
        nombre: nuevo.nombre.trim(),
        apellido: nuevo.apellido.trim(),
        cedula: nuevo.cedula.trim().toUpperCase(),
        telefono: nuevo.telefono.trim(),
        correo: nuevo.correo.trim().toLowerCase(),
        clave: nuevo.clave,
        rol: 'CLIENTE REGISTRADO',
        direccion: nuevo.direccion.trim(),
        ubicacion: nuevo.ubicacion || { lat: 10.0678, lng: -69.3467 },
        foto: nuevo.foto || null,
      });
      state.errorAuth = null;
    },
    actualizarPerfil: (state, action) => {
      if (!state.usuarioActivo) return;
      const cambios = action.payload;
      state.usuarioActivo = { ...state.usuarioActivo, ...cambios };
      const idx = state.usuarios.findIndex((u) => u.id === state.usuarioActivo.id);
      if (idx !== -1) {
        state.usuarios[idx] = { ...state.usuarios[idx], ...cambios };
      }
    },
    cerrarSesion: (state) => {
      state.usuarioActivo = null;
      state.errorAuth = null;
    },
    limpiarErrorAuth: (state) => {
      state.errorAuth = null;
    },
    restablecerClave: (state, action) => {
      const { userId, nuevaClave } = action.payload;
      const usuario = state.usuarios.find((u) => u.id === userId);
      if (usuario) {
        usuario.clave = nuevaClave;
        state.errorAuth = null;
      }
    },
  },
});

export const {
  iniciarSesion,
  registrarUsuario,
  actualizarPerfil,
  restablecerClave,
  cerrarSesion,
  limpiarErrorAuth,
} = authSlice.actions;
export default authSlice.reducer;