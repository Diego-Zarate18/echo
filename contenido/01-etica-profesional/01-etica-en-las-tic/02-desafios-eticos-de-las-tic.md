---
titulo: Desafíos éticos de las TIC
resumen: Privacidad, sesgo, brecha digital, diseño adictivo y desinformación, vistos desde quien construye la tecnología.
publicado: true
---

## Privacidad y uso de datos

Casi todo lo que hacemos en línea deja datos: qué buscamos, dónde estamos, con quién hablamos. Muchas empresas viven de recolectarlos y venderlos, a veces sin que la persona lo sepa ni lo haya permitido.

Para quien desarrolla, el reto está en las decisiones pequeñas:

- ¿Este formulario necesita la fecha de nacimiento, o solo la pido «por si acaso»?
- ¿Guardo la ubicación siempre, o solo cuando la función la usa?
- ¿Explico con claridad para qué uso cada dato?

El Código de ACM pide **recabar lo mínimo necesario** y usar los datos solo para fines legítimos (principio 1.6). En México, además, es una obligación legal que verás en el módulo «Privacidad y datos personales».

## Sesgo y discriminación automatizada

Un **sesgo algorítmico** ocurre cuando un sistema da resultados inclinados a favor o en contra de ciertos grupos de personas. Casi nunca es intencional: suele venir de los datos con que se entrenó o se probó el sistema.

Un caso conocido: el estudio *Gender Shades* (MIT, 2018) encontró que sistemas comerciales de análisis facial fallaban menos del 1 % de las veces con hombres de piel clara, pero hasta un 34 % con mujeres de piel oscura. Los datos de entrenamiento casi no tenían rostros de mujeres de piel oscura.

Cuando un sistema así decide quién recibe un crédito, una entrevista de trabajo o una revisión policial, el sesgo se vuelve **discriminación**. El Código de ACM pide ser justo y **actuar para no discriminar** (principio 1.4), y evaluar a fondo los riesgos de un sistema antes de desplegarlo (principio 2.5).

## Brecha digital y accesibilidad

La **brecha digital** es la desigualdad entre quienes tienen acceso a internet, equipos y formación digital, y quienes no. Un sistema que solo funciona con buena conexión o con el teléfono más reciente deja fuera a muchas personas.

Lo mismo pasa con la **accesibilidad**: una página que no se puede usar con teclado o con lector de pantalla excluye a personas con discapacidad visual o motriz. Las pautas **WCAG** del W3C dicen cómo evitarlo.

El Código de ACM es directo: no diseñar para la inclusión y la accesibilidad **puede ser una discriminación injusta** (principio 1.4). Echo, por ejemplo, se diseñó para cumplir WCAG 2.2 nivel AA.

## Diseño adictivo, desinformación y medio ambiente

Otros tres retos aparecen cada vez más en el trabajo diario:

- **Diseño adictivo.** Hay aplicaciones optimizadas para capturar la atención con rachas, notificaciones constantes o el desplazamiento infinito. Pueden afectar el bienestar y la concentración, sobre todo de los adolescentes. Por eso Echo no tiene rachas, vidas ni puntos.
- **Desinformación.** Los sistemas de recomendación pueden amplificar noticias falsas, y las herramientas de IA permiten crear audios y videos falsos (*deepfakes*) muy creíbles.
- **Impacto ambiental.** Los centros de datos consumen mucha energía, y los equipos que desechamos se vuelven basura electrónica. Un código eficiente y un hardware que dura más también son decisiones éticas.

En todos los casos la pregunta es la misma: **¿a quién beneficia y a quién puede dañar lo que estoy construyendo?** El Código de ACM pide que el bien público sea la preocupación central de todo trabajo profesional (principio 3.1).
