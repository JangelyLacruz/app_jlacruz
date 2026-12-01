import { Platform } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { useSelector } from 'react-redux';

import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import RecuperarClaveScreen from '../screens/RecuperarClaveScreen';
import BottomTabNavigator from './BottomTabNavigator';
import DetallePedidoScreen from '../screens/DetallePedidoScreen';

const Stack = createStackNavigator();
const IS_WEB = Platform.OS === 'web';

export default function AppNavigator() {
  const usuarioActivo = useSelector((state) => state.auth.usuarioActivo);

  return (
    <NavigationContainer>
      <Stack.Navigator
        detachInactiveScreens={IS_WEB}
        screenOptions={
          IS_WEB
            ? {
                headerShown: false,
                cardStyle: {
                  flex: 1,
                  height: '100%',
                  maxHeight: '100%',
                  overflow: 'hidden',
                  backgroundColor: '#F5F7FA',
                },
              }
            : {
                headerShown: false,
                cardStyle: { flex: 1, backgroundColor: '#F5F7FA' },
              }
        }
      >
        {!usuarioActivo ? (
          <>
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Register" component={RegisterScreen} />
            <Stack.Screen name="RecuperarClave" component={RecuperarClaveScreen} />
          </>
        ) : (
          <>
            <Stack.Screen name="MainTabs" component={BottomTabNavigator} />
            <Stack.Screen name="DetallePedido" component={DetallePedidoScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}