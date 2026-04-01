import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import Dashboard from './pages/Dashboard';
import EnvioEmail from './pages/EnvioEmail';
import HistoricoConsumo from './pages/HistoricoConsumo';
import Clientes from './pages/Clientes';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/envio-email" element={<EnvioEmail />} />
          <Route path="/historico-consumo" element={<HistoricoConsumo />} />
          <Route path="/clientes" element={<Clientes />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
