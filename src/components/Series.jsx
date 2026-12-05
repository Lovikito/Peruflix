
import { useState } from "react";
import "./Series.css";

import strangerThings from "../assets/stranger-things.jpg";
import merlina from "../assets/merlina.jpg";
import squidGame from "../assets/squid-game.jpg";
import theLastOfUs from "../assets/the-last-of-us.jpg";
import breakingBad from "../assets/breaking-bad.jpg";
import onePiece from "../assets/one-piece.jpg";

const series = [
    {
    id: 1,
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
    id: 2,
    titulo: "Merlina",
    categoria: "Misterio",
    descripcion: "Merlina Addams investiga sucesos extraños en la Academia Nunca Más.",
    imagen: merlina,
    temporadas: [
        ["Miércoles es una niña", "El jinete solitario", "Amiga o desgracia"]
    ]
    },
    {
    id: 3,
    titulo: "El juego del calamar",
    categoria: "Suspenso",
    descripcion: "Cientos de personas participan en juegos infantiles con consecuencias mortales.",
    imagen: squidGame,
    temporadas: [
        ["Luz roja, luz verde", "Infierno", "El hombre del paraguas"]
    ]
    },
    {
    id: 4,
    titulo: "The Last of Us",
    categoria: "Drama",
    descripcion: "En un mundo devastado por una infección, Joel debe proteger a Ellie.",
    imagen: theLastOfUs,
    temporadas: [
        ["Cuando estés perdido en la oscuridad", "Infectados", "Mucho, mucho tiempo"]
    ]
    },
    {
    id: 5,
    titulo: "Breaking Bad",
    categoria: "Crimen",
    descripcion: "Un profesor de química comienza a fabricar drogas tras recibir una dura noticia.",
    imagen: breakingBad,
    temporadas: [
        ["Piloto", "El gato en la bolsa", "Y la bolsa en el río"]
    ]
    },
    {
    id: 6,
    titulo: "One Piece",
    categoria: "Aventura",
    descripcion: "Monkey D. Luffy emprende un viaje para encontrar el legendario tesoro One Piece.",
    imagen: onePiece,
    temporadas: [
        ["El amanecer del romance", "El hombre del sombrero de paja", "Cuéntales a todos"]
    ]
    }
];

function Series() {
    const [busqueda, setBusqueda] = useState("");
    const [categoria, setCategoria] = useState("Todas");
    const [seleccionada, setSeleccionada] = useState(null);
    const [temporada, setTemporada] = useState(0);

    const categorias = [
    "Todas",
    "Ciencia ficción",
    "Misterio",
    "Suspenso",
    "Drama",
    "Crimen",
    "Aventura"
    ];

    const filtradas = series.filter((serie) => {
    const texto = busqueda.toLowerCase();

    const coincideTexto =
        serie.titulo.toLowerCase().includes(texto) ||
        serie.descripcion.toLowerCase().includes(texto);

    const coincideCategoria =
        categoria === "Todas" || serie.categoria === categoria;

    return coincideTexto && coincideCategoria;
    });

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

        <div className="series-grid">
            {filtradas.map((serie) => (
            <article className="serie-card" key={serie.id}>

                <div className="serie-poster">
                <img
                    src={serie.imagen}
                    alt={`Póster de ${serie.titulo}`}
                />
                <span className="serie-sello">PERUFLIX</span>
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

        {filtradas.length === 0 && (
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
                src={seleccionada.imagen}
                alt={`Póster de ${seleccionada.titulo}`}
            />

            <div className="detalle-informacion">

                <span className="serie-categoria">
                {seleccionada.categoria}
                </span>

                <h2>{seleccionada.titulo}</h2>
                <p>{seleccionada.descripcion}</p>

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

            </div>
            </div>
        </section>
        )}

    </main>
    );
}

export default Series;
