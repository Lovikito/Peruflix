import { useState } from 'react'
import {
  IconSearch,
  IconHelp,
  IconDeviceTv,
  IconCreditCard,
  IconPlayerPlay,
  IconStar,
  IconMessageCircle,
  IconSend,
  IconCheck,
} from '@tabler/icons-react'
import {
  sugerenciasBusqueda,
  categoriasSoporte,
  preguntasFrecuentes,
  ayudaRapida,
} from '../data/soporte.js'
import styles from './Soporte.module.css'

const iconosCategoria = {
  reproduccion: IconPlayerPlay,
  cuenta: IconCreditCard,
  dispositivos: IconDeviceTv,
  planes: IconStar,
}

export function Soporte() {
  const [busqueda, setBusqueda] = useState('')
  const [formulario, setFormulario] = useState({
    nombre: '',
    correo: '',
    categoria: '',
    descripcion: '',
  })
  const [enviado, setEnviado] = useState(false)
  const [errorFormulario, setErrorFormulario] = useState('')

  const textoBusqueda = busqueda.trim().toLowerCase()

  const gruposFiltrados = preguntasFrecuentes
    .map((grupo) => ({
      ...grupo,
      preguntas: grupo.preguntas.filter(
        (item) =>
          item.pregunta.toLowerCase().includes(textoBusqueda) ||
          item.respuesta.toLowerCase().includes(textoBusqueda)
      ),
    }))
    .filter((grupo) => grupo.preguntas.length > 0)

  function manejarCambio(e) {
    const { name, value } = e.target
    setFormulario((anterior) => ({ ...anterior, [name]: value }))
    if (enviado) setEnviado(false)
    if (errorFormulario) setErrorFormulario('')
  }

  function manejarEnvio(e) {
    e.preventDefault()

    const nombre = formulario.nombre.trim()
    const correo = formulario.correo.trim()
    const categoria = formulario.categoria.trim()
    const descripcion = formulario.descripcion.trim()

    if (!nombre || !correo || !categoria || !descripcion) {
      setErrorFormulario('Completa todos los campos sin dejar solo espacios en blanco.')
      return
    }

    setEnviado(true)
    setErrorFormulario('')
    setFormulario({
      nombre: '',
      correo: '',
      categoria: '',
      descripcion: '',
    })
  }

  return (
    <section id="soporte" className={styles.soporte} aria-labelledby="titulo-soporte">
      {/* Encabezado y búsqueda */}
      <div className={styles.cabecera}>
        <p className={styles.etiqueta}>Centro de ayuda</p>
        <h2 id="titulo-soporte" className={styles.titulo}>
          ¿En qué podemos ayudarte?
        </h2>
        <p className={styles.subtitulo}>
          Resuelve tus dudas sobre reproducción, pagos, dispositivos y suscripciones.
        </p>

        <div className={styles.buscador}>
          <IconSearch size={18} className={styles.iconoBuscar} aria-hidden="true" />
          <input
            type="search"
            id="buscar-faq"
            name="buscar"
            list="sugerencias-soporte"
            placeholder="Ej.: El video se queda cargando"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            aria-label="Buscar un tema o pregunta frecuente"
            autoComplete="off"
          />
          <datalist id="sugerencias-soporte">
            {sugerenciasBusqueda.map((texto) => (
              <option key={texto} value={texto} />
            ))}
          </datalist>
        </div>
      </div>

      {/* Categorías rápidas */}
      <div className={styles.bloque}>
        <h3 className={styles.subtituloSeccion}>Explora por categoría</h3>
        <div className={styles.gridCategorias}>
          {categoriasSoporte.map((cat) => {
            const Icono = iconosCategoria[cat.id] || IconHelp
            return (
              <a key={cat.id} href={`#${cat.id}`} className={styles.tarjetaCategoria}>
                <span className={styles.iconoCategoria} aria-hidden="true">
                  <Icono size={20} />
                </span>
                <div>
                  <h4 className={styles.tituloCategoria}>{cat.titulo}</h4>
                  <p className={styles.descCategoria}>{cat.descripcion}</p>
                </div>
              </a>
            )
          })}
        </div>
      </div>

      {/* Preguntas frecuentes */}
      <div className={styles.bloque}>
        <div className={styles.cabeceraFaq}>
          <h3 className={styles.subtituloSeccion}>Preguntas frecuentes</h3>
          <p className={styles.nota}>
            Haz clic en una pregunta para mostrar u ocultar su respuesta.
          </p>
        </div>

        {gruposFiltrados.length === 0 ? (
          <p className={styles.sinResultados}>
            No se encontraron preguntas para &ldquo;{busqueda}&rdquo;. Prueba con otro término.
          </p>
        ) : (
          <div className={styles.listaGrupos}>
            {gruposFiltrados.map((grupo) => (
              <div key={grupo.id} id={grupo.id} className={styles.grupoFaq}>
                <h4 className={styles.tituloGrupo}>{grupo.titulo}</h4>
                <div className={styles.acordeon}>
                  {grupo.preguntas.map((item) => (
                    <details key={item.pregunta} className={styles.detalle}>
                      <summary className={styles.resumen}>{item.pregunta}</summary>
                      <p className={styles.respuesta}>{item.respuesta}</p>
                    </details>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Contacto y Ayuda rápida */}
      <div className={styles.gridInferior}>
        <div id="contacto" className={styles.panel}>
          <h3 className={styles.subtituloSeccion}>¿Necesitas ayuda personalizada?</h3>
          <p className={styles.nota}>Completa tus datos para describir el problema.</p>

          <form className={styles.formulario} onSubmit={manejarEnvio}>
            <div className={styles.campo}>
              <label htmlFor="soporte-nombre">Nombre completo *</label>
              <input
                type="text"
                id="soporte-nombre"
                name="nombre"
                placeholder="Tu nombre"
                value={formulario.nombre}
                onChange={manejarCambio}
                required
              />
            </div>

            <div className={styles.campo}>
              <label htmlFor="soporte-correo">Correo electrónico *</label>
              <input
                type="email"
                id="soporte-correo"
                name="correo"
                placeholder="tucorreo@ejemplo.com"
                value={formulario.correo}
                onChange={manejarCambio}
                required
              />
            </div>

            <div className={styles.campo}>
              <label htmlFor="soporte-categoria">Categoría del problema *</label>
              <select
                id="soporte-categoria"
                name="categoria"
                value={formulario.categoria}
                onChange={manejarCambio}
                required
              >
                <option value="">Selecciona una opción</option>
                <option value="reproduccion">Problemas de reproducción</option>
                <option value="cuenta">Cuenta y Facturación</option>
                <option value="dispositivos">Dispositivos compatibles</option>
                <option value="planes">Planes y Suscripciones</option>
                <option value="otros">Otros</option>
              </select>
            </div>

            <div className={styles.campo}>
              <label htmlFor="soporte-descripcion">Descripción del problema *</label>
              <textarea
                id="soporte-descripcion"
                name="descripcion"
                rows={4}
                placeholder="Describe tu problema con el mayor detalle posible"
                value={formulario.descripcion}
                onChange={manejarCambio}
                required
              />
            </div>

            <button type="submit" className={styles.botonEnviar}>
              <IconSend size={16} aria-hidden="true" />
              Enviar consulta
            </button>

            {errorFormulario && (
              <p className={styles.error} role="alert">
                {errorFormulario}
              </p>
            )}

            {enviado && (
              <p className={styles.confirmacion} role="status">
                <IconCheck size={16} aria-hidden="true" />
                Consulta registrada localmente. ¡Gracias por contactarnos!
              </p>
            )}
          </form>
        </div>

        <aside id="asistente" className={styles.panel} aria-labelledby="titulo-asistente">
          <div className={styles.cabeceraAsistente}>
            <IconMessageCircle size={20} className={styles.iconoAsistente} aria-hidden="true" />
            <h3 id="titulo-asistente" className={styles.subtituloSeccion}>
              Ayuda rápida
            </h3>
          </div>
          <p className={styles.nota}>
            Selecciona una consulta para ver una orientación inmediata:
          </p>

          <div className={styles.acordeon}>
            {ayudaRapida.map((item) => (
              <details key={item.titulo} className={styles.detalle}>
                <summary className={styles.resumen}>{item.titulo}</summary>
                <div className={styles.respuesta}>
                  <p>{item.respuesta}</p>
                  <a href={item.enlaceHref} className={styles.enlaceRapido}>
                    {item.enlaceTexto}
                  </a>
                </div>
              </details>
            ))}
          </div>

          <p className={styles.notaPie}>
            Este asistente muestra respuestas predefinidas. No es un chat automático.
          </p>
        </aside>
      </div>
    </section>
  )
}
