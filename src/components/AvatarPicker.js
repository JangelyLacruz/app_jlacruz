import React, { useRef } from 'react';
import {
  View,
  Text,
  Image,
  Pressable,
  Animated,
  Platform,
  StyleSheet,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/theme';

const USE_NATIVE = Platform.OS !== 'web';

export default function AvatarPicker({
  uri,
  onSelect,
  size = 86,
  label = 'Cambiar foto',
}) {
  const scale = useRef(new Animated.Value(1)).current;

  const animar = (toValue) => {
    Animated.spring(scale, {
      toValue,
      friction: 6,
      tension: 120,
      useNativeDriver: USE_NATIVE,
    }).start();
  };

  const elegirFoto = async () => {
    const permiso = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permiso.granted) return;

    const resultado = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions
        ? ImagePicker.MediaTypeOptions.Images
        : ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });

    if (!resultado.canceled && resultado.assets?.[0]?.uri) {
      onSelect(resultado.assets[0].uri);
    }
  };

  return (
    <Pressable
      style={styles.wrapper}
      onPress={elegirFoto}
      onPressIn={() => animar(0.93)}
      onPressOut={() => animar(1)}
    >
      <Animated.View style={[styles.outerWrap, { transform: [{ scale }] }]}>
        <View
          style={[
            styles.avatarCircle,
            { width: size, height: size, borderRadius: size / 2 },
          ]}
        >
          {uri ? (
            <Image source={{ uri }} style={styles.image} />
          ) : (
            <Ionicons name="person" size={size * 0.46} color={COLORS.white} />
          )}
        </View>

        <View style={styles.cameraBadge}>
          <Ionicons name="camera" size={14} color={COLORS.white} />
        </View>
      </Animated.View>

      {label ? <Text style={styles.label}>{label}</Text> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrapper: { alignItems: 'center' },
  outerWrap: { position: 'relative' },
  avatarCircle: {
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    borderWidth: 3,
    borderColor: COLORS.primarySoft,
    elevation: 4,
    shadowColor: '#082C66',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.18,
    shadowRadius: 6,
  },
  image: { width: '100%', height: '100%' },
  cameraBadge: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.primaryDark,
    borderWidth: 2,
    borderColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.primary,
    marginTop: 8,
  },
});