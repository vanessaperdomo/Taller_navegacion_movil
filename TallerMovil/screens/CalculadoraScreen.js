import React, { useState } from 'react';
// React: librería principal para construir interfaces
// useState: hook que permite guardar y actualizar datos que cambian (estado)
import { View, Text, TouchableOpacity, TextInput, StyleSheet, ScrollView } from 'react-native';
// View: contenedor, como un div en HTML
// Text: muestra texto en pantalla
// TouchableOpacity: botón táctil, funciona en iOS y Android
// TextInput: caja donde el usuario escribe texto/números
// StyleSheet: define los estilos visuales
// ScrollView: contenedor que permite desplazar el contenido si no cabe en pantalla

export default function CalculadoraScreen() {
    const [numero1, setNumero1] = useState('');
    // numero1: guarda las calorías del primer alimento (como texto)
    const [numero2, setNumero2] = useState('');
    // numero2: guarda las calorías del segundo alimento (como texto)
    const [resultado, setResultado] = useState('');
    // resultado: guarda el resultado de la operación realizada

    const sumar = () => {
        // Función sumar: suma las calorías de dos alimentos
        const a = parseFloat(numero1);
        const b = parseFloat(numero2);
        setResultado(a + b);
    };

    const restar = () => {
        // Función restar: resta las calorías entre dos alimentos
        const a = parseFloat(numero1);
        const b = parseFloat(numero2);
        setResultado(a - b);
    };

    const multiplicar = () => {
        // Función multiplicar: multiplica calorías por porciones
        const a = parseFloat(numero1);
        const b = parseFloat(numero2);
        setResultado(a * b);
    };

    const dividir = () => {
        // Función dividir: divide calorías entre porciones
        const a = parseFloat(numero1);
        const b = parseFloat(numero2);
        setResultado(a / b);
    };

    const limpiar = () => {
        // Función limpiar: vacía los campos y el resultado
        setNumero1('');
        setNumero2('');
        setResultado('');
    };

    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={styles.contenido}
            keyboardShouldPersistTaps="handled"
            // keyboardShouldPersistTaps: permite tocar botones aunque el teclado esté abierto
        >
            <Text style={styles.titulo}>Calculadora Nutricional</Text>
            {/* Título de la pantalla */}

            <TextInput
                style={styles.input}
                placeholder="Calorías del primer alimento"
                keyboardType="numeric"
                value={numero1}
                onChangeText={(texto) => setNumero1(texto)}
            />
            {/* Input para las calorías del primer alimento */}

            <TextInput
                style={styles.input}
                placeholder="Calorías del segundo alimento"
                keyboardType="numeric"
                value={numero2}
                onChangeText={(texto) => setNumero2(texto)}
            />
            {/* Input para las calorías del segundo alimento */}

            <TouchableOpacity style={styles.boton} onPress={sumar}>
                <Text style={styles.textoBoton}>+ Sumar calorías</Text>
            </TouchableOpacity>
            {/* Botón de suma */}

            <TouchableOpacity style={styles.boton} onPress={restar}>
                <Text style={styles.textoBoton}>- Restar calorías</Text>
            </TouchableOpacity>
            {/* Botón de resta */}

            <TouchableOpacity style={styles.boton} onPress={multiplicar}>
                <Text style={styles.textoBoton}>× Multiplicar porciones</Text>
            </TouchableOpacity>
            {/* Botón de multiplicación */}

            <TouchableOpacity style={styles.boton} onPress={dividir}>
                <Text style={styles.textoBoton}>÷ Dividir porciones</Text>
            </TouchableOpacity>
            {/* Botón de división */}

            <TouchableOpacity style={styles.botonLimpiar} onPress={limpiar}>
                <Text style={styles.textoBoton}>Limpiar</Text>
            </TouchableOpacity>
            {/* Botón para limpiar todos los campos y el resultado */}

            <Text style={styles.resultado}>Resultado: {resultado} kcal</Text>
            {/* Muestra el resultado actual de forma dinámica */}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,                    // ocupa toda la pantalla disponible
        backgroundColor: '#f9f9f9', // fondo blanco suave acorde al tema nutricional
    },
    contenido: {
        padding: 24,                // espacio interno alrededor del contenido
        justifyContent: 'center',   // centra el contenido si hay espacio extra
        flexGrow: 1,                // permite que el contenido crezca y el scroll funcione bien
    },
    titulo: {
        fontSize: 22,
        fontWeight: '700',
        color: '#2e7d32',           // verde oscuro acorde al tema nutricional
        textAlign: 'center',
        marginBottom: 24,
    },
    input: {
        backgroundColor: '#ffffff', // fondo blanco del input
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#a5d6a7',     // borde verde suave
        padding: 12,
        marginBottom: 14,
        fontSize: 16,
        color: '#000000',
    },
    boton: {
        backgroundColor: '#66bb6a', // verde medio para los botones de operación
        borderRadius: 10,
        paddingVertical: 14,
        alignItems: 'center',
        marginBottom: 10,
    },
    textoBoton: {
        fontSize: 16,
        fontWeight: '700',
        color: '#ffffff',           // texto blanco sobre fondo verde
    },
    resultado: {
        fontSize: 20,
        fontWeight: '700',
        color: '#2e7d32',           // verde oscuro para el resultado
        textAlign: 'center',
        marginTop: 16,
        backgroundColor: '#e8f5e9', // fondo verde muy suave para el resultado
        borderRadius: 10,
        padding: 14,
    },
    botonLimpiar: {
        backgroundColor: '#e53935', // rojo para el botón limpiar, indica acción de borrar
        borderRadius: 10,
        paddingVertical: 14,
        alignItems: 'center',
        marginBottom: 10,
    },
});