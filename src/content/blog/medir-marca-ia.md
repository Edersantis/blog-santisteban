---
title: 'Cómo medir la visibilidad de tu marca en ChatGPT y Google IA'
seoTitle: 'Cómo medir la visibilidad de tu marca en ChatGPT y Google IA'
description: 'Mide menciones, citas, visitas y contactos desde ChatGPT y Google IA. Guía paso a paso con Search Console, Analytics y una prueba manual de tu marca.'
pubDate: 2026-12-16T07:00:00-06:00
updatedDate: 2026-12-29T21:41:22-06:00
section: articulos
topic: Marketing y medición
tags:
  - búsqueda con IA
  - SEO
  - medición
  - marketing
heroImage: '../../assets/blog/ads.jpg'
heroAlt: 'Una pantalla muestra un panel de analítica web con gráficos de sesiones y tasa de rebote.'
summary: 'Para saber si tu marca aparece en las respuestas de IA combina cuatro fuentes: el informe de IA generativa de Search Console, que muestra impresiones y clics desde AI Overviews y AI Mode; el canal «AI Assistant» de Google Analytics, que separa las visitas que llegan desde asistentes como ChatGPT, Gemini o Claude; una prueba manual mensual con las preguntas reales de tus clientes; y la pregunta «¿Cómo nos encontraste?» en cada contacto. Ninguna basta sola, pero juntas te dicen si apareces, si te visitan y si eso termina en negocio.'
faq:
  - question: '¿Cómo sé si mi página aparece en AI Overviews o AI Mode de Google?'
    answer: 'En Search Console, en el informe de rendimiento de IA generativa. Muestra impresiones, clics y tasa de clics de tus páginas en AI Overviews y AI Mode, por página, país, fecha y dispositivo. Si tu propiedad todavía no tiene suficientes impresiones en esas funciones, el informe puede no aparecer.'
  - question: '¿Puedo ver en Google Analytics las visitas que llegan desde ChatGPT?'
    answer: 'Sí, cuando el asistente envía la información de origen. Google Analytics agrupa esas visitas en el canal «AI Assistant», con el medio «ai-assistant». Si la persona copia el enlace o lo abre desde una app que no envía el origen, la visita puede contarse como tráfico directo.'
  - question: '¿Existe una forma de saber cuántas veces ChatGPT menciona mi marca?'
    answer: 'No con datos oficiales. ChatGPT no ofrece un informe de menciones para las marcas, y sus respuestas cambian según la persona, la conversación y el momento. Lo más útil es una prueba manual periódica con las mismas preguntas, registrada con fecha, para ver la tendencia.'
  - question: '¿Cada cuánto conviene medir la visibilidad en IA?'
    answer: 'Una revisión mensual es suficiente para la mayoría de negocios: Search Console y Analytics cada mes, la prueba manual con tus preguntas clave cada mes y la pregunta «¿Cómo nos encontraste?» en cada contacto comercial.'
  - question: '¿Vale la pena pagar una herramienta de visibilidad en IA?'
    answer: 'Primero agota lo gratuito. Si después necesitas una herramienta, pregunta qué preguntas consulta, en qué países e idiomas, con qué frecuencia y cómo trata la variación entre respuestas. Desconfía de una cifra única de «visibilidad» que no puedas revisar pregunta por pregunta.'
draft: false
---

Revisando el Search Console de este blog encontré una consulta que alguien escribió en Google: **«¿cómo medir si una empresa aparece en respuestas de inteligencia artificial?»**.

Es la pregunta que me hacen cada vez más gerentes y dueños de negocio. Antes medíamos si aparecíamos en Google y cuántas visitas llegaban. Ahora una parte de las búsquedas termina en una respuesta escrita por IA, en Google o en ChatGPT, y no siempre hay un clic de por medio.

La buena noticia es que ya no se mide a ciegas. Desde 2026 hay datos oficiales que antes no existían. La mala noticia es que ninguna fuente lo cuenta todo. Por eso conviene combinar cuatro, y saber qué responde cada una.

## Qué se puede medir hoy y qué no

Antes de abrir cualquier herramienta, separa tres preguntas distintas:

1. **¿Aparezco?** ¿Mi página se muestra como fuente en una respuesta de IA?
2. **¿Me visitan?** ¿Alguien hace clic desde esa respuesta y llega a mi sitio?
3. **¿Me sirve?** ¿Esas visitas se convierten en una conversación comercial?

| Pregunta | Google (AI Overviews y AI Mode) | ChatGPT, Claude, Gemini y otros asistentes |
| --- | --- | --- |
| ¿Aparezco? | Sí: informe de IA generativa en Search Console | Pruebas manuales o herramientas de seguimiento, dentro de su muestra |
| ¿Me visitan? | Sí: clics en el mismo informe | Sí, en Google Analytics, si el asistente envía el origen |
| ¿Me sirve? | En tu analítica y tu CRM | En tu analítica y tu CRM |

Lo que no vas a ver es cuántas veces un asistente te mencionó sin enlazarte. Puedes investigar ese hueco con pruebas manuales, herramientas de seguimiento y preguntas a tus clientes. Sus resultados deben interpretarse dentro de la muestra observada.

## 1. Revisa el informe de IA generativa en Search Console

Si tu sitio está en Google Search Console, ya tienes la fuente más sólida para Google. El informe de rendimiento de IA generativa muestra las **impresiones, los clics y la tasa de clics** de tus páginas en AI Overviews y AI Mode, y permite verlos por página, país, fecha y dispositivo. Google lo extendió a todas las propiedades del mundo en agosto de 2026. [Ayuda de Search Console](https://support.google.com/webmasters/answer/16984139)

El 1 de diciembre Google empezó a mostrar también los clics desde estas funciones y anunció dos datos más para las semanas siguientes: grupos de consultas, porque muchas búsquedas en IA son únicas y no se pueden mostrar una por una, y la proporción de veces que tu sitio aparece en cada grupo. [Search Engine Roundtable](https://seroundtable.com/google-search-console-generative-ai-data-42650.html) · Lo conté en el [Radar IA del 2 de diciembre](/blog/radar-ia-2026-12-02/).

Qué mirar cada mes:

- **Páginas con impresiones y pocos clics.** Google te usa como fuente, pero la respuesta ya resuelve la duda. Revisa si tu página ofrece algo más que la respuesta: una herramienta, un ejemplo propio, un siguiente paso.
- **Páginas que nunca aparecen.** Si son importantes para tu negocio, compáralas con las que sí aparecen: ¿responden una pregunta concreta? ¿Tienen evidencia propia?
- **Países.** Si vendes en Guatemala y tus impresiones vienen de España, tu contenido está bien escrito, pero quizá para otro público.

Dos advertencias. El informe puede no aparecer si tu sitio todavía tiene pocas impresiones en estas funciones; eso no es un error, es una señal de dónde estás. Y no incluye la app de Gemini, solo las funciones de IA dentro de la búsqueda de Google.

## 2. Separa el tráfico de asistentes de IA en Google Analytics

Desde mayo de 2026, Google Analytics agrupa en un canal propio, **«AI Assistant»**, las visitas que llegan desde asistentes como ChatGPT, Gemini o Claude. [Search Engine Journal](https://www.searchenginejournal.com/google-analytics-adds-ai-assistant-as-default-channel-group/574974/)

Para verlo, entra en Informes, Adquisición, Adquisición de tráfico, y revisa el grupo de canales predeterminado. Si quieres el detalle, cambia la dimensión a «Fuente / medio de la sesión»: verás algo como `chatgpt.com / ai-assistant`. Lo vi así en mi propio sitio: una visita desde ChatGPT a la página del podcast, que nunca habría identificado como tal si estuviera mezclada con el resto.

Qué mirar:

- **Página de entrada.** ¿A qué páginas llegan desde los asistentes? Suelen ser las que responden algo muy específico.
- **Tiempo y acciones.** ¿Esas visitas leen, hacen clic en tus servicios, te escriben? Compáralas con las que llegan desde Google.
- **Evolución mensual.** El número absoluto será pequeño al principio. Importa la tendencia.

La limitación: el canal solo funciona cuando el asistente envía el origen. Si alguien copia el enlace y lo pega en el navegador, o lo abre desde una app que no lo envía, la visita se cuenta como **directa**. Por eso el tráfico de IA casi siempre está subestimado.

## 3. Haz una prueba manual cada mes

Para ChatGPT y los demás asistentes no existe un informe oficial de menciones. Puedes observarlo con una prueba sencilla, repetida con disciplina, o automatizar parte del seguimiento con una herramienta. En ambos casos necesitas conservar las preguntas, las condiciones y las respuestas.

1. **Elige entre 10 y 20 preguntas reales.** Las que te hacen tus clientes antes de comprar, no las que te gustaría que te hicieran. Incluye algunas con tu ciudad o tu país.
2. **Pregúntalas en los asistentes que usa tu cliente.** Como mínimo, ChatGPT y el modo IA de Google. Si tu público es técnico, suma Claude o Perplexity.
3. **Usa siempre las mismas palabras**, en una sesión sin historial, para que la prueba sea comparable.
4. **Registra cuatro cosas por respuesta:** si aparece tu marca, si cita una página tuya, qué competidores menciona y la fecha.

Una hoja de cálculo basta. Esta fila es solo un ejemplo:

| Pregunta | Asistente | ¿Aparece tu marca? | ¿Cita tu página? | Competidores citados | Fecha |
| --- | --- | --- | --- | --- | --- |
| ¿Quién capacita equipos en IA en Guatemala? | ChatGPT | No | No | Empresa A, Empresa B | 16/12/2026 |

Las respuestas cambian según la persona y el momento, así que una sola prueba no dice mucho. Lo que vale es comparar mes a mes: ¿apareces en más preguntas? ¿Qué competidores se repiten? ¿Qué páginas suyas citan y qué tienen que no tenga la tuya?

## 4. Pregunta «¿Cómo nos encontraste?»

Es la medición más antigua y sigue siendo de las más útiles. En tu formulario de contacto, en el primer mensaje de WhatsApp o en tu CRM, agrega la opción **«ChatGPT u otro asistente de IA»** junto a Google, redes y recomendación.

Muchas personas no hacen clic en la respuesta: leen tu nombre en ChatGPT y después te buscan directamente o te escriben. Ese recorrido no lo registra ninguna herramienta. Solo lo sabes si preguntas.

## 5. Convierte los datos en decisiones

Medir solo vale si cambia lo que haces. Este es el criterio que uso:

- **Apareces, pero no te visitan.** La respuesta ya resuelve lo básico. Dale a tu página algo que no cabe en un resumen: una plantilla, un caso propio, una calculadora, un siguiente paso claro.
- **No apareces y tu competencia sí.** Revisa qué publica. Casi siempre es una página que responde una pregunta concreta con evidencia, no un texto genérico.
- **Te visitan, pero no te escriben.** El problema ya no es de visibilidad sino de la página: falta una invitación clara a conversar.
- **Te escriben y dicen que te vieron en ChatGPT.** Ese tema merece más contenido. Profundízalo.

Si todavía no sabes qué contenido necesita tu negocio para aparecer en esas respuestas, empieza por [cómo hacer que tu negocio aparezca en las respuestas de IA de Google](/blog/como-aparecer-ia-google/).

## Un tablero mínimo para empezar

No necesitas una plataforma nueva. Con estas cinco filas revisas todo en una hora al mes:

| Indicador | Fuente | Frecuencia |
| --- | --- | --- |
| Impresiones y clics en AI Overviews y AI Mode | Search Console | Mensual |
| Visitas desde asistentes de IA y su página de entrada | Google Analytics, canal «AI Assistant» | Mensual |
| Preguntas en las que aparece tu marca | Prueba manual | Mensual |
| Contactos que dicen haberte encontrado por IA | Formulario o CRM | Cada contacto |
| Contactos que vienen de páginas citadas por IA | Analytics y CRM | Mensual |

Si vas a pagar una herramienta de «visibilidad en IA», hazlo después de tener este tablero, no antes. Pregunta qué preguntas consulta, en qué países e idiomas, con qué frecuencia y cómo trata la variación entre respuestas. Una cifra única que no puedes revisar pregunta por pregunta no te ayuda a decidir.

Si estás eligiendo una plataforma, revisa la [comparativa de herramientas gratuitas y de pago para saber si tu marca aparece en ChatGPT](/blog/herramientas-visibilidad-marca-chatgpt/). Complementa este método con los criterios para evaluar cada opción.

Y si quieres que la medición forme parte de un proyecto más amplio de IA en tu empresa, el orden importa: primero el problema, después la métrica y al final la herramienta. Lo explico en [Tres decisiones antes de empezar un proyecto de IA](/blog/tres-decisiones-proyecto-ia/).

## Preguntas frecuentes sobre medir la visibilidad de tu marca en IA

### ¿Cómo sé si mi página aparece en AI Overviews o AI Mode de Google?

En Search Console, en el informe de rendimiento de IA generativa. Muestra impresiones, clics y tasa de clics de tus páginas en AI Overviews y AI Mode, por página, país, fecha y dispositivo. Si tu propiedad todavía no tiene suficientes impresiones en esas funciones, el informe puede no aparecer.

### ¿Puedo ver en Google Analytics las visitas que llegan desde ChatGPT?

Sí, cuando el asistente envía la información de origen. Google Analytics agrupa esas visitas en el canal «AI Assistant», con el medio «ai-assistant». Si la persona copia el enlace o lo abre desde una app que no envía el origen, la visita puede contarse como tráfico directo.

### ¿Existe una forma de saber cuántas veces ChatGPT menciona mi marca?

No con datos oficiales. ChatGPT no ofrece un informe de menciones para las marcas, y sus respuestas cambian según la persona, la conversación y el momento. Lo más útil es una prueba manual periódica con las mismas preguntas, registrada con fecha, para ver la tendencia.

### ¿Cada cuánto conviene medir la visibilidad en IA?

Una revisión mensual es suficiente para la mayoría de negocios: Search Console y Analytics cada mes, la prueba manual con tus preguntas clave cada mes y la pregunta «¿Cómo nos encontraste?» en cada contacto comercial.

### ¿Vale la pena pagar una herramienta de visibilidad en IA?

Primero agota lo gratuito. Si después necesitas una herramienta, pregunta qué preguntas consulta, en qué países e idiomas, con qué frecuencia y cómo trata la variación entre respuestas. Desconfía de una cifra única de «visibilidad» que no puedas revisar pregunta por pregunta.

## Lo que no se mide, se adivina

La IA cambió dónde te encuentran, pero no cambió lo básico: necesitas saber si te ven, si te visitan y si eso termina en una conversación.

Empieza este mes con las cuatro fuentes y una hora de revisión. En tres meses tendrás una tendencia, y con ella, decisiones.

Si quieres revisar cómo aparece tu empresa en estas respuestas y qué contenido le falta, conversemos en una [consultoría 1 a 1](https://santisteban.co/consultoria-1-a-1/).

**¿Qué pregunta de tus clientes te gustaría ver respondida con tu nombre?**
