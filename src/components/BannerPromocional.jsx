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
        <section className={styles.banner}>
            <div className={styles.contenido}>
                <div className={styles.texto}>
                    {etiqueta && <p className={styles.etiqueta}>{etiqueta}</p>}
                    <h2 id={idTitulo}>{titulo}</h2>
                    {descripcion && <p className={styles.descripcion}>{descripcion}</p>}
                    {children}
                </div>
                {accion && (accion.href ? (
                    <a className={styles.accion} href={accion.href}>{contenidoAccion}</a>
                ) : (
                    <button className={styles.accion} type="button" onClick={accion.onClick} disabled={accion.deshabilitada}>
                        {contenidoAccion}
                    </button>
                ))}
            </div>
            {imagen && (
                <div className={styles.arte}>
                    <img src={imagen} alt="" loading="lazy" />
                </div>
            )}
        </section>
    )
}