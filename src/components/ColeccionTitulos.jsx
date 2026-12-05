import { TarjetaPelicula } from "./TarjetaPelicula"
import { tendenciaPeliculasSeries } from "../data/tendenciaPeliculasSeries.js"
import estilosTarjeta from './TarjetaPelicula.module.css'
import styles from './ColeccionTitulos.module.css'

export function ColeccionTitulos({parrafo, titulo}) {
    return (
        <section className={styles.seccion}>
            <p className={styles.etiqueta}>{parrafo}</p>
            <h2 id="titulo-continuar">{titulo}</h2>
            <ul className={estilosTarjeta.cuadricula}>
                {tendenciaPeliculasSeries.map(pelicula => (
                    <TarjetaPelicula pelicula={pelicula} etiquetaTipo={pelicula.etiqueta} />
                ))}
            </ul>
        </section>
    )
}