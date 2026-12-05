import { useEffect, useRef, useState } from 'react'
import { IconPlanet, IconMoon, IconSun, IconBrandAppgallery, IconSearch, IconMenu2, IconX } from '@tabler/icons-react'
import { enlaces } from '../data/enlacesNavegacion.js'
import styles from './Header.module.css'

export function Header({ tema, onAlternarTema }){
    const [menuAbierto, setMenuAbierto] = useState(false)
    const [hashActual, setHashActual] = useState(() =>
        typeof window === 'undefined' ? '' : window.location.hash
    )
    const botonMenu = useRef(null)
    const enlaceActivo = enlaces.some(({ href }) => href === hashActual) ? hashActual : '#inicio'

    useEffect(() => {
        function actualizarHash() {
            setHashActual(window.location.hash)
        }

        window.addEventListener('hashchange', actualizarHash)
        return () => window.removeEventListener('hashchange', actualizarHash)
    }, [])

    function cerrarMenu() {
        setMenuAbierto(false)
    }

    function manejarTeclado(event) {
        if (event.key === 'Escape' && menuAbierto) {
            cerrarMenu()
            botonMenu.current?.focus()
        }
    }

    const listaEnlaces = (
        <ul>
            {enlaces.map(({ href, texto }) => (
                <li key={href}>
                    <a
                        href={href}
                        aria-current={href === enlaceActivo ? 'location' : undefined}
                        onClick={cerrarMenu}
                    >
                        {texto}
                    </a>
                </li>
            ))}
        </ul>
    )

    const buscador = (
        <search className={styles.buscador}>
            <form>
                <IconSearch stroke={1} aria-hidden="true" />
                <input type="search" placeholder="Buscar títulos..." aria-label="Buscar títulos" />
                <button type="submit" className={styles.oculto}>Buscar</button>
            </form>
        </search>
    )

    const iniciarSesion = (
        <button className={styles.botonSesion} type="button">Iniciar sesión</button>
    )

    return (
        <header className={styles.header} onKeyDown={manejarTeclado}>
            <div className={styles.contenido}>
                <a className={styles.marca} href="#inicio" onClick={cerrarMenu}>
                    <IconPlanet stroke={1} aria-hidden="true" />
                    <span>Peruflix</span>
                </a>

                <nav className={styles.navegacion} aria-label="Navegación principal">
                    {listaEnlaces}
                </nav>

                <div className={styles.buscadorBarra}>{buscador}</div>

                <div className={styles.acciones}>
                    <button className={styles.botonIcono} onClick={onAlternarTema} type="button" aria-label='Cambiar tema'>
                        {tema === 'dark' ? <IconMoon stroke={1} /> : <IconSun stroke={1} />}
                    </button>
                    <a className={styles.botonIcono} href="">
                        <IconBrandAppgallery stroke={1} />
                    </a>
                    <div className={styles.sesionBarra}>{iniciarSesion}</div>
                    <button
                        ref={botonMenu}
                        className={`${styles.botonIcono} ${styles.botonMenu}`}
                        type="button"
                        aria-label={menuAbierto ? 'Cerrar menú' : 'Abrir menú'}
                        aria-expanded={menuAbierto}
                        aria-controls="menu-movil"
                        onClick={() => setMenuAbierto(actual => !actual)}
                    >
                        {menuAbierto ? <IconX aria-hidden="true" /> : <IconMenu2 aria-hidden="true" />}
                    </button>
                </div>
            </div>

            <div id="menu-movil" className={styles.menuMovil} hidden={!menuAbierto}>
                {buscador}
                <nav className={styles.navegacion} aria-label="Navegación móvil">
                    {listaEnlaces}
                </nav>
                {iniciarSesion}
            </div>
        </header>
    )
}