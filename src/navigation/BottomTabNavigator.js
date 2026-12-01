import { View, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS } from '../theme/theme';

import CatalogoScreen from '../screens/CatalogoScreen';
import RegistroPedidoScreen from '../screens/RegistroPedidoScreen';
import HistorialScreen from '../screens/HistorialScreen';
import PresupuestoScreen from '../screens/PresupuestoScreen';
import PerfilScreen from '../screens/PerfilScreen';

const Tab = createBottomTabNavigator();

export default function BottomTabNavigator() {
  const insets = useSafeAreaInsets();
  const bottomSpace = insets.bottom > 0 ? insets.bottom + 8 : 8;

  const totalCarrito = useSelector((state) =>
    state.tienda.carrito.reduce((acc, item) => acc + item.cantidad, 0)
  );

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textSecondary,
        tabBarStyle: {
          backgroundColor: COLORS.white,
          borderTopWidth: 1,
          borderTopColor: COLORS.border,
          borderTopLeftRadius: 22,
          borderTopRightRadius: 22,
          height: 60 + bottomSpace,
          paddingBottom: bottomSpace,
          paddingTop: 6,
          elevation: 12,
          shadowColor: '#082C66',
          shadowOffset: { width: 0, height: -3 },
          shadowOpacity: 0.08,
          shadowRadius: 8,
        },
        tabBarIconStyle: {
          width: 56,
          height: 32,
          alignItems: 'center',
          justifyContent: 'center',
        },
        tabBarLabelStyle: {
          fontSize: 10.5,
          fontWeight: '700',
          marginTop: 2,
        },
        tabBarIcon: ({ focused, color }) => {
          const iconos = {
            Catalogo: focused ? 'storefront' : 'storefront-outline',
            Pedido: focused ? 'cart' : 'cart-outline',
            Historial: focused ? 'receipt' : 'receipt-outline',
            Presupuesto: focused ? 'calculator' : 'calculator-outline',
            Perfil: focused ? 'person' : 'person-outline',
          };

          return (
            <View style={[styles.iconPill, focused && styles.iconPillActive]}>
              <Ionicons name={iconos[route.name]} size={22} color={color} />
            </View>
          );
        },
      })}
    >
      <Tab.Screen
        name="Catalogo"
        component={CatalogoScreen}
        options={{ title: 'Catálogo' }}
      />
      <Tab.Screen
        name="Pedido"
        component={RegistroPedidoScreen}
        options={{
          title: 'Pedido',
          tabBarBadge: totalCarrito > 0 ? totalCarrito : undefined,
          tabBarBadgeStyle: {
            backgroundColor: COLORS.primaryBright,
            color: COLORS.white,
            fontSize: 10,
            fontWeight: '700',
            borderRadius: RADIUS.full,
          },
        }}
      />
      <Tab.Screen
        name="Historial"
        component={HistorialScreen}
        options={{ title: 'Mis Pedidos' }}
      />
      <Tab.Screen
        name="Presupuesto"
        component={PresupuestoScreen}
        options={{ title: 'Presupuesto' }}
      />
      <Tab.Screen
        name="Perfil"
        component={PerfilScreen}
        options={{ title: 'Mi Perfil' }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  iconPill: {
    width: 48,
    height: 30,
    borderRadius: RADIUS.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconPillActive: {
    backgroundColor: COLORS.primarySoft,
  },
});