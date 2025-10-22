export function TarjetaPelicula({ pelicula }) {
  return (
    <div className="bg-gray-800 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-purple-700">
      {/* Poster o placeholder */}
      <div className="h-64 bg-gray-700 flex items-center justify-center">
        {pelicula.poster ? (
          <img 
            src={pelicula.poster} 
            alt={pelicula.titulo}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="text-center text-gray-400 p-4">
            <div className="text-4xl mb-2">🎃</div>
            <div>Imagen no disponible</div>
          </div>
        )}
      </div>
      
      {/* Información */}
      <div className="p-4">
        <h3 className="text-white font-bold text-lg mb-2 line-clamp-2">
          {pelicula.titulo}
        </h3>
        
        <div className="flex justify-between items-center mb-2">
          <span className="text-orange-400 font-semibold">{pelicula.año}</span>
          <span className="bg-purple-600 text-white px-2 py-1 rounded text-sm capitalize">
            {pelicula.tipo === 'movie' ? 'Película' : 
             pelicula.tipo === 'series' ? 'Serie' :
             pelicula.tipo === 'episode' ? 'Episodio' : 'Corto'}
          </span>
        </div>
        
        {/* Rating si existe */}
        {pelicula.rating && (
          <div className="flex items-center gap-2 mb-3">
            <span className="text-yellow-400">⭐</span>
            <span className="text-white">{pelicula.rating}/10</span>
          </div>
        )}
      </div>
    </div>
  );
}