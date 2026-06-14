import React from 'react';
// React: librería principal para construir interfaces
import { createDrawerNavigator } from '@react-navigation/drawer';
// createDrawerNavigator: crea el menú lateral deslizable compatible con iOS y Android

import BottomTabs from './BottomTabs';
// BottomTabs: el menú inferior va dentro del Drawer como pantalla principal
import BotonScreen from '../screens/BotonScreen';
import ModalScreen from '../screens/ModalScreen';
import DropdownScreen from '../screens/DropdownScreen';
import CalculadoraScreen from '../screens/CalculadoraScreen';
import ScrollScreen from '../screens/ScrollScreen';
// pantallas adicionales accesibles desde el menú lateral

const Drawer = createDrawerNavigator();
// Drawer: instancia del navegador lateral

export default function DrawerNavigator() {
    return (
        <Drawer.Navigator
            screenOptions={{
                // screenOptions: opciones visuales que aplican a todo el Drawer
                drawerActiveTintColor: '#2e7d32',   // color verde para la opción activa
                drawerInactiveTintColor: '#9e9e9e', // color gris para opciones inactivas
                drawerStyle: {
                    backgroundColor: '#ffffff',     // fondo blanco del menú lateral
                    width: 260,                     // ancho del menú lateral
                },
                headerStyle: {
                    backgroundColor: '#e8f5e9',     // fondo verde suave en el header
                },
                headerTitleStyle: {
                    color: '#2e7d32',               // título verde oscuro en el header
                    fontWeight: '700',
                },
                drawerLabelStyle: {
                    fontSize: 15,
                    fontWeight: '600',
                },
            }}
        >
            {/* Pantalla principal — contiene el menú inferior */}
            <Drawer.Screen name="Nutrición" component={BottomTabs} />
            {/* Las demás pantallas son accesibles desde el menú lateral */}
            <Drawer.Screen name="Botones" component={BotonScreen} />
            <Drawer.Screen name="Modal" component={ModalScreen} />
            <Drawer.Screen name="Dropdown" component={DropdownScreen} />
            <Drawer.Screen name="Calculadora" component={CalculadoraScreen} />
            <Drawer.Screen name="Consejos" component={ScrollScreen} />
        </Drawer.Navigator>
    );
}