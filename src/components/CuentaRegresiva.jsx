import { useState, useEffect } from "react"

const estreno = new Date('2026-12-18T20:00:00-05:00')

function calcularSegundosRestantes() {
    return Math.max(0, Math.ceil((estreno.getTime() - Date.now())/ 1000))
}

export function CuentaRegresiva() {
    const [segundos, setSegundos] = useState(calcularSegundosRestantes)

    useEffect(() => {
        const intervalo = setInterval(() =>{
            setSegundos(calcularSegundosRestantes())
        }, 1000)

        return () => clearInterval(intervalo)
    }, [])

    const dias = Math.floor(segundos/86400)
    const horas = Math.floor((segundos % 86400) / 3600)
    const minutos = Math.floor((segundos % 3600) / 60)
    const segundosRestantes = segundos % 60

    function dosDigitos(valor) {
        return String(valor).padStart(2, '0')
    }
    return (
        <p>{(segundos === 0 ? 'Llego el estreno!' : `${dosDigitos(dias)} d : ${dosDigitos(horas)} h : ${dosDigitos(minutos)} min : ${dosDigitos(segundosRestantes)} s`)}</p>
    )
}