import styles from './TarjetaPelicula.module.css'

export function TarjetaPelicula({ pelicula, etiquetaTipo }) {
    const poster = pelicula.poster
    return (
        <article className={styles.tarjeta}>
            <div className={styles.marcoPoster}>
                {poster
                    ? <img className={styles.poster} src={poster} alt="" loading="lazy" />
                    : <p className={styles.sinPoster}>Póster no disponible</p>}
            </div>
            <h3 className={styles.titulo}>{pelicula.title}</h3>
            <p className={styles.anio}>
                {pelicula.year}{etiquetaTipo && ` · ${etiquetaTipo}`}
            </p>
        </article>
    )
}