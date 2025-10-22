import { useEffect, useState } from 'react';
import { obtenerPeliculas } from './services/peliculas';
import { BarraHerramientas } from './components/BarraHerramientas';
import { Peliculas } from './components/Peliculas';

function App() {
  const [peliculas, setPeliculas] = useState([]);
  const [peliculasFiltradas, setPeliculasFiltradas] = useState([]);
  const [estaCargando, setEstaCargando] = useState(true);
  const [hayError, setHayError] = useState(false);
  const [mensajeError, setMensajeError] = useState('');
  const [busqueda, setBusqueda] = useState('');
  const [tipoFiltro, setTipoFiltro] = useState('todos');

  const cargarPeliculas = async () => {
    try {
      setEstaCargando(true);
      setHayError(false);
      const datos = await obtenerPeliculas();
      setPeliculas(datos);
      setPeliculasFiltradas(datos);
    } catch (error) {
      setHayError(true);
      setMensajeError(error.message);
    } finally {
      setEstaCargando(false);
    }
  };

  useEffect(() => {
    cargarPeliculas();
  }, []);

  useEffect(() => {
    let resultados = peliculas;
    
    if (busqueda.trim() !== '') {
      const termino = busqueda.toLowerCase();
      resultados = resultados.filter(pelicula => 
        pelicula.titulo.toLowerCase().includes(termino)
      );
    }
    
    if (tipoFiltro !== 'todos') {
      resultados = resultados.filter(pelicula => 
        pelicula.tipo === tipoFiltro
      );
    }
    
    setPeliculasFiltradas(resultados);
  }, [busqueda, tipoFiltro, peliculas]);

  if (estaCargando) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 to-black flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4 animate-pulse">🎃</div>
          <h2 className="text-white text-2xl font-bold">Cargando catálogo...</h2>
          <p className="text-gray-400 mt-2">Buscando contenido espeluznante</p>
        </div>
      </div>
    );
  }

  if (hayError) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 to-black flex items-center justify-center">
        <div className="text-center bg-gray-800 p-8 rounded-lg max-w-md mx-4">
          <div className="text-6xl mb-4">💀</div>
          <h2 className="text-white text-2xl font-bold mb-2">¡Error al cargar!</h2>
          <p className="text-gray-400 mb-2">{mensajeError}</p>
          <button 
            onClick={cargarPeliculas}
            className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-6 rounded-lg transition-colors"
          >
            Reintentar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 to-black">
      <header className="bg-black bg-opacity-50 border-b border-purple-700">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
              🎃 Spooky<span className="text-orange-500">Flix</span>
            </h1>
            <p className="text-gray-400">Catálogo de terror para Halloween</p>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <BarraHerramientas 
          busqueda={busqueda}
          setBusqueda={setBusqueda}
          tipoFiltro={tipoFiltro}
          setTipoFiltro={setTipoFiltro}
          cantidad={peliculasFiltradas.length}
        />
        
        <Peliculas peliculas={peliculasFiltradas} />
      </main>

      <footer className="bg-black bg-opacity-50 border-t border-purple-700 mt-12">
        <div className="container mx-auto px-4 py-6 text-center">
          <p className="text-gray-400">SpookyFlix - Examen Parcial</p>
        </div>
      </footer>
    </div>
  );
}

export default App;