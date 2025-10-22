const datosDePrueba = [
  {
    id: "tt1234567",
    type: "movie",
    primaryTitle: "La Noche de Halloween",
    primaryImage: { 
      url: "" 
    },
    startYear: 2020,
    genres: ["Horror", "Thriller"],
    rating: { aggregateRating: 7.8, voteCount: 15000 },
    plot: "Una noche de terror en un pueblo pequeño durante Halloween."
  },
  {
    id: "tt7654321",
    type: "series",
    primaryTitle: "Misterios Sobrenaturales",
    primaryImage: { 
      url: "" 
    },
    startYear: 2019,
    genres: ["Supernatural", "Mystery"],
    rating: { aggregateRating: 8.2, voteCount: 22000 },
    plot: "Un grupo investiga fenómenos paranormales."
  },
  {
    id: "tt1122334",
    type: "movie",
    primaryTitle: "El Bosque Encantado",
    primaryImage: null,
    startYear: 2021,
    genres: ["Fantasy", "Mystery"],
    rating: { aggregateRating: 6.5, voteCount: 8000 },
    plot: "Una aventura mágica en un bosque embrujado."
  },
  {
    id: "tt4455667",
    type: "short",
    primaryTitle: "Susto Mortal",
    primaryImage: { 
      url: "" 
    },
    startYear: 2022,
    genres: ["Horror"],
    rating: { aggregateRating: 5.9, voteCount: 3000 },
    plot: "Un cortometraje de terror psicológico."
  },
  {
    id: "tt8899001",
    type: "movie",
    primaryTitle: "Fantasmas en la Ciudad",
    primaryImage: { 
      url: "" 
    },
    startYear: 2018,
    genres: ["Horror", "Supernatural"],
    rating: { aggregateRating: 7.1, voteCount: 12000 },
    plot: "Fantasmas atormentan a los habitantes de una gran ciudad."
  },
  {
    id: "tt9988776",
    type: "series",
    primaryTitle: "Crímenes Misteriosos",
    primaryImage: { 
      url: "" 
    },
    startYear: 2023,
    genres: ["Mystery", "Thriller"],
    rating: { aggregateRating: 8.5, voteCount: 18000 },
    plot: "Detectives resuelven crímenes inexplicables."
  },
  {
    id: "tt6677889",
    type: "episode",
    primaryTitle: "El Ritual Secreto",
    primaryImage: { 
      url: "" 
    },
    startYear: 2021,
    genres: ["Horror", "Fantasy"],
    rating: { aggregateRating: 7.9, voteCount: 9500 },
    plot: "Un ritual ancestral desata fuerzas oscuras."
  },
  {
    id: "tt3344556",
    type: "movie",
    primaryTitle: "La Mansión Embrujada",
    primaryImage: null, // Sin poster
    startYear: 2017,
    genres: ["Horror"],
    rating: { aggregateRating: 6.8, voteCount: 11000 },
    plot: "Una familia se muda a una mansión con un pasado tenebroso."
  },
  {
    id: "tt5566778",
    type: "series",
    primaryTitle: "Leyendas Urbanas",
    primaryImage: { 
      url: "" 
    },
    startYear: 2020,
    genres: ["Thriller", "Mystery"],
    rating: { aggregateRating: 8.1, voteCount: 14000 },
    plot: "Explorando las leyendas urbanas más aterradoras."
  },
  {
    id: "tt9900112",
    type: "short",
    primaryTitle: "El Susurro",
    primaryImage: { 
      url: "" 
    },
    startYear: 2023,
    genres: ["Thriller"],
    rating: { aggregateRating: 7.3, voteCount: 2500 },
    plot: "Un corto de suspenso psicológico."
  },
  {
    id: "tt2233445",
    type: "movie",
    primaryTitle: "El Conjuro Oscuro",
    primaryImage: { 
      url: "" 
    },
    startYear: 2019,
    genres: ["Supernatural", "Horror"],
    rating: { aggregateRating: 7.7, voteCount: 13000 },
    plot: "Un hechizo antiguo causa estragos en un pueblo."
  },
  {
    id: "tt6677990",
    type: "series",
    primaryTitle: "Cazadores de Fantasmas",
    primaryImage: { 
      url: "" 
    },
    startYear: 2022,
    genres: ["Supernatural", "Mystery"],
    rating: { aggregateRating: 8.0, voteCount: 16000 },
    plot: "Equipo profesional investiga fenómenos paranormales."
  }
];

export async function obtenerPeliculas() {
  try {
    console.log(' Cargando datos de prueba...');
    
    // Simular delay de red como si fuera una API real
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Procesar los datos EXACTAMENTE como lo haríamos con la API real
    const peliculasHalloween = datosDePrueba
      .filter(pelicula => {
        const generos = pelicula.genres || [];
        const generosHalloween = ['Horror', 'Thriller', 'Mystery', 'Fantasy', 'Supernatural'];
        return generos.some(genero => generosHalloween.includes(genero));
      })
      .map(pelicula => ({
        id: pelicula.id,
        titulo: pelicula.primaryTitle || pelicula.originalTitle || 'Sin título',
        año: pelicula.startYear,
        tipo: pelicula.type,
        poster: pelicula.primaryImage?.url || null,
        rating: pelicula.rating?.aggregateRating != null ? Number(pelicula.rating.aggregateRating) : undefined,
        generos: pelicula.genres || [],
        descripcion: pelicula.plot || 'Sin descripción disponible'
      }));
    
    console.log('✅ Datos de prueba cargados:', peliculasHalloween.length, 'películas');
    return peliculasHalloween;
    
  } catch (error) {
    console.error(' Error en datos de prueba:', error);
    throw new Error('Error al cargar el catálogo: ' + error.message);
  }
}