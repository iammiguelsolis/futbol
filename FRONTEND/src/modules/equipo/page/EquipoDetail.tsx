import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom'; // useParams para leer el ID de la URL
import { apiService } from '../../../services/apiService';
import type { Equipo, Futbolista } from '../../../types/models';

export const EquipoDetail = () => {
  // 1. Obtenemos el 'id' de la URL. (ej. /equipo/1 -> id será '1')
  const { id } = useParams<{ id: string }>();
  
  // 2. Estado para guardar el equipo que encontremos (puede ser null al inicio)
  const [equipo, setEquipo] = useState<Equipo | null>(null);
  
  // 3. Estados para el formulario de nuevo futbolista
  const [nombreJugador, setNombreJugador] = useState('');
  const [posicion, setPosicion] = useState('');

  // 4. Función para cargar este equipo específico
  const fetchEquipo = async () => {
    if (id) {
      const data = await apiService.getEquipoById(parseInt(id, 10));
      setEquipo(data);
    }
  };

  // 5. useEffect para cargar el equipo cuando el 'id' de la URL cambie
  useEffect(() => {
    fetchEquipo();
  }, [id]); // Se re-ejecuta si el 'id' cambia

  // 6. Función para crear un nuevo futbolista
  const handleCreateFutbolista = async (e: React.FormEvent) => {
    e.preventDefault();
    if (id) {
      await apiService.createFutbolista(parseInt(id, 10), { nombre: nombreJugador, posicion });
      setNombreJugador('');
      setPosicion('');
      fetchEquipo(); // Recargamos el equipo para ver al nuevo jugador
    }
  };

  // 7. Función para borrar un futbolista
  const handleDeleteFutbolista = async (futbolistaId: number) => {
    if (window.confirm('¿Seguro que quieres borrar este futbolista?')) {
      await apiService.deleteFutbolista(futbolistaId);
      fetchEquipo(); // Recargamos el equipo
    }
  };

  // 8. Si el equipo aún no ha cargado, muestra un "Cargando..."
  if (!equipo) {
    return <div className="p-8 text-center">Cargando...</div>;
  }

  // 9. El JSX (HTML) con clases de Tailwind
  return (
    <div className="container mx-auto p-8">
      <Link to="/" className="text-blue-500 hover:underline mb-4 inline-block">&larr; Volver a la lista</Link>
      
      <h1 className="text-4xl font-extrabold mb-3">{equipo.nombre}</h1>
      <p className="text-xl text-gray-600 mb-8">{equipo.descripcion}</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Columna de Jugadores */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Jugadores ({equipo.futbolistas.length})</h2>
          <ul className="space-y-3">
            {equipo.futbolistas.map((jugador) => (
              <li key={jugador.id} className="flex justify-between items-center p-3 bg-white rounded shadow">
                <div>
                  <span className="font-medium">{jugador.nombre}</span>
                  <span className="text-gray-500 text-sm ml-2">({jugador.posicion})</span>
                </div>
                <button
                  onClick={() => handleDeleteFutbolista(jugador.id)}
                  className="text-red-500 hover:text-red-700 text-sm font-medium cursor-pointer transform transition-transform duration-300 hover:scale-200"
                >
                  X
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Columna para Añadir Jugador */}
        <form onSubmit={handleCreateFutbolista} className="p-6 bg-gray-100 rounded-lg shadow">
          <h2 className="text-2xl font-bold mb-4">Añadir Jugador</h2>
          <div className="space-y-4">
            <input
              type="text"
              placeholder="Nombre del Jugador"
              value={nombreJugador}
              onChange={(e) => setNombreJugador(e.target.value)}
              className="w-full p-2 border rounded"
              required
            />
            <input
              type="text"
              placeholder="Posición"
              value={posicion}
              onChange={(e) => setPosicion(e.target.value)}
              className="w-full p-2 border rounded"
              required
            />
            <button type="submit" className="w-full bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 cursor-pointer">
              Añadir
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};