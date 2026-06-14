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

const [mensaje, setMensaje] = useState('Presiona un botón');
// mensaje: el valor actual del mensaje que muestra en la pantalla
// setMensaje: función para actualizar el mensaje
// useState('Presiona un botón'): el mensaje que aparece en la pantalla inicial

return (
    <View style={styles.contenedor}>
        {/* View: la caja principal que contiene todo */}
        <Text style={styles.mensaje}>{mensaje}</Text>
        {/* Text: muestra el mensaje actual, cambia cuando se presiona un botón */}

        <TouchableOpacity 
            style={styles.boton1} 
            onPress={() => setMensaje('Comenzando tu plan nutricional')}>
            {/* onPress: cuando se presiona ejecuta setMensaje y cambia el texto */}
            <Text style={styles.textoBoton}>Iniciar dieta</Text>
        </TouchableOpacity>

        <TouchableOpacity 
           style={styles.boton2} 
           onPress={() => setMensaje('Tu meta: 2000 kcal diarias')}>
           {/* onPress: muestra la meta calórica diaria al presionar */}
           <Text style={styles.textoBoton}>Ver calorías</Text>
        </TouchableOpacity>

        <TouchableOpacity 
           style={styles.boton3} 
           onPress={() => setMensaje('Plan reiniciado')}>
           {/* onPress: reinicia el mensaje al presionar */}
           <Text style={styles.textoBoton}>Reiniciar plan</Text>
        </TouchableOpacity>
    </View>
)
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,                      // ocupa toda la pantalla disponible
    alignItems: 'center',         // centra los elementos horizontalmente
    justifyContent: 'center',     // centra los elementos verticalmente
    backgroundColor: '#f5f5f5',   // fondo gris claro
  },
  mensaje: {
    fontSize: 18,         // tamaño del texto del mensaje
    marginBottom: 30,     // espacio debajo del mensaje antes de los botones
    color: '#333',        // color gris oscuro legible en iOS y Android
  },
  boton1: {
    backgroundColor: '#2196F3',   // azul para el botón Iniciar dieta
    padding: 15,                  // espacio interno del botón
    borderRadius: 10,             // esquinas redondeadas
    marginBottom: 15,             // espacio entre botones
    width: 200,                   // ancho fijo del botón
    alignItems: 'center',         // centra el texto dentro del botón
  },
  boton2: {
    backgroundColor: '#4CAF50',   // verde para el botón Ver calorías
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    width: 200,
    alignItems: 'center',
  },
  boton3: {
    backgroundColor: '#FF5722',   // naranja para el botón Reiniciar plan
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    width: 200,
    alignItems: 'center',
  },
  textoBoton: {
    color: 'white',       // texto blanco sobre fondo de color
    fontWeight: 'bold',   // negrita para destacar el texto del botón
    fontSize: 16,         // tamaño del texto del botón
  },
});