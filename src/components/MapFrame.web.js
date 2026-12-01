import { useEffect } from 'react';
import { View } from 'react-native';

export default function MapFrame({ html, onSelectCoords, height = 220 }) {
  useEffect(() => {
    const handleMessage = (event) => {
      try {
        const data = typeof event.data === 'string' ? JSON.parse(event.data) : event.data;
        if (data && data.source === 'jlacruz-map') {
          onSelectCoords({ lat: data.lat, lng: data.lng });
        }
      } catch (_err) {}
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [onSelectCoords]);

  return (
    <View style={{ width: '100%', height, overflow: 'hidden' }}>
      <iframe
        title="Mapa J. Lacruz"
        srcDoc={html}
        style={{ width: '100%', height: '100%', border: 0 }}
      />
    </View>
  );
}