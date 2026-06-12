import React, {useState} from 'react';
import { View, Text, TouchableOpacity, TextInput, StyleSheet } from 'react-native';

export default function CalculadoraScreen(){
    const [numero1, setNumero1] = useState('');
    const [numero2, setNumero2] = useState('');
    const [resultado, setResultado] = useState('');

    return(
        <View style={styles.container}>
            <TextInput
                style={styles.input}
                placeholder="Ingresa el primer número"
                keyboardType="numeric"
                value={numero1}
                onChangeText={(texto) => setNumero1(texto)}
            />

    
        </View>
    )
}

