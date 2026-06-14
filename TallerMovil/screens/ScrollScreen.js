import React, { useState } from 'react';
// React: librería principal para construir interfaces
// useState: hook que permite guardar y actualizar datos que cambian (estado)
import { View, Text, FlatList, ActivityIndicator, StyleSheet, SafeAreaView, StatusBar } from 'react-native';
// View: contenedor, como un div en HTML
// Text: muestra texto en pantalla
// FlatList: lista eficiente con scroll, solo renderiza lo visible
// ActivityIndicator: spinner de carga compatible con iOS y Android
// StyleSheet: define los estilos visuales
// SafeAreaView: respeta la barra de estado y navegación del teléfono
// StatusBar: controla el color e iconos de la barra de estado

const consejos = [
    { id: '1', texto: 'Toma al menos 8 vasos de agua al día.' },
    { id: '2', texto: 'Come 5 porciones de frutas y verduras diarias.' },
    { id: '3', texto: 'Evita los alimentos ultraprocesados.' },
    { id: '4', texto: 'Incluye proteína en cada comida del día.' },
    { id: '5', texto: 'Reduce el consumo de azúcar añadida.' },
    { id: '6', texto: 'No te saltes el desayuno, es la comida más importante.' },
    { id: '7', texto: 'Come despacio y mastica bien los alimentos.' },
    { id: '8', texto: 'Prefiere aceite de oliva sobre otras grasas.' },
    { id: '9', texto: 'Incluye fibra en tu dieta para mejorar la digestión.' },
    { id: '10', texto: 'Duerme al menos 7 horas para regular el metabolismo.' },
    { id: '11', texto: 'Evita comer frente a pantallas para no comer de más.' },
    { id: '12', texto: 'Planifica tus comidas con anticipación.' },
    { id: '13', texto: 'Prefiere granos integrales sobre refinados.' },
    { id: '14', texto: 'Limita el consumo de sal para cuidar tu presión arterial.' },
    { id: '15', texto: 'Haz ejercicio al menos 30 minutos al día.' },
    { id: '16', texto: 'Come cada 3 a 4 horas para mantener el metabolismo activo.' },
    { id: '17', texto: 'Incluye grasas saludables como aguacate y nueces.' },
    { id: '18', texto: 'Evita las bebidas azucaradas y gaseosas.' },
    { id: '19', texto: 'Consume calcio diario para fortalecer tus huesos.' },
    { id: '20', texto: 'Escucha a tu cuerpo y come cuando tengas hambre real.' },
];

const generarConsejos = (desde, hasta) =>
    // genera un subconjunto del array de consejos según el rango dado
    consejos.slice(desde, hasta);

export default function ScrollScreen() {
    const [elementos, setElementos] = useState(generarConsejos(0, 10));
    // elementos: guarda los consejos visibles en pantalla
    const [cargando, setCargando] = useState(false);
    // cargando: controla si se muestra el spinner de carga

    const cargarMas = () => {
        // cargarMas: carga más consejos cuando el usuario llega al final
        if (cargando || elementos.length >= consejos.length) return;
        // si ya cargaron todos los consejos no hace nada
        setCargando(true);
        setTimeout(() => {
            setElementos(prev => [...prev, ...generarConsejos(prev.length, prev.length + 5)]);
            setCargando(false);
        }, 1500);
        // setTimeout: simula una carga de 1.5 segundos
    };

    return (
        <SafeAreaView style={styles.container}>
            {/* SafeAreaView: evita que el contenido quede debajo de la barra del teléfono */}
            <StatusBar barStyle="dark-content" backgroundColor="#f1f8f1" />
            {/* StatusBar: iconos oscuros sobre fondo verde suave */}

            <View style={styles.encabezado}>
                <Text style={styles.titulo}>Consejos Nutricionales</Text>
                <Text style={styles.subtitulo}>Desliza para ver más consejos</Text>
            </View>

            <FlatList
                data={elementos}
                keyExtractor={(item) => item.id}
                // keyExtractor: identifica cada elemento de la lista de forma única
                contentContainerStyle={styles.listaContenido}
                ItemSeparatorComponent={() => <View style={styles.separador} />}
                // ItemSeparatorComponent: espacio entre cada tarjeta
                onEndReached={cargarMas}
                // onEndReached: se ejecuta cuando el usuario llega al final de la lista
                onEndReachedThreshold={0.3}
                // onEndReachedThreshold: dispara cargarMas cuando queda 30% por scrollear
                ListFooterComponent={cargando && <ActivityIndicator color="#2e7d32" style={styles.footer} />}
                // ListFooterComponent: muestra el spinner al final mientras carga
                renderItem={({ item }) => (
                    <View style={styles.tarjeta}>
                        <Text style={styles.numero}>#{item.id}</Text>
                        <Text style={styles.texto}>{item.texto}</Text>
                    </View>
                )}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,                        // ocupa toda la pantalla disponible
        backgroundColor: '#f1f8f1',     // fondo verde muy suave
    },
    encabezado: {
        backgroundColor: '#e8f5e9',     // verde menta suave para el encabezado
        padding: 24,
        alignItems: 'center',
    },
    titulo: {
        fontSize: 22,
        fontWeight: '700',
        color: '#2e7d32',               // verde oscuro para el título
    },
    subtitulo: {
        fontSize: 13,
        color: '#9e9e9e',               // gris suave para el subtítulo
        marginTop: 4,
    },
    listaContenido: {
        paddingHorizontal: 16,          // espacio a los lados de las tarjetas
        paddingTop: 16,                 // espacio arriba de la primera tarjeta
        paddingBottom: 24,              // espacio abajo de la última tarjeta
    },
    separador: {
        height: 12,                     // espacio vertical entre tarjetas
    },
    tarjeta: {
        backgroundColor: '#ffffff',     // fondo blanco de cada tarjeta
        borderRadius: 12,
        padding: 16,
        borderLeftWidth: 4,
        borderLeftColor: '#66bb6a',     // línea verde a la izquierda de cada tarjeta
    },
    numero: {
        fontSize: 12,
        color: '#9e9e9e',               // gris para el número del consejo
        marginBottom: 4,
    },
    texto: {
        fontSize: 15,
        fontWeight: '500',
        color: '#212121',               // negro suave para el texto del consejo
        lineHeight: 22,
    },
    footer: {
        paddingVertical: 16,            // espacio alrededor del spinner de carga
    },
});