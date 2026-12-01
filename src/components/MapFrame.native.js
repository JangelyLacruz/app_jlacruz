import { View } from 'react-native';
import { WebView } from 'react-native-webview';

export default function MapFrame({ html, onSelectCoords, height = 220 }) {
  return (
    <View style={{ width: '100%', height, overflow: 'hidden' }}>
      <WebView
        originWhitelist={['*']}
        source={{ html }}
        onMessage={(event) => {
          try {
            const data = JSON.parse(event.nativeEvent.data);
            if (data && data.source === 'jlacruz-map') {
              onSelectCoords({ lat: data.lat, lng: data.lng });
            }
          } catch (_err) {}
        }}
      />
    </View>
  );
}