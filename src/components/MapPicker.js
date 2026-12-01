import { useMemo, useState } from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator, StyleSheet } from 'react-native';
import * as Location from 'expo-location';
import { Ionicons } from '@expo/vector-icons';
import MapFrame from './MapFrame';
import { COLORS, RADIUS, formatBS, formatUSD } from '../theme/theme';

const SEDE_JLACRUZ = { lat: 10.0678, lng: -69.3467 }; // Barquisimeto, Lara
export const PRECIO_KM_USD = 0.35;

function calcularDistanciaKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  return Number((R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))).toFixed(2));
}

function crearHtmlMapa(lat, lng) {
  return `<!DOCTYPE html>
<html>
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
  <style>
    html, body, #map { margin: 0; padding: 0; width: 100%; height: 100%; }
  </style>
</head>
<body>
  <div id="map"></div>
  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
  <script>
    var map = L.map('map').setView([${lat}, ${lng}], 14);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: 'OSM'
    }).addTo(map);
    var marker = L.marker([${lat}, ${lng}], { draggable: true }).addTo(map);

    function sendCoords(latlng) {
      var payload = JSON.stringify({
        source: 'jlacruz-map',
        lat: Number(latlng.lat.toFixed(6)),
        lng: Number(latlng.lng.toFixed(6))
      });
      if (window.ReactNativeWebView) {
        window.ReactNativeWebView.postMessage(payload);
      } else {
        window.parent.postMessage(payload, '*');
      }
    }

    map.on('click', function(e) {
      marker.setLatLng(e.latlng);
      sendCoords(e.latlng);
    });
    marker.on('dragend', function(e) {
      sendCoords(e.target.getLatLng());
    });
  </script>
</body>
</html>`;
}

export default function MapPicker({
  coords,
  onSelectLocation,
  showShippingStats = false,
  moneda = 'USD',
  height = 210,
}) {
  const actual = coords || SEDE_JLACRUZ;
  const [mapCenter, setMapCenter] = useState(actual);
  const [mapKey, setMapKey] = useState(0);
  const [buscandoGps, setBuscandoGps] = useState(false);
  const [gpsError, setGpsError] = useState('');

  const html = useMemo(
    () => crearHtmlMapa(mapCenter.lat, mapCenter.lng),
    [mapCenter.lat, mapCenter.lng]
  );

  const distanciaKm = calcularDistanciaKm(
    SEDE_JLACRUZ.lat,
    SEDE_JLACRUZ.lng,
    actual.lat,
    actual.lng
  );
  const envioUSD = Number((distanciaKm * PRECIO_KM_USD).toFixed(2));

  const notificarCambio = async ({ lat, lng }, recenter = false) => {
    const km = calcularDistanciaKm(SEDE_JLACRUZ.lat, SEDE_JLACRUZ.lng, lat, lng);
    const costo = Number((km * PRECIO_KM_USD).toFixed(2));
    let direccionTexto = `Barquisimeto (${lat.toFixed(4)}, ${lng.toFixed(4)})`;

    try {
      const geo = await Location.reverseGeocodeAsync({ latitude: lat, longitude: lng });
      if (geo?.[0]) {
        const g = geo[0];
        const partes = [g.street, g.district || g.subregion, g.city || g.region].filter(Boolean);
        if (partes.length > 0) direccionTexto = partes.join(', ');
      }
    } catch (_e) {}

    if (recenter) {
      setMapCenter({ lat, lng });
      setMapKey((k) => k + 1);
    }

    onSelectLocation({
      lat,
      lng,
      distanciaKm: km,
      costoEnvioUSD: costo,
      direccionSugerida: direccionTexto,
    });
  };

  const usarUbicacionActual = async () => {
    setBuscandoGps(true);
    setGpsError('');
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setGpsError('Permiso de ubicación denegado. Toca el mapa para elegir tu punto.');
        setBuscandoGps(false);
        return;
      }
      const pos = await Location.getCurrentPositionAsync({});
      await notificarCambio(
        { lat: pos.coords.latitude, lng: pos.coords.longitude },
        true
      );
    } catch (_err) {
      setGpsError('No se pudo obtener el GPS. Selecciona el punto tocando el mapa.');
    } finally {
      setBuscandoGps(false);
    }
  };

  return (
    <View style={styles.wrapper}>
      <View style={styles.infoBanner}>
        <Ionicons name="information-circle-outline" size={16} color={COLORS.primary} />
        <Text style={styles.infoText}>
          Toca o arrastra el marcador para fijar la ubicación exacta.
        </Text>
      </View>

      <View style={styles.mapBorder}>
        <MapFrame
          key={mapKey}
          html={html}
          height={height}
          onSelectCoords={(pt) => notificarCambio(pt, false)}
        />
      </View>

      <View style={styles.actionsRow}>
        <Text style={styles.coordsText}>
          Lat: {actual.lat.toFixed(4)} · Lng: {actual.lng.toFixed(4)}
        </Text>
        <TouchableOpacity
          style={styles.gpsBtn}
          onPress={usarUbicacionActual}
          disabled={buscandoGps}
        >
          {buscandoGps ? (
            <ActivityIndicator size="small" color={COLORS.primary} />
          ) : (
            <>
              <Ionicons name="locate-outline" size={15} color={COLORS.primary} />
              <Text style={styles.gpsBtnText}>Mi Ubicación Actual</Text>
            </>
          )}
        </TouchableOpacity>
      </View>

      {gpsError ? <Text style={styles.gpsError}>{gpsError}</Text> : null}

      {showShippingStats ? (
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>PRECIO X KM</Text>
            <Text style={styles.statVal}>
              {moneda === 'USD' ? formatUSD(PRECIO_KM_USD) : formatBS(PRECIO_KM_USD)}
            </Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>DISTANCIA</Text>
            <Text style={styles.statVal}>{distanciaKm.toFixed(2)} km</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>SUBTOTAL ENVÍO</Text>
            <Text style={[styles.statVal, { color: COLORS.primary }]}>
              {moneda === 'USD' ? formatUSD(envioUSD) : formatBS(envioUSD)}
            </Text>
          </View>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 14,
  },
  infoBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.primarySoft,
    padding: 8,
    borderRadius: RADIUS.xs,
    marginBottom: 8,
  },
  infoText: {
    fontSize: 11,
    color: COLORS.primaryDark,
    flex: 1,
  },
  mapBorder: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.sm,
    overflow: 'hidden',
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
    gap: 8,
  },
  coordsText: {
    fontSize: 11,
    color: COLORS.textSecondary,
  },
  gpsBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderRadius: RADIUS.sm,
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: COLORS.surface,
  },
  gpsBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.primary,
  },
  gpsError: {
    color: COLORS.error,
    fontSize: 11,
    marginTop: 5,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 10,
  },
  statBox: {
    flex: 1,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.sm,
    padding: 8,
    backgroundColor: COLORS.background,
  },
  statLabel: {
    fontSize: 9,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  statVal: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.text,
    marginTop: 2,
  },
});