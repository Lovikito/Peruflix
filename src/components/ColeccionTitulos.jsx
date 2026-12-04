import { TarjetaPelicula } from "./TarjetaPelicula"
import { tendenciaPeliculas } from "../data/tendenciaPeliculas.js"

export function ColeccionTitulos({parrafo, titulo}) {
    return (
        <section>
            <p>{parrafo}</p>
            <h2 id="titulo-continuar">{titulo}</h2>
            <ul>
                {tendenciaPeliculas.map(pelicula => (
                    <TarjetaPelicula pelicula={pelicula} etiquetaTipo={pelicula.etiqueta} />
                ))}
            </ul>
        </section>
    )
}