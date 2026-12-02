import { useState, useEffect } from "react"
import { IconClock, IconPlayerPause, IconPlayerPlay } from '@tabler/icons-react'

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
        <div>
            <IconClock size={17} aria-hidden="true" />
            <div>
                <span>Hora local</span>
                <time dateTime={hora.toISOString()}>
                    {hora.toLocaleTimeString('es-PE', { hour12: false })}
                </time>
            </div>
            <button
                type="button"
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