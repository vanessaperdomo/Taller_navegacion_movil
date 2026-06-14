import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
// View: contenedor, agrupa elementos visualmente
// Text: muestra texto en pantalla, compatible iOS y Android
// StyleSheet: define los estilos visuales del componente
// ScrollView: permite desplazar el contenido si no cabe en pantalla
// Image: muestra imágenes desde URL
import alimentos from '../data/alimento.json';
// alimentos: importa el array de 4 comidas del JSON local

export default function DetalleScreen() {
    return (
        <ScrollView style={styles.container}>
            <View style={styles.encabezado}>
                <Text style={styles.titulo}>Comidas Saludables</Text>
                <Text style={styles.subtitulo}>Recetas para tu bienestar</Text>
            </View>

            {alimentos.map((item, index) => (
                // map: recorre el array y crea una tarjeta por cada alimento
                <View key={index} style={styles.tarjeta}>
                    <Image source={{ uri: item.imagen }} style={styles.imagen} />
                    <View style={styles.contenidoTarjeta}>
                        <Text style={styles.nombreComida}>{item.nombre}</Text>
                        <Text style={styles.porcion}>Porción: {item.porcion} · {item.calorias} kcal</Text>

                        <View style={styles.fila}>
                            <Text style={styles.etiqueta}>Proteínas</Text>
                            <Text style={styles.valor}>{item.proteinas}</Text>
                        </View>
                        <View style={styles.fila}>
                            <Text style={styles.etiqueta}>Carbohidratos</Text>
                            <Text style={styles.valor}>{item.carbohidratos}</Text>
                        </View>
                        <View style={styles.fila}>
                            <Text style={styles.etiqueta}>Grasas</Text>
                            <Text style={styles.valor}>{item.grasas}</Text>
                        </View>

                        <View style={styles.infoBox}>
                            <Text style={styles.infoTitulo}>Beneficios</Text>
                            <Text style={styles.infoTexto}>{item.beneficios}</Text>
                        </View>

                        <View style={styles.infoBox}>
                            <Text style={styles.infoTitulo}>¿Para qué sirve?</Text>
                            <Text style={styles.infoTexto}>{item.para_que_sirve}</Text>
                        </View>

                        <View style={[styles.infoBox, styles.infoVerde]}>
                            <Text style={styles.infoTitulo}>Pérdida de peso</Text>
                            <Text style={styles.infoTexto}>{item.perdida_peso}</Text>
                        </View>
                    </View>
                </View>
            ))}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f9f9f9',
    },
    encabezado: {
        backgroundColor: '#e8f5e9',
        padding: 32,
        alignItems: 'center',
    },
    titulo: {
        fontSize: 24,
        fontWeight: '700',
        color: '#2e7d32',
    },
    subtitulo: {
        fontSize: 14,
        color: '#9e9e9e',
        marginTop: 4,
    },
    tarjeta: {
        backgroundColor: '#ffffff',
        borderRadius: 20,
        marginHorizontal: 20,
        marginTop: 20,
        marginBottom: 4,
        elevation: 3,
        shadowColor: '#000',
        shadowOpacity: 0.06,
        shadowRadius: 8,
        overflow: 'hidden',             // recorta la imagen a los bordes de la tarjeta
    },
    imagen: {
        width: '100%',
        height: 180,                    // altura fija para todas las imágenes
    },
    contenidoTarjeta: {
        padding: 20,
    },
    nombreComida: {
        fontSize: 18,
        fontWeight: '700',
        color: '#2e7d32',
        marginBottom: 4,
    },
    porcion: {
        fontSize: 13,
        color: '#9e9e9e',
        marginBottom: 12,
    },
    fila: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 8,
        borderBottomWidth: 1,
        borderBottomColor: '#f5f5f5',
    },
    etiqueta: {
        fontSize: 14,
        color: '#9e9e9e',
    },
    valor: {
        fontSize: 14,
        fontWeight: '600',
        color: '#212121',
    },
    infoBox: {
        backgroundColor: '#f9f9f9',
        borderRadius: 12,
        padding: 12,
        marginTop: 10,
    },
    infoVerde: {
        backgroundColor: '#e8f5e9',     // verde suave solo para pérdida de peso
    },
    infoTitulo: {
        fontSize: 12,
        fontWeight: '700',
        color: '#9e9e9e',
        marginBottom: 4,
    },
    infoTexto: {
        fontSize: 13,
        color: '#424242',
        lineHeight: 20,
    },
});