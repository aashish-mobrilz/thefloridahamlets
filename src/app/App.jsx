import { BrowserRouter } from 'react-router-dom';
import { PrototypeProvider } from '../context/PrototypeContext';
import { AppRoutes } from './routes';

export function App() {
  return (
    <BrowserRouter>
      <PrototypeProvider>
        <AppRoutes />
      </PrototypeProvider>
    </BrowserRouter>
  );
}

export default App;
