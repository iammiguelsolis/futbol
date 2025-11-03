import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { EquipoList } from './modules/equipo/page/EquipoList';
import { EquipoDetail } from './modules/equipo/page/EquipoDetail';

function App() {
  return (
    // 1. BrowserRouter envuelve toda tu app para habilitar la navegación
    <BrowserRouter>
      {/* 2. 'Routes' es el contenedor de todas tus páginas/rutas */}
      <Routes>
        
        {/* 3. Ruta para la página principal (la lista de equipos) */}
        <Route path="/" element={<EquipoList />} />

        {/* 4. Ruta para la página de detalle (fíjate en el ':id') */}
        <Route path="/equipo/:id" element={<EquipoDetail />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;