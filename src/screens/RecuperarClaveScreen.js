import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';

import { restablecerClave } from '../store/authSlice';
import { RULES } from '../utils/validators';
import ScreenLayout from '../components/ScreenLayout';
import StepProgress from '../components/StepProgress';
import AppCard from '../components/AppCard';
import AppInput from '../components/AppInput';
import AppButton from '../components/AppButton';
import AlertBanner from '../components/AlertBanner';
import { COLORS } from '../theme/theme';

const normalizarCedula = (valor) => valor.trim().replace(/-/g, '').toUpperCase();

export default function RecuperarClaveScreen({ navigation }) {
  const dispatch = useDispatch();
  const usuarios = useSelector((state) => state.auth.usuarios);

  const [paso, setPaso] = useState(1);
  const [usuarioVerificado, setUsuarioVerificado] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  const formPaso1 = useForm({
    defaultValues: { identificador: '', cedula: '' },
  });

  const formPaso2 = useForm({
    defaultValues: { nuevaClave: '', confirmarClave: '' },
  });

  const nuevaClaveActual = formPaso2.watch('nuevaClave');

  const onVerificarCuenta = ({ identificador, cedula }) => {
    const idBuscado = identificador.trim().toLowerCase();
    const cedulaBuscada = normalizarCedula(cedula);

    const encontrado = usuarios.find(
      (u) =>
        (u.correo.toLowerCase() === idBuscado ||
          u.usuario.toLowerCase() === idBuscado) &&
        normalizarCedula(u.cedula) === cedulaBuscada
    );

    if (!encontrado) {
      setErrorMsg('No encontramos una cuenta que coincida con ese usuario/correo y cédula.');
      return;
    }

    setErrorMsg('');
    setUsuarioVerificado(encontrado);
    setPaso(2);
  };

  const onGuardarNuevaClave = ({ nuevaClave }) => {
    if (!usuarioVerificado) return;

    dispatch(
      restablecerClave({
        userId: usuarioVerificado.id,
        nuevaClave,
      })
    );

    navigation.navigate('Login', {
      mensajeRegistro: `Contraseña actualizada para @${usuarioVerificado.usuario}. Ya puedes iniciar sesión.`,
    });
  };

  return (
    <ScreenLayout
      title="Recuperar Contraseña"
      subtitle="Restablecimiento de acceso"
      showBack
      onBack={() => navigation.goBack()}
      showBcv={false}
    >
      <StepProgress
        pasoActual={paso}
        totalPasos={2}
        titulo={paso === 1 ? 'Verificar Identidad' : 'Nueva Contraseña'}
        descripcion={
          paso === 1
            ? 'Ingresa tu usuario o correo junto con tu cédula registrada'
            : 'Define una contraseña segura para recuperar tu cuenta'
        }
      />

      <AppCard>
        <AlertBanner message={errorMsg} type="error" />

        {paso === 1 ? (
          <>
            <AppInput
              control={formPaso1.control}
              name="identificador"
              label="Usuario o Correo Electrónico *"
              placeholder="Ej: cliente@jlacruz.com o Carlos2026"
              iconName="person-outline"
              keyboardType="email-address"
              rules={RULES.usuario}
            />

            <AppInput
              control={formPaso1.control}
              name="cedula"
              label="Cédula o RIF registrado *"
              placeholder="Ej: V28456123"
              iconName="card-outline"
              rules={RULES.cedulaRif}
            />

            <AppButton
              title="Verificar Cuenta"
              iconName="shield-checkmark-outline"
              onPress={formPaso1.handleSubmit(onVerificarCuenta)}
            />
          </>
        ) : (
          <>
            <AlertBanner
              type="success"
              message={`Cuenta verificada: ${usuarioVerificado?.nombre} ${usuarioVerificado?.apellido} (@${usuarioVerificado?.usuario})`}
            />

            <AppInput
              control={formPaso2.control}
              name="nuevaClave"
              label="Nueva Contraseña *"
              placeholder="Mínimo 6 caracteres"
              iconName="lock-closed-outline"
              secureTextEntry
              rules={RULES.clave}
            />

            <AppInput
              control={formPaso2.control}
              name="confirmarClave"
              label="Confirmar Nueva Contraseña *"
              placeholder="Repite la nueva contraseña"
              iconName="lock-closed-outline"
              secureTextEntry
              rules={{
                required: 'Debes confirmar la nueva contraseña',
                validate: (val) =>
                  val === nuevaClaveActual || 'Las contraseñas no coinciden',
              }}
            />

            <View style={styles.rowBtns}>
              <AppButton
                title="Atrás"
                variant="outline"
                onPress={() => {
                  setErrorMsg('');
                  setPaso(1);
                }}
                style={{ flex: 1 }}
              />
              <AppButton
                title="Guardar Clave"
                iconName="checkmark-circle-outline"
                onPress={formPaso2.handleSubmit(onGuardarNuevaClave)}
                style={{ flex: 1 }}
              />
            </View>
          </>
        )}
      </AppCard>
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  rowBtns: { flexDirection: 'row', gap: 10 },
});