import { useState } from "react";
import { CalculadoraEdad } from "../components/CalculadoraEdad.jsx";
import { ListaPorVer } from "../components/ListaPorVer.jsx";
import {
  buscarEnOmdb,
  completarClasificacionesOmdb,
  obtenerDetalleOmdb,
} from "../services/omdbApi.js";
import {
  CLAVE_FECHA_NACIMIENTO,
  calcularEdad,
  puedeVerTitulo,
} from "../utils/clasificacionEdad.js";
import "./Peliculas.css";

const peliculasLocales = [
  {
    id: 1,
    titulo: "Interstellar",
    categoria: "Ciencia ficción",
    clasificacion: "PG-13",
    anio: 2014,
    duracion: "2h 49min",
    imagen: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    descripcion:
      "Un grupo de exploradores viaja más allá de esta galaxia para descubrir si la humanidad tiene futuro entre las estrellas.",
  },
  {
    id: 2,
    titulo: "Inception",
    categoria: "Ciencia ficción",
    clasificacion: "PG-13",
    anio: 2010,
    duracion: "2h 28min",
    imagen: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
    descripcion:
      "Un ladrón especializado en entrar en los sueños recibe una misión prácticamente imposible.",
  },
  {
    id: 3,
    titulo: "The Batman",
    categoria: "Acción",
    clasificacion: "PG-13",
    anio: 2022,
    duracion: "2h 56min",
    imagen: "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg",
    descripcion:
      "Batman investiga una serie de crímenes que revelan la corrupción de Gotham City.",
  },
  {
    id: 4,
    titulo: "Joker",
    categoria: "Drama",
    clasificacion: "R",
    anio: 2019,
    duracion: "2h 2min",
    imagen: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
    descripcion:
      "La historia de Arthur Fleck, un hombre marginado que termina transformándose en el Joker.",
  },
  {
    id: 5,
    titulo: "A Quiet Place",
    categoria: "Terror",
    clasificacion: "PG-13",
    anio: 2018,
    duracion: "1h 30min",
    imagen: "https://image.tmdb.org/t/p/w500/nAU74GmpUk7t5iklEp3bufwDq4n.jpg",
    descripcion:
      "Una familia intenta sobrevivir en un mundo donde cualquier ruido puede atraer criaturas peligrosas.",
  },
  {
    id: 6,
    titulo: "Avengers: Endgame",
    categoria: "Acción",
    clasificacion: "PG-13",
    anio: 2019,
    duracion: "3h 1min",
    imagen: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
    descripcion:
      "Los Vengadores buscan revertir las consecuencias del chasquido y salvar el universo.",
  },
];

export default function Peliculas() {
  const [busqueda, setBusqueda] = useState("");
  const [terminoBuscado, setTerminoBuscado] = useState("");
  const [categoria, setCategoria] = useState("Todas");
  const [seleccionada, setSeleccionada] = useState(null);

  // Estado de la calculadora de edad (guardado en localStorage)
  const [fechaNacimiento, setFechaNacimiento] = useState(
    () => localStorage.getItem(CLAVE_FECHA_NACIMIENTO) || ""
  );
  const [cargandoFiltroEdad, setCargandoFiltroEdad] = useState(false);

  // Estados para la búsqueda en la API de OMDb
  const [modoOmdb, setModoOmdb] = useState(false);
  const [resultadosOmdb, setResultadosOmdb] = useState([]);
  const [pagina, setPagina] = useState(1);
  const [totalResultados, setTotalResultados] = useState(0);
  const [cargando, setCargando] = useState(false);
  const [cargandoDetalle, setCargandoDetalle] = useState(false);
  const [error, setError] = useState("");

  const categorias = ["Todas", "Ciencia ficción", "Acción", "Terror", "Drama"];
  const totalPaginas = Math.ceil(totalResultados / 10);
  const edadUsuario = calcularEdad(fechaNacimiento);

  const peliculasFiltradas = peliculasLocales.filter((pelicula) => {
    return categoria === "Todas" || pelicula.categoria === categoria;
  });

  async function manejarCambioFecha(nuevaFecha) {
    setFechaNacimiento(nuevaFecha);

    if (nuevaFecha) {
      localStorage.setItem(CLAVE_FECHA_NACIMIENTO, nuevaFecha);
    } else {
      localStorage.removeItem(CLAVE_FECHA_NACIMIENTO);
    }

    const nuevaEdad = calcularEdad(nuevaFecha);

    if (seleccionada && !puedeVerTitulo(nuevaEdad, seleccionada.clasificacion)) {
      setSeleccionada(null);
    }

    // Si hay una búsqueda activa de OMDb sin clasificaciones cargadas, las consultamos
    const faltanClasificaciones = resultadosOmdb.some(
      (item) => !item.clasificacion
    );

    if (modoOmdb && nuevaEdad !== null && faltanClasificaciones) {
      setCargandoFiltroEdad(true);
      const listaConEdad = await completarClasificacionesOmdb(resultadosOmdb);
      setResultadosOmdb(listaConEdad);
      setCargandoFiltroEdad(false);
    }
  }

  async function consultarOmdb(texto, numeroPagina = 1) {
    setCargando(true);
    setError("");
    setModoOmdb(true);

    const respuesta = await buscarEnOmdb(texto, "movie", numeroPagina);

    if (respuesta.error) {
      setResultadosOmdb([]);
      setTotalResultados(0);
      setError(respuesta.error);
    } else {
      let lista = respuesta.resultados.map((item) => ({
        ...item,
        categoria: "Película (OMDb)",
        esOmdb: true,
      }));

      // Si el usuario ingresó su fecha de nacimiento, obtenemos la clasificación de cada resultado
      if (edadUsuario !== null) {
        lista = await completarClasificacionesOmdb(lista);
      }

      setResultadosOmdb(lista);
      setTotalResultados(respuesta.totalResultados);
      setPagina(numeroPagina);
      setTerminoBuscado(texto);
    }

    setCargando(false);
  }

  function manejarBusqueda(e) {
    e.preventDefault();
    if (!busqueda.trim()) {
      volverAlCatalogo();
      return;
    }
    consultarOmdb(busqueda.trim(), 1);
  }

  function volverAlCatalogo() {
    setBusqueda("");
    setTerminoBuscado("");
    setModoOmdb(false);
    setResultadosOmdb([]);
    setTotalResultados(0);
    setPagina(1);
    setError("");
  }

  function quitarSinImagen(id) {
    setResultadosOmdb((actuales) => actuales.filter((item) => item.id !== id));
  }

  async function abrirDetalle(pelicula) {
    if (!pelicula.esOmdb || pelicula.descripcion) {
      setSeleccionada(pelicula);
      return;
    }

    setSeleccionada(pelicula);
    setCargandoDetalle(true);

    const respuesta = await obtenerDetalleOmdb(pelicula.id);

    if (respuesta.detalle) {
      setSeleccionada({ ...respuesta.detalle, esOmdb: true });
    }

    setCargandoDetalle(false);
  }

  const listaBase = modoOmdb ? resultadosOmdb : peliculasFiltradas;
  const listaVisible = listaBase.filter((pelicula) =>
    puedeVerTitulo(edadUsuario, pelicula.clasificacion)
  );
  const ocultosPorEdad = listaBase.length - listaVisible.length;

  return (
    <main className="peliculas-container" id="peliculas">
      <div className="peliculas-hero">
        <img
          src={peliculasLocales[0].imagen}
          alt="Interstellar"
          className="peliculas-hero-imagen"
        />
        <div className="peliculas-hero-contenido">
          <span className="peliculas-etiqueta">PELÍCULA DESTACADA</span>
          <h1>Interstellar</h1>
          <p>
            Una aventura más allá de las estrellas que pondrá a prueba los
            límites del tiempo, el espacio y el amor.
          </p>
          <div className="peliculas-hero-botones">
            <button onClick={() => setSeleccionada(peliculasLocales[0])}>
              ▶ Reproducir
            </button>
            <button onClick={() => setSeleccionada(peliculasLocales[0])}>
              Más información
            </button>
          </div>
        </div>
      </div>

      <div className="peliculas-catalogo">
        <div className="peliculas-encabezado">
          <div>
            <span className="peliculas-etiqueta">
              {modoOmdb ? "RESULTADOS DE OMDB" : "EXPLORA EL CATÁLOGO"}
            </span>
            <h2>
              {modoOmdb
                ? `Búsqueda: "${terminoBuscado || busqueda}"`
                : "Películas"}
            </h2>
          </div>

          <form className="peliculas-buscador" onSubmit={manejarBusqueda}>
            <input
              type="search"
              placeholder="Buscar películas en OMDb..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              aria-label="Buscar películas en OMDb"
            />
            <button type="submit" disabled={cargando}>
              {cargando ? "Buscando..." : "Buscar"}
            </button>
            {modoOmdb && (
              <button
                type="button"
                className="peliculas-btn-secundario"
                onClick={volverAlCatalogo}
              >
                Limpiar
              </button>
            )}
          </form>
        </div>

        <CalculadoraEdad
          fechaNacimiento={fechaNacimiento}
          edad={edadUsuario}
          onCambiarFecha={manejarCambioFecha}
          cargandoFiltro={cargandoFiltroEdad}
          ocultos={ocultosPorEdad}
        />

        {!modoOmdb && (
          <div className="peliculas-filtros">
            {categorias.map((item) => (
              <button
                key={item}
                className={categoria === item ? "activo" : ""}
                onClick={() => setCategoria(item)}
              >
                {item}
              </button>
            ))}
          </div>
        )}

        {modoOmdb && !cargando && !error && listaVisible.length > 0 && (
          <p className="peliculas-estado">
            Mostrando {listaVisible.length} películas con póster en esta página
            {totalResultados > listaVisible.length
              ? ` (de ${totalResultados} en OMDb)`
              : ""}
            .
          </p>
        )}

        {cargando && (
          <p className="peliculas-estado">Cargando películas desde OMDb...</p>
        )}

        {error && (
          <p className="peliculas-error" role="alert">
            {error}
          </p>
        )}

        {!cargando && !cargandoFiltroEdad && (
          <div className="peliculas-grid">
            {listaVisible.map((pelicula) => (
              <article className="pelicula-card" key={pelicula.id}>
                <button
                  className="pelicula-imagen-boton"
                  onClick={() => abrirDetalle(pelicula)}
                  aria-label={`Ver información de ${pelicula.titulo}`}
                >
                  {pelicula.imagen ? (
                    <img
                      src={pelicula.imagen}
                      alt={pelicula.titulo}
                      onError={() => quitarSinImagen(pelicula.id)}
                    />
                  ) : (
                    <div className="pelicula-sin-poster">Sin póster</div>
                  )}
                  <span>▶</span>
                </button>

                <div className="pelicula-info">
                  <h3>{pelicula.titulo}</h3>
                  <p>
                    {pelicula.anio} · {pelicula.categoria}
                    {pelicula.clasificacion ? ` · ${pelicula.clasificacion}` : ""}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}

        {!cargando && !cargandoFiltroEdad && !error && listaVisible.length === 0 && (
          <p className="peliculas-vacio">
            {ocultosPorEdad > 0
              ? "No hay películas aptas para tu edad en esta lista."
              : "No encontramos películas con esa búsqueda."}
          </p>
        )}

        {modoOmdb && !cargando && totalPaginas > 1 && (
          <div className="peliculas-paginacion">
            <button
              type="button"
              disabled={pagina <= 1}
              onClick={() => consultarOmdb(terminoBuscado, pagina - 1)}
            >
              ← Anterior
            </button>
            <span>
              Página {pagina} de {totalPaginas}
            </span>
            <button
              type="button"
              disabled={pagina >= totalPaginas}
              onClick={() => consultarOmdb(terminoBuscado, pagina + 1)}
            >
              Siguiente →
            </button>
          </div>
        )}
      </div>

      <ListaPorVer tipoInicial="Película" />

      {seleccionada && (
        <div
          className="peliculas-modal-fondo"
          onClick={() => setSeleccionada(null)}
        >
          <div
            className="peliculas-modal"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="pelicula-modal-titulo"
          >
            <button
              className="peliculas-modal-cerrar"
              onClick={() => setSeleccionada(null)}
              aria-label="Cerrar"
            >
              ×
            </button>

            {seleccionada.imagen ? (
              <img src={seleccionada.imagen} alt={seleccionada.titulo} />
            ) : (
              <div className="pelicula-sin-poster">Sin póster</div>
            )}

            <div>
              <span className="peliculas-etiqueta">DETALLES</span>
              <h2 id="pelicula-modal-titulo">{seleccionada.titulo}</h2>

              {cargandoDetalle ? (
                <p>Cargando información completa desde OMDb...</p>
              ) : (
                <>
                  <p>
                    {seleccionada.anio} · {seleccionada.categoria}
                    {seleccionada.duracion ? ` · ${seleccionada.duracion}` : ""}
                  </p>
                  {seleccionada.clasificacion && (
                    <p className="pelicula-meta">
                      Clasificación: {seleccionada.clasificacion}
                      {seleccionada.calificacion
                        ? ` · IMDb: ${seleccionada.calificacion}`
                        : ""}
                    </p>
                  )}
                  {seleccionada.director && (
                    <p className="pelicula-meta">
                      Director: {seleccionada.director}
                    </p>
                  )}
                  <p>{seleccionada.descripcion}</p>
                </>
              )}

              <button onClick={() => setSeleccionada(null)}>Cerrar</button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
