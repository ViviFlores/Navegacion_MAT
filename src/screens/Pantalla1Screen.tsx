import { StackScreenProps } from '@react-navigation/stack';
import React from 'react';
import { Button, Text, TouchableOpacity, View } from 'react-native';
import { styles } from '../theme/appTheme';
import { RootStackParams } from '../navigator/StackNavigator';

//Navegación por propiedades de StackNavigator
//interface para las propiedades de navegación
type Props = StackScreenProps<RootStackParams, 'Pantalla1'>;

// interface del objeto persona
interface Persona {
    id: number;
    nombre: string;
    apellido: string;
}

export const Pantalla1Screen = ({ navigation }: Props) => {
    //console.log(props.navigation);

    //crear objeto
    const persona: Persona = {
        id: 1,
        nombre: 'Viviana',
        apellido: 'Flores'
    }

    const persona2: Persona = {
        id: 2,
        nombre: 'Ariel',
        apellido: 'Ron'
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Pantalla1 Screen</Text>
            <Button
                title="Ir pantalla 2"
                onPress={() => navigation.navigate('Pantalla2')} />

            <Text style={styles.title}>Navegar con parámetros a otro screen</Text>

            <View style={{ flexDirection: 'row' }}>
                <TouchableOpacity
                    style={styles.buttonPerson}
                    onPress={() => navigation.navigate('Persona', persona)}>
                    <Text style={styles.buttonTextPerson}>Viviana</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.buttonPerson}
                    onPress={() => navigation.navigate('Persona2', persona2)}>
                    <Text style={styles.buttonTextPerson}>Ariel</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}
