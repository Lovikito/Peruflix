import { useState } from "react";
import "./Shop.css";

import strangerThings from "../assets/stranger-things.jpg";
import merlina from "../assets/merlina.jpg";
import squidGame from "../assets/squid-game.jpg";
import theLastOfUs from "../assets/the-last-of-us.jpg";
import breakingBad from "../assets/breaking-bad.jpg";
import onePiece from "../assets/one-piece.jpg";

const productos = [
  {
    id: 1,
    titulo: "Stranger Things",
    categoria: "Ciencia ficción",
    descripcion:
      "Un grupo de amigos descubre misterios sobrenaturales en su pequeño pueblo.",
    imagen: strangerThings,
    precioCompra: 49.9,
    precioAlquiler: 9.9,
  },
  {
    id: 2,
    titulo: "Merlina",
    categoria: "Misterio",
    descripcion:
      "Merlina Addams investiga sucesos extraños en la Academia Nunca Más.",
    imagen: merlina,
    precioCompra: 44.9,
    precioAlquiler: 8.9,
  },
  {
    id: 3,
    titulo: "El Juego del Calamar",
    categoria: "Suspenso",
    descripcion:
      "Competidores participan en juegos infantiles con consecuencias mortales.",
    imagen: squidGame,
    precioCompra: 54.9,
    precioAlquiler: 10.9,
  },
  {
    id: 4,
    titulo: "The Last of Us",
    categoria: "Drama",
    descripcion:
      "Joel debe proteger a Ellie en un mundo devastado.",
    imagen: theLastOfUs,
    precioCompra: 59.9,
    precioAlquiler: 11.9,
  },
  {
    id: 5,
    titulo: "Breaking Bad",
    categoria: "Crimen",
    descripcion:
      "Un profesor de química comienza una nueva vida llena de riesgos.",
    imagen: breakingBad,
    precioCompra: 69.9,
    precioAlquiler: 12.9,
  },
  {
    id: 6,
    titulo: "One Piece",
    categoria: "Aventura",
    descripcion:
      "Luffy busca el legendario tesoro One Piece junto a su tripulación.",
    imagen: onePiece,
    precioCompra: 39.9,
    precioAlquiler: 7.9,
  },
];

function Shop() {
  const [busqueda, setBusqueda] = useState("");
  const [seleccionado, setSeleccionado] = useState(null);

  const productosFiltrados = productos.filter(
    (producto) =>
      producto.titulo.toLowerCase().includes(busqueda.toLowerCase()) ||
      producto.descripcion.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <main className="shop-container" id="tienda">

      <section className="shop-banner">

        <span className="shop-etiqueta">
          🎬 PERUFLIX STORE
        </span>

        <h1>
          Tu próxima película favorita
          <br />
          te está esperando.
        </h1>

        <p>
          Compra películas y series para siempre o alquílalas al mejor precio.
          <br />
          Descubre historias increíbles y crea tu propia colección digital.
        </p>

        <button
        className="btn-volver-home"
        onClick={() =>
            window.scrollTo({
            top: 0,
            behavior: "smooth",
            })
        }
        >
        ← Volver al Inicio
        </button>

      </section>

      <section className="shop-catalogo">

        <div className="shop-header">

          <h2>Catálogo Digital</h2>

          <input
            type="search"
            placeholder="Buscar serie o película..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />

        </div>

        <div className="shop-grid">

          {productosFiltrados.map((producto) => (
            <article
              key={producto.id}
              className="shop-card"
            >
              <img
                src={producto.imagen}
                alt={producto.titulo}
                className="shop-imagen"
              />

              <div className="shop-info">

                <span className="shop-categoria">
                  {producto.categoria}
                </span>

                <h3>{producto.titulo}</h3>

                <p>{producto.descripcion}</p>

                <div className="shop-precios">

                  <span>
                    🎟️ Alquiler: S/ {producto.precioAlquiler}
                  </span>

                  <span>
                    🛒 Compra: S/ {producto.precioCompra}
                  </span>

                </div>

                <div className="shop-botones">

                  <button
                    className="btn-alquilar"
                    onClick={() =>
                      alert(
                        `Has seleccionado alquilar ${producto.titulo}`
                      )
                    }
                  >
                    Alquilar
                  </button>

                  <button
                    className="btn-comprar"
                    onClick={() =>
                      alert(
                        `Has seleccionado comprar ${producto.titulo}`
                      )
                    }
                  >
                    Comprar
                  </button>

                  <button
                    className="btn-detalles"
                    onClick={() => setSeleccionado(producto)}
                  >
                    Ver detalles
                  </button>

                </div>

              </div>

            </article>
          ))}

        </div>

      </section>

      {seleccionado && (
        <section className="modal-detalle">

          <div className="detalle-card">

            <button
              className="cerrar"
              onClick={() => setSeleccionado(null)}
            >
              ✕
            </button>

            <img
              src={seleccionado.imagen}
              alt={seleccionado.titulo}
            />

            <h2>{seleccionado.titulo}</h2>

            <p>{seleccionado.descripcion}</p>

            <p>
              <strong>Categoría:</strong>{" "}
              {seleccionado.categoria}
            </p>

            <p>
              <strong>Precio de alquiler:</strong>{" "}
              S/ {seleccionado.precioAlquiler}
            </p>

            <p>
              <strong>Precio de compra:</strong>{" "}
              S/ {seleccionado.precioCompra}
            </p>

          </div>

        </section>
      )}

    </main>
  );
}

export default Shop;