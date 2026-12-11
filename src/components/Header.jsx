import { useRef, useState } from 'react'
import { Link, NavLink } from 'react-router'
import { IconPlanet, IconMoon, IconSun, IconBrandAppgallery, IconSearch, IconMenu2, IconX } from '@tabler/icons-react'
import { enlaces } from '../data/enlacesNavegacion.js'
import styles from './Header.module.css'

export function Header({ tema, onAlternarTema }){
    const [menuAbierto, setMenuAbierto] = useState(false)
    const botonMenu = useRef(null)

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
                <li key={texto}>
                    {href ? (
                        <NavLink to={href} end onClick={cerrarMenu}>{texto}</NavLink>
                    ) : (
                        <span role="link" aria-disabled="true">{texto}</span>
                    )}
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
        <Link className={styles.botonSesion} to="/login" onClick={cerrarMenu}>Iniciar sesión</Link>
    )

    return (
        <header className={styles.header} onKeyDown={manejarTeclado}>
            <div className={styles.contenido}>
                <Link className={styles.marca} to="/" onClick={cerrarMenu}>
                    <IconPlanet stroke={1} aria-hidden="true" />
                    <span>Peruflix</span>
                </Link>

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