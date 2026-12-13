const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const URL_BASE = "https://www.omdbapi.com/";

// Traduce los mensajes de error más comunes de OMDb al español
function traducirError(mensaje) {
  if (mensaje === "Movie not found!") {
    return "No se encontraron resultados con ese título.";
  }
  if (mensaje === "Too many results.") {
    return "Hay demasiados resultados. Escribe un título más específico.";
  }
  if (mensaje === "Invalid API key!") {
    return "La clave de OMDb no es válida. Revisa tu archivo .env.";
  }
  return mensaje || "Ocurrió un error al consultar la API de OMDb.";
}

// Busca películas o series por título
// tipo puede ser "movie", "series" o "" (todos)
export async function buscarEnOmdb(titulo, tipo = "", pagina = 1) {
  if (!API_KEY || API_KEY === "tu_api_key_aqui") {
    return {
      resultados: [],
      totalResultados: 0,
      error:
        "Falta configurar tu API Key de OMDb. Crea un archivo .env con VITE_OMDB_API_KEY=tu_clave.",
    };
  }

  const texto = titulo.trim();
  if (!texto) {
    return {
      resultados: [],
      totalResultados: 0,
      error: "Escribe un título para buscar.",
    };
  }

  const parametros = new URLSearchParams({
    apikey: API_KEY,
    s: texto,
    page: String(pagina),
  });

  if (tipo) {
    parametros.append("type", tipo);
  }

  try {
    const respuesta = await fetch(`${URL_BASE}?${parametros.toString()}`);

    if (!respuesta.ok) {
      return {
        resultados: [],
        totalResultados: 0,
        error: "No se pudo conectar con el servidor de OMDb.",
      };
    }

    const datos = await respuesta.json();

    if (datos.Response === "False") {
      return {
        resultados: [],
        totalResultados: 0,
        error: traducirError(datos.Error),
      };
    }

    // Muestra solo títulos con póster y evita duplicados que a veces devuelve OMDb
    const idsVistos = new Set();
    const resultados = datos.Search.filter((item) => {
      const tienePoster = item.Poster && item.Poster !== "N/A";
      if (!tienePoster || idsVistos.has(item.imdbID)) return false;
      idsVistos.add(item.imdbID);
      return true;
    }).map((item) => ({
      id: item.imdbID,
      titulo: item.Title,
      anio: item.Year,
      tipo: item.Type,
      imagen: item.Poster,
    }));

    return {
      resultados,
      totalResultados: Number(datos.totalResults) || resultados.length,
      error: "",
    };
  } catch {
    return {
      resultados: [],
      totalResultados: 0,
      error: "Error de conexión. Verifica tu internet e inténtalo nuevamente.",
    };
  }
}

// Obtiene el detalle completo de una película o serie usando su imdbID
export async function obtenerDetalleOmdb(imdbID) {
  if (!API_KEY || API_KEY === "tu_api_key_aqui") {
    return {
      detalle: null,
      error: "Falta configurar tu API Key de OMDb en el archivo .env.",
    };
  }

  const parametros = new URLSearchParams({
    apikey: API_KEY,
    i: imdbID,
    plot: "short",
  });

  try {
    const respuesta = await fetch(`${URL_BASE}?${parametros.toString()}`);

    if (!respuesta.ok) {
      return {
        detalle: null,
        error: "No se pudo cargar el detalle desde OMDb.",
      };
    }

    const datos = await respuesta.json();

    if (datos.Response === "False") {
      return {
        detalle: null,
        error: traducirError(datos.Error),
      };
    }

    return {
      detalle: {
        id: datos.imdbID,
        titulo: datos.Title,
        anio: datos.Year,
        clasificacion: datos.Rated !== "N/A" ? datos.Rated : "Sin clasificación",
        duracion: datos.Runtime !== "N/A" ? datos.Runtime : "No disponible",
        categoria: datos.Genre !== "N/A" ? datos.Genre : "Sin género",
        director: datos.Director !== "N/A" ? datos.Director : "No disponible",
        actores: datos.Actors !== "N/A" ? datos.Actors : "No disponible",
        descripcion:
          datos.Plot !== "N/A" ? datos.Plot : "Sin sinopsis disponible.",
        calificacion: datos.imdbRating !== "N/A" ? datos.imdbRating : "N/A",
        totalTemporadas:
          datos.totalSeasons && datos.totalSeasons !== "N/A"
            ? datos.totalSeasons
            : "",
        imagen: datos.Poster !== "N/A" ? datos.Poster : "",
      },
      error: "",
    };
  } catch {
    return {
      detalle: null,
      error: "Error de conexión al cargar los detalles.",
    };
  }
}

// Completa cada resultado de búsqueda con su clasificación por edad (Rated) desde OMDb
export async function completarClasificacionesOmdb(resultados) {
  const listaCompleta = await Promise.all(
    resultados.map(async (item) => {
      if (item.clasificacion) return item;

      const respuesta = await obtenerDetalleOmdb(item.id);
      if (respuesta.detalle) {
        return {
          ...item,
          ...respuesta.detalle,
          esOmdb: true,
        };
      }

      return {
        ...item,
        clasificacion: "Sin clasificación",
      };
    })
  );

  return listaCompleta;
}
