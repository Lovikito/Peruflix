import { IconPlanet } from '@tabler/icons-react'

export function Footer() {
    const enlaces = [
    {texto: 'Inicio', href: '#inicio'},
    {texto: 'Series', href: '#series'},
    {texto: 'Películas', href: '#peliculas'},
    {texto: 'Tienda', href: '#tienda'},
    {texto: 'Soporte', href: '#soporte'},
    ]

    return (
        <footer>
            <header>
                <div>
                    <a href="#inicio" aria-label="Orbit, ir al inicio">
                        <IconPlanet stroke={1} aria-hidden="true" />
                        <span>orbit.</span>
                    </a>
                    <p>
                        Historias que te llevan más lejos. Una plataforma ficticia creada como prototipo educativo en React, CSS y JavaScript.
                    </p>
                </div>

                <nav aria-label="Navegación del pie de página">
                    {enlaces.map(({ href, texto }) => (
                        href === '#inicio' ? (
                            <span key={href} role="link" aria-disabled="true">{texto}</span>
                        ) : (
                            <a key={href} href={href}>{href === '#soporte' ? 'Ayuda' : texto}</a>
                        )
                    ))}
                </nav>
            </header>
            <p>
                © 2026 ORBIT · Prototipo de interfaz · Sin streaming, cuentas ni pagos reales
            </p>
        </footer>
    )
}