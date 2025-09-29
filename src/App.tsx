import { Provider } from 'react-redux';
import { NavigationContainer } from '@react-navigation/native';
import { store } from '@/store';
import NavigationRouter from '@/navigation/NavigationRouter';

export default function App() {
  return (
    <Provider store={store}>
      <NavigationContainer>
        <NavigationRouter />
      </NavigationContainer>
    </Provider>
  );
}
