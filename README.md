# Peruflix — Plataforma de Streaming y Tienda Digital (SPA)

**Peruflix** es una aplicación web tipo **SPA (Single Page Application)** desarrollada con **React + Vite** para el curso de *Desarrollo de Entornos Web* (Segundo Ciclo — CIBERTEC). Permite explorar películas y series mediante la API pública de OMDb, gestionar una lista personal de contenidos por ver, filtrar títulos por clasificación de edad y consultar una tienda digital con precios multimoneda.

---

## Tecnologías utilizadas

- **React 19** y **React Router**
- **Vite** (entorno de desarrollo y compilación)
- **JavaScript (ES6+)**, **HTML5** y **CSS3** (CSS Modules y variables globales para tema claro/oscuro)
- **@tabler/icons-react** (íconos)
- **OMDb API** (búsqueda y detalles de películas y series)

---

## Funcionalidades implementadas

### Nivel Básico
- **Carrusel destacado** de películas y series en la vista de Inicio.
- **Modo claro y oscuro** con preferencia guardada en `localStorage`.
- **Reloj digital** con hora local y controles de pausa/reanudación.
- **Calculadora de edad** en Películas y Series para consultar clasificaciones permitidas y ocultar automáticamente títulos no aptos o sin clasificación para menores de 18 años.
- **Conversor de monedas** en la Tienda (soles `PEN`, dólares `USD` y euros `EUR`).
- **Formulario de contacto para soporte** con validación de campos y búsqueda de preguntas frecuentes.

### Nivel Intermedio
- **Cuenta regresiva** en tiempo real para próximos estrenos.
- **Lista de películas y series por ver (CRUD)** para agregar, editar, marcar como vista, filtrar y eliminar títulos, con persistencia en `localStorage`.
- **Buscador de productos en la Tienda** con filtros combinados por nombre y categoría.

### Nivel Avanzado
- **Buscador de películas y series por título** conectado a la API REST de OMDb (`fetch` y `async/await`).
- **Catálogo con tarjetas, pósteres y paginación** (`Anterior` / `Siguiente`), descartando resultados sin póster o con imágenes rotas, y vista de detalles completos por `imdbID`.

---

## Estructura del proyecto

```text
mi-primer-proyecto/
├── public/                     # Archivos estáticos públicos
├── src/
│   ├── assets/                 # Pósteres locales de respaldo
│   ├── components/             # Componentes reutilizables
│   │   ├── BannerPromocional.jsx
│   │   ├── CalculadoraEdad.jsx
│   │   ├── Carrusel.jsx
│   │   ├── ColeccionTitulos.jsx
│   │   ├── ContinuarViendo.jsx
│   │   ├── CuentaRegresiva.jsx
│   │   ├── Footer.jsx
│   │   ├── Header.jsx
│   │   ├── ListaPorVer.jsx
│   │   ├── Reloj.jsx
│   │   └── TarjetaPelicula.jsx
│   ├── data/                   # Datos locales (navegación, estrenos, soporte, tendencias)
│   ├── pages/                  # Vistas de la SPA
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Peliculas.jsx
│   │   ├── Series.jsx
│   │   ├── Shop.jsx
│   │   └── Soporte.jsx
│   ├── services/
│   │   └── omdbApi.js          # Conexión a la API de OMDb (búsqueda, detalle y clasificaciones)
│   ├── utils/
│   │   └── clasificacionEdad.js # Cálculo de edad y validación de clasificaciones
│   ├── App.jsx                 # Enrutamiento SPA y tema global claro/oscuro
│   ├── index.css               # Variables CSS y estilos base
│   └── main.jsx                # Punto de entrada de React
├── .env.example                # Plantilla de variable de entorno para OMDb
├── package.json                # Dependencias y scripts
└── README.md
```

---

## Instalación y ejecución local

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/Lovikito/Peruflix.git
   cd Peruflix
   ```

2. **Instalar dependencias:**
   ```bash
   pnpm install
   ```

3. **Configurar la API Key de OMDb:**
   - Solicita una clave gratuita en [https://www.omdbapi.com/apikey.aspx](https://www.omdbapi.com/apikey.aspx) y actívala desde tu correo.
   - Crea un archivo `.env` en la raíz del proyecto (puedes guiarte de `.env.example`) con el siguiente contenido:
     ```env
     VITE_OMDB_API_KEY=tu_api_key_aqui
     ```

4. **Iniciar el servidor de desarrollo:**
   ```bash
   pnpm run dev
   ```

### Otros scripts útiles
- `pnpm run build` — genera la compilación de producción en `dist/`.
- `pnpm run preview` — previsualiza la compilación generada.
- `pnpm run lint` — verifica el código con ESLint.

---

## Equipo de desarrollo

**Coordinador:**
- Luis Sandro Hernandez Guevara — `I202615706`

**Integrantes:**
- Angel Ruben Rueda Gallardo — `I202612636`
- Pier Alexander Torrez Medina — `I202611858`
- Gianfreet Amir Morales Garcia — `I202606081`
- Marjorieth Paola Aguilar Gutierrez — `I202615687`
- Luis Enrique Quijandria Muñante — `I202313163`
