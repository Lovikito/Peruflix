import './Login.css'

export function Login() {
  return (
    <section className="login">
      <header>
        <h1>▶ PERUFLIX</h1>
        <p>Películas y series sin límites</p>
        <hr />
      </header>

      <main>
        <h2>Iniciar sesión</h2>

        <form>
          <p>
            <label htmlFor="correo">Correo electrónico</label>
            <br />
            <input type="email" id="correo" placeholder="Ingresa tu correo" required />
          </p>

          <p>
            <label htmlFor="clave">Contraseña</label>
            <br />
            <input type="password" id="clave" placeholder="Ingresa tu contraseña" required />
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