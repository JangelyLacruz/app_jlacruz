import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';

import { registrarUsuario } from '../store/authSlice';
import { RULES } from '../utils/validators';
import ScreenLayout from '../components/ScreenLayout';
import AppCard from '../components/AppCard';
import AppInput from '../components/AppInput';
import AppButton from '../components/AppButton';
import AlertBanner from '../components/AlertBanner';
import AvatarPicker from '../components/AvatarPicker';
import DocumentInput from '../components/DocumentInput';
import MapPicker from '../components/MapPicker';
import { COLORS } from '../theme/theme';

export default function RegisterScreen({ navigation }) {
  const dispatch = useDispatch();
  const usuarios = useSelector((state) => state.auth.usuarios);
  const [errorDuplicado, setErrorDuplicado] = useState('');
  const [foto, setFoto] = useState(null);
  const [ubicacion, setUbicacion] = useState({ lat: 10.0678, lng: -69.3467 });

  const {
    control,
    handleSubmit,
    watch,
    setValue,
    trigger,
    formState: { dirtyFields },
  } = useForm({
    mode: 'onChange',
    defaultValues: {
      nombre: '',
      apellido: '',
      tipoDoc: 'V',
      cedulaNumero: '',
      usuario: '',
      telefono: '',
      correo: '',
      direccion: '',
      clave: '',
      confirmarClave: '',
    },
  });

  const claveActual = watch('clave');

  useEffect(() => {
    if (dirtyFields.confirmarClave) {
      trigger('confirmarClave');
    }
  }, [claveActual, dirtyFields.confirmarClave, trigger]);

  const onSubmit = (data) => {
    const cedulaCompleta = `${data.tipoDoc}${data.cedulaNumero.trim()}`;

    const existe = usuarios.some(
      (u) =>
        u.correo.toLowerCase() === data.correo.trim().toLowerCase() ||
        u.usuario.toLowerCase() === data.usuario.trim().toLowerCase() ||
        u.cedula.replace(/-/g, '').toUpperCase() === cedulaCompleta.toUpperCase()
    );

    if (existe) {
      return setErrorDuplicado(
        'Ya existe una cuenta registrada con ese usuario, correo o documento.'
      );
    }

    setErrorDuplicado('');
    dispatch(
      registrarUsuario({
        ...data,
        cedula: cedulaCompleta,
        foto,
        ubicacion,
      })
    );

    navigation.navigate('Login', {
      mensajeRegistro: `Cuenta creada para ${data.nombre.trim()} (${cedulaCompleta}). Ya puedes iniciar sesión.`,
    });
  };

  return (
    <ScreenLayout
      title="Crear Cuenta de Cliente"
      subtitle="J. Lacruz C.A."
      showBack
      onBack={() => navigation.goBack()}
      showBcv={false}
    >
      <AppCard>
        <View style={{ marginBottom: 14 }}>
          <AvatarPicker
            uri={foto}
            onSelect={setFoto}
            label="Seleccionar foto de perfil (Opcional)"
          />
        </View>

        <AlertBanner message={errorDuplicado} type="error" />

        <AppInput
          control={control}
          name="nombre"
          label="Nombre *"
          placeholder="Ej: María"
          maxLength={35}
          rules={RULES.soloLetras('El nombre')}
        />

        <AppInput
          control={control}
          name="apellido"
          label="Apellido *"
          placeholder="Ej: Pérez"
          maxLength={35}
          rules={RULES.soloLetras('El apellido')}
        />

        <DocumentInput
          control={control}
          prefixName="tipoDoc"
          numberName="cedulaNumero"
          label="Cédula o RIF *"
          maxLength={9}
        />

        <AppInput
          control={control}
          name="usuario"
          label="Nombre de Usuario *"
          placeholder="Ej: Maria2026"
          iconName="person-outline"
          maxLength={20}
          showCounter
          rules={{
            ...RULES.usuario,
            validate: (val) =>
              !usuarios.some(
                (u) => u.usuario.toLowerCase() === val.trim().toLowerCase()
              ) || 'Este nombre de usuario ya está en uso',
          }}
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
              !usuarios.some(
                (u) => u.correo.toLowerCase() === val.trim().toLowerCase()
              ) || 'Este correo ya está registrado',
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

        <AppInput
          control={control}
          name="clave"
          label="Contraseña *"
          placeholder="Mínimo 6 caracteres"
          iconName="lock-closed-outline"
          secureTextEntry
          maxLength={25}
          rules={RULES.clave}
        />

        <AppInput
          control={control}
          name="confirmarClave"
          label="Confirmar Contraseña *"
          placeholder="Repite tu contraseña"
          iconName="lock-closed-outline"
          secureTextEntry
          maxLength={25}
          rules={{
            required: 'Debes confirmar tu contraseña',
            validate: (val) =>
              val === claveActual || 'Las contraseñas no coinciden',
          }}
        />

        <AppButton
          title="Registrar Cuenta"
          iconName="person-add-outline"
          onPress={handleSubmit(onSubmit)}
        />
      </AppCard>
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  mapLabel: { fontSize: 13, fontWeight: '600', color: COLORS.text, marginBottom: 6 },
});