import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal } from 'react-native';
// View: contenedor principal de la pantalla
// Text: muestra texto en pantalla
// TouchableOpacity: botón táctil compatible con iOS y Android
// StyleSheet: define los estilos visuales
// Modal: componente que muestra una ventana emergente sobre la pantalla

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
        {/* onPress: pone visible en true para abrir el modal */}
        <Text style={styles.textoBoton}>Ver consejo nutricional</Text>
      </TouchableOpacity>

      <Modal
        visible={visible}
        animationType="slide"
        transparent={true}>
        {/* visible={visible}: aparece cuando visible es true */}
        {/* animationType="slide": entra desde abajo */}
        {/* transparent={true}: permite ver el fondo oscuro detrás */}
        <View style={styles.contenedorModal}>
          {/* Fondo negro semitransparente detrás del modal */}
          <View style={styles.cajaModal}>
            {/* Cajita blanca con el contenido informativo */}
            <Text style={styles.tituloModal}>💡 Consejo del día</Text>
            {/* Título del modal */}
            <Text style={styles.textoModal}>
              Recuerda hidratarte tomando al menos 8 vasos de agua al día. 
              Una buena hidratación mejora tu metabolismo y ayuda a controlar el apetito.
            </Text>
            {/* Mensaje informativo de nutrición dentro del modal */}
            <TouchableOpacity
              style={styles.botonCerrar}
              onPress={() => setVisible(false)}>
              {/* onPress: pone visible en false para cerrar el modal */}
              <Text style={styles.textoBoton}>Entendido</Text>
            </TouchableOpacity>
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
    backgroundColor: '#f9f9f9', // fondo gris muy claro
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
  tituloModal: {
    fontSize: 18,           // tamaño del título
    fontWeight: '700',      // negrita
    color: '#2e7d32',       // verde oscuro acorde al tema de nutrición
    marginBottom: 12,       // espacio entre título y texto
    textAlign: 'center',
  },
  textoModal: {
    fontSize: 15,           // tamaño del texto informativo
    marginBottom: 20,       // espacio entre texto y botón cerrar
    textAlign: 'center',    // texto centrado
    color: '#424242',       // gris oscuro legible en iOS y Android
    lineHeight: 22,         // espaciado entre líneas para mejor lectura
  },
  botonAbrir: {
    backgroundColor: '#2e7d32', // verde oscuro acorde al tema nutricional
    padding: 15,                // espacio interno
    borderRadius: 10,           // esquinas redondeadas
    width: 220,                 // ancho fijo
    alignItems: 'center',       // centra el texto
  },
  botonCerrar: {
    backgroundColor: '#66bb6a', // verde medio para el botón cerrar
    padding: 15,                // espacio interno
    borderRadius: 10,           // esquinas redondeadas
    width: 150,                 // ancho fijo
    alignItems: 'center',       // centra el texto
  },
  textoBoton: {
    color: 'white',       // texto blanco sobre fondo verde
    fontWeight: 'bold',   // negrita
    fontSize: 16,         // tamaño del texto del botón
  },
});