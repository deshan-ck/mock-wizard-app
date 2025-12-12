import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import AddImage1 from '../screens/AddImage1';
import AddImage2 from '../screens/AddImage2';
import AddImage3 from '../screens/AddImage3';
import HomeScreen from '../screens/HomeScreen';
import LanguageScreen from '../screens/LanguageScreen';
import ObservationDetails from '../screens/ObservationDetails';
import Showcase from '../screens/Showcase';
import SplashScreen from '../screens/SplashScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Language" component={LanguageScreen} />
        <Stack.Screen name="AddImage1" component={AddImage1} />
        <Stack.Screen name="AddImage2" component={AddImage2} />
        <Stack.Screen name="AddImage3" component={AddImage3} />
        <Stack.Screen name="ObservationDetails" component={ObservationDetails} />
        <Stack.Screen name="Showcase" component={Showcase} />
        <Stack.Screen name="Home" component={HomeScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
