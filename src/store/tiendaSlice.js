import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  productos: [
    {
      id: 'PROD-01',
      nombre: 'Cloro Concentrado 8.25% Multiuso',
      presentacion: 'Galón (3.78L)',
      categoria: 'Limpieza',
      tipo: 'producto',
      precio: 3.8,
      stock: 42,
      especificacion: '8.25% Activo',
      imagen: 'producto',
    },
    {
      id: 'PROD-02',
      nombre: 'Desinfectante Lavanda Industrial',
      presentacion: 'Galón (3.78L)',
      categoria: 'Desinfectantes',
      tipo: 'producto',
      precio: 4.5,
      stock: 30,
      especificacion: 'pH 7.0 Neutro',
      imagen: 'producto',
    },
    {
      id: 'PROD-03',
      nombre: 'Detergente Líquido Desengrasante',
      presentacion: 'Carboya (20L)',
      categoria: 'Limpieza',
      tipo: 'producto',
      precio: 18.5,
      stock: 15,
      especificacion: 'Alta Concentración',
      imagen: 'producto',
    },
    {
      id: 'PROD-04',
      nombre: 'Jabón Líquido Antibacterial',
      presentacion: 'Galón (3.78L)',
      categoria: 'Limpieza',
      tipo: 'producto',
      precio: 5.2,
      stock: 25,
      especificacion: 'Uso Institucional',
      imagen: 'producto',
    },
    {
      id: 'PROD-05',
      nombre: 'Desinfectante Pino Concentrado',
      presentacion: 'Carboya (20L)',
      categoria: 'Desinfectantes',
      tipo: 'producto',
      precio: 16.0,
      stock: 18,
      especificacion: 'Aroma Duradero',
      imagen: 'producto',
    },
    {
      id: 'PROD-06',
      nombre: 'Cera Polimérica Autobullente',
      presentacion: 'Galón (3.78L)',
      categoria: 'No Fabricados',
      tipo: 'producto',
      precio: 9.5,
      stock: 14,
      especificacion: 'Alto Tráfico',
      imagen: 'producto',
    },
    {
      id: 'SERV-01',
      nombre: 'Limpieza Integral de Oficinas',
      presentacion: 'Jornada completa',
      categoria: 'Limpieza',
      tipo: 'servicio',
      precio: 65.0,
      stock: 8,
      especificacion: 'Personal equipado',
      imagen: 'servicio',
    },
    {
      id: 'SERV-02',
      nombre: 'Mantenimiento de Áreas Verdes',
      presentacion: 'Poda y desmalezado',
      categoria: 'Jardinería',
      tipo: 'servicio',
      precio: 55.0,
      stock: 6,
      especificacion: 'Incluye retiro',
      imagen: 'servicio',
    },
    {
      id: 'SERV-03',
      nombre: 'Mantenimiento Preventivo General',
      presentacion: 'Inspección y ajuste',
      categoria: 'Mantenimiento',
      tipo: 'servicio',
      precio: 80.0,
      stock: 5,
      especificacion: 'Infraestructura',
      imagen: 'servicio',
    },
    {
      id: 'SERV-04',
      nombre: 'Suministro de Agua Potable Cisterna',
      presentacion: 'Camión 10.000L',
      categoria: 'Agua Potable',
      tipo: 'servicio',
      precio: 45.0,
      stock: 10,
      especificacion: 'Entrega 24h',
      imagen: 'servicio',
    },
  ],
  carrito: [],
  pedidos: [
    {
      id: 'ORD-2026-902',
      fecha: '24-11-2026 07:35 PM',
      estado: 'Pendiente por Confirmar',
      metodoPago: 'Pago Móvil',
      referencia: '849201',
      direccionEntrega: 'Av. Lara, Barquisimeto',
      observaciones: 'Entregar en recepción antes de las 4:00 PM',
      totalUSD: 24.73,
      pagos: [
        {
          id: '1',
          metodo: 'Pago Móvil',
          bancoReceptor: 'Banesco (0134)',
          referencia: '849201',
          montoUSD: '24.73',
        },
      ],
      items: [
        { id: 'PROD-01', nombre: 'Cloro Concentrado 8.25% Multiuso', precio: 3.8, cantidad: 3 },
        { id: 'PROD-02', nombre: 'Desinfectante Lavanda Industrial', precio: 4.5, cantidad: 2 },
      ],
    },
    {
      id: 'ORD-2026-849',
      fecha: '19-11-2026 10:15 AM',
      estado: 'Entregado',
      metodoPago: 'Transferencia',
      referencia: '551029',
      direccionEntrega: 'Zona Industrial I, Barquisimeto',
      observaciones: 'Pedido recurrente mensual',
      totalUSD: 54.2,
      pagos: [
        {
          id: '1',
          metodo: 'Transferencia',
          bancoReceptor: 'Banesco (0134)',
          bancoEmisor: 'Mercantil (0105)',
          referencia: '551029',
          montoUSD: '54.20',
        },
      ],
      items: [
        { id: 'PROD-03', nombre: 'Detergente Líquido Desengrasante', precio: 18.5, cantidad: 2 },
        { id: 'PROD-01', nombre: 'Cloro Concentrado 8.25% Multiuso', precio: 3.8, cantidad: 4 },
      ],
    },
  ],
  presupuestos: [],
};

const tiendaSlice = createSlice({
  name: 'tienda',
  initialState,
  reducers: {
    agregarAlCarrito: (state, action) => {
      const producto = action.payload;
      if (!producto || producto.tipo !== 'producto') return;

      const existente = state.carrito.find((item) => item.id === producto.id);
      if (existente) {
        existente.cantidad += 1;
      } else {
        state.carrito.push({ ...producto, cantidad: 1 });
      }
    },
    cambiarCantidadCarrito: (state, action) => {
      const { id, delta } = action.payload;
      const idx = state.carrito.findIndex((item) => item.id === id);
      if (idx === -1) return;
      state.carrito[idx].cantidad += delta;
      if (state.carrito[idx].cantidad <= 0) {
        state.carrito.splice(idx, 1);
      }
    },
    eliminarDelCarrito: (state, action) => {
      state.carrito = state.carrito.filter((item) => item.id !== action.payload);
    },
    vaciarCarrito: (state) => {
      state.carrito = [];
    },
    registrarPedido: (state, action) => {
      state.pedidos.unshift(action.payload);
      state.carrito = [];
    },
    guardarPresupuesto: (state, action) => {
      state.presupuestos.unshift(action.payload);
    },
  },
});

export const {
  agregarAlCarrito,
  cambiarCantidadCarrito,
  eliminarDelCarrito,
  vaciarCarrito,
  registrarPedido,
  guardarPresupuesto,
} = tiendaSlice.actions;

export default tiendaSlice.reducer;