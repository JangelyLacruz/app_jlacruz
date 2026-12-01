import React, { useState, useCallback, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { Ionicons } from '@expo/vector-icons';

import { actualizarPerfil, cerrarSesion } from '../store/authSlice';
import { RULES } from '../utils/validators';
import ScreenLayout from '../components/ScreenLayout';
import AppCard from '../components/AppCard';
import AppInput from '../components/AppInput';
import AppButton from '../components/AppButton';
import AvatarPicker from '../components/AvatarPicker';
import MapPicker from '../components/MapPicker';
import { COLORS, RADIUS, SPACING } from '../theme/theme';

export default function PerfilScreen() {
  const dispatch = useDispatch();
  const usuario = useSelector((state) => state.auth.usuarioActivo);
  const usuarios = useSelector((state) => state.auth.usuarios);

  const [toastMsg, setToastMsg] = useState('');
  const [ubicacion, setUbicacion] = useState(
    usuario?.ubicacion || { lat: 10.0678, lng: -69.3467 }
  );

  useFocusEffect(useCallback(() => () => setToastMsg(''), []));

  const {
    control,
    handleSubmit,
    watch,
    trigger,
    setValue,
    formState: { dirtyFields },
  } = useForm({
    mode: 'onChange',
    defaultValues: {
      nombre: usuario?.nombre || '',
      apellido: usuario?.apellido || '',
      telefono: usuario?.telefono || '',
      correo: usuario?.correo || '',
      direccion: usuario?.direccion || '',
      nuevaClave: '',
      confirmarClave: '',
    },
  });

  const nuevaClaveActual = watch('nuevaClave');

  useEffect(() => {
    if (dirtyFields.confirmarClave || nuevaClaveActual) {
      trigger('confirmarClave');
    }
  }, [nuevaClaveActual, dirtyFields.confirmarClave, trigger]);

  const otrosUsuarios = usuarios.filter((u) => u.id !== usuario?.id);

  const onGuardarCambios = (data) => {
    const cambios = {
      nombre: data.nombre.trim(),
      apellido: data.apellido.trim(),
      telefono: data.telefono.trim(),
      correo: data.correo.trim().toLowerCase(),
      direccion: data.direccion.trim(),
      ubicacion,
    };

    if (data.nuevaClave) {
      cambios.clave = data.nuevaClave;
      setValue('nuevaClave', '', { shouldDirty: false });
      setValue('confirmarClave', '', { shouldDirty: false });
    }

    dispatch(actualizarPerfil(cambios));
    setToastMsg('Datos personales y ubicación guardados correctamente.');
  };

  return (
    <ScreenLayout
      title="Perfil de Usuario"
      subtitle="Información Personal"
      toast={{
        visible: Boolean(toastMsg),
        message: toastMsg,
        variant: 'success',
        onDismiss: () => setToastMsg(''),
      }}
    >
      <AppCard style={styles.banner}>
        <AvatarPicker
          uri={usuario?.foto}
          size={76}
          onSelect={(foto) => {
            dispatch(actualizarPerfil({ foto }));
            setToastMsg('Foto de perfil actualizada.');
          }}
        />
        <View style={{ flex: 1 }}>
          <Text style={styles.name}>
            {usuario?.nombre} {usuario?.apellido}
          </Text>
          <Text style={styles.meta}>
            @{usuario?.usuario} · {usuario?.cedula}
          </Text>
          <Text style={styles.role}>{usuario?.rol}</Text>
        </View>
      </AppCard>

      <AppCard>
        <Text style={styles.sectionTitle}>Editar Información Personal</Text>

        {/* Campo bloqueado: Cédula / RIF de solo lectura */}
        <View style={styles.readOnlyContainer}>
          <Text style={styles.readOnlyLabel}>Cédula o RIF</Text>
          <View style={styles.readOnlyBox}>
            <Ionicons name="card-outline" size={18} color={COLORS.textSecondary} />
            <Text style={styles.readOnlyValue}>{usuario?.cedula || 'Sin registro'}</Text>
            <Ionicons name="lock-closed" size={16} color={COLORS.textSecondary} />
          </View>
          <Text style={styles.readOnlyHint}>
            Este dato no se puede modificar por seguridad.
          </Text>
        </View>

        <AppInput
          control={control}
          name="nombre"
          label="Nombre *"
          placeholder="Tu nombre"
          maxLength={35}
          rules={RULES.soloLetras('El nombre')}
        />

        <AppInput
          control={control}
          name="apellido"
          label="Apellido *"
          placeholder="Tu apellido"
          maxLength={35}
          rules={RULES.soloLetras('El apellido')}
        />

        <AppInput
          control={control}
          name="telefono"
          label="Teléfono Móvil *"
          placeholder="04121234567"
          iconName="call-outline"
          keyboardType="phone-pad"
          maxLength={11}
          onlyNumbers
          showCounter
          rules={RULES.telefonoVE}
        />

        <AppInput
          control={control}
          name="correo"
          label="Correo Electrónico *"
          placeholder="correo@ejemplo.com"
          iconName="mail-outline"
          keyboardType="email-address"
          maxLength={60}
          rules={{
            ...RULES.correo,
            validate: (val) =>
              !otrosUsuarios.some(
                (u) => u.correo.toLowerCase() === val.trim().toLowerCase()
              ) || 'Este correo ya está en uso por otra cuenta',
          }}
        />

        <Text style={styles.mapLabel}>Ubica tu dirección en el mapa *</Text>
        <MapPicker
          coords={ubicacion}
          height={190}
          onSelectLocation={(loc) => {
            setUbicacion({ lat: loc.lat, lng: loc.lng });
            setValue('direccion', loc.direccionSugerida, {
              shouldValidate: true,
              shouldDirty: true,
            });
          }}
        />

        <AppInput
          control={control}
          name="direccion"
          label="Dirección exacta *"
          placeholder="Se completa con el mapa o escríbela aquí"
          iconName="location-outline"
          maxLength={120}
          rules={RULES.direccion}
        />

        <View style={styles.divider} />
        <Text style={styles.subTitle}>Cambiar Contraseña (Opcional)</Text>
        <Text style={styles.subHint}>
          Completa estos campos solo si deseas actualizar tu clave actual.
        </Text>

        <AppInput
          control={control}
          name="nuevaClave"
          label="Nueva Contraseña"
          placeholder="Mínimo 6 caracteres"
          iconName="lock-closed-outline"
          secureTextEntry
          maxLength={25}
          rules={{
            validate: (val) =>
              !val || val.length >= 6 || 'Debe tener mínimo 6 caracteres',
          }}
        />

        <AppInput
          control={control}
          name="confirmarClave"
          label="Confirmar Nueva Contraseña"
          placeholder="Repite la nueva contraseña"
          iconName="lock-closed-outline"
          secureTextEntry
          maxLength={25}
          rules={{
            validate: (val) => {
              if (!nuevaClaveActual && !val) return true;
              if (!val) return 'Debes confirmar la nueva contraseña';
              return val === nuevaClaveActual || 'Las contraseñas no coinciden';
            },
          }}
        />

        <AppButton
          title="Guardar Cambios"
          iconName="save-outline"
          onPress={handleSubmit(onGuardarCambios)}
        />
      </AppCard>

      <AppButton
        title="Cerrar Sesión"
        variant="danger"
        iconName="log-out-outline"
        onPress={() => dispatch(cerrarSesion())}
        style={{ marginTop: 6 }}
      />
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  banner: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  name: { fontSize: 16, fontWeight: '800', color: COLORS.text },
  meta: { fontSize: 12, color: COLORS.textSecondary, marginTop: 2 },
  role: { fontSize: 11, fontWeight: '700', color: COLORS.primary, marginTop: 3 },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 12,
  },
  readOnlyContainer: {
    marginBottom: SPACING.md,
  },
  readOnlyLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 6,
  },
  readOnlyBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#E9EEF5',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.sm,
    paddingHorizontal: SPACING.sm,
    minHeight: 46,
  },
  readOnlyValue: {
    flex: 1,
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  readOnlyHint: {
    fontSize: 11,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  mapLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 6,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 14,
  },
  subTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.primaryDark,
    marginBottom: 2,
  },
  subHint: {
    fontSize: 11,
    color: COLORS.textSecondary,
    marginBottom: 12,
  },
});