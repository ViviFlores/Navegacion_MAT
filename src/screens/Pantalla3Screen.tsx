import React from 'react';
import { Button, Text, View } from 'react-native';
import { styles } from '../theme/appTheme';
import { StackScreenProps } from '@react-navigation/stack';
import { RootStackParams } from '../navigator/StackNavigator';
import { useRoute } from '@react-navigation/native';

//Navegación por propiedades de StackNavigator
type Props = StackScreenProps<RootStackParams, 'Pantalla3'>;

//Interface para el objeto persona (parámetro de navegación)
interface RouteParams {
  id: number;
  nombre: string;
  apellido: string;
}

export const Pantalla3Screen = ({ navigation }: Props) => {

  //hook useRoute para obtener los parámetros de navegación
  const route = useRoute();
  const params = route.params as RouteParams;
  //console.log(params);


  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pantalla3 Screen</Text>
      <Text>{params.id}, {params.nombre}, {params.apellido}</Text>
      <Button
        title='Regresar'
        onPress={() => navigation.goBack()} />
      <Button
        title="Ir a home"
        onPress={() => navigation.popToTop()} />
    </View>
  )
}
