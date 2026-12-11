import { useState, useEffect } from "react"
import { peliculas } from "../data/peliculas.js"
import styles from './Carrusel.module.css'

export function Carrusel() {
    const [indice, setIndice] = useState(0)
    const [enPausa, setEnPausa] = useState(false)
    const destacadas = peliculas.slice(0,4)
    const peliculaActual = destacadas[indice]
    const total = destacadas.length

    function mover(numero) {
        setIndice(actual => (actual + numero + total) % total)
    }

    useEffect(()=> {
        if (enPausa || (total <= 1)) return
        const intervalo = setInterval(() => {
            mover(+1)
        }, 10000)

        return () => clearInterval(intervalo)
    }, [enPausa, total])

    return (
        <section className={styles.carrusel}>
            {(destacadas).map((pelicula, posicion) => (
                <img
                    key={pelicula.id}
                    className={styles.imagen}
                    src={pelicula.poster}
                    data-activo={posicion === indice}
                    alt=""
                />
            ))}

            <div className={styles.contenido}>
                <h1 id="titulo-destacado">{peliculaActual.title}</h1>
                {peliculaActual ? (
                    <p>{peliculaActual.year}</p>
                ) : (
                    <p role="status">
                        {peliculas === null
                            ? 'Cargando películas destacadas…'
                            : 'No se pudieron cargar las películas destacadas.'}
                    </p>
                )}
                <div className={styles.acciones}>
                    <a className={styles.primario} href="#estrenos">Ver estrenos</a>
                    <button type="button" className={styles.secundario} disabled>Explorar películas</button>
                </div>
                <div className={styles.controles} role="group" aria-label="Controles del carrusel">
                    <button type="button" onClick={() => setEnPausa(actual => !actual)}>
                        {enPausa ? 'Reanudar' : 'Pausar'}
                    </button>
                    <button type="button" onClick={() => mover(-1)}>Anterior</button>
                    <button type="button" onClick={() => mover(+1)}>Siguiente</button>
                    <span>{indice + 1} / {total}</span>
                </div>
            </div>
        </section>
    )
}