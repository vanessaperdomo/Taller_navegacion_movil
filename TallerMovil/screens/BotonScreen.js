 import React, {useState} from 'react';
 import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';

// View: Es un contenedor, como un div en HTML
// Text: Muestra texto en pantalla
// TouchableOpacity: Es el botón — funciona en iOS y Android
// StyleSheet: Define los estilos visuales
// useState: Guarda el mensaje que cambia al presionar

export default function BotonScreen() {

// export default: exporta el componente para ser usado en App.js
// function BotonScreen: define el componente funcional de React Native


const [mensaje, setMensaje]= useState('Presiona un boton');

// Const: Se crea una variable
// mensaje: el valor actual del mensaje que muestra en la pantalla
// setMensaje: función para actualizar el mensaje
// useState('Presiona un boton'): el mensaje que aparece en la pantalla inicial

return (
    <View style={styles.contenedor}>
        <Text style={styles.mensaje}>{mensaje}</Text>
        <TouchableOpacity 
            style={styles.boton1} 
            onPress={() => setMensaje('bienvenido')}>
            <Text style={styles.textoBoton}>Saludar</Text>
        </TouchableOpacity>
        <TouchableOpacity 
           style={styles.boton2} 
           onPress={() => setMensaje('navega las pantallas')}>
           <Text style={styles.textoBoton}>aceptar</Text>
        </TouchableOpacity>
        <TouchableOpacity 
           style={styles.boton3} 
           onPress={() => setMensaje('adios')}>
           <Text style={styles.textoBoton}>cancelar</Text>
        </TouchableOpacity>
    </View>
)

// return → "esto es lo que se va a mostrar en pantalla"
// <View> → la caja principal que contiene todo
// style={styles.contenedor} → le aplica el estilo llamado "contenedor" que defines abajo
// Todo lo que muestras en pantalla va adentro del View principal
// <Text style={styles.mensaje}>{mensaje}</Text> → muestra el mensaje actual con el estilo "mensaje"
// <TouchableOpacity> → abre el botón
// style={styles.boton1} → le aplica el estilo boton1
// onPress={} → "cuando me presionen, ejecuta esto"
// () => → es una función flecha, significa "haz lo siguiente"
// setMensaje('¡Hola!') → cambia el mensaje a ese texto
// <Text>Saludar</Text> → el texto visible del botón
// </TouchableOpacity> → cierra el botón
 }

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,                      // ocupa toda la pantalla
    alignItems: 'center',         // centra horizontalmente
    justifyContent: 'center',     // centra verticalmente
    backgroundColor: '#f5f5f5',   // color de fondo gris claro
  },
  mensaje: {
    fontSize: 18,         // tamaño del texto
    marginBottom: 30,     // espacio debajo antes de los botones
    color: '#333',        // color gris oscuro
  },
  boton1: {
    backgroundColor: '#2196F3',   // color azul del botón Saludar
    padding: 15,                  // espacio interno del botón
    borderRadius: 10,             // esquinas redondeadas
    marginBottom: 15,             // espacio entre botones
    width: 200,                   // ancho del botón
    alignItems: 'center',         // centra el texto dentro del botón
  },
  boton2: {
    backgroundColor: '#4CAF50',   // color verde del botón Aceptar
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    width: 200,
    alignItems: 'center',
  },
  boton3: {
    backgroundColor: '#FF5722',   // color naranja del botón Cancelar
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    width: 200,
    alignItems: 'center',
  },
  textoBoton: {
    color: 'white',       // texto blanco
    fontWeight: 'bold',   // negrita
    fontSize: 16,         // tamaño del texto del botón
  },
});
