import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS } from '../theme/theme';

export default function ComprobantePicker({ comprobantes = [], onAdd, onRemove }) {
  const seleccionarImagen = async () => {
    const permiso = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permiso.granted) return;

    const res = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions
        ? ImagePicker.MediaTypeOptions.Images
        : ['images'],
      quality: 0.7,
    });

    if (!res.canceled && res.assets?.[0]?.uri) {
      onAdd({
        id: String(Date.now()),
        uri: res.assets[0].uri,
        nombre: res.assets[0].fileName || `comprobante_${comprobantes.length + 1}.jpg`,
      });
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>COMPROBANTE(S) DE PAGO</Text>
      <TouchableOpacity style={styles.dropzone} onPress={seleccionarImagen}>
        <Ionicons name="cloud-upload-outline" size={26} color={COLORS.primary} />
        <Text style={styles.dropTitle}>Toca para seleccionar comprobante</Text>
        <Text style={styles.dropSub}>JPG o PNG · Puedes adjuntar varios</Text>
      </TouchableOpacity>

      {comprobantes.length > 0 ? (
        <View style={styles.previewRow}>
          {comprobantes.map((item) => (
            <View key={item.id} style={styles.thumbBox}>
              <Image source={{ uri: item.uri }} style={styles.thumb} />
              <TouchableOpacity
                style={styles.removeBtn}
                onPress={() => onRemove(item.id)}
              >
                <Ionicons name="close" size={14} color={COLORS.white} />
              </TouchableOpacity>
            </View>
          ))}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 8,
    marginBottom: 14,
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textSecondary,
    marginBottom: 6,
  },
  dropzone: {
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: COLORS.primaryBright,
    backgroundColor: COLORS.primarySoft,
    borderRadius: RADIUS.sm,
    paddingVertical: 16,
    alignItems: 'center',
  },
  dropTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.primaryDark,
    marginTop: 4,
  },
  dropSub: {
    fontSize: 11,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  previewRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 10,
  },
  thumbBox: {
    width: 68,
    height: 68,
    borderRadius: RADIUS.xs,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  thumb: {
    width: '100%',
    height: '100%',
  },
  removeBtn: {
    position: 'absolute',
    top: 2,
    right: 2,
    backgroundColor: COLORS.error,
    borderRadius: 10,
    padding: 2,
  },
});