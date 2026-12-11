
import { useState, useEffect } from "react";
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
        descripcion: "Un grupo de amigos descubre misterios sobrenaturales en su pequeño pueblo.",
        imagen: strangerThings,
        temporadas: [
            ["La desaparición", "La niña rara", "Luces navideñas"],
            ["Madmax", "Truco o trato", "El azotamentes"]
        ]
    },
    {
        id: "original-2",
        titulo: "Merlina",
        categoria: "Misterio",
        descripcion: "Merlina Addams investiga sucesos extraños en la Academia Nunca Más.",
        imagen: merlina,
        temporadas: [
            ["Miércoles es una niña", "El jinete solitario", "Amiga o desgracia"]
        ]
    },
    {
        id: "original-3",
        titulo: "El juego del calamar",
        categoria: "Suspenso",
        descripcion: "Cientos de personas participan en juegos infantiles con consecuencias mortales.",
        imagen: squidGame,
        temporadas: [
            ["Luz roja, luz verde", "Infierno", "El hombre del paraguas"]
        ]
    },
    {
        id: "original-4",
        titulo: "The Last of Us",
        categoria: "Drama",
        descripcion: "En un mundo devastado por una infección, Joel debe proteger a Ellie.",
        imagen: theLastOfUs,
        temporadas: [
            ["Cuando estés perdido en la oscuridad", "Infectados", "Mucho, mucho tiempo"]
        ]
    },
    {
        id: "original-5",
        titulo: "Breaking Bad",
        categoria: "Crimen",
        descripcion: "Un profesor de química comienza a fabricar drogas tras recibir una dura noticia.",
        imagen: breakingBad,
        temporadas: [
            ["Piloto", "El gato en la bolsa", "Y la bolsa en el río"]
        ]
    },
    {
        id: "original-6",
        titulo: "One Piece",
        categoria: "Aventura",
        descripcion: "Monkey D. Luffy emprende un viaje para encontrar el legendario tesoro One Piece.",
        imagen: onePiece,
        temporadas: [
            ["El amanecer del romance", "El hombre del sombrero de paja", "Cuéntales a todos"]
        ]
    }
];

const categorias = [
    "Todas",
    "Ciencia ficción",
    "Misterio",
    "Suspenso",
    "Drama",
    "Crimen",
    "Aventura"
];

// CONVERTIR LOS GÉNEROS DE OMDb A ESPAÑOL
function obtenerCategoria(generos) {
    const texto = (generos || "").toLowerCase();

    if (texto.includes("sci-fi")) return "Ciencia ficción";
    if (texto.includes("mystery")) return "Misterio";
    if (texto.includes("thriller")) return "Suspenso";
    if (texto.includes("crime")) return "Crimen";
    if (texto.includes("adventure")) return "Aventura";
    if (texto.includes("drama")) return "Drama";

    return null;
}

// COMPONENTE SERIES
export default function Series() {
    const [seriesAPI, setSeriesAPI] = useState([]);
    const [busqueda, setBusqueda] = useState("");
    const [categoria, setCategoria] = useState("Todas");
    const [seleccionada, setSeleccionada] = useState(null);
    const [temporada, setTemporada] = useState(0);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

    // CONSULTAR SERIES EN OMDb
    useEffect(() => {
        let cancelado = false;

        const consultarSeries = async () => {
            setCargando(true);
            setError("");

            if (!API_KEY) {
                setError("No se encontró la clave de OMDb. Revisa tu archivo .env.");
                setCargando(false);
                return;
            }

            const termino = busqueda.trim();
            if (termino.length < 3) {
                setSeriesAPI([]);
                setCargando(false);
                return;
            }


            try {
                const parametros = new URLSearchParams({
                    apikey: API_KEY,
                    s: termino,
                    type: "series",
                    page: "1"
                });

                const respuesta = await fetch(
                    `https://www.omdbapi.com/?${parametros}`
                );

                const datos = await respuesta.json();

                if (datos.Response === "False") {
                    throw new Error(datos.Error || "No se encontraron series.");
                }

                const detalles = await Promise.all(
                    datos.Search.map(async (serie) => {
                        const urlDetalle = new URLSearchParams({
                            apikey: API_KEY,
                            i: serie.imdbID,
                            plot: "full"
                        });

                        const respuestaDetalle = await fetch(
                            `https://www.omdbapi.com/?${urlDetalle}`
                        );

                        const detalle = await respuestaDetalle.json();

                        if (detalle.Response === "False") {
                            return null;
                        }

                        const categoriaSerie = obtenerCategoria(detalle.Genre);

                        if (!categoriaSerie) {
                            return null;
                        }

                        return {
                            id: detalle.imdbID,
                            titulo: detalle.Title || "Sin título",
                            categoria: categoriaSerie,
                            descripcion: detalle.Plot || "Sin descripción disponible.",
                            imagen: detalle.Poster !== "N/A" ? detalle.Poster : "",
                            imagenOriginal: detalle.Poster !== "N/A" ? detalle.Poster : "",
                            temporadas: [],
                            estado: detalle.Year || "No disponible",
                            estreno: detalle.Released || "No disponible",
                            idioma: detalle.Language || "No disponible",
                            duracion: detalle.Runtime || "No disponible",
                            generos: detalle.Genre || "",
                            puntuacion: detalle.imdbRating || "No disponible",
                            totalTemporadas: detalle.totalSeasons || "No disponible"
                        };
                    })
                );

                if (!cancelado) {
                    setSeriesAPI(detalles.filter(Boolean));
                }

            } catch (errorAPI) {
                console.error("Error OMDb:", errorAPI);

                if (!cancelado) {
                    setSeriesAPI([]);
                    setError(errorAPI.message || "No se pudieron cargar las series.");
                }
            } finally {
                if (!cancelado) {
                    setCargando(false);
                }
            }
        };

        const temporizador = setTimeout(consultarSeries, 500);

        return () => {
            cancelado = true;
            clearTimeout(temporizador);
        };
    }, [busqueda, API_KEY]);

    // UNIR SERIES ORIGINALES Y SERIES DE OMDb SIN DUPLICADOS
    const todasLasSeries = [
        ...seriesOriginales,
        ...seriesAPI.filter(
            (serie) =>
                !seriesOriginales.some(
                    (original) =>
                        original.titulo.toLowerCase() === serie.titulo.toLowerCase()
                )
        )
    ];

    // BUSCADOR Y FILTROS
    const filtradas = todasLasSeries.filter((serie) => {
        const texto = busqueda.toLowerCase();

        const coincideTexto =
            serie.titulo.toLowerCase().includes(texto) ||
            serie.descripcion.toLowerCase().includes(texto);

        const coincideCategoria =
            categoria === "Todas" || serie.categoria === categoria;

        return coincideTexto && coincideCategoria;
    });

    const seriesMostradas = filtradas.slice(0, 12);

    return (
        <main className="series-container" id="series">

            <section className="series-portada">
                <p className="series-etiqueta">PERUFLIX ORIGINALS</p>

                <h1>Historias que te atrapan</h1>

                <p>
                    Explora grandes historias, descubre nuevos mundos
                    y encuentra tu próxima serie favorita.
                </p>
            </section>

            <section className="series-catalogo">

                <div className="series-encabezado">
                    <div>
                        <p className="series-subtitulo">DESCUBRE Y DISFRUTA</p>
                        <h2>Series populares</h2>
                    </div>

                    <input
                        type="search"
                        placeholder="Buscar una serie..."
                        value={busqueda}
                        onChange={(e) => setBusqueda(e.target.value)}
                        aria-label="Buscar series"
                    />
                </div>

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

                {cargando && (
                    <p className="sin-resultados">
                        Cargando series de OMDb...
                    </p>
                )}

                {error && (
                    <p className="sin-resultados">
                        {error} Se conservan tus series originales.
                    </p>
                )}

                <div className="series-grid">
                    {seriesMostradas.map((serie) => (
                        <article className="serie-card" key={serie.id}>

                            <div className="serie-poster">
                                <img
                                    src={
                                        serie.imagen ||
                                        "https://placehold.co/300x450/222/fff?text=Sin+imagen"
                                    }
                                    alt={`Póster de ${serie.titulo}`}
                                />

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
                                    onClick={() => {
                                        setSeleccionada(serie);
                                        setTemporada(0);
                                    }}
                                >
                                    Ver detalles
                                </button>
                            </div>

                        </article>
                    ))}
                </div>

                {!cargando && seriesMostradas.length === 0 && (
                    <p className="sin-resultados">
                        No encontramos series con ese nombre o categoría.
                    </p>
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

                        <img
                            className="detalle-poster"
                            src={
                                seleccionada.imagenOriginal ||
                                seleccionada.imagen ||
                                "https://placehold.co/300x450/222/fff?text=Sin+imagen"
                            }
                            alt={`Póster de ${seleccionada.titulo}`}
                        />

                        <div className="detalle-informacion">

                            <span className="serie-categoria">
                                {seleccionada.categoria}
                            </span>

                            <h2>{seleccionada.titulo}</h2>

                            <p>{seleccionada.descripcion}</p>

                            {seleccionada.temporadas.length > 0 ? (
                                <>
                                    <h3>Temporadas</h3>

                                    <div className="temporadas">
                                        {seleccionada.temporadas.map((_, index) => (
                                            <button
                                                type="button"
                                                key={index}
                                                className={
                                                    temporada === index ? "activo" : ""
                                                }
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
                            ) : (
                                <>
                                    <h3>Información de la serie</h3>

                                    <p>
                                        <strong>Año:</strong>{" "}
                                        {seleccionada.estado}
                                    </p>

                                    <p>
                                        <strong>Estreno:</strong>{" "}
                                        {seleccionada.estreno}
                                    </p>

                                    <p>
                                        <strong>Idioma:</strong>{" "}
                                        {seleccionada.idioma}
                                    </p>

                                    <p>
                                        <strong>Duración:</strong>{" "}
                                        {seleccionada.duracion}
                                    </p>

                                    <p>
                                        <strong>Temporadas:</strong>{" "}
                                        {seleccionada.totalTemporadas}
                                    </p>

                                    <p>
                                        <strong>Calificación IMDb:</strong>{" "}
                                        {seleccionada.puntuacion}
                                    </p>

                                    <p>
                                        <strong>Géneros:</strong>{" "}
                                        {seleccionada.generos}
                                    </p>
                                </>
                            )}

                        </div>
                    </div>
                </section>
            )}

        </main>
    );
}
