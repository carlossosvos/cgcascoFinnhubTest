import { createNativeStackNavigator } from '@react-navigation/native-stack';

import AuthScreen from '@/ui/screens/AuthScreen';
import WatchListScreen from '@/ui/screens/WatchListScreen';
import GraphScreen from '@/ui/screens/GraphScreen';

const Stack = createNativeStackNavigator();

export default function NavigationRouter() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Auth" component={AuthScreen} />
      <Stack.Screen name="WatchList" component={WatchListScreen} />
      <Stack.Screen name="Graph" component={GraphScreen} />
    </Stack.Navigator>
  );
}
