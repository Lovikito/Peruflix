export function TarjetaPelicula({ pelicula, etiquetaTipo }) {
    const poster = pelicula.poster
    return (
        <article>
            <div>
                {poster
                    ? <img src={poster} alt="" loading="lazy" />
                    : <p>Póster no disponible</p>}
            </div>
            <h3>{pelicula.title}</h3>
            <p>
                {pelicula.year}{etiquetaTipo && ` · ${etiquetaTipo}`}
            </p>
        </article>
    )
}