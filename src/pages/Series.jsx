
import { useEffect, useMemo, useState } from "react";
import "./Series.css";

import strangerThings from "../assets/stranger-things.jpg";
import merlina from "../assets/merlina.jpg";
import squidGame from "../assets/squid-game.jpg";
import theLastOfUs from "../assets/the-last-of-us.jpg";
import breakingBad from "../assets/breaking-bad.jpg";
import onePiece from "../assets/one-piece.jpg";

// SERIES ORIGINALES DE PERUFLIX
const seriesOriginales = [
    {
        id: "original-1",
        titulo: "Stranger Things",
        categoria: "Ciencia ficción",
        descripcion:
            "Un grupo de amigos descubre misterios sobrenaturales en un pequeño pueblo.",
        imagen: strangerThings,
    },
    {
        id: "original-2",
        titulo: "Merlina",
        categoria: "Misterio",
        descripcion:
            "Merlina Addams investiga sucesos extraños en la Academia Nunca Más.",
        imagen: merlina,
    },
    {
        id: "original-3",
        titulo: "El juego del calamar",
        categoria: "Suspenso",
        descripcion:
            "Cientos de personas participan en juegos con consecuencias mortales.",
        imagen: squidGame,
    },
    {
        id: "original-4",
        titulo: "The Last of Us",
        categoria: "Drama",
        descripcion:
            "Joel debe proteger a Ellie en un mundo devastado por una infección.",
        imagen: theLastOfUs,
    },
    {
        id: "original-5",
        titulo: "Breaking Bad",
        categoria: "Crimen",
        descripcion:
            "Un profesor de química comienza a fabricar drogas para su familia.",
        imagen: breakingBad,
    },
    {
        id: "original-6",
        titulo: "One Piece",
        categoria: "Aventura",
        descripcion:
            "Monkey D. Luffy emprende un viaje para encontrar el legendario tesoro.",
        imagen: onePiece,
    },
];

// SERIES QUE SE BUSCARÁN EN OMDb
const titulosAPI = [
    "Game of Thrones",
    "The Walking Dead",
    "The Boys",
    "Dark",
    "Vikings",
    "Sherlock",
    "Peaky Blinders",
    "Lost",
];

// TRADUCIR LOS GÉNEROS DE OMDb
function traducirCategoria(generos = "") {
    const genero = generos.toLowerCase();

    if (genero.includes("sci-fi")) return "Ciencia ficción";
    if (genero.includes("mystery")) return "Misterio";
    if (genero.includes("thriller")) return "Suspenso";
    if (genero.includes("drama")) return "Drama";
    if (genero.includes("crime")) return "Crimen";
    if (genero.includes("adventure")) return "Aventura";
    if (genero.includes("action")) return "Acción";
    if (genero.includes("comedy")) return "Comedia";
    if (genero.includes("fantasy")) return "Fantasía";
    if (genero.includes("horror")) return "Terror";
    if (genero.includes("romance")) return "Romance";

    return "Series";
}

export function Series() {
    const [seriesAPI, setSeriesAPI] = useState([]);
    const [busqueda, setBusqueda] = useState("");
    const [categoria, setCategoria] = useState("Todas");
    const [seleccionada, setSeleccionada] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    // ESTADOS DE PAGINACIÓN
    const [paginaActual, setPaginaActual] = useState(1);
    const seriesPorPagina = 8;

    // CONEXIÓN CON LA API OMDb
    useEffect(() => {
        const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

        async function cargarSeries() {
            if (!API_KEY) {
                setError(
                    "No se encontró la clave de OMDb en el archivo .env."
                );
                setCargando(false);
                return;
            }

            try {
                const resultados = await Promise.all(
                    titulosAPI.map(async (titulo) => {
                        const parametros = new URLSearchParams({
                            apikey: API_KEY,
                            s: titulo,
                            type: "series",
                            plot: "short",
                        });

                        const respuesta = await fetch(
                            `https://www.omdbapi.com/?${parametros}`
                        );

                        if (!respuesta.ok) {
                            throw new Error("Error al consultar OMDb.");
                        }

                        return respuesta.json();
                    })
                );

                const encontradas = resultados.flatMap((dato) =>
                    dato.Response === "True" ? dato.Search : []
                );

                // ELIMINAR SERIES REPETIDAS
                const unicas = [
                    ...new Map(
                        encontradas.map((serie) => [
                            serie.imdbID,
                            serie,
                        ])
                    ).values(),
                ];

                // OBTENER LOS DETALLES DE CADA SERIE
                const detalles = await Promise.all(
                    unicas.map(async (serie) => {
                        const parametros = new URLSearchParams({
                            apikey: API_KEY,
                            i: serie.imdbID,
                            plot: "short",
                        });

                        const respuesta = await fetch(
                            `https://www.omdbapi.com/?${parametros}`
                        );

                        return respuesta.json();
                    })
                );

                // ORGANIZAR LOS RESULTADOS
                const preparadas = detalles
                    .filter((serie) => serie.Response === "True")
                    .map((serie) => ({
                        id: serie.imdbID,
                        titulo: serie.Title,
                        categoria: traducirCategoria(serie.Genre),
                        descripcion:
                            serie.Plot || "Descripción no disponible.",
                        imagen:
                            serie.Poster !== "N/A" ? serie.Poster : "",
                        anio: serie.Year,
                        calificacion: serie.imdbRating,
                    }));

                setSeriesAPI(preparadas);
            } catch (err) {
                console.error("Error OMDb:", err);
                setError("No se pudieron cargar las series de OMDb.");
            } finally {
                setCargando(false);
            }
        }

        cargarSeries();
    }, []);

    // UNIR SERIES ORIGINALES Y SERIES DE LA API
    const todasLasSeries = useMemo(
        () => [...seriesOriginales, ...seriesAPI],
        [seriesAPI]
    );

    // CATEGORÍAS DISPONIBLES
    const categorias = [
        "Todas",
        "Ciencia ficción",
        "Misterio",
        "Suspenso",
        "Drama",
        "Crimen",
        "Aventura",
        "Acción",
        "Comedia",
        "Fantasía",
        "Terror",
        "Romance",
    ];

    // APLICAR BÚSQUEDA Y FILTROS
    const seriesFiltradas = todasLasSeries.filter((serie) => {
    const coincideBusqueda = serie.titulo
        .toLowerCase()
        .includes(busqueda.toLowerCase());

    const coincideCategoria =
        categoria === "Todas" ||
        serie.categoria === categoria;

    return coincideBusqueda && coincideCategoria;
    });

    // FILTRAR SERIES QUE TIENEN IMAGEN
    const seriesConImagen = seriesFiltradas.filter((serie) => {
    return serie.imagen && serie.imagen !== "N/A";
    });


    // PAGINACIÓN
    const totalPaginas = Math.ceil(
        seriesConImagen.length / seriesPorPagina
    );

    const indiceInicial = (paginaActual - 1) * seriesPorPagina;

    const seriesPaginadas = seriesConImagen.slice(
        indiceInicial,
        indiceInicial + seriesPorPagina
    );

    // CAMBIAR DE PÁGINA
    function cambiarPagina(nuevaPagina) {
        if (nuevaPagina >= 1 && nuevaPagina <= totalPaginas) {
            setPaginaActual(nuevaPagina);
        }
    }

    return (
        <main className="series-container">

            {/* PORTADA */}
            <section className="series-portada">
                <span className="series-etiqueta">
                    PERUFLIX ORIGINALS
                </span>

                <h1>Historias que te atrapan</h1>

                <p>
                    Explora grandes historias y descubre tu próxima
                    serie favorita.
                </p>
            </section>

            {/* CATÁLOGO */}
            <section className="series-catalogo">

                <div className="series-encabezado">
                    <div>
                        <span className="series-subtitulo">
                            DESCUBRE Y DISFRUTA
                        </span>

                        <h2>Series populares</h2>
                    </div>

                    {/* BUSCADOR */}
                    <input
                        type="search"
                        className="series-busqueda"
                        placeholder="Buscar una serie..."
                        value={busqueda}
                        onChange={(e) => {
                            setBusqueda(e.target.value);
                            setPaginaActual(1);
                        }}
                    />
                </div>

                {/* FILTROS POR CATEGORÍA */}
                <div className="series-filtros">
                    {categorias.map((nombre) => (
                        <button
                            key={nombre}
                            type="button"
                            className={
                                categoria === nombre ? "activo" : ""
                            }
                            onClick={() => {
                                setCategoria(nombre);
                                setPaginaActual(1);
                            }}
                        >
                            {nombre}
                        </button>
                    ))}
                </div>

                {/* MENSAJES */}
                {cargando && <p>Cargando series...</p>}

                {error && (
                    <p className="series-error">{error}</p>
                )}

                {!cargando && seriesConImagen.length === 0 && (
                    <p className="sin-resultados">
                        No se encontraron series.
                    </p>
                )}

                {/* TARJETAS DE SERIES */}
                <div className="series-grid">
                    {seriesPaginadas.map((serie) => (
                        <article
                            className="serie-card"
                            key={serie.id}
                        >
                            <div className="serie-poster">
                                {serie.imagen ? (
                                    <img
                                        src={serie.imagen}
                                        alt={serie.titulo}
                                    />
                                ) : (
                                    <div className="serie-sin-imagen">
                                        PERUFLIX
                                    </div>
                                )}

                                <span className="serie-sello">
                                    PERUFLIX
                                </span>
                            </div>

                            <div className="serie-info">
                                <span className="serie-categoria">
                                    {serie.categoria}
                                </span>

                                <h3>{serie.titulo}</h3>

                                <p>{serie.descripcion}</p>

                                <button
                                    type="button"
                                    className="serie-boton"
                                    onClick={() =>
                                        setSeleccionada(serie)
                                    }
                                >
                                    Ver detalles
                                </button>
                            </div>
                        </article>
                    ))}
                </div>

                {/* CONTROLES DE PAGINACIÓN */}
                {!cargando && totalPaginas > 1 && (
                    <div className="series-paginacion">

                        <button
                            type="button"
                            onClick={() =>
                                cambiarPagina(paginaActual - 1)
                            }
                            disabled={paginaActual === 1}
                        >
                            Anterior
                        </button>

                        <span>
                            Página {paginaActual} de {totalPaginas}
                        </span>

                        <button
                            type="button"
                            onClick={() =>
                                cambiarPagina(paginaActual + 1)
                            }
                            disabled={
                                paginaActual === totalPaginas
                            }
                        >
                            Siguiente
                        </button>

                    </div>
                )}

            </section>

            {/* VENTANA DE DETALLES */}
            {seleccionada && (
                <div className="serie-detalle">

                    <button
                        type="button"
                        className="cerrar-detalle"
                        onClick={() => setSeleccionada(null)}
                        aria-label="Cerrar detalles"
                    >
                        ×
                    </button>

                    <div className="detalle-contenido">

                        {seleccionada.imagen && (
                            <img
                                className="detalle-poster"
                                src={seleccionada.imagen}
                                alt={seleccionada.titulo}
                            />
                        )}

                        <div className="detalle-informacion">

                            <span className="serie-categoria">
                                {seleccionada.categoria}
                            </span>

                            <h2>{seleccionada.titulo}</h2>

                            <p>{seleccionada.descripcion}</p>

                            {seleccionada.anio && (
                                <p>
                                    Año: {seleccionada.anio}
                                </p>
                            )}

                            {seleccionada.calificacion &&
                                seleccionada.calificacion !== "N/A" && (
                                    <p>
                                        Calificación:{" "}
                                        {seleccionada.calificacion}/10
                                    </p>
                                )}
                        </div>
                    </div>
                </div>
            )}

        </main>
    );
}
