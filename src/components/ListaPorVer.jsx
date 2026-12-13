import { useEffect, useState } from "react";
import {
  IconCheck,
  IconChevronDown,
  IconPencil,
  IconPlus,
  IconTrash,
} from "@tabler/icons-react";
import styles from "./ListaPorVer.module.css";

const CLAVE_STORAGE = "peruflix-lista-por-ver";

const listaInicialEjemplo = [
  {
    id: 1,
    titulo: "Dune: Parte Dos",
    tipo: "Película",
    nota: "Ver el fin de semana",
    vista: false,
  },
  {
    id: 2,
    titulo: "Dark",
    tipo: "Serie",
    nota: "Empezar desde la temporada 1",
    vista: false,
  },
];

function cargarListaGuardada() {
  try {
    const guardado = localStorage.getItem(CLAVE_STORAGE);
    if (!guardado) return listaInicialEjemplo;
    const datos = JSON.parse(guardado);
    return Array.isArray(datos) ? datos : listaInicialEjemplo;
  } catch {
    return listaInicialEjemplo;
  }
}

export function ListaPorVer({ tipoInicial = "Película" }) {
  const [lista, setLista] = useState(cargarListaGuardada);
  const [titulo, setTitulo] = useState("");
  const [tipo, setTipo] = useState(tipoInicial);
  const [nota, setNota] = useState("");
  const [editandoId, setEditandoId] = useState(null);
  const [filtroTipo, setFiltroTipo] = useState("Todas");
  const [error, setError] = useState("");

  // Guarda automáticamente cualquier cambio en localStorage
  useEffect(() => {
    localStorage.setItem(CLAVE_STORAGE, JSON.stringify(lista));
  }, [lista]);

  function limpiarFormulario() {
    setTitulo("");
    setTipo(tipoInicial);
    setNota("");
    setEditandoId(null);
    setError("");
  }

  // Crear o editar un título
  function manejarEnvio(e) {
    e.preventDefault();

    const tituloLimpio = titulo.trim();
    const notaLimpia = nota.trim();

    if (!tituloLimpio) {
      setError("Escribe el título de la película o serie.");
      return;
    }

    if (editandoId !== null) {
      // Editar título existente
      setLista((actual) =>
        actual.map((item) =>
          item.id === editandoId
            ? { ...item, titulo: tituloLimpio, tipo, nota: notaLimpia }
            : item
        )
      );
    } else {
      // Agregar nuevo título
      const nuevoItem = {
        id: Date.now(),
        titulo: tituloLimpio,
        tipo,
        nota: notaLimpia,
        vista: false,
      };
      setLista((actual) => [nuevoItem, ...actual]);
    }

    limpiarFormulario();
  }

  // Cargar datos de un título en el formulario para editarlo
  function empezarEdicion(item) {
    setEditandoId(item.id);
    setTitulo(item.titulo);
    setTipo(item.tipo);
    setNota(item.nota || "");
    setError("");
  }

  // Marcar o desmarcar como vista
  function alternarVista(id) {
    setLista((actual) =>
      actual.map((item) =>
        item.id === id ? { ...item, vista: !item.vista } : item
      )
    );
  }

  // Eliminar un título de la lista
  function eliminarItem(id) {
    setLista((actual) => actual.filter((item) => item.id !== id));
    if (editandoId === id) {
      limpiarFormulario();
    }
  }

  const listaFiltrada = lista.filter((item) => {
    if (filtroTipo === "Todas") return true;
    return item.tipo === filtroTipo;
  });

  const pendientes = lista.filter((item) => !item.vista).length;

  return (
    <section
      className={styles.seccion}
      id="lista-por-ver"
      aria-labelledby="titulo-lista-por-ver"
    >
      <div className={styles.encabezado}>
        <div>
          <p className={styles.etiqueta}>MI LISTA</p>
          <h2 id="titulo-lista-por-ver">Películas y series por ver</h2>
        </div>

        <p className={styles.resumen}>
          {lista.length} guardados · {pendientes} pendientes
        </p>
      </div>

      {/* Formulario para agregar o editar */}
      <form className={styles.formulario} onSubmit={manejarEnvio}>
        <input
          type="text"
          placeholder="Título (ej.: Interstellar, Breaking Bad...)"
          value={titulo}
          onChange={(e) => {
            setTitulo(e.target.value);
            if (error) setError("");
          }}
          aria-label="Título de la película o serie"
        />

        <div className={styles.selectWrapper}>
          <select
            value={tipo}
            onChange={(e) => setTipo(e.target.value)}
            aria-label="Tipo de contenido"
          >
            <option value="Película">Película</option>
            <option value="Serie">Serie</option>
          </select>
          <IconChevronDown
            size={18}
            className={styles.selectIcono}
            aria-hidden="true"
          />
        </div>

        <input
          type="text"
          placeholder="Nota opcional (ej.: Ver el viernes)"
          value={nota}
          onChange={(e) => setNota(e.target.value)}
          aria-label="Nota opcional"
        />

        <div className={styles.accionesForm}>
          <button type="submit" className={styles.botonPrincipal}>
            {editandoId !== null ? (
              <>
                <IconCheck size={16} aria-hidden="true" />
                Guardar cambios
              </>
            ) : (
              <>
                <IconPlus size={16} aria-hidden="true" />
                Agregar
              </>
            )}
          </button>

          {editandoId !== null && (
            <button
              type="button"
              className={styles.botonSecundario}
              onClick={limpiarFormulario}
            >
              Cancelar
            </button>
          )}
        </div>
      </form>

      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}

      {/* Filtros simples */}
      <div className={styles.filtros}>
        {["Todas", "Película", "Serie"].map((opcion) => (
          <button
            key={opcion}
            type="button"
            className={filtroTipo === opcion ? styles.filtroActivo : ""}
            onClick={() => setFiltroTipo(opcion)}
          >
            {opcion === "Todas"
              ? "Todas"
              : opcion === "Película"
                ? "Películas"
                : "Series"}
          </button>
        ))}
      </div>

      {/* Lista de elementos */}
      {listaFiltrada.length === 0 ? (
        <p className={styles.vacio}>
          No hay títulos en esta lista todavía. Agrega uno usando el formulario.
        </p>
      ) : (
        <ul className={styles.lista}>
          {listaFiltrada.map((item) => (
            <li
              key={item.id}
              className={`${styles.item} ${item.vista ? styles.itemVista : ""}`}
            >
              <div className={styles.info}>
                <span className={styles.badge}>{item.tipo}</span>
                <div className={styles.textos}>
                  <h3>{item.titulo}</h3>
                  {item.nota && <p>{item.nota}</p>}
                </div>
              </div>

              <div className={styles.accionesItem}>
                <button
                  type="button"
                  className={styles.botonEstado}
                  onClick={() => alternarVista(item.id)}
                >
                  <IconCheck size={15} aria-hidden="true" />
                  {item.vista ? "Vista" : "Marcar vista"}
                </button>

                <button
                  type="button"
                  className={styles.botonEditar}
                  onClick={() => empezarEdicion(item)}
                >
                  <IconPencil size={15} aria-hidden="true" />
                  Editar
                </button>

                <button
                  type="button"
                  className={styles.botonEliminar}
                  onClick={() => eliminarItem(item.id)}
                >
                  <IconTrash size={15} aria-hidden="true" />
                  Eliminar
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
