import { IconPlanet } from '@tabler/icons-react'
import styles from './Footer.module.css'
import { enlaces } from '../data/enlacesNavegacion.js'

export function Footer() {

    return (
        <footer className={styles.footer}>
            <header className={styles.contenido}>
                <div>
                    <a className={styles.marca} href="#inicio" aria-label="Orbit, ir al inicio">
                        <IconPlanet stroke={1} aria-hidden="true" />
                        <span>Peruflix</span>
                    </a>
                    <p className={styles.descripcion}>
                        Historias que te llevan más lejos. Una plataforma ficticia creada como prototipo educativo en React, CSS y JavaScript.
                    </p>
                </div>

                <nav className={styles.enlaces} aria-label="Navegación del pie de página">
                    {enlaces.map(({ href, texto }) => (
                        href === '#inicio' ? (
                            <span key={href} role="link" aria-disabled="true">{texto}</span>
                        ) : (
                            <a key={href} href={href}>{href === '#soporte' ? 'Ayuda' : texto}</a>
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