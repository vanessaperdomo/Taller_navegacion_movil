import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

export default function ConfiguracionScreen() {
    return (
        <ScrollView style={styles.container}>
            <View style={styles.encabezado}>
                <Text style={styles.titulo}>Configuración</Text>
                <Text style={styles.subtitulo}>App de Nutrición</Text>
            </View>

            <View style={styles.tarjeta}>
                <View style={styles.fila}>
                    <Text style={styles.etiqueta}>Unidades de medida</Text>
                    <Text style={styles.valor}>kg / cm</Text>
                </View>

                <View style={styles.fila}>
                    <Text style={styles.etiqueta}>Meta de calorías</Text>
                    <Text style={styles.valor}>2000 kcal</Text>
                </View>

                <View style={styles.fila}>
                    <Text style={styles.etiqueta}>Idioma</Text>
                    <Text style={styles.valor}>Español</Text>
                </View>

                <View style={styles.fila}>
                    <Text style={styles.etiqueta}>Notificaciones</Text>
                    <Text style={styles.valor}>Activadas</Text>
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
        backgroundColor: '#e8f5e9',     // verde menta suave igual que PerfilScreen
        padding: 32,
        alignItems: 'center',
    },
    titulo: {
        fontSize: 24,
        fontWeight: '700',
        color: '#2e7d32',               // verde oscuro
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
        marginTop: -20,
        padding: 24,
        elevation: 3,
        shadowColor: '#000',
        shadowOpacity: 0.06,
        shadowRadius: 8,
        marginBottom: 24,
    },
    fila: {
        flexDirection: 'row',           // etiqueta y valor en la misma línea
        justifyContent: 'space-between',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#f5f5f5',
    },
    etiqueta: {
        fontSize: 15,
        color: '#9e9e9e',
    },
    valor: {
        fontSize: 15,
        fontWeight: '600',
        color: '#212121',
    },
});