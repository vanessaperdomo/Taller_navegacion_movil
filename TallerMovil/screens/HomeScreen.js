import React from 'react';
// React: librería principal para construir interfaces de usuario con componentes
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Image } from 'react-native';
// View: contenedor de layout, equivalente a un <div> en HTML
// Text: componente obligatorio para mostrar cualquier texto en pantalla
// TouchableOpacity: botón táctil que responde a toques, compatible con iOS y Android
// StyleSheet: API para definir estilos de forma optimizada (similar a CSS)
// ScrollView: contenedor que permite desplazamiento vertical cuando el contenido no cabe en pantalla
// Image: componente para mostrar imágenes desde una URL o archivo local
import perfil from '../data/perfil.json';
// perfil: archivo JSON local que funciona como "base de datos" simple
// contiene nombre, foto, objetivo y meta de calorías del usuario

export default function HomeScreen({ navigation }) {
    // HomeScreen: componente funcional que representa la pantalla principal de la app
    // navigation: prop inyectada automáticamente por React Navigation
    // permite moverse entre pantallas con métodos como navigate() y openDrawer()
    // solo está disponible si la pantalla está registrada dentro de un Navigator

    return (
        <ScrollView style={styles.container}>
            {/* ScrollView como contenedor principal: si el contenido crece
                (más botones, textos largos), se puede desplazar sin romper el diseño */}

            {/* Encabezado: muestra la foto de perfil y un saludo personalizado */}
            <View style={styles.encabezado}>
                <Image source={{ uri: perfil.foto }} style={styles.foto} />
                {/* Image con source={{ uri: ... }}: carga la imagen desde una URL remota */}

                <Text style={styles.saludo}>Hola, {perfil.nombre.split(' ')[0]}</Text>
                {/* perfil.nombre.split(' ')[0]: separa el nombre completo por espacios
                    y toma solo la primera palabra (el primer nombre) */}

                <Text style={styles.subtitulo}>Tu app de nutrición y bienestar</Text>
            </View>

            {/* Tarjeta de resumen: muestra el objetivo y la meta calórica del usuario */}
            <View style={styles.tarjetaResumen}>
                <Text style={styles.tarjetaTitulo}>Tu objetivo</Text>
                <Text style={styles.tarjetaValor}>{perfil.objetivo}</Text>
                <Text style={styles.tarjetaMeta}>Meta diaria: {perfil.calorias} kcal</Text>
            </View>

            {/* Sección de navegación: botones de acceso rápido a otras pantallas */}
            <View style={styles.seccionBotones}>
                <Text style={styles.seccionTitulo}>Explorar</Text>

                <TouchableOpacity
                    style={styles.boton}
                    onPress={() => navigation.navigate('Detalle')}>
                    {/* onPress: evento que se ejecuta al tocar el botón */}
                    {/* navigation.navigate('Detalle'): apila la pantalla Detalle
                        encima de la actual usando el Stack Navigator (con botón de volver) */}
                    <Text style={styles.textoBoton}>Ver comidas saludables</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.boton}
                    onPress={() => navigation.navigate('Perfil')}>
                    {/* navigation.navigate('Perfil'): cambia a la pestaña Perfil
                        dentro del Bottom Tabs Navigator */}
                    <Text style={styles.textoBoton}>Ver mi perfil</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.boton}
                    onPress={() => navigation.navigate('Configuración')}>
                    {/* navigation.navigate('Configuración'): cambia a la pestaña
                        Configuración dentro del Bottom Tabs Navigator */}
                    <Text style={styles.textoBoton}>Configuración</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.boton, styles.botonDrawer]}
                    onPress={() => navigation.openDrawer()}>
                    {/* navigation.openDrawer(): abre el menú lateral (Drawer)
                        deslizándolo desde el borde izquierdo de la pantalla */}
                    <Text style={styles.textoBoton}>Abrir menú</Text>
                </TouchableOpacity>
            </View>

        </ScrollView>
    );
}

const styles = StyleSheet.create({
    // StyleSheet.create: agrupa y optimiza los estilos del componente

    container: {
        flex: 1,                        // ocupa todo el espacio disponible de la pantalla
        backgroundColor: '#f9f9f9',
    },
    encabezado: {
        backgroundColor: '#e8f5e9',     // verde menta suave
        alignItems: 'center',           // centra horizontalmente los elementos hijos
        paddingTop: 40,
        paddingBottom: 32,
    },
    foto: {
        width: 90,
        height: 90,
        borderRadius: 45,               // la mitad del ancho/alto: convierte la imagen en círculo
        borderWidth: 3,
        borderColor: '#66bb6a',         // borde verde medio
        marginBottom: 12,
    },
    saludo: {
        fontSize: 22,
        fontWeight: '700',
        color: '#2e7d32',               // verde oscuro
        marginBottom: 4,
    },
    subtitulo: {
        fontSize: 14,
        color: '#9e9e9e',
    },
    tarjetaResumen: {
        backgroundColor: '#ffffff',
        borderRadius: 20,
        marginHorizontal: 20,
        marginTop: -20,                 // sube la tarjeta para que se superponga al encabezado
        padding: 20,
        elevation: 3,                   // sombra en Android
        shadowColor: '#000',            // sombra en iOS
        shadowOpacity: 0.06,
        shadowRadius: 8,
        marginBottom: 20,
        alignItems: 'center',
    },
    tarjetaTitulo: {
        fontSize: 13,
        color: '#9e9e9e',
        marginBottom: 4,
    },
    tarjetaValor: {
        fontSize: 20,
        fontWeight: '700',
        color: '#2e7d32',               // verde oscuro para el objetivo
        marginBottom: 4,
    },
    tarjetaMeta: {
        fontSize: 14,
        color: '#66bb6a',               // verde medio para la meta calórica
    },
    seccionBotones: {
        paddingHorizontal: 20,
        paddingBottom: 32,
    },
    seccionTitulo: {
        fontSize: 16,
        fontWeight: '700',
        color: '#2e7d32',
        marginBottom: 12,
    },
    boton: {
        backgroundColor: '#2e7d32',     // verde oscuro para los botones principales
        borderRadius: 12,
        paddingVertical: 16,
        alignItems: 'center',
        marginBottom: 12,
    },
    botonDrawer: {
        backgroundColor: '#66bb6a',     // verde medio, diferencia el botón del Drawer
    },
    textoBoton: {
        color: '#ffffff',               // texto blanco sobre fondo verde
        fontWeight: '700',
        fontSize: 15,
    },
});