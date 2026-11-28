---
titulo: Privacidad desde el diseño
resumen: Cómo construir sistemas que protejan los datos desde el inicio, qué hacer ante una vulneración y qué riesgos traen la inteligencia artificial y las decisiones automatizadas.
publicado: true
---

## Proteger desde el inicio

La **privacidad desde el diseño** es la idea de que la protección de datos se construye desde la primera línea del proyecto, no se agrega al final. La propuso Ann Cavoukian, comisionada de información y privacidad de Ontario, Canadá, y hoy es una práctica común en la ingeniería de software.

En la práctica significa aplicar los principios de la LFPDPPP como requisitos técnicos:

| Principio | Cómo se traduce en el diseño |
|---|---|
| Proporcionalidad | Cada campo del formulario tiene una finalidad. Si no la tiene, no se pide. |
| Finalidad | Los datos de un módulo no se reutilizan en otro sin revisar el aviso. |
| Calidad | El usuario puede revisar y corregir sus propios datos. |
| Responsabilidad | Se documenta qué datos se guardan, dónde y quién tiene acceso. |

Otras prácticas útiles:

- **Privacidad por defecto:** la opción más protectora es la que viene activada. Compartir más es una decisión del usuario.
- **Seudonimización:** separar los datos que identifican a la persona del resto, para que un análisis o una prueba no necesite saber quién es quién.
- **Plazos de conservación:** definir cuándo se borra cada dato y automatizarlo.

## Medidas de seguridad

El artículo 18 obliga al responsable a establecer y mantener **medidas de seguridad administrativas, técnicas y físicas** que protejan los datos contra daño, pérdida, alteración, destrucción o uso no autorizado. Algunos ejemplos:

- **Administrativas:** políticas de acceso, capacitación del personal, acuerdos de confidencialidad.
- **Técnicas:** cifrado, contraseñas guardadas con funciones de *hash* seguras, control de permisos por rol, registros de auditoría.
- **Físicas:** acceso controlado a servidores y equipos.

Además, quienes intervienen en el tratamiento deben **guardar confidencialidad** aun después de terminar su relación con el responsable (artículo 20).

## Qué hacer ante una vulneración

![Moris, la semilla de Echo, con cara de sorpresa.](/marca/moris-sorprendido.png "Una vulneración se informa de inmediato, no se esconde.")

Una **vulneración de seguridad** es cualquier pérdida, robo, acceso o uso no autorizado de los datos. Si afecta de forma significativa los derechos de las personas, el artículo 19 obliga al responsable a **informarles de forma inmediata**, para que puedan protegerse; por ejemplo, cambiando sus contraseñas.

Ocultar una vulneración no la hace desaparecer: aumenta el daño y quita a las personas la oportunidad de defenderse. El Código de ACM coincide: su principio 2.9 pide avisar pronto a los afectados.

## Inteligencia artificial y datos personales

Los sistemas de inteligencia artificial se entrenan con grandes cantidades de datos, muchas veces personales. Eso trae tres riesgos:

1. **Finalidad:** usar datos recabados para un servicio con el fin de entrenar un modelo es una finalidad distinta, y requiere informarlo y, en su caso, un nuevo consentimiento.
2. **Sesgo:** un modelo aprende los sesgos de sus datos. Como viste en el módulo de ética, el estudio *Gender Shades* (2018) encontró que sistemas comerciales de análisis facial fallaban mucho más con mujeres de piel oscura que con hombres de piel clara.
3. **Decisiones automatizadas:** cuando un algoritmo decide sin intervención humana sobre algo que afecta a una persona, como un crédito o un empleo, la ley le da derecho a oponerse (artículo 26).

Por eso, al construir un sistema con IA conviene que una persona pueda **revisar las decisiones importantes**, que se pruebe el modelo con grupos diversos y que se explique a los usuarios cuándo una decisión fue automatizada.

## Fuentes

- Ley Federal de Protección de Datos Personales en Posesión de los Particulares (DOF 20-03-2025), artículos 18, 19, 20 y 26. <https://www.diputados.gob.mx/LeyesBiblio/pdf/LFPDPPP.pdf>
- Cavoukian, A. (2009). *Privacy by Design: The 7 Foundational Principles*. Information and Privacy Commissioner of Ontario.
- Buolamwini, J. y Gebru, T. (2018). *Gender Shades: Intersectional Accuracy Disparities in Commercial Gender Classification*. Proceedings of Machine Learning Research, 81. <https://proceedings.mlr.press/v81/buolamwini18a.html>
- ACM Code of Ethics and Professional Conduct (2018), principio 2.9. <https://www.acm.org/code-of-ethics>
