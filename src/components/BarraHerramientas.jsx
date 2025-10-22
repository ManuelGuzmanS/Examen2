export function BarraHerramientas({ busqueda, setBusqueda, tipoFiltro, setTipoFiltro, cantidad }) {
  return (
    <div className="bg-purple-900 p-4 rounded-lg shadow-lg mb-6">
      <div className="flex flex-col md:flex-row gap-4 items-center">
        
        {/* Búsqueda */}
        <div className="flex-1 w-full">
          <input
            type="text"
            placeholder="Buscar películas o series..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            className="w-full p-3 rounded-lg bg-gray-800 text-white placeholder-gray-400 border border-purple-600 focus:border-orange-500 focus:outline-none"
          />
        </div>
        
        {/* Filtro por tipo */}
        <div className="w-full md:w-48">
          <select
            value={tipoFiltro}
            onChange={(e) => setTipoFiltro(e.target.value)}
            className="w-full p-3 rounded-lg bg-gray-800 text-white border border-purple-600 focus:border-orange-500 focus:outline-none"
          >
            <option value="todos">Todos los tipos</option>
            <option value="movie">Películas</option>
            <option value="series">Series</option>
            <option value="episode">Episodios</option>
            <option value="short">Cortos</option>
          </select>
        </div>
        
        {/* Contador de resultados */}
        <div className="text-white font-semibold bg-orange-500 px-4 py-2 rounded-lg">
          {cantidad} resultados
        </div>
        
      </div>
    </div>
  );
}