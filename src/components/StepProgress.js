import { View, Text, StyleSheet } from 'react-native';
import { COLORS, RADIUS } from '../theme/theme';

export default function StepProgress({ pasoActual, totalPasos = 2, titulo, descripcion }) {
  const porcentaje = `${(pasoActual / totalPasos) * 100}%`;

  return (
    <View style={styles.box}>
      <View style={styles.row}>
        <Text style={styles.titulo}>{titulo}</Text>
        <Text style={styles.badge}>
          Paso {pasoActual} de {totalPasos}
        </Text>
      </View>
      {descripcion ? <Text style={styles.desc}>{descripcion}</Text> : null}
      <View style={styles.track}>
        <View style={[styles.fill, { width: porcentaje }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    backgroundColor: COLORS.primaryDark,
    padding: 12,
    borderRadius: RADIUS.sm,
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  titulo: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: '800',
  },
  badge: {
    color: '#BFD7FF',
    fontSize: 11,
    fontWeight: '700',
  },
  desc: {
    color: '#D7E6FF',
    fontSize: 12,
    marginTop: 3,
    marginBottom: 8,
  },
  track: {
    height: 5,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    backgroundColor: '#60A5FA',
  },
});