import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom'; // Para navegar a la pág. de detalle
import { apiService } from '../../../services/apiService';
import type { Equipo } from '../../../types/models';

export const EquipoList = () => {
  // 1. Estado para guardar la lista de equipos
  const [equipos, setEquipos] = useState<Equipo[]>([]);
  // 2. Estados para el formulario de nuevo equipo
  const [nombre, setNombre] = useState('');
  const [descripcion, setDescripcion] = useState('');

  // 3. Función para cargar los equipos desde la API
  const fetchEquipos = async () => {
    const data = await apiService.getEquipos();
    setEquipos(data);
  };

  // 4. useEffect para cargar los equipos CUANDO el componente se monta
  useEffect(() => {
    fetchEquipos();
  }, []); // El [] vacío significa "ejecútate solo una vez"

  // 5. Función para manejar la creación de un nuevo equipo
  const handleCreateEquipo = async (e: React.FormEvent) => {
    e.preventDefault(); // Evita que la página se recargue
    await apiService.createEquipo({ nombre, descripcion });
    // Limpiamos el formulario y volvemos a cargar la lista
    setNombre('');
    setDescripcion('');
    fetchEquipos();
  };

  // 6. Función para borrar un equipo
  const handleDeleteEquipo = async (id: number) => {
    if (window.confirm('¿Seguro que quieres borrar este equipo y todos sus jugadores?')) {
      await apiService.deleteEquipo(id);
      fetchEquipos(); // Recargamos la lista
    }
  };

  // 7. El JSX (HTML) con clases de Tailwind
  return (
    <div className="container mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">Equipos de Fútbol</h1>

      {/* Formulario de Creación */}
      <form onSubmit={handleCreateEquipo} className="mb-8 p-4 bg-gray-100 rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-3">Crear Nuevo Equipo</h2>
        <div className="flex space-x-4">
          <input
            type="text"
            placeholder="Nombre del Equipo"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            className="flex-grow p-2 border rounded"
            required
          />
          <input
            type="text"
            placeholder="Descripción"
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}
            className="flex-grow p-2 border rounded"
            required
          />
          <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 cursor-pointer">
            Crear
          </button>
        </div>
      </form>

      {/* Lista de Equipos */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {equipos.map((equipo) => (
          <div key={equipo.id} className="bg-white p-6 rounded-lg shadow-md transition-shadow hover:shadow-lg">
            <h2 className="text-2xl font-bold mb-2">{equipo.nombre}</h2>
            <p className="text-gray-600 mb-4">{equipo.descripcion}</p>
            <div className="flex justify-between items-center">
              <Link
                to={`/equipo/${equipo.id}`}
                className="text-blue-500 hover:underline"
              >
                Ver Detalles
              </Link>
              <button
                onClick={() => handleDeleteEquipo(equipo.id)}
                className="text-red-500 hover:text-red-700 font-medium cursor-pointer"
              >
                Borrar
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};