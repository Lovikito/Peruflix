import { useId } from 'react'
import { IconArrowRight } from '@tabler/icons-react'
import styles from './BannerPromocional.module.css'

export function BannerPromocional({ etiqueta, titulo, descripcion, imagen, accion, children }) {
    
    const idTitulo = useId()
    const contenidoAccion = accion && (
        <>
            {accion.texto} <IconArrowRight size={16} aria-hidden="true" />
        </>
    )
    
    return (
        <section>
            <div>
                <div>
                    {etiqueta && <p>{etiqueta}</p>}
                    <h2 id={idTitulo}>{titulo}</h2>
                    {descripcion && <p>{descripcion}</p>}
                    {children}
                </div>
                {accion && (accion.href ? (
                    <a href={accion.href}>{contenidoAccion}</a>
                ) : (
                    <button type="button" onClick={accion.onClick}>
                        {contenidoAccion}
                    </button>
                ))}
            </div>
            {imagen && (
                <div>
                    <img src={imagen} alt="" loading="lazy" />
                </div>
            )}
        </section>
    )
}