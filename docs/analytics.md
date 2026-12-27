# GA4 — configuración y verificación

Flujo web: G-V5KFB893QZ. No se instala GTM para no duplicar etiquetas.

- Medición básica con consentimiento expreso: no carga la etiqueta antes de aceptar; rechazar no impide acceder a contacto.
- Eventos: page_view (una vez por carga), whatsapp_click y phone_click (clics, no citas o llamadas efectivas).
- Sin URLs de contacto, contenido de mensajes, nombres, números, temas clínicos ni identificadores propios de pacientes en parámetros de eventos.
- Solo se conserva GCLID/GBRAID/WBRAID en la ubicación de página para atribución. No se envían parámetros arbitrarios.
- Google Signals y personalización publicitaria desactivados en el código. Mantener también desactivadas la medición mejorada, las conversiones mejoradas y las audiencias de remarketing en las cuentas. No utilizar datos de pacientes.
- Solo se mide en el dominio de producción (no previews ni localhost).

## Configuración en las cuentas

1. Confirmar que la medición mejorada está desactivada en el flujo.
2. En Analytics: Administrar > Vinculaciones con productos > Vinculaciones con Google Ads. Vincular la cuenta que gestiona la campaña, sin publicidad personalizada.
3. En Google Ads, habilitar el etiquetado automático.
4. En Google Analytics, marcar whatsapp_click y phone_click como eventos clave (no page_view); si aún no aparecen, pueden crearse como eventos clave con esos nombres exactos.
5. En Ads, crear conversiones desde Google Analytics con los dos eventos clave. Valorar una conversión por interacción publicitaria y evitar duplicar medición con otras etiquetas.
6. Comprobar con Tag Assistant y Tiempo real/DebugView con una prueba consentida, y confirmar que los eventos no llevan URL de WhatsApp ni datos sensibles. No asumir que un clic equivale a una consulta.

El responsable del sitio debe revisar su aviso de privacidad, finalidades y configuración de consentimiento conforme a los requisitos aplicables. Los eventos pueden no llegar si el visitante rechaza la medición, bloquea la etiqueta o tiene restricciones del navegador.
