// Utilidades sencillas para calcular edad y validar clasificaciones de películas/series

export const CLAVE_FECHA_NACIMIENTO = "peruflix-fecha-nacimiento";

// Edad mínima recomendada según códigos oficiales de OMDb (MPAA y TV Parental Guidelines)
const EDAD_MINIMA = {
  G: 0,
  "TV-Y": 0,
  "TV-G": 0,
  APPROVED: 0,
  PASSED: 0,
  PG: 7,
  "TV-Y7": 7,
  "TV-Y7-FV": 7,
  "TV-PG": 10,
  "PG-13": 13,
  "TV-14": 14,
  R: 17,
  "NC-17": 18,
  "TV-MA": 18,
  X: 18,
};

// Lista de clasificaciones para mostrar en la calculadora
const TODAS_LAS_CLASIFICACIONES = [
  { codigo: "G / TV-G", descripcion: "Todo público", edadMinima: 0 },
  { codigo: "PG / TV-Y7", descripcion: "Desde 7 años", edadMinima: 7 },
  { codigo: "TV-PG", descripcion: "Desde 10 años", edadMinima: 10 },
  { codigo: "PG-13", descripcion: "Desde 13 años", edadMinima: 13 },
  { codigo: "TV-14", descripcion: "Desde 14 años", edadMinima: 14 },
  { codigo: "R", descripcion: "Desde 17 años", edadMinima: 17 },
  { codigo: "NC-17 / TV-MA", descripcion: "Solo mayores de 18", edadMinima: 18 },
];

// Calcula la edad exacta en años a partir de una fecha "YYYY-MM-DD"
export function calcularEdad(fechaTexto) {
  if (!fechaTexto) return null;

  const partes = fechaTexto.split("-").map(Number);
  if (partes.length !== 3 || partes.some(Number.isNaN)) return null;

  const [anio, mes, dia] = partes;
  const hoy = new Date();

  let edad = hoy.getFullYear() - anio;
  const mesActual = hoy.getMonth() + 1;
  const diaActual = hoy.getDate();

  // Si todavía no ha llegado su cumpleaños este año, restamos 1
  if (mesActual < mes || (mesActual === mes && diaActual < dia)) {
    edad -= 1;
  }

  if (edad < 0 || edad > 120) return null;
  return edad;
}

// Devuelve la edad mínima de una clasificación.
// Si viene sin clasificación ("N/A", "Not Rated", etc.), exige 18 años para proteger a menores.
export function obtenerEdadMinima(clasificacion) {
  if (!clasificacion) return 18;
  const codigo = clasificacion.trim().toUpperCase();
  if (codigo in EDAD_MINIMA) {
    return EDAD_MINIMA[codigo];
  }
  return 18;
}

// Indica si una persona con cierta edad puede ver un título según su clasificación
export function puedeVerTitulo(edad, clasificacion) {
  if (edad === null) return true;
  return edad >= obtenerEdadMinima(clasificacion);
}

// Devuelve las clasificaciones permitidas para la edad calculada
export function obtenerClasificacionesPermitidas(edad) {
  if (edad === null) return [];
  return TODAS_LAS_CLASIFICACIONES.filter((item) => edad >= item.edadMinima);
}
