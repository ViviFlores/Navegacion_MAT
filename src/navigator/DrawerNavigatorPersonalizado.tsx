import { createDrawerNavigator, DrawerContentComponentProps, DrawerContentScrollView } from '@react-navigation/drawer';
import { SettingsScreen } from '../screens/SettingsScreen';
import { StackNavigator } from './StackNavigator';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import { styles } from '../theme/appTheme';

const Drawer = createDrawerNavigator();

export const DrawerNavigatorPersonalizado = () => {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <MenuLateral {...props} />}>
      <Drawer.Screen name="StackNavigator" options={{ title: 'Home' }} component={StackNavigator} />
      <Drawer.Screen name="Settings" options={{ title: 'Configuración' }} component={SettingsScreen} />
    </Drawer.Navigator>
  );
}

const MenuLateral = ({ navigation }: DrawerContentComponentProps) => {
  return (
    <DrawerContentScrollView>
      <View style={styles.containerImage}>
        <Image
          source={{
            uri: 'https://icons.veryicon.com/png/o/business/multi-color-financial-and-business-icons/user-139.png'
          }}
          style={styles.avatar} />
      </View>
      <View style={styles.containerMenu}>
        <TouchableOpacity style={styles.menuButton}
          onPress={() => navigation.navigate('StackNavigator')}>
          <Text style={styles.menuText}>Navegación</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuButton}
          onPress={() => navigation.navigate('Settings')}>
          <Text style={styles.menuText}>Ajustes</Text>
        </TouchableOpacity>
      </View>
    </DrawerContentScrollView>
  )
}