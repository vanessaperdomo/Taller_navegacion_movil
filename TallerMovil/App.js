import React from 'react';
// React: librería principal para construir interfaces de usuario con componentes

import { NavigationContainer } from '@react-navigation/native';
// NavigationContainer: componente raíz obligatorio de React Navigation
// envuelve toda la app y administra el estado de navegación, el historial
// y la comunicación con el sistema (botón de volver en Android, gestos en iOS)

import StackNavigator from './navigation/StackNavigator';
// StackNavigator: navegador principal de la app
// contiene dentro al DrawerNavigator, que a su vez contiene al BottomTabs
// es decir: Stack > Drawer > Tabs > Pantallas

export default function App() {
    // App: componente raíz de toda la aplicación
    // es el primer componente que se ejecuta al iniciar la app

    return (
        <NavigationContainer>
            {/* NavigationContainer debe envolver siempre a los navegadores */}

            <StackNavigator />
            {/* StackNavigator: aquí arranca toda la navegación de la app
                desde aquí se puede llegar a Home, Perfil, Configuración,
                Detalle, y a las pantallas del Drawer (Botones, Modal,
                Dropdown, Calculadora, Consejos) */}
        </NavigationContainer>
    );
}