/* Contenido original de Copiloto. Todo el texto está escrito para este sitio. */

window.APPS = [
  { id: "Chat", name: "Copilot Chat", blurb: "El punto de partida: preguntar, resumir, preparar y planificar con tu información de trabajo." },
  { id: "Outlook", name: "Outlook", blurb: "Bandeja de entrada, respuestas y seguimientos sin pasar la mañana leyendo hilos." },
  { id: "Teams", name: "Teams", blurb: "Reuniones que dejan notas útiles y chats que puedes ponerte al día en minutos." },
  { id: "Excel", name: "Excel", blurb: "Entender una tabla, resumirla y construir fórmulas describiendo lo que quieres." },
  { id: "Word", name: "Word", blurb: "Borradores, resúmenes y reescrituras para documentos que se leen de verdad." },
  { id: "PowerPoint", name: "PowerPoint", blurb: "De un documento a una presentación, y de una presentación a su esencia." }
];

window.PROMPTS = [
  {
    id: "resumen-de-la-manana", app: "Outlook",
    title: "Resumen de la mañana",
    goal: "Saber qué contestar hoy sin abrir cuarenta correos.",
    text: "Revisa mis correos de las últimas 24 horas y clasifícalos en cuatro grupos: requiere respuesta hoy, requiere respuesta esta semana, solo informativo y puede esperar. Para cada correo del primer grupo indica quién lo envía, qué se me pide y para cuándo. Termina con las tres cosas que debería hacer primero.",
    tip: "Si tu criterio de urgencia es distinto (por ejemplo, prioridad a clientes), dilo en el propio prompt."
  },
  {
    id: "respuesta-con-tono", app: "Outlook",
    title: "Respuesta con el tono justo",
    goal: "Responder rápido sin sonar seco ni excesivamente formal.",
    text: "Redacta una respuesta a este correo en tono [cordial y directo]. Debe confirmar [fecha de entrega], pedir [dato que falta] y no superar 120 palabras. Dame después una versión de dos frases por si prefiero algo más breve.",
    tip: "Pedir una segunda versión más corta suele ser más útil que pedir una sola versión perfecta."
  },
  {
    id: "hilo-largo", app: "Outlook",
    title: "Hilo largo en cinco puntos",
    goal: "Entender un intercambio de veinte mensajes antes de opinar.",
    text: "Resume este hilo en cinco puntos: decisión tomada, decisiones pendientes, responsables, fechas y riesgos. Si hay desacuerdo entre participantes, indica quién defiende cada postura.",
    tip: "Ábrelo desde el último mensaje del hilo para que Copilot tenga todo el contexto."
  },
  {
    id: "seguimiento-sin-respuesta", app: "Outlook",
    title: "Correos sin respuesta",
    goal: "Reclamar lo pendiente sin parecer insistente.",
    text: "Busca los correos que envié en los últimos 10 días y que no han recibido respuesta. Para cada uno propón un recordatorio de dos líneas, educado y con una fecha concreta para la respuesta.",
    tip: "Revisa la lista antes de enviar nada: puede incluir correos que ya resolviste por otra vía."
  },
  {
    id: "correo-dificil", app: "Outlook",
    title: "Decir que no con elegancia",
    goal: "Rechazar una petición sin cerrar la puerta.",
    text: "Ayúdame a redactar un correo para rechazar [petición] a [cargo o relación del destinatario] sin cerrar la puerta a colaborar más adelante. Ofrece [alternativa]. Tono firme y amable, máximo 150 palabras.",
    tip: "Cuanto más concreta sea la alternativa que ofreces, mejor sale el correo."
  },
  {
    id: "notas-de-reunion", app: "Teams",
    title: "Notas de reunión con dueño y fecha",
    goal: "Que cada reunión termine con tareas claras.",
    text: "Resume la reunión con estas secciones: contexto en dos frases, decisiones tomadas, tareas con responsable y fecha, y preguntas abiertas. Si alguna tarea no tiene responsable asignado, márcala como sin dueño.",
    tip: "La sección de tareas sin dueño es la que más conversaciones evita la semana siguiente."
  },
  {
    id: "ponerme-al-dia", app: "Teams",
    title: "Ponerme al día tras una ausencia",
    goal: "Volver de vacaciones sin leer todo el historial.",
    text: "He estado fuera [número] días. Resume los chats y canales de [equipo o proyecto] desde [fecha] y dime qué decisiones se tomaron, dónde me mencionan y qué debo contestar yo.",
    tip: "Limita el prompt a uno o dos canales cada vez; los resúmenes son más precisos."
  },
  {
    id: "preparar-reunion", app: "Teams",
    title: "Preparar una reunión importante",
    goal: "Llegar sabiendo el estado real del tema.",
    text: "Tengo una reunión con [persona o equipo] sobre [tema] el [día]. Con mis correos, chats y archivos recientes sobre ese asunto, prepárame un resumen de una página: estado actual, puntos de fricción y tres preguntas que conviene plantear.",
    tip: "Añade el archivo clave de la reunión para que Copilot lo use como fuente principal."
  },
  {
    id: "preguntar-lo-dicho", app: "Teams",
    title: "Preguntar por lo que se dijo",
    goal: "Recuperar un argumento concreto de una reunión.",
    text: "En la reunión de hoy, ¿qué objeciones se plantearon sobre [asunto] y quién las planteó? Preséntalas por persona y señala cuáles quedaron sin respuesta.",
    tip: "Funciona mejor cuando la reunión tuvo transcripción activada."
  },
  {
    id: "primer-vistazo", app: "Excel",
    title: "Primer vistazo a unos datos",
    goal: "Detectar problemas antes de analizar nada.",
    text: "Analiza esta tabla y dime qué columnas tienen valores vacíos o duplicados, qué valores parecen atípicos y qué tres preguntas de negocio podría responder con estos datos.",
    tip: "Dale formato de tabla a tu rango antes de empezar; Copilot en Excel trabaja mejor con datos tabulados."
  },
  {
    id: "tabla-dinamica", app: "Excel",
    title: "Tabla dinámica por descripción",
    goal: "Resumir sin recordar dónde está cada menú.",
    text: "Crea una tabla dinámica con las ventas totales por [región] y por [mes], ordenada de mayor a menor, y añade un gráfico de columnas.",
    tip: "Nombra las columnas tal y como aparecen en tu tabla para evitar ambigüedades."
  },
  {
    id: "formula-natural", app: "Excel",
    title: "Fórmula en lenguaje natural",
    goal: "Calcular una columna nueva describiendo el cálculo.",
    text: "Añade una columna que calcule [el margen en porcentaje] como (ingresos menos costes) entre ingresos, y resalta en rojo los valores inferiores a [15 %].",
    tip: "Pide que te explique la fórmula que ha usado; así aprendes y puedes comprobarla."
  },
  {
    id: "hoja-heredada", app: "Excel",
    title: "Entender una hoja heredada",
    goal: "Saber qué tocar y qué no en el libro de otra persona.",
    text: "Explícame qué hace este libro: para qué sirve cada pestaña, qué fórmulas son más complejas y dónde hay riesgo de error si cambio los datos de entrada.",
    tip: "Hazlo antes de modificar nada, no después de que algo deje de cuadrar."
  },
  {
    id: "primer-borrador", app: "Word",
    title: "Primer borrador estructurado",
    goal: "Pasar de la página en blanco a un texto editable.",
    text: "Redacta un borrador de [informe o propuesta] de dos páginas para [destinatario] sobre [tema]. Estructura: resumen, situación actual, propuesta, plazos y riesgos. Usa la información de [archivo]. Tono profesional y sin jerga.",
    tip: "Un borrador con fuente propia (tu archivo) inventa menos que uno sin ninguna."
  },
  {
    id: "documento-largo", app: "Word",
    title: "Documento largo en un párrafo",
    goal: "Decidir si merece la pena leer las cincuenta páginas.",
    text: "Resume este documento en un párrafo de 100 palabras y después en cinco puntos con las cifras clave. Indica en qué sección aparece cada punto.",
    tip: "Pedir la ubicación de cada punto te permite verificar rápido."
  },
  {
    id: "sin-tecnicismos", app: "Word",
    title: "Reescribir sin tecnicismos",
    goal: "Que lo entienda alguien de otro departamento.",
    text: "Reescribe este párrafo para que lo entienda alguien sin formación técnica. Mantén todas las cifras, elimina los tecnicismos y no alargues el texto.",
    tip: "Selecciona solo el párrafo; los resultados son más precisos que con el documento entero."
  },
  {
    id: "comparar-versiones", app: "Word",
    title: "Comparar dos versiones",
    goal: "Ver qué ha cambiado de verdad entre borradores.",
    text: "Compara estos dos documentos y lista las diferencias relevantes en una tabla con tres columnas: sección, qué dice cada versión y posible impacto. Ignora cambios de formato.",
    tip: "Pide ignorar el formato o te llenará la tabla de diferencias irrelevantes."
  },
  {
    id: "presentacion-desde-documento", app: "PowerPoint",
    title: "Presentación desde un documento",
    goal: "Convertir un informe en una charla.",
    text: "Crea una presentación de 8 diapositivas a partir de [documento]. Una idea por diapositiva, títulos que expresen la conclusión y notas del orador de tres frases.",
    tip: "Los títulos que dicen la conclusión hacen que la presentación se entienda solo con ellos."
  },
  {
    id: "presentacion-esencial", app: "PowerPoint",
    title: "La esencia de una presentación",
    goal: "Recortar una charla de 40 minutos a 10.",
    text: "Resume esta presentación en cinco mensajes clave y dime qué diapositivas sobran para una charla de 10 minutos.",
    tip: "Acepta o rechaza cada sugerencia; el recorte final sigue siendo decisión tuya."
  },
  {
    id: "diapositiva-limpia", app: "PowerPoint",
    title: "Diapositiva con menos texto",
    goal: "Pasar de un muro de texto a algo que se lea en cinco segundos.",
    text: "Reescribe el texto de esta diapositiva con un máximo de tres viñetas de menos de ocho palabras cada una, y sugiere qué tipo de gráfico encajaría con los datos que aparecen.",
    tip: "Si la diapositiva tiene dos ideas, pídele que la divida en dos."
  },
  {
    id: "semana-planificada", app: "Chat",
    title: "Mi semana, planificada",
    goal: "Empezar el lunes con un mapa y no con una lista de reuniones.",
    text: "Con mi calendario, correos y chats de esta semana, prepárame un plan de lunes a viernes: reuniones que necesitan preparación, entregas que vencen y dos bloques de tiempo sin interrupciones para trabajo profundo.",
    tip: "Repítelo el viernes pidiendo el balance de la semana y qué queda pendiente."
  },
  {
    id: "mis-logros", app: "Chat",
    title: "Reunir mis logros",
    goal: "Tener evidencias a mano para una evaluación o una conversación sobre tu carrera.",
    text: "Reúne mis logros de los últimos tres meses a partir de mis correos, reuniones y documentos. Presenta cada uno con resultado, personas implicadas y la evidencia a la que puedo enlazar.",
    tip: "Revisa cada logro: Copilot puede atribuirte trabajo de equipo como propio."
  },
  {
    id: "entrevistame", app: "Chat",
    title: "Que me entreviste primero",
    goal: "Evitar respuestas genéricas en tareas complejas.",
    text: "Antes de redactar nada, hazme las preguntas que necesites, de una en una, hasta tener contexto suficiente para [tarea]. Cuando termines, resume lo que has entendido y espera mi confirmación.",
    tip: "Es la forma más rápida de sacar un buen resultado cuando no sabes cómo describir lo que quieres."
  },
  {
    id: "revisor-critico", app: "Chat",
    title: "Un revisor exigente",
    goal: "Encontrar los puntos débiles antes que tu jefe.",
    text: "Actúa como un revisor exigente. Lista los cinco puntos más débiles de este texto, qué evidencia falta y qué objeciones plantearía un directivo escéptico.",
    tip: "Pide después que ordene las objeciones por probabilidad de que aparezcan."
  }
];

window.GUIDES = [
  {
    slug: "escribir-buenos-prompts",
    title: "Cómo escribir un prompt que funcione a la primera",
    app: "Chat", minutes: 6,
    summary: "Cuatro piezas, un ejemplo antes y después y una técnica para cuando no sabes qué pedir.",
    body: `
<p>La mayoría de respuestas flojas de Copilot no vienen de la herramienta sino del encargo. Un compañero nuevo al que le dices «hazme un resumen» tampoco sabría qué resumir, para quién ni con qué extensión. La formación oficial de Microsoft lo plantea de forma parecida: un buen prompt reúne contexto, objetivo, fuente y expectativas.</p>
<h2>Las cuatro piezas</h2>
<p><strong>Contexto.</strong> Quién eres y qué situación hay. «Soy responsable de compras y preparo una reunión con un proveedor que ha subido precios» orienta más que cualquier adjetivo.</p>
<p><strong>Objetivo.</strong> Qué quieres conseguir con el resultado: decidir, convencer, informar, pedir algo.</p>
<p><strong>Fuente.</strong> Dónde debe mirar. Puede ser un archivo concreto, un hilo de correo, una reunión o una carpeta. Cuanto más acotada, menos probabilidad de que mezcle información que no toca.</p>
<p><strong>Expectativas.</strong> Formato, extensión, tono, idioma y qué debe evitar.</p>
<h2>Un antes y un después</h2>
<p>Antes: <em>«Resume este correo».</em></p>
<p>Después: <em>«Soy responsable de compras. Resume este hilo para decidir si aceptamos la subida de precios del proveedor. Dame las cifras, los plazos y lo que cada parte ha propuesto, en cinco puntos y sin más de 120 palabras».</em></p>
<p>La segunda versión tarda diez segundos más en escribirse y se ahorra dos rondas de correcciones.</p>
<h2>Corregir en lugar de empezar de cero</h2>
<p>El primer resultado es un borrador. Lo habitual es afinarlo con instrucciones cortas: «más breve», «cita la fuente de cada cifra», «cambia el tono a más formal», «quita el tercer punto». Conservar la conversación evita repetir el contexto cada vez.</p>
<h2>Cuando no sabes qué pedir</h2>
<p>Dale la vuelta: pídele que te entreviste. Un prompt como «antes de redactar, hazme las preguntas que necesites, de una en una» te obliga a aclarar lo que tenías en la cabeza y suele mejorar el resultado más que cualquier plantilla.</p>
<h2>Un recordatorio práctico</h2>
<p>Los textos entre corchetes de nuestra <a href="#prompts">biblioteca de prompts</a> son huecos para rellenar. Si los dejas sin sustituir, Copilot los interpretará literalmente.</p>`
  },
  {
    slug: "chat-o-licencia",
    title: "Copilot Chat o licencia de Microsoft 365 Copilot: qué cambia",
    app: "Chat", minutes: 5,
    summary: "Qué puedes hacer con el chat incluido y qué se desbloquea con la licencia completa.",
    body: `
<p>Hablar de «Copilot» en una oficina puede significar cosas distintas según quién lo diga. En un mismo equipo hay personas con acceso solo al chat y otras con Copilot dentro de Word, Excel o Teams. Entender la diferencia evita frustraciones y compras innecesarias.</p>
<h2>Dos experiencias bajo el mismo nombre</h2>
<p>Microsoft incluye Copilot Chat con muchas suscripciones empresariales de Microsoft 365. Es un chat seguro para trabajo, con las protecciones de seguridad y privacidad de tu organización. Lo que puedes hacer en él depende de si tu administrador te ha asignado además una licencia de Microsoft 365 Copilot.</p>
<p>La licencia de pago es un complemento por usuario que se suma a una suscripción de Microsoft 365 elegible. Añade, entre otras cosas, el chat basado en tus reuniones, correos, conversaciones y documentos, y la integración dentro de las aplicaciones.</p>
<h2>Cómo saber cuál tienes</h2>
<p>Abre Copilot con tu cuenta de trabajo y comprueba si puede responder sobre tus correos y reuniones, y si aparece el icono de Copilot dentro de Word, Excel, PowerPoint, Outlook y Teams. Si solo tienes el chat, pregunta a tu administrador qué licencia tiene asignada tu cuenta.</p>
<h2>El precio, con cautela</h2>
<p>Según los análisis del sector, la licencia empresarial de Microsoft 365 Copilot ronda los 30 dólares por usuario y mes con pago anual, con precios distintos para pequeñas empresas. Las condiciones han cambiado varias veces, incluido qué pueden usar de Copilot dentro de las aplicaciones los usuarios sin licencia en organizaciones grandes. Antes de tomar una decisión, consulta la página oficial de planes y precios de Microsoft.</p>
<p>Algunas capacidades avanzadas, como los agentes que trabajan por encargo, se facturan según el uso en lugar de estar incluidas en la licencia, según la página de precios de Microsoft.</p>
<h2>Cómo sacarle partido al chat sin licencia</h2>
<p>Gran parte de nuestra biblioteca funciona en el chat si pegas el texto, el correo o los datos en la conversación. No tendrás el atajo de «resume esto desde Outlook», pero sí el resumen. Para muchas personas es un buen primer escalón antes de pedir la licencia con argumentos concretos.</p>`
  },
  {
    slug: "outlook-bandeja-bajo-control",
    title: "Outlook con Copilot: una bandeja de entrada bajo control",
    app: "Outlook", minutes: 6,
    summary: "Tres hábitos que reducen el tiempo de correo sin perder el control de lo que envías.",
    body: `
<p>El correo no se vuelve eficiente porque la herramienta escriba más rápido. Se vuelve eficiente cuando decides antes qué merece tu atención. Copilot sirve sobre todo para ese primer filtro.</p>
<h2>Hábito 1: empezar con un triaje</h2>
<p>Al comenzar la jornada, pide una clasificación en lugar de abrir mensajes uno a uno. El prompt <a href="#prompts">Resumen de la mañana</a> separa lo que requiere respuesta hoy de lo que puede esperar. Tú sigues decidiendo, pero con un mapa delante.</p>
<h2>Hábito 2: borradores con tu criterio</h2>
<p>Un borrador de Copilot es una propuesta. Indica siempre tres cosas: qué debe quedar confirmado, qué falta por conseguir y cuánto espacio tiene. Después léelo entero. Las frases cómodas del tipo «quedo a tu disposición para cualquier duda» suelen aparecer sin que nadie las haya pedido.</p>
<p>Si el destinatario es delicado (un cliente enfadado, un superior), pide dos versiones de distinto tono y mezcla lo mejor de cada una.</p>
<h2>Hábito 3: cerrar los hilos pendientes</h2>
<p>Los correos que enviaste y nadie contestó son una fuente silenciosa de retrasos. Un repaso semanal con Copilot, pidiendo recordatorios de dos líneas con fecha, convierte un trabajo incómodo en cinco minutos.</p>
<h2>Límites razonables</h2>
<ul>
<li>No envíes nada que no hayas leído completo.</li>
<li>Comprueba nombres, cifras y fechas en los resúmenes de hilos largos.</li>
<li>Si una conversación tiene carga emocional, escríbela tú. Un borrador puede ayudar, pero el tono final es responsabilidad de quien firma.</li>
</ul>`
  },
  {
    slug: "teams-reuniones-con-memoria",
    title: "Teams: reuniones que dejan algo útil",
    app: "Teams", minutes: 6,
    summary: "Cómo preparar, seguir y cerrar una reunión con Copilot sin convertirla en un acta interminable.",
    body: `
<p>Una reunión sin tareas asignadas es una conversación cara. Copilot ayuda en tres momentos: antes, durante y después.</p>
<h2>Antes: llegar con contexto</h2>
<p>Pide un resumen de una página con el estado del tema, los puntos de fricción y tres preguntas que merece la pena plantear. Si tienes un documento clave, añádelo como fuente. Este paso cuesta dos minutos y cambia el nivel de la conversación.</p>
<h2>Durante: no perder el hilo</h2>
<p>Copilot en Teams puede responder a preguntas sobre lo dicho si la reunión se está transcribiendo. Disponibilidad y configuración dependen de la política de tu organización, así que conviene comprobar con tu administrador qué está permitido. Si llegas tarde, puedes preguntar qué se ha hablado hasta ahora sin interrumpir a nadie.</p>
<h2>Después: tareas con dueño</h2>
<p>El prompt <a href="#prompts">Notas de reunión con dueño y fecha</a> separa decisiones, tareas y preguntas abiertas. La parte más valiosa es la lista de tareas sin responsable, que normalmente es donde se pierde el seguimiento.</p>
<h2>Tras una ausencia</h2>
<p>Para volver de vacaciones, acota el resumen a uno o dos canales por consulta. Cuanto más pequeño es el campo de búsqueda, más fiable es lo que devuelve. Después pregunta de forma explícita dónde te mencionan y qué debes contestar.</p>
<h2>Cuidado con las atribuciones</h2>
<p>Un resumen puede atribuir mal una frase cuando hablan varias personas a la vez o la calidad del audio es baja. Si vas a citar a alguien en un correo, comprueba la frase en la grabación.</p>`
  },
  {
    slug: "excel-sin-formulas",
    title: "Excel con Copilot: analizar datos describiendo lo que quieres",
    app: "Excel", minutes: 7,
    summary: "Preparar la tabla, pedir análisis y comprobar que los números cuadran.",
    body: `
<p>Copilot en Excel permite pedir análisis en lenguaje natural: columnas calculadas, tablas dinámicas, gráficos o explicaciones de fórmulas. La calidad depende más de cómo tengas los datos que de cómo escribas el prompt.</p>
<h2>Prepara la tabla</h2>
<p>Dale formato de tabla al rango (con una fila de encabezados) y usa nombres de columna claros. «Ventas_netas_EUR» ayuda; «Col7» no. Las celdas combinadas, las filas en blanco intercaladas y las notas en medio de los datos complican el trabajo.</p>
<h2>Empieza por mirar, no por calcular</h2>
<p>Antes de pedir una conclusión, pide una inspección: valores vacíos, duplicados, atípicos. Es mucho más barato corregir un dato mal cargado antes de construir un gráfico sobre él.</p>
<h2>Pide el cálculo y la explicación</h2>
<p>Cuando Copilot proponga una fórmula, pide que la explique con una frase. No hace falta entender cada función, pero sí saber qué hace la columna que acabas de añadir. Si vas a compartir el libro, esa explicación te servirá para documentarlo.</p>
<h2>Comprueba los totales</h2>
<p>Una verificación mínima antes de usar cualquier resultado:</p>
<ol>
<li>Suma una columna a mano o con una fórmula conocida y compárala con la cifra de Copilot.</li>
<li>Filtra un caso concreto y comprueba que el resultado coincide.</li>
<li>Mira si el número de filas analizadas es el que esperas.</li>
</ol>
<h2>Heredar un libro ajeno</h2>
<p>El prompt <a href="#prompts">Entender una hoja heredada</a> explica qué hace cada pestaña y dónde hay riesgo. Úsalo antes de tocar nada en un libro que no hiciste tú y del que depende alguien más.</p>`
  },
  {
    slug: "word-y-powerpoint",
    title: "Word y PowerPoint: del borrador al documento final",
    app: "Word", minutes: 6,
    summary: "Usar Copilot para empezar rápido y recortar mejor, sin que el texto pierda tu voz.",
    body: `
<p>El peor momento de un documento es la página en blanco; el segundo peor es el recorte final. Copilot es útil en ambos extremos y mucho menos en el medio, que es donde ocurre el pensamiento propio.</p>
<h2>Empezar con fuente</h2>
<p>Un borrador pedido sin ninguna fuente suele sonar correcto y decir poco. Si indicas un archivo, una reunión o un correo como base, el texto se ancla en información tuya. Pide siempre una estructura explícita (resumen, situación, propuesta, plazos, riesgos) para no recibir un bloque uniforme.</p>
<h2>Escribir con tu voz</h2>
<p>Tras el primer borrador, reescribe tú las dos o tres frases que más importan: la apertura, la recomendación y el cierre. Es el 10 % del texto que determina si suena a ti o a una plantilla.</p>
<h2>Reescribir y recortar</h2>
<p>Seleccionar un párrafo y pedir una versión para alguien sin formación técnica, o más corta, funciona bien y es fácil de revisar. Pedir lo mismo sobre el documento completo suele producir cambios difíciles de seguir.</p>
<h2>PowerPoint: una idea por diapositiva</h2>
<p>Al generar una presentación desde un documento, pide títulos que expresen la conclusión («Los costes bajan un 12 % con el nuevo proveedor») en lugar de etiquetas («Costes»). Con solo leer los títulos, la presentación debería contar la historia.</p>
<p>Para recortar, pide los cinco mensajes clave y qué diapositivas sobran para el tiempo disponible. Decide tú qué se queda.</p>
<h2>Antes de enviar</h2>
<ul>
<li>Cifras: contrástalas con la fuente.</li>
<li>Nombres propios y cargos.</li>
<li>Afirmaciones que no están en tu material original.</li>
</ul>`
  },
  {
    slug: "agentes-primeros-pasos",
    title: "Agentes de Copilot: qué son, qué tipos hay y cuándo crear el tuyo",
    app: "Chat", minutes: 7,
    summary: "Qué es un agente de Copilot, qué tipos hay (incluidos los que ya vienen creados, Researcher y Analyst), cuándo tiene sentido crear uno, en qué se diferencian el constructor de agentes de Microsoft 365 Copilot y Copilot Studio, y cómo elegir la primera tarea.",
    body: `
<p>Un agente es una versión de Copilot preparada para una tarea concreta: tiene instrucciones fijas, unas fuentes de conocimiento y, a veces, la capacidad de ejecutar acciones. Es la diferencia entre repetir el mismo prompt cada semana y tener un asistente que ya lo conoce.</p>
<h2>Dos puertas de entrada</h2>
<p>Microsoft ofrece dentro de Microsoft 365 Copilot un constructor de agentes de experiencia ligera, pensado para usuarios sin perfil técnico. Cuando hace falta más control, hay un camino para llevar ese agente a Copilot Studio con un solo paso, según el anuncio de Microsoft sobre las novedades de Ignite. Copilot Studio es la plataforma para crear, probar y publicar agentes, y permite publicarlos en Microsoft 365 Copilot y en Teams para uso personal, de un grupo piloto o de toda la organización.</p>
<h2>Los que ya vienen creados: Researcher y Analyst</h2>
<p>Antes de crear nada, revisa los agentes que Microsoft 365 Copilot ya trae preparados. Researcher investiga un tema en la web y en tus archivos y devuelve un informe con fuentes; Analyst trabaja sobre tus datos de Excel y los analiza. La guía de <a href="#guia-researcher-y-analyst">Researcher y Analyst</a> explica cuándo usar cada uno y cómo comprobar lo que devuelven.</p>
<p>Si tu primera tarea es investigar algo a fondo, no necesitas construir un agente: con esos dos y un cuaderno de Copilot se cubre el flujo completo. Ese flujo, con sus prompts y su plantilla, es el que recoge el <a href="/kit-investigacion-copilot/">kit de investigación con Copilot</a>.</p>
<h2>Cómo elegir la primera tarea</h2>
<p>Los candidatos buenos cumplen tres condiciones:</p>
<ol>
<li>Se repite cada semana o más a menudo.</li>
<li>Tiene criterios que puedes escribir con claridad.</li>
<li>Un error es corregible, no costoso.</li>
</ol>
<p>Por ejemplo, un agente que responda preguntas frecuentes de un equipo usando un documento de políticas, o uno que prepare un resumen semanal con una estructura fija.</p>
<h2>Qué escribir en las instrucciones</h2>
<p>Trata las instrucciones como el manual de un empleado nuevo: qué hace, qué fuentes consulta, qué formato usa, qué no debe hacer y cuándo debe decir «no lo sé». La última parte es la más importante y la que casi todos olvidan.</p>
<h2>Probar antes de compartir</h2>
<p>Prepara diez preguntas reales, incluidas dos que el agente no debería poder contestar. Si inventa respuestas a esas dos, ajusta las instrucciones antes de dárselo a nadie.</p>
<p>Cuando tengas la tarea elegida, la guía <a href="#guia-crear-un-agente">Cómo crear un agente en Copilot paso a paso</a> explica qué escribir en cada campo, tanto en el constructor de Microsoft 365 Copilot como en Copilot Studio.</p>
<h2>Gobierno y costes</h2>
<p>Quién puede crear agentes, qué datos pueden leer y cómo se facturan algunas funciones avanzadas lo decide tu organización. Habla con quien administre Microsoft 365 antes de publicar nada para un grupo grande. Si el agente se crea en Copilot Studio, el consumo se mide en Copilot Credits: la guía de <a href="#guia-copilot-studio-creditos-licencias">créditos y licencias de Copilot Studio</a> explica qué cubre la licencia de Microsoft 365 Copilot y qué se paga aparte.</p>
<h2>Preguntas frecuentes</h2>
<p><strong>¿Qué es un agente de Copilot?</strong> Una versión de Copilot preparada para una tarea concreta, con instrucciones fijas, unas fuentes de conocimiento definidas y, en algunos casos, capacidad de ejecutar acciones.</p>
<p><strong>¿Cuándo tiene sentido crear un agente en Copilot?</strong> Cuando la tarea se repite cada semana o más, sus criterios se pueden escribir con claridad y un error es corregible. Si es algo puntual, un prompt de la <a href="#prompts">biblioteca</a> suele bastar.</p>
<p><strong>¿Dónde se crea un agente: en Microsoft 365 Copilot o en Copilot Studio?</strong> Para responder con instrucciones y unas fuentes, basta el constructor de agentes de Microsoft 365 Copilot. Copilot Studio es el paso siguiente cuando el agente tiene que hacer cosas: conectarse a otros sistemas, publicarse en varios canales o seguir un control de versiones.</p>
<p><strong>¿Qué agentes vienen ya creados en Microsoft 365 Copilot?</strong> Researcher, para investigar un tema y devolver un informe con fuentes, y Analyst, para analizar datos de Excel. Antes de crear un agente propio, comprueba si uno de los dos ya resuelve tu tarea.</p>`
  },
  {
    slug: "revisar-y-proteger",
    title: "Revisar lo que dice Copilot y cuidar lo que le das",
    app: "Chat", minutes: 5,
    summary: "Una rutina corta de verificación y unas reglas sencillas para información sensible.",
    body: `
<p>Copilot puede equivocarse con total seguridad: atribuir una frase a quien no la dijo, redondear una cifra, mezclar dos proyectos con nombres parecidos. Usarlo bien no consiste en confiar menos, sino en saber dónde mirar.</p>
<h2>Una rutina de tres minutos</h2>
<ol>
<li><strong>Cifras y fechas.</strong> Contrástalas con el original. Son lo que más duele cuando fallan.</li>
<li><strong>Nombres y cargos.</strong> Sobre todo en resúmenes de reuniones con varias personas.</li>
<li><strong>Lo que no está en tu material.</strong> Si hay una afirmación que no recuerdas haber visto en ninguna fuente, pregunta de dónde sale.</li>
</ol>
<p>Una forma práctica de acelerar esto es pedir desde el principio que cada dato importante lleve la referencia al documento, correo o reunión del que proviene.</p>
<h2>Pedirle que dude</h2>
<p>Funciona bien añadir al final del prompt: «Si no encuentras algo en las fuentes, dilo en lugar de suponerlo». No elimina los errores, pero reduce las respuestas inventadas para rellenar un hueco.</p>
<h2>Qué le das y a quién</h2>
<p>En un entorno de trabajo con tu cuenta corporativa, Copilot opera dentro de las protecciones de tu organización, y las respuestas se basan en información a la que ya tienes acceso. Eso no sustituye el sentido común:</p>
<ul>
<li>No pegues en un chat datos personales de clientes si tu organización no lo permite.</li>
<li>Revisa los permisos de tus carpetas compartidas, porque Copilot hará más visible lo que ya estaba mal protegido.</li>
<li>Si usas una versión de consumo con cuenta personal, aplica reglas más estrictas con la información de la empresa.</li>
</ul>
<h2>Quién responde de lo enviado</h2>
<p>Lo que sale con tu nombre es tuyo, lo haya redactado quien lo haya redactado. Es una buena regla para decidir cuánto revisar.</p>`
  },
  {
    slug: "plan-30-dias",
    title: "Un plan de 30 días para que un equipo adopte Copilot",
    app: "Chat", minutes: 8,
    summary: "Cuatro semanas, una tarea por semana y una forma sencilla de medir si está funcionando.",
    body: `
<p>La mayoría de equipos que prueban Copilot lo hacen durante dos semanas con entusiasmo y luego vuelven a sus hábitos. Lo que cambia el resultado es la repetición con un objetivo pequeño y medible.</p>
<h2>Semana 1: una tarea, un prompt</h2>
<p>Conviene elegir una sola tarea repetitiva que moleste a todo el equipo: el triaje del correo, las notas de reunión o el resumen semanal. Se comparte un único prompt y se usa cada día. Lo mejor es resistir la tentación de probar diez cosas distintas.</p>
<h2>Semana 2: afinar y compartir</h2>
<p>Cada persona ajusta el prompt a su caso y comparte la versión que mejor le funciona. Un documento común con los tres mejores prompts del equipo vale más que cualquier curso. Conviene anotar también los fallos: qué se pidió, qué salió mal y cómo se corrigió.</p>
<h2>Semana 3: ampliar a un segundo caso</h2>
<p>Se añade otra tarea: preparar reuniones, analizar una hoja de datos o redactar un primer borrador. Es un buen momento para repasar la guía de <a href="#guia-revisar-y-proteger">revisión y protección de datos</a> con todo el equipo.</p>
<h2>Semana 4: decidir con datos</h2>
<p>Lo más sencillo es medir con tres preguntas:</p>
<ol>
<li>¿Cuánto tiempo semanal ahorra cada persona en las tareas elegidas, según su propia estimación?</li>
<li>¿Qué porcentaje de resultados se usó sin cambios importantes?</li>
<li>¿Qué tarea ha mejorado más y cuál no ha funcionado?</li>
</ol>
<p>Con esas respuestas hay base para decidir si pedir más licencias, probar un agente o dejarlo en el chat.</p>
<h2>Errores frecuentes</h2>
<ul>
<li>Empezar por la tarea más importante y complicada.</li>
<li>No decir en voz alta qué se puede y qué no se puede pegar en el chat.</li>
<li>Esperar que el ahorro se note sin cambiar en qué se invierte el tiempo liberado. Conviene decidir de antemano qué se hará con esas horas.</li>
</ul>`
  }
];
