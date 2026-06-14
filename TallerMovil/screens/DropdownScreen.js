import React, { useState } from 'react';
// React: librería principal para construir interfaces
// useState: hook que permite guardar y actualizar datos que cambian (estado)
import { View, Text, StyleSheet, Platform } from 'react-native';
// View: contenedor, como un div en HTML
// Text: muestra texto en pantalla
// StyleSheet: define los estilos visuales
// Platform: permite saber si la app corre en iOS o en Android
import { Picker } from '@react-native-picker/picker';
// Picker: componente de menú desplegable (dropdown) — funciona en iOS y Android

export default function DropdownScreen() {
    const [seleccionado, setSeleccionado] = useState('');
    // seleccionado: guarda la opción elegida por el usuario
    // setSeleccionado: función que actualiza ese valor
    // useState(''): empieza sin ninguna opción seleccionada

    return (
        <View style={styles.contenedor}>
            {/* Título de la pantalla */}
            <Text style={styles.titulo}>¿Cuál es tu objetivo nutricional?</Text>

            {/* Contenedor visual del Picker */}
            <View style={styles.pickerContenedor}>
                <Picker
                    selectedValue={seleccionado}
                    onValueChange={(valor) => setSeleccionado(valor)}
                    // onValueChange: se ejecuta cada vez que el usuario elige una opción
                    mode="dialog"
                    // mode="dialog": en Android abre un diálogo emergente
                    itemStyle={styles.pickerItem}
                    // itemStyle: estilo de los items, solo aplica en iOS
                    prompt="Elige tu objetivo"
                    // prompt: título del diálogo en Android
                >
                    {/* Cada Picker.Item es una opción del dropdown */}
                    <Picker.Item label="- Elige tu objetivo -" value="" />
                    <Picker.Item label="Perder peso" value="Perder peso" />
                    <Picker.Item label="Ganar músculo" value="Ganar músculo" />
                    <Picker.Item label="Mantenerse" value="Mantenerse" />
                    <Picker.Item label="Mejorar digestión" value="Mejorar digestión" />
                    <Picker.Item label="Aumentar energía" value="Aumentar energía" />
                </Picker>
            </View>

            {/* Tarjeta que muestra el resultado de la selección */}
            <View style={styles.resultadoCard}>
                {seleccionado ? (
                    <>
                        <Text style={styles.resultadoLabel}>TU OBJETIVO ES</Text>
                        <Text style={styles.resultadoNombre}>{seleccionado}</Text>
                    </>
                ) : (
                    <Text style={styles.sinSeleccion}>Ningún objetivo seleccionado</Text>
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    contenedor: {
        flex: 1,                       // ocupa toda la pantalla disponible
        backgroundColor: '#f5f7f5',    // fondo verde muy suave
        padding: 24,                   // espacio interno alrededor del contenido
        justifyContent: 'center',      // centra el contenido verticalmente
    },
    titulo: {
        fontSize: 24,
        fontWeight: '700',
        color: '#2c3e2e',              // verde oscuro para el título
        textAlign: 'center',
        marginBottom: 28,
    },
    pickerContenedor: {
        backgroundColor: '#ffffff',    // fondo blanco del picker
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#cfe0d1',        // borde verde suave
        marginBottom: 20,
        height: Platform.OS === 'ios' ? 160 : 55,
        // iOS necesita más altura porque muestra el picker como rueda
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOpacity: 0.06,
        shadowRadius: 4,
        elevation: 2,                  // sombra en Android
    },
    pickerItem: {
        fontSize: 18,
        color: '#2c3e2e',              // color del texto de los items en iOS
    },
    resultadoCard: {
        backgroundColor: '#ffffff',    // fondo blanco de la tarjeta resultado
        borderRadius: 16,
        paddingVertical: 24,
        alignItems: 'center',          // centra el contenido horizontalmente
        shadowColor: '#000',
        shadowOpacity: 0.06,
        shadowRadius: 4,
        elevation: 2,                  // sombra en Android
    },
    resultadoLabel: {
        fontSize: 12,
        color: '#9aa89c',              // gris suave para la etiqueta
        letterSpacing: 2,
        marginBottom: 6,
    },
    resultadoNombre: {
        fontSize: 26,
        fontWeight: '700',
        color: '#3a7d44',              // verde para el objetivo seleccionado
    },
    sinSeleccion: {
        fontSize: 14,
        color: '#bbb',                 // gris claro cuando no hay selección
    },
});