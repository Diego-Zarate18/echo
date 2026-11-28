---
titulo: Derechos ARCO
resumen: Los cuatro derechos que tiene toda persona sobre sus datos, cómo se piden y en qué plazos debe responder el responsable.
publicado: true
---

## Qué son los derechos ARCO

![Mano tachando una línea en un cuaderno abierto, con una planta al fondo.](/imagenes/contenido/cancelacion-datos.webp)

La LFPDPPP le da a cada persona cuatro derechos sobre sus datos personales. Sus iniciales forman la palabra **ARCO**:

| Derecho | Qué permite |
|---|---|
| **A**cceso | Conocer qué datos tiene el responsable sobre ti y cómo los trata, incluido el aviso de privacidad. |
| **R**ectificación | Corregir datos inexactos, incompletos o desactualizados. |
| **C**ancelación | Pedir que tus datos dejen de estar en poder del responsable. Primero se bloquean y, al terminar ese periodo, se suprimen. |
| **O**posición | Negarte a que tus datos se traten para cierta finalidad cuando hay una causa legítima. |

Son independientes: ejercer uno no es requisito para ejercer otro.

### Oposición y decisiones automatizadas

El derecho de oposición tiene un caso que importa mucho en TI. El artículo 26 permite oponerte a que tus datos se traten de forma **automatizada, sin intervención humana**, cuando ese tratamiento produce efectos jurídicos no deseados o te afecta de forma significativa. Por ejemplo, un algoritmo que rechaza solicitudes de crédito sin que ninguna persona revise el caso.

### Cuándo no procede la cancelación

La cancelación tiene límites: no procede, por ejemplo, cuando los datos son necesarios para cumplir un contrato vigente o una obligación legal. Un banco no puede borrar tu historial de pagos mientras la ley le pida conservarlo.

## Cómo se presenta una solicitud

La solicitud se dirige al responsable, por los medios que indica su aviso de privacidad, y debe contener (artículo 28):

1. El nombre del titular y un medio para recibir la respuesta.
2. Los documentos que acrediten su identidad o la de su representante.
3. La descripción clara de los datos de que se trata, salvo en el derecho de acceso.
4. El derecho que se ejerce o lo que se solicita.
5. Cualquier otro elemento que ayude a localizar los datos.

## Plazos y costo

- El responsable tiene **20 días hábiles** para responder. Si la solicitud procede, tiene **15 días hábiles más** para hacerla efectiva. Ambos plazos se pueden ampliar una sola vez, cuando el caso lo justifique.
- Ejercer los derechos ARCO es **gratuito**. Solo se pueden cobrar los costos de reproducción, copias o envío.

## Cuándo se puede negar

El responsable puede negar la solicitud, total o parcialmente, cuando quien la presenta no acredita su identidad, cuando no tiene esos datos, cuando se lesionan derechos de un tercero, cuando una ley o una autoridad lo impide, o cuando lo solicitado ya se hizo. En todos los casos debe explicar sus razones.

## Qué significa para quien programa

Un sistema que cumple con ARCO necesita, desde el diseño:

- Poder **reunir todos los datos de una persona**, aunque estén en varias tablas o servicios, para responder un acceso.
- Permitir **editar** los datos para una rectificación.
- Distinguir entre **bloquear** y **suprimir** para una cancelación.
- Registrar cada solicitud y su fecha para **cumplir los plazos**.

## Fuentes

- Ley Federal de Protección de Datos Personales en Posesión de los Particulares (DOF 20-03-2025), artículos 21 a 26, 28, 31, 33 y 34. https://www.diputados.gob.mx/LeyesBiblio/pdf/LFPDPPP.pdf
