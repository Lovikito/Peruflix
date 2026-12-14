import { IconCalendar, IconShieldCheck, IconX } from "@tabler/icons-react";
import { obtenerClasificacionesPermitidas } from "../utils/clasificacionEdad.js";
import styles from "./CalculadoraEdad.module.css";

function obtenerFechaHoy() {
  const hoy = new Date();
  const anio = hoy.getFullYear();
  const mes = String(hoy.getMonth() + 1).padStart(2, "0");
  const dia = String(hoy.getDate()).padStart(2, "0");
  return `${anio}-${mes}-${dia}`;
}

export function CalculadoraEdad({
  fechaNacimiento,
  edad,
  onCambiarFecha,
  cargandoFiltro = false,
  ocultos = 0,
}) {
  const fechaMaxima = obtenerFechaHoy();
  const permitidas = obtenerClasificacionesPermitidas(edad);
  const fechaInvalida = Boolean(fechaNacimiento) && edad === null;

  return (
    <div className={styles.panel} aria-label="Calculadora de edad y clasificaciones">
      <div className={styles.filaSuperior}>
        <div className={styles.encabezado}>
          <span className={styles.iconoTitulo} aria-hidden="true">
            <IconShieldCheck size={20} />
          </span>
          <div>
            <p className={styles.etiqueta}>CONTROL DE CLASIFICACIÓN</p>
            <h3>Calculadora de edad</h3>
          </div>
        </div>

        <div className={styles.controles}>
          <label className={styles.campoFecha}>
            <span>
              <IconCalendar size={15} aria-hidden="true" />
              Fecha de nacimiento
            </span>
            <input
              type="date"
              value={fechaNacimiento}
              max={fechaMaxima}
              onChange={(e) => onCambiarFecha(e.target.value)}
            />
          </label>

          {fechaNacimiento && (
            <button
              type="button"
              className={styles.botonLimpiar}
              onClick={() => onCambiarFecha("")}
            >
              <IconX size={15} aria-hidden="true" />
              Quitar filtro
            </button>
          )}
        </div>
      </div>

      {fechaInvalida && (
        <p className={styles.error} role="alert">
          Ingresa una fecha de nacimiento válida.
        </p>
      )}

      {edad !== null && (
        <div className={styles.resultado}>
          <div className={styles.resumenEdad}>
            <span className={styles.edadBadge}>
              {edad} {edad === 1 ? "año" : "años"}
            </span>
            <span className={styles.estadoEdad}>
              {edad < 18
                ? "Menor de edad: se ocultan títulos no aptos o sin clasificación."
                : "Mayor de edad: tienes acceso a todas las clasificaciones."}
            </span>
          </div>

          <div className={styles.clasificaciones}>
            <span className={styles.tituloClasificaciones}>
              Clasificaciones permitidas:
            </span>
            {permitidas.map((item) => (
              <span
                key={item.codigo}
                className={styles.chip}
                title={item.descripcion}
              >
                {item.codigo}
              </span>
            ))}
          </div>

          {cargandoFiltro && (
            <p className={styles.aviso}>
              Verificando clasificaciones por edad en OMDb...
            </p>
          )}

          {!cargandoFiltro && ocultos > 0 && (
            <p className={styles.aviso}>
              Se {ocultos === 1 ? "ocultó" : "ocultaron"} {ocultos}{" "}
              {ocultos === 1 ? "título" : "títulos"} por restricción de edad.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
