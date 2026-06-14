import React from 'react';
// React: librería principal para construir interfaces
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// createBottomTabNavigator: crea el menú de navegación inferior con pestañas

import HomeScreen from '../screens/HomeScreen';
import PerfilScreen from '../screens/PerfilScreen';
import DetalleScreen from '../screens/DetalleScreen';
import ConfiguracionScreen from '../screens/ConfiguracionScreen';
// importamos las 4 pantallas que van a aparecer en el menú inferior

const Tab = createBottomTabNavigator();
// Tab: instancia del navegador de pestañas que usaremos para definir las pantallas

export default function BottomTabs() {
    return (
        <Tab.Navigator
            screenOptions={{
                // screenOptions: opciones visuales que aplican a todas las pestañas
                tabBarActiveTintColor: '#2e7d32',   // color verde cuando la pestaña está activa
                tabBarInactiveTintColor: '#9e9e9e', // color gris cuando la pestaña está inactiva
                tabBarStyle: {
                    backgroundColor: '#ffffff',     // fondo blanco del menú inferior
                    borderTopColor: '#e8f5e9',      // borde superior verde suave
                    borderTopWidth: 1,
                    paddingBottom: 5,
                    height: 60,                     // altura del menú inferior
                },
                tabBarLabelStyle: {
                    fontSize: 12,
                    fontWeight: '600',
                },
                headerStyle: {
                    backgroundColor: '#e8f5e9',     // fondo verde suave en el header
                },
                headerTitleStyle: {
                    color: '#2e7d32',               // título verde oscuro en el header
                    fontWeight: '700',
                },
            }}
        >
            {/* Cada Tab.Screen define una pestaña del menú inferior */}
            <Tab.Screen name="Inicio" component={HomeScreen} />
            <Tab.Screen name="Perfil" component={PerfilScreen} />
            <Tab.Screen name="Comidas" component={DetalleScreen} />
            <Tab.Screen name="Configuración" component={ConfiguracionScreen} />
        </Tab.Navigator>
    );
}