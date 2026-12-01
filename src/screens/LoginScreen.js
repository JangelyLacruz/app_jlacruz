import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { Ionicons } from '@expo/vector-icons';

import { iniciarSesion, limpiarErrorAuth } from '../store/authSlice';
import { RULES } from '../utils/validators';
import AppInput from '../components/AppInput';
import AppButton from '../components/AppButton';
import AlertBanner from '../components/AlertBanner';
import FadeInView from '../components/FadeInView';
import { COLORS, RADIUS, SPACING } from '../theme/theme';

export default function LoginScreen({ navigation, route }) {
  const dispatch = useDispatch();
  const errorAuth = useSelector((state) => state.auth.errorAuth);
  const [recordar, setRecordar] = useState(true);
  const { control, handleSubmit } = useForm({
    defaultValues: { identificador: '', clave: '' },
  });

  const onSubmit = (data) => {
    dispatch(limpiarErrorAuth());
    dispatch(iniciarSesion(data));
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
        >
          <FadeInView distance={18} duration={380} style={styles.wrapper}>
            <View style={styles.hero}>
              <View style={styles.brandRow}>
                <View style={styles.logoFrame}>
                  <Image
                    source={require('../../assets/images/logo_sistema.png')}
                    style={styles.logo}
                    resizeMode="contain"
                  />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.brandTitle}>J. LACRUZ C.A.</Text>
                  <Text style={styles.brandSub}>MULTISERVICIOS GENERALES</Text>
                </View>
              </View>

              <Text style={styles.welcome}>¡Bienvenido a J. Lacruz!</Text>
              <Text style={styles.desc}>
                Inicia sesión para consultar el catálogo, solicitar presupuestos
                y gestionar tus pedidos desde tu celular.
              </Text>
            </View>

            <View style={styles.formCard}>
              <Text style={styles.sectionTitle}>Acceso de Clientes</Text>
              <AlertBanner message={errorAuth} type="error" />

              <AppInput
                control={control}
                name="identificador"
                label="Usuario, Cédula o Correo Electrónico *"
                placeholder="Ej: cliente@jlacruz.com o Carlos2026"
                iconName="person-outline"
                keyboardType="email-address"
                rules={RULES.usuario}
              />
              <AppInput
                control={control}
                name="clave"
                label="Contraseña *"
                placeholder="Ingresa tu contraseña"
                iconName="lock-closed-outline"
                secureTextEntry
                rules={RULES.clave}
              />

              <View style={styles.optionsRow}>
                <TouchableOpacity
                  style={styles.rememberRow}
                  onPress={() => setRecordar((p) => !p)}
                >
                  <Ionicons
                    name={recordar ? 'checkbox' : 'square-outline'}
                    size={20}
                    color={COLORS.primary}
                  />
                  <Text style={styles.rememberText}>Recordar mis datos</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => {
                    dispatch(limpiarErrorAuth());
                    navigation.navigate('RecuperarClave');
                  }}
                >
                  <Text style={styles.forgotText}>¿Olvidaste tu contraseña?</Text>
                </TouchableOpacity>
              </View>

              <AppButton
                title="Iniciar Sesión"
                iconName="arrow-forward"
                onPress={handleSubmit(onSubmit)}
              />
              <AppButton
                title="¿No tienes cuenta? Regístrate aquí"
                variant="outline"
                iconName="person-add-outline"
                onPress={() => {
                  dispatch(limpiarErrorAuth());
                  navigation.navigate('Register');
                }}
                style={{ marginTop: 10 }}
              />
            </View>
          </FadeInView>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.background },
  scroll: { flexGrow: 1, justifyContent: 'center', padding: SPACING.md },
  wrapper: {
    width: '100%',
    maxWidth: 460,
    alignSelf: 'center',
    borderRadius: RADIUS.lg,
    elevation: 4,
    shadowColor: '#082C66',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
  },
  hero: {
    backgroundColor: COLORS.primaryDark,
    padding: SPACING.lg,
    borderTopLeftRadius: RADIUS.lg,
    borderTopRightRadius: RADIUS.lg,
    borderBottomWidth: 3,
    borderBottomColor: COLORS.primaryBright,
  },
  brandRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 14 },
  logoFrame: {
    width: 46,
    height: 46,
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.sm,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  logo: { width: 34, height: 34 },
  brandTitle: { color: COLORS.white, fontSize: 16, fontWeight: '800' },
  brandSub: { color: '#BFD7FF', fontSize: 10, letterSpacing: 0.6 },
  welcome: { color: COLORS.white, fontSize: 20, fontWeight: '800', marginBottom: 6 },
  desc: { color: '#D7E6FF', fontSize: 13, lineHeight: 19 },
  formCard: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderTopWidth: 0,
    borderColor: COLORS.border,
    borderBottomLeftRadius: RADIUS.lg,
    borderBottomRightRadius: RADIUS.lg,
    padding: SPACING.lg,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 14,
  },
  optionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
    gap: 8,
  },
  rememberRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  rememberText: { fontSize: 12, color: COLORS.text },
  forgotText: { fontSize: 12, fontWeight: '700', color: COLORS.primary },
});