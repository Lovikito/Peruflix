import { proximoEstreno } from "../data/proximoEstreno.js"
import { CuentaRegresiva } from "../components/CuentaRegresiva.jsx"
import { Reloj } from "../components/Reloj.jsx"
import { Carrusel } from "../components/Carrusel"
import styles from './Home.module.css'
import { ContinuarViendo } from "../components/ContinuarViendo.jsx"
import { ColeccionTitulos } from "../components/ColeccionTitulos.jsx"
import { BannerPromocional } from "../components/BannerPromocional.jsx"

export function Home() {
    return (
        <main className={styles.inicio}>
            <Carrusel/>
            <section id="estrenos" className={styles.estreno} aria-labelledby="titulo-proximo-estreno">
                <div className={styles.encabezadoEstreno}>
                    <div>
                        <p className={styles.etiqueta}>Lo que se viene</p>
                        <h2 id="titulo-proximo-estreno">Próximo estreno</h2>
                    </div>
                    <Reloj />
                </div>

                <div className={styles.panel}>
                    {proximoEstreno.poster && (
                        <img
                            className={styles.poster}
                            src={proximoEstreno.poster}
                            alt=""
                            width={380}
                            height={562}
                            loading="lazy"
                        />
                    )}
                    <div className={styles.texto}>
                        <p className={styles.pelicula}>Avengers: Doomsday</p>
                        <div className={styles.contador}>
                            <CuentaRegresiva />
                        </div>
                    </div>
                </div>
            </section>
            <ContinuarViendo/>
            <ColeccionTitulos parrafo={'Lo mas visto'} titulo={'Tendencias de la semana'}/>
            <BannerPromocional
                etiqueta="Peruflix Store"
                titulo="Las películas que amas, para siempre."
                descripcion="Explora nuestra tienda de compra digital."
                accion={{ texto: 'Explorar tienda', deshabilitada: true }}
            />
        </main>
    )
}