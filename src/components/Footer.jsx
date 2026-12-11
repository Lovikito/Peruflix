import { IconPlanet } from '@tabler/icons-react'
import { Link } from 'react-router'
import styles from './Footer.module.css'
import { enlaces } from '../data/enlacesNavegacion.js'

export function Footer() {

    return (
        <footer className={styles.footer}>
            <header className={styles.contenido}>
                <div>
                    <Link className={styles.marca} to="/" aria-label="Peruflix, ir al inicio">
                        <IconPlanet stroke={1} aria-hidden="true" />
                        <span>Peruflix</span>
                    </Link>
                    <p className={styles.descripcion}>
                        Historias que te llevan más lejos. Una plataforma ficticia creada como prototipo educativo en React, CSS y JavaScript.
                    </p>
                </div>

                <nav className={styles.enlaces} aria-label="Navegación del pie de página">
                    {enlaces.map(({ href, texto }) => (
                        href ? (
                            <Link
                            key={texto}
                            to={href}
                            onClick={()=> {
                                if (href === '/' && window.location.pathname === '/') {
                                    window.scrollTo({ top: 0, behavior: 'smooth' })
                                    }
                            }}>
                                {href === '/soporte' ? 'Ayuda' : texto}
                            </Link>
                        ) : (
                            <span key={texto} role="link" aria-disabled="true">{texto}</span>
                        )
                    ))}
                </nav>
            </header>
            <p className={styles.pie}>
                © 2026 Peruflix · Prototipo de interfaz · Sin streaming, cuentas ni pagos reales
            </p>
        </footer>
    )
}