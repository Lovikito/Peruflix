import { useState } from 'react'
import './Login.css'
export function Login() {
    const [correo, setCorreo] = useState('')
  const [clave, setClave] = useState('')
  const [errores, setErrores] = useState({})

  function validar() {
    const nuevos = {}
    const correoLimpio = correo.trim()

    if (!correoLimpio) {
      nuevos.correo = 'El correo es obligatorio'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correoLimpio)) {
      nuevos.correo = 'Ingresa un correo válido'
    }

    if (!clave.trim()) {
      nuevos.clave = 'La contraseña es obligatoria'
    } else if (/\s/.test(clave)) {
      nuevos.clave = 'La contraseña no puede tener espacios'
    } else if (clave.length < 6) {
      nuevos.clave = 'La contraseña debe tener al menos 6 caracteres'
    }

    return nuevos
  }

  function manejarEnvio(e) {
    e.preventDefault()
    const nuevos = validar()
    setErrores(nuevos)

    if (Object.keys(nuevos).length === 0) {
      console.log('Datos válidos')
    }
  }
  return (
    <section className="login">
      <header>
        <h1>▶ PERUFLIX</h1>
        <p>Películas y series sin límites</p>
        <hr />
      </header>

      <main>
        <h2>Iniciar sesión</h2>

        <form onSubmit={manejarEnvio} noValidate>
          <p>
            <label htmlFor="correo">Correo electrónico</label>
            <br />
            <input
  type="email"
  id="correo"
  placeholder="Ingresa tu correo"
  value={correo}
 onChange={(e) => {
  setCorreo(e.target.value)
  setErrores((prev) => ({ ...prev, correo: '' }))
}}
/>
{errores.correo && <small className="error">{errores.correo}</small>}
          </p>

          <p>
            <label htmlFor="clave">Contraseña</label>
            <br />
            <input
  type="password"
  id="clave"
  placeholder="Ingresa tu contraseña"
  value={clave}
  onChange={(e) => {
  setClave(e.target.value)
  setErrores((prev) => ({ ...prev, clave: '' }))
}}
/>
{errores.clave && <small className="error">{errores.clave}</small>}
          </p>

          <p><button type="submit">Iniciar sesión</button></p>

          <p>
            <label><input type="checkbox" /> Recordarme</label>
            {' | '}
            <a href="#">¿Olvidaste tu contraseña?</a>
          </p>
        </form>

        <p>¿No tienes cuenta? <a href="#">Regístrate ahora</a></p>
      </main>

      <footer>
        <p><small>© 2026 PERUFLIX | Todos los derechos reservados</small></p>
      </footer>
    </section>
  )
}