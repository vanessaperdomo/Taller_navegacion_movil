// React: librería principal para construir interfaces
// useState: hook que permite guardar y actualizar datos que cambian (estado)
import React, { useState } from 'react';

// View: contenedor, como un div en HTML
// Text: muestra texto en pantalla
// StyleSheet: define los estilos visuales
// Platform: permite saber si la app corre en iOS o en Android
import { View, Text, StyleSheet, Platform } from 'react-native';

// Picker: componente de menú desplegable (dropdown) — funciona en iOS y Android
import { Picker } from '@react-native-picker/picker';

// Componente principal: pantalla con un Dropdown (Picker) de frutas
export default function DropdownScreen() {
    // seleccionado: guarda la opción elegida por el usuario
    // setSeleccionado: función que actualiza ese valor
    // Se actualiza cada vez que cambia el valor del Picker
    const [seleccionado, setSeleccionado] = useState('');

    return (
        <View style={styles.contenedor}>
            {/* Título de la pantalla */}
            <Text style={styles.titulo}>Cual es tu fruta favorita?</Text>

            {/* Contenedor visual del Picker (le da el fondo blanco y bordes) */}
            <View style={styles.pickerContenedor}>
                <Picker
                    selectedValue={seleccionado}          // valor actualmente seleccionado
                    onValueChange={(valor) => setSeleccionado(valor)} // se ejecuta al elegir una opción
                    mode="dialog"                          // en Android abre un diálogo emergente
                    itemStyle={styles.pickerItem}          // estilo de los items (solo aplica en iOS)
                    prompt="Elige una fruta"               // título del diálogo en Android
                >
                    {/* Cada Picker.Item es una opción del dropdown */}
                    <Picker.Item label="- Elige una fruta -" value="" />
                    <Picker.Item label="Manzana" value="Manzana" />
                    <Picker.Item label="Banano" value="Banano" />
                    <Picker.Item label="Mango" value="Mango" />
                    <Picker.Item label="Fresa" value="Fresa" />
                </Picker>
            </View>

            {/* Tarjeta que muestra el resultado de la selección */}
            <View style={styles.resultadoCard}>
                {seleccionado ? (
                    // Si hay algo seleccionado, muestra la etiqueta y el nombre
                    <>
                        <Text style={styles.resultadoLabel}>SELECCIONASTE</Text>
                        <Text style={styles.resultadoNombre}>{seleccionado}</Text>
                    </>
                ) : (
                    // Si no hay selección, muestra mensaje por defecto
                    <Text style={styles.sinSeleccion}>Ninguna opción seleccionada</Text>
                )}
            </View>
        </View>
    );
}

// Estilos de la pantalla
const styles = StyleSheet.create({
    contenedor: {
        flex: 1,                       // ocupa toda la pantalla disponible
        backgroundColor: '#f5f7f5',    // color de fondo general
        padding: 24,                   // espacio interno alrededor del contenido
        justifyContent: 'center',      // centra el contenido verticalmente
    },
    titulo: {
        fontSize: 24,
        fontWeight: '700',
        color: '#2c3e2e',
        textAlign: 'center',
        marginBottom: 28,
    },
    pickerContenedor: {
        backgroundColor: '#ffffff',
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#cfe0d1',
        marginBottom: 20,
        // En iOS el Picker necesita más alto porque se muestra como rueda
        height: Platform.OS === 'ios' ? 160 : 55,
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOpacity: 0.06,
        shadowRadius: 4,
        elevation: 2,                  // sombra en Android
    },
    pickerItem: {
        fontSize: 18,
        color: '#2c3e2e',
    },
    resultadoCard: {
        backgroundColor: '#ffffff',
        borderRadius: 16,
        paddingVertical: 24,
        alignItems: 'center',          // centra el contenido horizontalmente
        shadowColor: '#000',
        shadowOpacity: 0.06,
        shadowRadius: 4,
        elevation: 2,
    },
    resultadoLabel: {
        fontSize: 12,
        color: '#9aa89c',
        letterSpacing: 2,
        marginBottom: 6,
    },
    resultadoNombre: {
        fontSize: 26,
        fontWeight: '700',
        color: '#3a7d44',
    },
    sinSeleccion: {
        fontSize: 14,
        color: '#bbb',
    },
});