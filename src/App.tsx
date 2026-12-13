import { ClimateProvider } from './context/ClimateContext';
import { ClimateAppShell } from './components/layout/ClimateAppShell';

export function App() {
  return (
    <ClimateProvider>
      <ClimateAppShell />
    </ClimateProvider>
  );
}

export default App;
