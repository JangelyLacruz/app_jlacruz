import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  Image,
  Animated,
  ActivityIndicator,
  Platform,
  StyleSheet,
} from 'react-native';
import { COLORS, RADIUS } from '../theme/theme';

const IS_WEB = Platform.OS === 'web';
const USE_NATIVE = !IS_WEB;

export default function SplashOverlay({ onFinish }) {
  const containerOpacity = useRef(new Animated.Value(1)).current;
  const logoScale = useRef(new Animated.Value(0.8)).current;
  const contentOpacity = useRef(new Animated.Value(0)).current;
  const onFinishRef = useRef(onFinish);
  const doneRef = useRef(false);

  useEffect(() => {
    onFinishRef.current = onFinish;
  }, [onFinish]);

  useEffect(() => {
    const finishOnce = () => {
      if (doneRef.current) return;
      doneRef.current = true;
      onFinishRef.current?.();
    };

    Animated.parallel([
      Animated.spring(logoScale, {
        toValue: 1,
        friction: 6,
        tension: 90,
        useNativeDriver: USE_NATIVE,
      }),
      Animated.timing(contentOpacity, {
        toValue: 1,
        duration: 400,
        useNativeDriver: USE_NATIVE,
      }),
    ]).start();

    const timer = setTimeout(() => {
      Animated.timing(containerOpacity, {
        toValue: 0,
        duration: 300,
        useNativeDriver: USE_NATIVE,
      }).start(() => {
        finishOnce();
      });
    }, 1400);

    const fallbackTimer = setTimeout(finishOnce, 1850);

    return () => {
      clearTimeout(timer);
      clearTimeout(fallbackTimer);
    };
  }, [containerOpacity, contentOpacity, logoScale]);

  return (
    <Animated.View style={[styles.container, { opacity: containerOpacity }]}>
      <Animated.View
        style={[
          styles.centerBox,
          { opacity: contentOpacity, transform: [{ scale: logoScale }] },
        ]}
      >
        <View style={styles.logoCircle}>
          <Image
            source={require('../../assets/images/logo_sistema.png')}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        <Text style={styles.title}>J. LACRUZ C.A.</Text>
        <Text style={styles.subtitle}>MULTISERVICIOS GENERALES</Text>

        <View style={styles.rifPill}>
          <Text style={styles.rifText}>RIF: J-412-92701</Text>
        </View>
      </Animated.View>

      <View style={styles.footer}>
        <ActivityIndicator size="small" color="#90CAF9" />
        <Text style={styles.loadingText}>Cargando aplicación...</Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...(IS_WEB
      ? {
          ...StyleSheet.absoluteFillObject,
          zIndex: 999,
        }
      : {
          flex: 1,
          width: '100%',
          height: '100%',
        }),
    backgroundColor: COLORS.primaryDark || '#082C66',
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerBox: {
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  logoCircle: {
    width: 126,
    height: 126,
    borderRadius: 63,
    backgroundColor: COLORS.white || '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    borderWidth: 4,
    borderColor: 'rgba(255,255,255,0.25)',
  },
  logo: {
    width: 84,
    height: 84,
  },
  title: {
    color: COLORS.white || '#FFFFFF',
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: 1,
  },
  subtitle: {
    color: '#BFD7FF',
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 1.5,
    marginTop: 4,
  },
  rifPill: {
    marginTop: 14,
    backgroundColor: 'rgba(255,255,255,0.14)',
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: RADIUS.full || 999,
    borderWidth: 1,
    borderColor: 'rgba(144, 202, 249, 0.35)',
  },
  rifText: {
    color: '#E3F2FD',
    fontSize: 11,
    fontWeight: '700',
  },
  footer: {
    position: 'absolute',
    bottom: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  loadingText: {
    color: '#BFD7FF',
    fontSize: 12,
    fontWeight: '600',
  },
});