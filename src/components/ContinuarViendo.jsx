import { IconMovie, IconPlayerPlay } from '@tabler/icons-react'
import { peliculasEnCurso } from '../data/peliculasEnCurso.js'

export function ContinuarViendo() {

    return (
        <section>
            <p>Sigue donde lo dejaste</p>
            <h2 id="titulo-continuar">Continuar viendo</h2>
            <ul role="list">
                {peliculasEnCurso.map(({ id, titulo, progreso, poster }) => (
                    <li key={id}>
                        <div>
                            {poster
                                ? <img src={poster} alt="" loading="lazy" />
                                : <IconMovie aria-hidden="true" />}
                        </div>
                        <div>
                            <h3>{titulo}</h3>
                            <p>{progreso} % visto</p>
                            <progress value={progreso} max={100} aria-label={`Progreso de ${titulo}`} />
                        </div>
                        <button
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
