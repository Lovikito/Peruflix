import { useState, useEffect } from "react"
import { IconClock, IconPlayerPause, IconPlayerPlay } from '@tabler/icons-react'
import styles from './Reloj.module.css'

export function Reloj() {
    const [hora, setHora] = useState(() => new Date())
    const [enMarcha, setEnMarcha] = useState(true)

    useEffect(() => {
        if (!enMarcha) return
        const intervalo = setInterval(() => {
            setHora(new Date())
        }, 1000)

        return () => clearInterval(intervalo)
    }, [enMarcha])
    const textoBoton = enMarcha ? 'Pausar reloj' : 'Reanudar reloj'

    return (
        <div className={styles.reloj}>
            <IconClock className={styles.icono} size={17} aria-hidden="true" />
            <div className={styles.lectura}>
                <span>Hora local</span>
                <time dateTime={hora.toISOString()}>
                    {hora.toLocaleTimeString('es-PE', { hour12: false })}
                </time>
            </div>
            <button
                type="button"
                className={styles.control}
                aria-label={textoBoton}
                title={textoBoton}
                onClick={() => setEnMarcha(actual => !actual)}
            >
                {enMarcha
                    ? <IconPlayerPause size={15} aria-hidden="true" />
                    : <IconPlayerPlay size={15} aria-hidden="true" />}
            </button>
        </div>
    )
}