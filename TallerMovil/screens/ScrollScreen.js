import React, { useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, StyleSheet, SafeAreaView, StatusBar } from 'react-native';

const generarElementos = (desde, hasta) =>
    Array.from({ length: hasta - desde }, (_, i) => ({
        id: String(desde + i + 1),
        nombre: `Elemento ${desde + i + 1}`,
    }));

export default function ScrollScreen() {
    const [elementos, setElementos] = useState(generarElementos(0, 10));
    const [cargando, setCargando] = useState(false);

    const cargarMas = () => {
        if (cargando) return;
        setCargando(true);
        setTimeout(() => {
            setElementos(prev => [...prev, ...generarElementos(prev.length, prev.length + 10)]);
            setCargando(false);
        }, 1500);
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#ffe4ec" />
            <FlatList
                data={elementos}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listaContenido}
                ItemSeparatorComponent={() => <View style={styles.separador} />}
                onEndReached={cargarMas}
                onEndReachedThreshold={0.3}
                ListFooterComponent={cargando && <ActivityIndicator color="#ee096c" style={styles.footer} />}
                renderItem={({ item }) => (
                    <View style={styles.tarjeta}>
                        <Text style={styles.texto}>{item.nombre}</Text>
                    </View>
                )}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#ffe4ec',
    },
    listaContenido: {
        paddingHorizontal: 16,
        paddingTop: 16,
        paddingBottom: 24,
    },
    separador: {
        height: 12,
    },
    tarjeta: {
        backgroundColor: '#ffffff',
        borderRadius: 10,
        padding: 16,
        borderLeftWidth: 4,
        borderLeftColor: '#ee096c',
    },
    texto: {
        fontSize: 16,
        fontWeight: '600',
        color: '#000000',
    },
    footer: {
        paddingVertical: 16,
    },
});