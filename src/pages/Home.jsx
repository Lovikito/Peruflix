import { proximoEstreno } from "../data/proximoEstreno.js"
import { CuentaRegresiva } from "../components/CuentaRegresiva.jsx"

export function Home() {
    return (
        <main>
            <section id="estrenos" aria-labelledby="titulo-proximo-estreno">
                <div>
                    <div>
                        <p>Lo que se viene</p>
                        <h2 id="titulo-proximo-estreno">Próximo estreno</h2>
                    </div>

                </div>

                <div>
                    {proximoEstreno.poster && (
                        <img
                            src={proximoEstreno.poster}
                            alt=""
                            width={380}
                            height={562}
                            loading="lazy"
                        />
                    )}
                    <div>
                        <p>Avengers: Doomsday</p>
                        <div>
                            <CuentaRegresiva />
                        </div>
                    </div>
                </div>
            </section>
        </main>
    )
}