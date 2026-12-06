export const sugerenciasBusqueda = [
  'El video se queda cargando',
  'No puedo iniciar sesión',
  '¿Cómo cancelo mi suscripción?',
  '¿Cómo actualizo mi método de pago?',
  '¿En cuántos dispositivos puedo ver a la vez?',
  '¿Puedo descargar videos?',
]

export const categoriasSoporte = [
  {
    id: 'reproduccion',
    titulo: 'Problemas de reproducción',
    descripcion: 'Buffering, calidad de video, errores de carga y audio.',
  },
  {
    id: 'cuenta',
    titulo: 'Cuenta y Facturación',
    descripcion: 'Acceso a la cuenta, cobros y métodos de pago.',
  },
  {
    id: 'dispositivos',
    titulo: 'Dispositivos compatibles',
    descripcion: 'Smart TV, celulares, navegadores y sesiones simultáneas.',
  },
  {
    id: 'planes',
    titulo: 'Planes y Suscripciones',
    descripcion: 'Cambios de plan, cancelaciones y contenido disponible.',
  },
]

export const preguntasFrecuentes = [
  {
    id: 'reproduccion',
    titulo: 'Problemas de reproducción',
    preguntas: [
      {
        pregunta: '¿Qué hago si el video se queda cargando?',
        respuesta:
          'Comprueba tu conexión a internet, reinicia el video y cierra otras aplicaciones que consuman ancho de banda. Si el problema continúa, prueba con otro navegador o dispositivo.',
      },
      {
        pregunta: '¿Por qué el video se ve borroso o con baja calidad?',
        respuesta:
          'La calidad puede ajustarse automáticamente según tu conexión. Verifica la velocidad de internet y revisa si el reproductor ofrece un selector de calidad.',
      },
      {
        pregunta: '¿Qué hago si el video no tiene sonido?',
        respuesta:
          'Revisa el volumen del reproductor y del dispositivo. Comprueba que la salida de audio sea correcta y prueba a reproducir otro contenido.',
      },
    ],
  },
  {
    id: 'cuenta',
    titulo: 'Cuenta y Facturación',
    preguntas: [
      {
        pregunta: 'No puedo iniciar sesión, ¿qué puedo hacer?',
        respuesta:
          'Verifica tu correo y contraseña. Si no recuerdas tu clave, utiliza la opción de recuperación de cuenta disponible en la pantalla de acceso.',
      },
      {
        pregunta: '¿Cómo actualizo mi método de pago?',
        respuesta:
          'Ingresa a Cuenta, luego a Facturación y selecciona Actualizar método de pago. Los nombres de los menús pueden variar según el dispositivo.',
      },
      {
        pregunta: '¿Dónde reviso mis pagos y facturas?',
        respuesta:
          'Consulta el historial de facturación en la configuración de tu cuenta, cuando esa función esté habilitada.',
      },
    ],
  },
  {
    id: 'dispositivos',
    titulo: 'Dispositivos compatibles',
    preguntas: [
      {
        pregunta: '¿En cuántos dispositivos puedo ver a la vez?',
        respuesta:
          'Depende de las condiciones de tu plan. Revisa los detalles de tu suscripción para conocer el número de reproducciones simultáneas permitido.',
      },
      {
        pregunta: '¿Puedo ver contenido desde un Smart TV?',
        respuesta:
          'Podrás hacerlo si el servicio dispone de una aplicación compatible o permite reproducir contenido desde el navegador del televisor.',
      },
    ],
  },
  {
    id: 'planes',
    titulo: 'Planes y Suscripciones',
    preguntas: [
      {
        pregunta: '¿Cómo cancelo mi suscripción?',
        respuesta:
          'Normalmente puedes hacerlo desde Cuenta > Suscripción > Cancelar. Si contrataste a través de un tercero, quizá debas gestionar la cancelación desde ese proveedor.',
      },
      {
        pregunta: '¿Puedo cambiar de plan?',
        respuesta:
          'Ve a la sección de suscripciones de tu cuenta para consultar y elegir los planes disponibles.',
      },
      {
        pregunta: '¿Puedo descargar videos para verlos sin internet?',
        respuesta:
          'La disponibilidad de descargas depende del plan, del tipo de contenido y de las funciones implementadas en la plataforma.',
      },
    ],
  },
]

export const ayudaRapida = [
  {
    titulo: 'Mi video no reproduce',
    respuesta: 'Revisa tu conexión, actualiza la página y consulta las soluciones de reproducción.',
    enlaceTexto: 'Ver soluciones de reproducción',
    enlaceHref: '#reproduccion',
  },
  {
    titulo: 'No puedo entrar a mi cuenta',
    respuesta: 'Comprueba tus credenciales y revisa las preguntas sobre cuenta y facturación.',
    enlaceTexto: 'Ver preguntas de cuenta',
    enlaceHref: '#cuenta',
  },
  {
    titulo: 'Quiero cancelar mi plan',
    respuesta: 'Consulta los pasos para gestionar o cancelar tu suscripción activa.',
    enlaceTexto: 'Ver preguntas sobre suscripciones',
    enlaceHref: '#planes',
  },
]
