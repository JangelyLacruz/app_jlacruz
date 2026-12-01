import 'react-native-gesture-handler';
import { useState, useCallback } from 'react';
import { View, Platform } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Provider } from 'react-redux';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { store } from './src/store/store';
import AppNavigator from './src/navigation/AppNavigator';
import SplashOverlay from './src/components/SplashOverlay';

const IS_WEB = Platform.OS === 'web';

export default function App() {
  const [mostrarSplash, setMostrarSplash] = useState(true);

  const handleFinishSplash = useCallback(() => {
    setMostrarSplash(false);
  }, []);

  if (IS_WEB) {
    return (
      <Provider store={store}>
        <SafeAreaProvider>
          <View style={{ flex: 1 }}>
            <StatusBar style="light" backgroundColor="#082C66" />
            <AppNavigator />
            {mostrarSplash ? (
              <SplashOverlay onFinish={handleFinishSplash} />
            ) : null}
          </View>
        </SafeAreaProvider>
      </Provider>
    );
  }

  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: '#082C66' }}>
      <Provider store={store}>
        <SafeAreaProvider>
          <StatusBar style="light" backgroundColor="#082C66" />
          {mostrarSplash ? (
            <SplashOverlay onFinish={handleFinishSplash} />
          ) : (
            <AppNavigator />
          )}
        </SafeAreaProvider>
      </Provider>
    </GestureHandlerRootView>
  );
}