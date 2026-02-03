1. Gestión del Feedback del Sistema
Para cumplir con el principio de visibilidad del estado del sistema, se implementaron micro-interacciones que eliminan la incertidumbre del usuario:

Estado de Confirmación: Al hacer clic, el sistema no guarda automáticamente; primero ofrece un marcador temporal y un popup de confirmación. Esto previene errores y da control al usuario.

Estado de Carga (Latencia): Se diseñó un Spinner de carga y se cambió el texto del botón a "Guardando..." durante la ejecución del fetch. Esto indica que el mapa está "pensando" y evita clics repetidos.

Estado de Éxito: Una vez que Flask retorna una respuesta exitosa, el spinner desaparece, el marcador se fija y se añade el elemento a la lista lateral con su identificador único (#1, #2, etc.).

2. Prevención de Errores e Input Modes
Cancelación Intencional: Si el usuario cierra el popup sin confirmar, el marcador temporal se elimina automáticamente del mapa, limpiando la interfaz.

Optimización de Datos: En lugar de formularios complejos, el sistema captura las coordenadas directamente del clic, facilitando la entrada de datos en dispositivos móviles donde el teclado puede ser estorboso.

3. Manejo de Errores de UI
Se implementó un bloque .catch() en la promesa de fetch para detectar fallos de red o errores del servidor.

En caso de error, el spinner se oculta y se lanza una alerta al usuario para que reintente, asegurando que la interfaz no se quede bloqueada en un estado de carga infinito.

4. Registro de Prompts (Refinamiento de Micro-interacciones)
Prompt Maestro: "Escribe un script en JS para Leaflet que al hacer clic: 1. Ponga un marcador temporal. 2. Abra un popup de confirmación. 3. Envíe lat/lng a Flask con fetch. Muestra un spinner de 'Guardando...' y asegúrate de que si el internet es lento, el usuario sepa que la acción está en proceso."

💡 Nota para tu entrega:
Ya tienes los tres archivos de diseño:

DESIGN_LOG_1.md: Landing y Heurísticas.

DESIGN_LOG_2.md: Arquitectura y Ley de Fitts.

DESIGN_LOG_3.md: Feedback y Micro-interacciones.
