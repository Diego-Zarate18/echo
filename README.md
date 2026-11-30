# Echo

Plataforma web para aprender ética, principios, leyes y normas del desarrollo de software, con una ruta lineal de módulos, cursos y lecciones.

![Next.js 16](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React 19](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)
![NestJS 11](https://img.shields.io/badge/NestJS-11-E0234E?logo=nestjs&logoColor=white)
![PostgreSQL 18](https://img.shields.io/badge/PostgreSQL-18-4169E1?logo=postgresql&logoColor=white)
![Prisma 7.10.1](https://img.shields.io/badge/Prisma-7.10.1-2D3748?logo=prisma&logoColor=white)
![WCAG 2.2 AA](https://img.shields.io/badge/WCAG-2.2%20AA-3D2213)
![Argon2id](https://img.shields.io/badge/Contraseñas-Argon2id-6B4A36)

<p align="center">
  <img src="docs/capturas/banner.png" alt="Página de inicio de Echo: el texto «Lo que construyes, regresa», la mascota Moris y un ejemplo de ruta del módulo 1." width="860">
</p>

<table>
  <tr>
    <td width="50%"><img src="docs/capturas/modulos.png" alt="Pantalla Módulos: avance general, botón para continuar la lección y tarjetas de los cinco módulos, los últimos bloqueados."></td>
    <td width="50%"><img src="docs/capturas/leccion.png" alt="Lección Derechos ARCO: índice de secciones a la izquierda y la sección Cancelación con una imagen y un recuadro informativo."></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/capturas/actividad.png" alt="Actividad con retroalimentación: respuestas correctas e incorrectas marcadas con texto, ícono y color, y una explicación debajo de cada pregunta."></td>
    <td width="50%"><img src="docs/capturas/examen.png" alt="Examen en resolución: pregunta de relación de columnas resuelta con listas desplegables, sin arrastrar, y sin cronómetro."></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/capturas/resultado.png" alt="Resultado de un examen aprobado con 90 %, con la insignia nueva del módulo 2."></td>
    <td width="50%"><img src="docs/capturas/progreso.png" alt="Pantalla Mi progreso: avance general del 29 %, avance por módulo y curso, e insignias."></td>
  </tr>
</table>

<p align="center">
  <img src="docs/capturas/movil.png" alt="Lección Derechos ARCO en un teléfono, con barra de navegación inferior." width="260"><br>
  <sub>Capturas del diseño en Figma, con contenido de ejemplo. Echo tiene diseño para escritorio y para móvil.</sub>
</p>

---

## ¿Qué es Echo?

Echo es una plataforma educativa para estudiantes de TI y carreras afines que no necesitan conocimientos previos de ética ni de legislación. «Echo» viene del griego *ēchṓ*, el sonido que regresa: toda decisión en tecnología tiene consecuencias que alcanzan a otras personas, y aquí se aprende a anticiparlas.

Cada tema se explica con lenguaje claro y ejemplos cotidianos, y se apoya en tres fundamentos: el **Código de Ética de la ACM**, la **LFPDPPP** (protección de datos personales) y la **LFDA** (derechos de autor, incluidos los programas de cómputo).

Es un proyecto de la materia Ética y Legislación en TI de la Universidad Politécnica de Chiapas. La versión 1.0 es un **piloto académico** que se prueba con un grupo reducido de estudiantes hasta diciembre de 2026. Después, la plataforma se cierra y sus datos se anonimizan o se eliminan.

## Qué ofrece

- **Una ruta, no un catálogo.** Módulos que agrupan cursos, cursos que agrupan lecciones y, al final de cada curso, un examen. Cada paso se desbloquea al completar el anterior, y el servidor lo valida.
- **Lecciones breves** en español, con secciones que se pueden retomar donde se quedó la lectura. El avance se guarda solo.
- **Actividades y casos prácticos.** En los casos hay decisiones con fundamento: cada una se califica como óptima, aceptable o riesgosa y cita la ley o el principio que la respalda.
- **Examen por curso, sin cronómetro.** Las respuestas se guardan al elegirlas; si se pierde la conexión, se retoma donde se quedó.
- **Insignias por módulo** y pantallas de **progreso** y **resultados** con el detalle de cada intento.
- **Cuentas** con correo y contraseña o con Google, verificación de correo, recuperación de contraseña, cambio de correo y eliminación de la cuenta.

### Lo que Echo no hace

Echo no usa rachas, puntos ni vidas: ninguna mecánica empuja a volver. Solo pide los datos necesarios (nombre y correo), el historial de cada persona es suyo y puede eliminar su cuenta cuando quiera (al eliminarla, se anonimiza). No guarda datos de salud ni de discapacidad en tablas, registros ni analítica.

## Cómo funciona

```mermaid
flowchart LR
    L["Lecciones<br/>lectura, actividad y caso práctico"] --> E["Examen del curso"]
    E -->|Aprobado| S["Siguiente curso"]
    E -->|No aprobado| R["Repasar y reintentar"]
    R --> E
    S --> I["Insignia del módulo<br/>al completar sus cursos"]
```

El contenido actual cubre tres módulos, con dos cursos y cuatro lecciones cada uno:

| Módulo | Tema |
| --- | --- |
| 1. Responsabilidad profesional | Ética, moral y principios; desafíos éticos de las TIC; Código de Ética de la ACM; cómo resolver un dilema ético |
| 2. Privacidad y datos personales | LFPDPPP, aviso de privacidad y consentimiento, derechos ARCO, privacidad desde el diseño |
| 3. Propiedad intelectual y software | El software como obra, derechos morales y patrimoniales, licencias y código abierto, propiedad industrial |

Los módulos 4 («Seguridad y ética de los datos») y 5 («Tecnología, sociedad y accesibilidad») se anuncian como «Próximamente».

## Arquitectura

```mermaid
flowchart LR
    N["Navegador"] --> F["Frontend<br/>Next.js 16"]
    F -->|"/api/* por la red privada"| B["Backend<br/>NestJS 11"]
    B --> P[("PostgreSQL 18")]
    B --> R["Resend<br/>correo"]
    B --> G["Google<br/>inicio de sesión"]
    C["Cron diario"] --> P
```

Echo corre en Railway como tres servicios (PostgreSQL, backend y frontend) más un Cron diario. El navegador solo habla con el frontend, que reescribe `/api/*` hacia el backend por la red privada; **el frontend nunca se conecta a la base de datos**.

| Carpeta | Contenido |
| --- | --- |
| `frontend/` | Aplicación Next.js (React y TypeScript), API simulada en `simulador/` y pruebas de Playwright en `pruebas/` |
| `backend/` | API NestJS, esquema y migraciones de Prisma, scripts SQL (roles, auditoría, pruebas) y semilla de desarrollo |
| `contenido/` | Módulos, cursos y lecciones en Markdown y YAML, y las versiones de los documentos legales |
| `docs/` | Contrato OpenAPI, diagrama entidad-relación, documentos del backend y del frontend, y textos legales |
| `CLAUDE.md` | Reglas del proyecto, comandos y estilo de trabajo |

La base tiene 22 tablas y la API expone 39 operaciones, descritas en [`docs/api/openapi.yaml`](docs/api/openapi.yaml). El diagrama entidad-relación está en [`docs/echo_db.png`](docs/echo_db.png).

## Decisiones técnicas

| Decisión | Por qué |
| --- | --- |
| La calificación y la regla de desbloqueo viven en PostgreSQL (`fn_enviar_intento`, `fn_estado_desbloqueo`) | Hay una sola fuente de verdad: el backend la consulta y no la repite, y el cliente nunca recibe la respuesta correcta antes de enviar |
| Eliminar una cuenta es anonimizarla (`fn_anonimizar_usuario`) | El historial de aprendizaje no se borra |
| El contenido que ya tiene respuestas no se edita: se retira con `activa = false` | Los resultados pasados siguen siendo coherentes |
| La hora la pone el servidor de base de datos, en UTC, y se muestra en America/Mexico_City | Evita fechas corridas entre el servidor y el navegador |
| Listas cerradas como `TEXT` con `CHECK`, no como `ENUM` | Cambiarlas es una migración simple y reversible |
| Seis roles de base de datos con el mínimo privilegio, y una auditoría (`auditoria_bd`) que solo crece | Todo lo que hacen los roles de administración queda registrado |
| Prisma fijado en la versión exacta 7.10.1, sin `^` ni `~` | Un cambio de versión mayor solo entra con aprobación |
| Contrato OpenAPI como fuente de verdad de la API, con tipos generados para el frontend | Frontend, API simulada y backend no se desalinean |
| Todo cambio de esquema es una migración versionada | Nada se cambia a mano en producción |

## Seguridad y privacidad

**Qué cuida Echo:**

- Las contraseñas se guardan solo como **Argon2id**; los códigos de sesión y de enlaces, solo como **SHA-256**. Ninguno aparece en respuestas ni en registros.
- La sesión va en una cookie `__Host-` y las rutas protegidas se validan en el servidor. Las mutaciones exigen el encabezado `Origin` del frontend (protección contra CSRF).
- El inicio de sesión, el registro, el reenvío, la recuperación de contraseña y el cambio de correo tienen límite de intentos por IP.
- El avance lineal se valida en el servidor, no solo ocultando botones. Toda consulta de desempeño filtra por la persona de la sesión, nunca por un identificador que mande el cliente.
- Los correos se normalizan (sin espacios y en minúsculas) antes de buscarlos o guardarlos, y las cuentas de Google se identifican por su identificador `sub`.
- Ningún respaldo entra al repositorio, y desarrollo usa solo una semilla con datos inventados.

**Límites conocidos:**

- El backend no versiona pruebas automáticas. Se verifica con `build`, `lint`, las pruebas SQL y una colección de Postman que vive fuera del repositorio.
- El respaldo manual lo hace una persona designada del equipo; Railway guarda además sus respaldos automáticos durante 6 días.
- Sin claves de Resend, en desarrollo no se envía correo; y sin un dominio verificado, el correo de producción solo llega a la cuenta de Resend.
- Las cifras de dimensionamiento del despliegue son estimaciones sobre un supuesto de 100 estudiantes, no mediciones.
- Es un piloto con duración limitada y un plan de hospedaje de bajo costo (Railway Hobby).

## Accesibilidad

Todas las pantallas se diseñan para **WCAG 2.2 nivel AA**: navegación con teclado, compatibilidad con lector de pantalla, texto alternativo en cada imagen y estados que no dependen solo del color. Las preguntas de relación de columnas se resuelven con listas desplegables, sin arrastrar. Las pruebas de extremo a extremo incluyen revisiones con axe en escritorio y móvil.

## Desarrollo local

Requisitos: **Node 22 LTS**. Para el backend real, además, **PostgreSQL 18** con `psql` y `pg_dump` de la versión 18.

### Opción A: frontend con la API simulada

La API simulada cumple el contrato `docs/api/openapi.yaml` y trae datos de ejemplo. No necesita base de datos.

```bash
cd frontend
npm install
cp .env.example .env.local     # API_URL_INTERNA=http://localhost:4000
npm run simulador              # terminal 1: API simulada en http://localhost:4000
npm run dev                    # terminal 2: app en http://localhost:3000
```

### Opción B: frontend con el backend real

```bash
cd backend
npm install
cp .env.example .env           # una URL de conexión por rol; las contraseñas nunca se versionan
npm run prisma:generar         # genera el cliente de Prisma (no se versiona)
npm run bd:reiniciar           # crea la base local, aplica migraciones y carga la semilla
npm run start:dev              # API en http://localhost:4000
```

La primera vez, `backend/prisma/sql/roles.sql` crea con el superusuario de PostgreSQL los seis roles de la base; las contraseñas se pasan como variables de `psql` y viven solo en `.env`. Después, levanta el frontend como en la opción A.

La semilla y la API simulada comparten las mismas cuentas ficticias: `alumno@example.com`, `otra.alumna@example.com` y `pendiente@example.com` (sin verificar), todas con la contraseña `Ejemplo2026`.

> Usa siempre el Prisma instalado en el proyecto (`npm run prisma:...`). No ejecutes `npx prisma@latest`: descargaría una versión que el proyecto no admite.

## Pruebas

```bash
# Frontend (desde frontend/)
npm run lint
npm run tipos            # tipos de rutas, de la API y tsc
npm run build
npm run prueba:e2e       # Playwright y axe, en escritorio y móvil

# Backend (desde backend/)
npm run build
npm run lint
npm run prisma:validar
psql -U postgres -d echo -v ON_ERROR_STOP=1 -f prisma/sql/pruebas/logica_intentos.sql
```

Las pruebas SQL (`logica_intentos`, `ciclo_de_vida_datos`, `vistas` y `auditoria`) corren dentro de una transacción que se deshace y se repiten después de cualquier cambio en la base.

## Contenido y despliegue

El contenido real vive en `contenido/` y se carga con el rol `echo_contenido`, nunca con el superusuario:

```bash
cd backend
npm run contenido:revisar   # muestra los cambios sin escribir nada
npm run contenido:cargar -- --motivo "descripción del cambio"
```

En producción solo se aplican migraciones con `npm run prisma:desplegar`. El formato del contenido está en [`docs/backend/contenido.md`](docs/backend/contenido.md), y el respaldo y la restauración, en [`docs/backend/respaldos.md`](docs/backend/respaldos.md).

## Documentación

| Documento | Qué contiene |
| --- | --- |
| [`docs/api/openapi.yaml`](docs/api/openapi.yaml) | Contrato de la API |
| [`docs/echo_db.drawio`](docs/echo_db.drawio) | Diagrama entidad-relación oficial |
| [`docs/backend/contenido.md`](docs/backend/contenido.md) | Formato y carga del contenido |
| [`docs/backend/respaldos.md`](docs/backend/respaldos.md) | Respaldo cifrado y restauración |
| [`docs/frontend/arquitectura.md`](docs/frontend/arquitectura.md) | Arquitectura del frontend |
| [`docs/frontend/guia-de-relevo.md`](docs/frontend/guia-de-relevo.md) | Guía para continuar el trabajo del frontend |
| [`docs/legal/`](docs/legal/) | Aviso de privacidad y términos y condiciones |

## Cómo se construyó

El código de Echo lo escribió **Claude**, un asistente de inteligencia artificial de Anthropic, siguiendo las reglas del proyecto (`CLAUDE.md`), y cada cambio lo revisó una persona del equipo. Las decisiones de producto, el diseño en Figma, la revisión del código, las pruebas y la puesta en producción son del equipo.

## Estado del proyecto

Versión 1.0, en piloto académico hasta diciembre de 2026. Los módulos 1 a 3 están disponibles y los módulos 4 y 5 están anunciados como «Próximamente».

## Equipo

Estudiantes de Ingeniería en Tecnologías de la Información e Innovación Digital de la Universidad Politécnica de Chiapas.

| Persona | Área |
| --- | --- |
| Ángel Eduardo Moreno Moreno | Frontend y accesibilidad |
| Brian Luis Ruiz Pérez | Coordinación, base de datos y diseño |
| Diego Alberto Zárate Vázquez | Backend |

Docente de Ética y Legislación en TI: José Pablo Vázquez Cruz.

## Créditos

Diseño de la interfaz en Figma. Hospedaje en Railway y correo con Resend. El contenido se apoya en el Código de Ética y Conducta Profesional de la ACM, la Ley Federal de Protección de Datos Personales en Posesión de los Particulares y la Ley Federal del Derecho de Autor.

## Licencia

El código se publica bajo la licencia **MIT** (ver [`LICENSE`](LICENSE)). El contenido educativo de la carpeta `contenido/` se publica bajo **CC BY-NC-SA 4.0**. Los logotipos de la Universidad Politécnica de Chiapas y del equipo no están cubiertos por estas licencias.
