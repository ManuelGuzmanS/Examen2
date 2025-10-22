import { TarjetaPelicula } from './TarjetaPelicula';

export function ListaPeliculas({ peliculas }) {
  // Estado cuando no hay resultados
  if (peliculas.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">🦇</div>
        <h3 className="text-white text-xl font-bold mb-2">No se encontraron resultados</h3>
        <h3 className="text-red-500">No se encontraron resultados buscados</h3>
        <p className="text-gray-400">Intenta con otros términos de búsqueda o ajusta los filtros</p>
        <p className='text-lime-200 ext-xl font-bold mb-2'>Vuelva a intentar con terminos diferentes o intente más tarde</p>

      </div>
    );
  }

  // Grid responsive de películas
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