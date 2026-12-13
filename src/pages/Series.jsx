import { useState } from "react";
import { ListaPorVer } from "../components/ListaPorVer.jsx";
import { buscarEnOmdb, obtenerDetalleOmdb } from "../services/omdbApi.js";
import "./Series.css";

import strangerThings from "../assets/stranger-things.jpg";
import merlina from "../assets/merlina.jpg";
import squidGame from "../assets/squid-game.jpg";
import theLastOfUs from "../assets/the-last-of-us.jpg";
import breakingBad from "../assets/breaking-bad.jpg";
import onePiece from "../assets/one-piece.jpg";

const seriesLocales = [
  {
    id: 1,
    titulo: "Stranger Things",
    categoria: "Ciencia ficción",
    descripcion:
      "Un grupo de amigos descubre misterios sobrenaturales en su pequeño pueblo.",
    imagen: strangerThings,
    temporadas: [
      ["La desaparición", "La niña rara", "Luces navideñas"],
      ["Madmax", "Truco o trato", "El azotamentes"]
    ]
  },
  {
    id: 2,
    titulo: "Merlina",
    categoria: "Misterio",
    descripcion:
      "Merlina Addams investiga sucesos extraños en la Academia Nunca Más.",
    imagen: merlina,
    temporadas: [
      ["Miércoles es una niña", "El jinete solitario", "Amiga o desgracia"]
    ]
  },
  {
    id: 3,
    titulo: "El juego del calamar",
    categoria: "Suspenso",
    descripcion:
      "Cientos de personas participan en juegos infantiles con consecuencias mortales.",
    imagen: squidGame,
    temporadas: [
      ["Luz roja, luz verde", "Infierno", "El hombre del paraguas"]
    ]
  },
  {
    id: 4,
    titulo: "The Last of Us",
    categoria: "Drama",
    descripcion:
      "En un mundo devastado por una infección, Joel debe proteger a Ellie.",
    imagen: theLastOfUs,
    temporadas: [
      ["Cuando estés perdido en la oscuridad", "Infectados", "Mucho, mucho tiempo"]
    ]
  },
  {
    id: 5,
    titulo: "Breaking Bad",
    categoria: "Crimen",
    descripcion:
      "Un profesor de química comienza a fabricar drogas tras recibir una dura noticia.",
    imagen: breakingBad,
    temporadas: [
      ["Piloto", "El gato en la bolsa", "Y la bolsa en el río"]
    ]
  },
  {
    id: 6,
    titulo: "One Piece",
    categoria: "Aventura",
    descripcion:
      "Monkey D. Luffy emprende un viaje para encontrar el legendario tesoro One Piece.",
    imagen: onePiece,
    temporadas: [
      ["El amanecer del romance", "El hombre del sombrero de paja", "Cuéntales a todos"]
    ]
  }
];

function Series() {
  const [busqueda, setBusqueda] = useState("");
  const [terminoBuscado, setTerminoBuscado] = useState("");
  const [categoria, setCategoria] = useState("Todas");
  const [seleccionada, setSeleccionada] = useState(null);
  const [temporada, setTemporada] = useState(0);

  // Estados para la búsqueda en la API de OMDb
  const [modoOmdb, setModoOmdb] = useState(false);
  const [resultadosOmdb, setResultadosOmdb] = useState([]);
  const [pagina, setPagina] = useState(1);
  const [totalResultados, setTotalResultados] = useState(0);
  const [cargando, setCargando] = useState(false);
  const [cargandoDetalle, setCargandoDetalle] = useState(false);
  const [error, setError] = useState("");

  const categorias = [
    "Todas",
    "Ciencia ficción",
    "Misterio",
    "Suspenso",
    "Drama",
    "Crimen",
    "Aventura"
  ];

  const totalPaginas = Math.ceil(totalResultados / 10);

  const filtradas = seriesLocales.filter((serie) => {
    return categoria === "Todas" || serie.categoria === categoria;
  });

  async function consultarOmdb(texto, numeroPagina = 1) {
    setCargando(true);
    setError("");
    setModoOmdb(true);
    setSeleccionada(null);

    const respuesta = await buscarEnOmdb(texto, "series", numeroPagina);

    if (respuesta.error) {
      setResultadosOmdb([]);
      setTotalResultados(0);
      setError(respuesta.error);
    } else {
      const lista = respuesta.resultados.map((item) => ({
        ...item,
        categoria: "Serie (OMDb)",
        descripcion: `Año de estreno: ${item.anio}. Haz clic en "Ver detalles" para cargar la sinopsis desde OMDb.`,
        esOmdb: true
      }));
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
    setSeleccionada(null);
  }

  function quitarSinImagen(id) {
    setResultadosOmdb((actuales) => actuales.filter((item) => item.id !== id));
  }

  async function abrirDetalle(serie) {
    setTemporada(0);

    if (!serie.esOmdb) {
      setSeleccionada(serie);
      return;
    }

    setSeleccionada(serie);
    setCargandoDetalle(true);

    const respuesta = await obtenerDetalleOmdb(serie.id);

    if (respuesta.detalle) {
      setSeleccionada({ ...respuesta.detalle, esOmdb: true });
    }

    setCargandoDetalle(false);
  }

  const listaVisible = modoOmdb ? resultadosOmdb : filtradas;

  return (
    <main className="series-container" id="series">
      <section className="series-portada">
        <p className="series-etiqueta">PERUFLIX ORIGINALS</p>
        <h1>Historias que te atrapan</h1>
        <p>
          Explora grandes historias, descubre nuevos mundos y encuentra tu
          próxima serie favorita.
        </p>
      </section>

      <section className="series-catalogo">
        <div className="series-encabezado">
          <div>
            <p className="series-subtitulo">
              {modoOmdb ? "RESULTADOS DE OMDB" : "DESCUBRE Y DISFRUTA"}
            </p>
            <h2>
              {modoOmdb
                ? `Búsqueda: "${terminoBuscado || busqueda}"`
                : "Series populares"}
            </h2>
          </div>

          <form className="series-buscador" onSubmit={manejarBusqueda}>
            <input
              type="search"
              placeholder="Buscar series en OMDb..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              aria-label="Buscar series en OMDb"
            />
            <button type="submit" disabled={cargando}>
              {cargando ? "Buscando..." : "Buscar"}
            </button>
            {modoOmdb && (
              <button
                type="button"
                className="series-btn-secundario"
                onClick={volverAlCatalogo}
              >
                Limpiar
              </button>
            )}
          </form>
        </div>

        {!modoOmdb && (
          <div className="series-filtros">
            {categorias.map((item) => (
              <button
                key={item}
                type="button"
                className={categoria === item ? "activo" : ""}
                onClick={() => setCategoria(item)}
              >
                {item}
              </button>
            ))}
          </div>
        )}

        {modoOmdb && !cargando && !error && resultadosOmdb.length > 0 && (
          <p className="series-estado">
            Mostrando {resultadosOmdb.length} series con póster en esta página
            {totalResultados > resultadosOmdb.length
              ? ` (de ${totalResultados} en OMDb)`
              : ""}.
          </p>
        )}

        {cargando && (
          <p className="series-estado">Cargando series desde OMDb...</p>
        )}

        {error && (
          <p className="series-error" role="alert">
            {error}
          </p>
        )}

        {!cargando && (
          <div className="series-grid">
            {listaVisible.map((serie) => (
              <article className="serie-card" key={serie.id}>
                <div className="serie-poster">
                  {serie.imagen ? (
                    <img
                      src={serie.imagen}
                      alt={`Póster de ${serie.titulo}`}
                      onError={() => quitarSinImagen(serie.id)}
                    />
                  ) : (
                    <div className="serie-sin-poster">Sin póster</div>
                  )}
                  <span className="serie-sello">
                    {serie.esOmdb ? "OMDB" : "PERUFLIX"}
                  </span>
                </div>

                <div className="serie-info">
                  <span className="serie-categoria">{serie.categoria}</span>

                  <h3>{serie.titulo}</h3>
                  <p>{serie.descripcion}</p>

                  <button
                    type="button"
                    className="serie-boton"
                    onClick={() => abrirDetalle(serie)}
                  >
                    Ver detalles
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {!cargando && !error && listaVisible.length === 0 && (
          <p className="sin-resultados">
            No encontramos series con ese nombre o categoría.
          </p>
        )}

        {modoOmdb && !cargando && totalPaginas > 1 && (
          <div className="series-paginacion">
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
      </section>

      {seleccionada && (
        <section className="serie-detalle">
          <button
            type="button"
            className="cerrar-detalle"
            onClick={() => setSeleccionada(null)}
          >
            ✕ Cerrar
          </button>

          <div className="detalle-contenido">
            {seleccionada.imagen ? (
              <img
                className="detalle-poster"
                src={seleccionada.imagen}
                alt={`Póster de ${seleccionada.titulo}`}
              />
            ) : (
              <div className="serie-sin-poster">Sin póster</div>
            )}

            <div className="detalle-informacion">
              <span className="serie-categoria">{seleccionada.categoria}</span>

              <h2>{seleccionada.titulo}</h2>

              {cargandoDetalle ? (
                <p>Cargando información completa desde OMDb...</p>
              ) : (
                <>
                  <p>{seleccionada.descripcion}</p>

                  {seleccionada.esOmdb ? (
                    <div className="detalle-omdb-datos">
                      <p>
                        <strong>Año:</strong> {seleccionada.anio}
                      </p>
                      {seleccionada.totalTemporadas && (
                        <p>
                          <strong>Temporadas:</strong>{" "}
                          {seleccionada.totalTemporadas}
                        </p>
                      )}
                      {seleccionada.clasificacion && (
                        <p>
                          <strong>Clasificación:</strong>{" "}
                          {seleccionada.clasificacion}
                        </p>
                      )}
                      {seleccionada.calificacion && (
                        <p>
                          <strong>Calificación IMDb:</strong>{" "}
                          {seleccionada.calificacion}
                        </p>
                      )}
                      {seleccionada.actores && (
                        <p>
                          <strong>Reparto:</strong> {seleccionada.actores}
                        </p>
                      )}
                    </div>
                  ) : (
                    <>
                      <h3>Temporadas</h3>

                      <div className="temporadas">
                        {seleccionada.temporadas.map((_, index) => (
                          <button
                            type="button"
                            key={index}
                            className={temporada === index ? "activo" : ""}
                            onClick={() => setTemporada(index)}
                          >
                            Temporada {index + 1}
                          </button>
                        ))}
                      </div>

                      <h3>Episodios</h3>

                      {seleccionada.temporadas[temporada].map(
                        (episodio, index) => (
                          <div className="episodio" key={index}>
                            <span>
                              {index + 1}. {episodio}
                            </span>
                            <span className="episodio-numero">
                              Episodio {index + 1}
                            </span>
                          </div>
                        )
                      )}
                    </>
                  )}
                </>
              )}
            </div>
          </div>
        </section>
      )}

      <ListaPorVer tipoInicial="Serie" />
    </main>
  );
}

export default Series;
