import { WizardProvider } from './src/context/WizardContext';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  return (
    <WizardProvider>
      <AppNavigator />
    </WizardProvider>
  );
}
