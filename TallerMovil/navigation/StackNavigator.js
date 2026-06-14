import React from 'react';
// React: librería principal para construir interfaces
import { createStackNavigator } from '@react-navigation/stack';
// createStackNavigator: crea navegación apilada con botón de volver atrás

import DrawerNavigator from './DrawerNavigator';
// DrawerNavigator: el menú lateral es la base de la navegación
import DetalleScreen from '../screens/DetalleScreen';
// DetalleScreen: pantalla a la que se puede navegar desde Home con botón de volver

const Stack = createStackNavigator();
// Stack: instancia del navegador de pila

export default function StackNavigator() {
    return (
        <Stack.Navigator
            screenOptions={{
                // screenOptions: opciones visuales que aplican a todas las pantallas
                headerStyle: {
                    backgroundColor: '#e8f5e9',     // fondo verde suave en el header
                },
                headerTitleStyle: {
                    color: '#2e7d32',               // título verde oscuro
                    fontWeight: '700',
                },
                headerTintColor: '#2e7d32',         // color del botón volver en iOS y Android
            }}
        >
            {/* DrawerNavigator es la pantalla raíz — contiene todo */}
            <Stack.Screen
                name="DrawerNavigator"
                component={DrawerNavigator}
                options={{ headerShown: false }}
                // headerShown: false oculta el header del Stack en la pantalla principal
            />
            {/* DetalleScreen se apila encima con botón de volver */}
            <Stack.Screen
                name="Detalle"
                component={DetalleScreen}
                options={{ title: 'Comidas Saludables' }}
            />
        </Stack.Navigator>
    );
}