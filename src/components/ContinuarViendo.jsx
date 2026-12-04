import { IconMovie, IconPlayerPlay } from '@tabler/icons-react'
import { peliculasEnCurso } from '../data/peliculasEnCurso.js'
import styles from './ContinuarViendo.module.css'

export function ContinuarViendo() {

    return (
        <section className={styles.seccion}>
            <p className={styles.etiqueta}>Sigue donde lo dejaste</p>
            <h2 id="titulo-continuar">Continuar viendo</h2>
            <ul className={styles.cuadricula} role="list">
                {peliculasEnCurso.map(({ id, titulo, progreso, poster }) => (
                    <li className={styles.tarjeta} key={id}>
                        <div className={styles.portada}>
                            {poster
                                ? <img src={poster} alt="" loading="lazy" />
                                : <IconMovie aria-hidden="true" />}
                        </div>
                        <div className={styles.contenido}>
                            <h3>{titulo}</h3>
                            <p>{progreso} % visto</p>
                            <progress value={progreso} max={100} aria-label={`Progreso de ${titulo}`} />
                        </div>
                        <button
                            className={styles.reproducir}
                            type="button"
                            aria-label={`Ver detalles de ${titulo}`}
                            aria-haspopup="dialog"
                        >
                            <IconPlayerPlay size={17} aria-hidden="true" />
                        </button>
                    </li>
                ))}
            </ul>
        </section>
    )
}
