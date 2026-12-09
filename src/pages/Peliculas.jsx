
import { useState } from "react";
import "./Peliculas.css";

const peliculas = [
  {
    id: 1,
    titulo: "Interstellar",
    categoria: "Ciencia ficción",
    anio: 2014,
    duracion: "2h 49min",
    imagen: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    descripcion:
      "Un grupo de exploradores viaja más allá de esta galaxia para descubrir si la humanidad tiene futuro entre las estrellas."
  },
  {
    id: 2,
    titulo: "Inception",
    categoria: "Ciencia ficción",
    anio: 2010,
    duracion: "2h 28min",
    imagen: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
    descripcion:
      "Un ladrón especializado en entrar en los sueños recibe una misión prácticamente imposible."
  },
  {
    id: 3,
    titulo: "The Batman",
    categoria: "Acción",
    anio: 2022,
    duracion: "2h 56min",
    imagen: "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg",
    descripcion:
      "Batman investiga una serie de crímenes que revelan la corrupción de Gotham City."
  },
  {
    id: 4,
    titulo: "Joker",
    categoria: "Drama",
    anio: 2019,
    duracion: "2h 2min",
    imagen: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
    descripcion:
      "La historia de Arthur Fleck, un hombre marginado que termina transformándose en el Joker."
  },
  {
    id: 5,
    titulo: "A Quiet Place",
    categoria: "Terror",
    anio: 2018,
    duracion: "1h 30min",
    imagen: "https://image.tmdb.org/t/p/w500/nAU74GmpUk7t5iklEp3bufwDq4n.jpg",
    descripcion:
      "Una familia intenta sobrevivir en un mundo donde cualquier ruido puede atraer criaturas peligrosas."
  },
  {
    id: 6,
    titulo: "Avengers: Endgame",
    categoria: "Acción",
    anio: 2019,
    duracion: "3h 1min",
    imagen: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
    descripcion:
      "Los Vengadores buscan revertir las consecuencias del chasquido y salvar el universo."
  }
];

export default function Peliculas() {
  const [busqueda, setBusqueda] = useState("");
  const [categoria, setCategoria] = useState("Todas");
  const [seleccionada, setSeleccionada] = useState(null);

  const categorias = ["Todas", "Ciencia ficción", "Acción", "Terror", "Drama"];

  const peliculasFiltradas = peliculas.filter((pelicula) => {
    const coincideTitulo = pelicula.titulo
      .toLowerCase()
      .includes(busqueda.toLowerCase());

    const coincideCategoria =
      categoria === "Todas" || pelicula.categoria === categoria;

    return coincideTitulo && coincideCategoria;
  });

  return (
    <section className="peliculas-container" id="peliculas">
      <div className="peliculas-hero">
        <img
          src={peliculas[0].imagen}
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
            <button onClick={() => setSeleccionada(peliculas[0])}>
              ▶ Reproducir
            </button>
            <button onClick={() => setSeleccionada(peliculas[0])}>
              ℹ Más información
            </button>
          </div>
        </div>
      </div>

      <div className="peliculas-catalogo">
        <div className="peliculas-encabezado">
          <div>
            <span className="peliculas-etiqueta">EXPLORA EL CATÁLOGO</span>
            <h2>Películas</h2>
          </div>

          <input
            type="search"
            placeholder="Buscar películas..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </div>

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

        <div className="peliculas-grid">
          {peliculasFiltradas.map((pelicula) => (
            <article className="pelicula-card" key={pelicula.id}>
              <button
                className="pelicula-imagen-boton"
                onClick={() => setSeleccionada(pelicula)}
                aria-label={`Ver información de ${pelicula.titulo}`}
              >
                <img src={pelicula.imagen} alt={pelicula.titulo} />
                <span>▶</span>
              </button>

              <div className="pelicula-info">
                <h3>{pelicula.titulo}</h3>
                <p>{pelicula.anio} · {pelicula.categoria}</p>
              </div>
            </article>
          ))}
        </div>

        {peliculasFiltradas.length === 0 && (
          <p className="peliculas-vacio">
            No encontramos películas con esa búsqueda.
          </p>
        )}
      </div>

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

            <img src={seleccionada.imagen} alt={seleccionada.titulo} />

            <div>
              <span className="peliculas-etiqueta">DETALLES</span>
              <h2 id="pelicula-modal-titulo">{seleccionada.titulo}</h2>
              <p>
                {seleccionada.anio} · {seleccionada.categoria} · {seleccionada.duracion}
              </p>
              <p>{seleccionada.descripcion}</p>
              <button onClick={() => setSeleccionada(null)}>Cerrar</button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
