import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal } from 'react-native';

export default function ModalScreen() {

  const [visible, setVisible] = useState(false);
  // visible: controla si el modal se muestra (true) o se oculta (false)
  // setVisible: función para cambiar ese estado
  // useState(false): empieza oculto

  return (
    <View style={styles.contenedor}>
      {/* Contenedor principal de la pantalla */}

      <TouchableOpacity
        style={styles.botonAbrir}
        onPress={() => setVisible(true)}>
        <Text style={styles.textoBoton}>Abrir Modal</Text>
      </TouchableOpacity>
      {/* Botón que pone visible en true para abrir el modal */}

      <Modal
        visible={visible}
        animationType="slide"
        transparent={true}>
        {/* visible={visible}: aparece cuando visible es true */}
        {/* animationType="slide": entra desde abajo */}
        {/* transparent={true}: permite ver el fondo oscuro */}

        <View style={styles.contenedorModal}>
          {/* Fondo negro semitransparente detrás del modal */}

          <View style={styles.cajaModal}>
            {/* Cajita blanca con el contenido */}

            <Text style={styles.textoModal}>
              Bienvenidos al aplicativo movil del taller del instructor carlos julio
            </Text>
            {/* Mensaje informativo dentro del modal */}

            <TouchableOpacity
              style={styles.botonCerrar}
              onPress={() => setVisible(false)}>
              <Text style={styles.textoBoton}>Cerrar</Text>
            </TouchableOpacity>
            {/* Botón que pone visible en false para cerrar el modal */}

          </View>
        </View>
      </Modal>

    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,                    // ocupa toda la pantalla
    alignItems: 'center',       // centra horizontalmente
    justifyContent: 'center',   // centra verticalmente
    backgroundColor: '#f5f5f5', // fondo gris claro
  },
  contenedorModal: {
    flex: 1,                              // ocupa toda la pantalla
    alignItems: 'center',                 // centra horizontalmente
    justifyContent: 'center',             // centra verticalmente
    backgroundColor: 'rgba(0,0,0,0.5)',   // negro con 50% de transparencia
  },
  cajaModal: {
    backgroundColor: 'white',  // fondo blanco
    padding: 30,                // espacio interno
    borderRadius: 15,           // esquinas redondeadas
    width: '80%',               // 80% del ancho de la pantalla
    alignItems: 'center',       // centra el contenido
  },
  textoModal: {
    fontSize: 16,           // tamaño del texto
    marginBottom: 20,       // espacio entre texto y botón cerrar
    textAlign: 'center',    // texto centrado
    color: '#333',          // gris oscuro
  },
  botonAbrir: {
    backgroundColor: '#e668ba', // azul
    padding: 15,                // espacio interno
    borderRadius: 10,           // esquinas redondeadas
    width: 200,                 // ancho fijo
    alignItems: 'center',       // centra el texto
  },
  botonCerrar: {
    backgroundColor: '#f2b0e0', // naranja
    padding: 15,                // espacio interno
    borderRadius: 10,           // esquinas redondeadas
    width: 150,                 // ancho fijo
    alignItems: 'center',       // centra el texto
  },
  textoBoton: {
    color: 'white',       // texto blanco
    fontWeight: 'bold',   // negrita
    fontSize: 16,         // tamaño
  },
});