// React: librería principal para construir interfaces
// useState: hook que permite guardar y actualizar datos que cambian (estado)
import React, { useState } from 'react';

// View: contenedor, como un div en HTML
// Text: muestra texto en pantalla
// TouchableOpacity: botón táctil, funciona en iOS y Android
// TextInput: caja donde el usuario escribe texto/números
// StyleSheet: define los estilos visuales
// ScrollView: contenedor que permite desplazar el contenido si no cabe en pantalla
import { View, Text, TouchableOpacity, TextInput, StyleSheet, ScrollView } from 'react-native';

export default function CalculadoraScreen() {
    // numero1: guarda el primer número escrito por el usuario (como texto)
    const [numero1, setNumero1] = useState('');
    // numero2: guarda el segundo número escrito por el usuario (como texto)
    const [numero2, setNumero2] = useState('');
    // resultado: guarda el resultado de la operación realizada
    const [resultado, setResultado] = useState('');

    // Función sumar: convierte numero1 y numero2 a número y los suma
    const sumar = () => {
        const a = parseFloat(numero1);
        const b = parseFloat(numero2);
        setResultado(a + b);
    };

    // Función restar: convierte numero1 y numero2 a número y los resta
    const restar = () => {
        const a = parseFloat(numero1);
        const b = parseFloat(numero2);
        setResultado(a - b);
    };

    // Función multiplicar: convierte numero1 y numero2 a número y los multiplica
    const multiplicar = () => {
        const a = parseFloat(numero1);
        const b = parseFloat(numero2);
        setResultado(a * b);
    };

    // Función dividir: convierte numero1 y numero2 a número y los divide
    const dividir = () => {
        const a = parseFloat(numero1);
        const b = parseFloat(numero2);
        setResultado(a / b);
    };

    // Función limpiar: vacía los campos y el resultado
    const limpiar = () => {
        setNumero1('');
        setNumero2('');
        setResultado('');
    };

    return (
        // ScrollView permite que el contenido se pueda desplazar (scroll)
        // si la pantalla es pequeña o el teclado tapa parte de la vista (especialmente en iOS)
        <ScrollView
            style={styles.container}
            contentContainerStyle={styles.contenido} // estilos del contenido interno (centrado, padding)
            keyboardShouldPersistTaps="handled" // permite tocar botones aunque el teclado esté abierto
        >
            {/* Input para el primer número */}
            <TextInput
                style={styles.input}
                placeholder="Ingresa el primer numero"
                keyboardType="numeric"
                value={numero1}
                onChangeText={(texto) => setNumero1(texto)}
            />
            {/* Input para el segundo número */}
            <TextInput
                style={styles.input}
                placeholder="Ingresa el segundo numero"
                keyboardType="numeric"
                value={numero2}
                onChangeText={(texto) => setNumero2(texto)}
            />

            {/* Botón de suma */}
            <TouchableOpacity style={styles.boton} onPress={sumar}>
                <Text style={styles.textoBoton}>+</Text>
            </TouchableOpacity>

            {/* Botón de resta */}
            <TouchableOpacity style={styles.boton} onPress={restar}>
                <Text style={styles.textoBoton}>-</Text>
            </TouchableOpacity>

            {/* Botón de multiplicación */}
            <TouchableOpacity style={styles.boton} onPress={multiplicar}>
                <Text style={styles.textoBoton}>*</Text>
            </TouchableOpacity>

            {/* Botón de división */}
            <TouchableOpacity style={styles.boton} onPress={dividir}>
                <Text style={styles.textoBoton}>/</Text>
            </TouchableOpacity>

            {/* Botón para limpiar todos los campos y el resultado */}
            <TouchableOpacity style={styles.botonLimpiar} onPress={limpiar}>
                <Text style={styles.textoBoton}>Limpiar</Text>
            </TouchableOpacity>

            {/* Muestra el resultado actual de forma dinámica */}
            <Text style={styles.resultado}>Resultado: {resultado}</Text>
        </ScrollView>
    );
}

// Estilos de la pantalla
const styles = StyleSheet.create({
    container: {
        flex: 1,                    // ocupa toda la pantalla disponible
        backgroundColor: '#ffe4ec', // fondo rosado
    },
    contenido: {
        padding: 24,                // espacio interno alrededor del contenido
        justifyContent: 'center',   // centra el contenido si hay espacio extra
        flexGrow: 1,                // permite que el contenido crezca y el scroll funcione bien
    },
    input: {
        backgroundColor: '#ffffff',
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#f4a7c0',
        padding: 12,
        marginBottom: 14,
        fontSize: 16,
        color: '#000000',
    },
    boton: {
        backgroundColor: '#f48fb1',
        borderRadius: 10,
        paddingVertical: 14,
        alignItems: 'center',
        marginBottom: 10,
    },
    textoBoton: {
        fontSize: 18,
        fontWeight: '700',
        color: '#ffffff',
    },
    resultado: {
        fontSize: 22,
        fontWeight: '700',
        color: '#000000',
        textAlign: 'center',
        marginTop: 16,
        backgroundColor: '#ffffff',
        borderRadius: 10,
        padding: 14,
    },
    botonLimpiar: {
        backgroundColor: '#ee096c',
        borderRadius: 10,
        paddingVertical: 14,
        alignItems: 'center',
        marginBottom: 10,
    },
});