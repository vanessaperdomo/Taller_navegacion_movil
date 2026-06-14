import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
// View: contenedor, agrupa elementos visualmente
// Text: muestra texto en pantalla, compatible iOS y Android
// StyleSheet: define los estilos visuales del componente
// ScrollView: permite desplazar el contenido si no cabe en pantalla
// Image: muestra imágenes desde URL o archivos locales
import perfil from '../data/perfil.json';
// perfil: importa los datos del JSON local sin necesidad de una API

export default function PerfilScreen() {
    return (
        <ScrollView style={styles.container}>
            {/* encabezado verde menta suave con la foto centrada */}
            <View style={styles.encabezado}>
                <Image source={{ uri: perfil.foto }} style={styles.foto} />
            </View>

            {/* tarjeta blanca con todos los datos del perfil */}
            <View style={styles.tarjeta}>
                <Text style={styles.nombre}>{perfil.nombre}</Text>

                <View style={styles.fila}>
                    <Text style={styles.etiqueta}>Edad</Text>
                    <Text style={styles.valor}>{perfil.edad} años</Text>
                </View>

                <View style={styles.fila}>
                    <Text style={styles.etiqueta}>Peso</Text>
                    <Text style={styles.valor}>{perfil.peso}</Text>
                </View>

                <View style={styles.fila}>
                    <Text style={styles.etiqueta}>Altura</Text>
                    <Text style={styles.valor}>{perfil.altura}</Text>
                </View>

                <View style={styles.fila}>
                    <Text style={styles.etiqueta}>Objetivo</Text>
                    <Text style={styles.valor}>{perfil.objetivo}</Text>
                </View>

                <View style={styles.fila}>
                    <Text style={styles.etiqueta}>Calorías diarias</Text>
                    <Text style={styles.valor}>{perfil.calorias} kcal</Text>
                </View>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#ffffff',
    },
    encabezado: {
        backgroundColor: '#e8f5e9',     // verde menta suave
        alignItems: 'center',
        paddingTop: 48,
        paddingBottom: 60,
    },
    foto: {
        width: 110,
        height: 110,
        borderRadius: 55,               // imagen circular
        borderWidth: 3,
        borderColor: '#66bb6a',         // borde verde medio
    },
    tarjeta: {
        backgroundColor: '#ffffff',
        borderRadius: 20,
        marginHorizontal: 20,
        marginTop: -40,                 // sube la tarjeta encima del encabezado
        padding: 24,
        elevation: 3,
        shadowColor: '#000',
        shadowOpacity: 0.06,
        shadowRadius: 8,
        marginBottom: 24,
    },
    nombre: {
        fontSize: 20,
        fontWeight: '700',
        color: '#2e7d32',               // verde oscuro para el nombre
        textAlign: 'center',
        marginBottom: 20,
    },
    fila: {
        flexDirection: 'row',           // etiqueta y valor en la misma línea
        justifyContent: 'space-between',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#f5f5f5',   // línea divisora suave
    },
    etiqueta: {
        fontSize: 15,
        color: '#9e9e9e',               // gris suave para etiquetas
    },
    valor: {
        fontSize: 15,
        fontWeight: '600',
        color: '#212121',               // negro suave para valores
    },
});