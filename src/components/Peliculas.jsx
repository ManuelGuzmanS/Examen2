import { TarjetaPelicula } from './TarjetaPelicula';

export function Peliculas({ peliculas }) {
  if (peliculas.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">🦇</div>
        <h3 className="text-white text-xl font-bold mb-2">No se encontraron resultados</h3>
        <p className="text-gray-400">Intenta con otros términos de búsqueda o ajusta los filtros</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
      {peliculas.map(pelicula => (
        <TarjetaPelicula 
          key={pelicula.id} 
          pelicula={pelicula} 
        />
      ))}
    </div>
  );
}