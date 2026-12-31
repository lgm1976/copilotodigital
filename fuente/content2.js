/* Ampliación: Agentes, Cuadernos, Pages, Researcher y Analyst, Cowork y Skills, Kits de marca. Texto original. */

window.APPS.push({
  id: "Agentes",
  name: "Agentes y espacios",
  blurb: "Cuadernos, Pages, agentes, Researcher, Cowork y kits de marca: lo que va más allá del chat."
});

window.PROMPTS = window.PROMPTS.concat([
  {
    id: "cuaderno-resumen-proyecto", app: "Agentes",
    title: "Resumen de proyecto desde un cuaderno",
    goal: "Tener la foto de un proyecto con todas sus fuentes en una página.",
    text: "Usando solo las fuentes de este cuaderno, prepara un resumen del proyecto en una página: objetivo, estado actual, decisiones tomadas, riesgos abiertos y próximos pasos con responsable. Indica de qué fuente sale cada afirmación.",
    tip: "Pedir la fuente de cada afirmación hace que revisar el resumen lleve minutos y no una hora."
  },
  {
    id: "cuaderno-contradicciones", app: "Agentes",
    title: "Contradicciones entre mis fuentes",
    goal: "Descubrir cifras, fechas o decisiones que no coinciden antes de que lo haga otra persona.",
    text: "Revisa todas las fuentes del cuaderno y señala dónde se contradicen entre sí en cifras, fechas o decisiones. Para cada contradicción cita las dos fuentes y di cuál es más reciente.",
    tip: "Funciona mejor con documentos de fechas distintas: borradores, actas y versiones finales."
  },
  {
    id: "pages-conversacion-a-pagina", app: "Agentes",
    title: "De una conversación a una página de trabajo",
    goal: "Convertir una lluvia de ideas en un documento que otros puedan editar.",
    text: "Convierte esta conversación en una página de trabajo con estas secciones: contexto, opciones consideradas, recomendación y próximos pasos. Marca con [PENDIENTE] cada dato que falte en lugar de inventarlo.",
    tip: "Los marcadores [PENDIENTE] se buscan fácilmente después y te recuerdan qué falta por confirmar."
  },
  {
    id: "researcher-decision", app: "Agentes",
    title: "Investigación para una decisión",
    goal: "Obtener un informe con fuentes que ayude a decidir, no solo a informarse.",
    text: "Investiga [tema] para ayudarme a decidir [decisión]. Combina nuestras fuentes internas con información pública reciente. Entrégame: resumen ejecutivo de 150 palabras, tres hallazgos con su fuente, lo que no has podido confirmar y una recomendación razonada.",
    tip: "Pedir lo que no ha podido confirmar es la mejor defensa contra conclusiones demasiado seguras."
  },
  {
    id: "agente-definir-instrucciones", app: "Agentes",
    title: "Diseñar las instrucciones de un agente",
    goal: "Pasar de «quiero un agente para esto» a unas instrucciones completas.",
    text: "Quiero crear un agente que [tarea]. Hazme preguntas, de una en una, para definir: a quién ayuda, qué fuentes consulta, qué formato de respuesta usa, qué no debe hacer y cuándo debe decir que no lo sabe. Al terminar, redáctame las instrucciones completas.",
    tip: "Pega después las instrucciones en la configuración del agente y pruébalo con preguntas reales."
  },
  {
    id: "cowork-con-aprobacion", app: "Agentes",
    title: "Un plan de semana con aprobación previa",
    goal: "Delegar sin perder el control de lo que se envía o se crea.",
    text: "Revisa mi bandeja de entrada y mi calendario de esta semana y propón un plan. Para cualquier acción, como enviar un correo, mover una reunión o crear un documento, preséntamela primero en una lista y espera mi aprobación antes de ejecutarla.",
    tip: "Aunque la herramienta pida confirmación, dejar la regla escrita en el prompt refuerza el hábito."
  },
  {
    id: "marca-presentacion", app: "PowerPoint",
    title: "Presentación con el kit de marca",
    goal: "Crear un borrador que respete colores, tipografías y tono de tu organización.",
    text: "Con el kit de marca seleccionado, crea una presentación de seis diapositivas sobre [tema] para [audiencia]. Respeta los colores, las fuentes y el tono de la marca. Si falta una imagen aprobada, deja un marcador en lugar de usar una genérica.",
    tip: "Selecciona el kit en el panel de Copilot antes de escribir el prompt, no después."
  },
  {
    id: "revisar-correo-delicado", app: "Outlook",
    title: "Leer mi correo con los ojos del destinatario",
    goal: "Detectar antes de enviar lo que puede sonar mal o quedar confuso.",
    text: "Revisa este borrador como si fueras [destinatario y su cargo]. Dime qué frases pueden sonar bruscas o ambiguas, qué entenderá como compromiso por mi parte y qué pregunta me hará al leerlo. No reescribas el correo: señala solo los problemas y una alternativa para cada uno.",
    tip: "Al redactar en Outlook también tienes Coaching by Copilot en el menú de Copilot, que revisa tono, claridad y la impresión que causa en quien lo lee."
  },
  {
    id: "orden-del-dia-desde-hilo", app: "Outlook",
    title: "Orden del día que termina en decisión",
    goal: "Convocar una reunión corta con un objetivo claro en lugar de seguir el debate por correo.",
    text: "Prepara un orden del día de [30] minutos para decidir [asunto]. Incluye el objetivo en una frase, tres puntos con el tiempo de cada uno, la información que debe traer cada asistente y la decisión que esperamos cerrar al final.",
    tip: "En el nuevo Outlook y en Outlook en la web, Schedule with Copilot crea la invitación con título y orden del día a partir de un hilo. Requiere licencia de Microsoft 365 Copilot."
  },
  {
    id: "llegar-tarde-reunion", app: "Teams",
    title: "Llegar tarde a una reunión sin interrumpir",
    goal: "Incorporarte a la conversación sin pedir que te lo repitan.",
    text: "Acabo de unirme a la reunión. Resume lo que se ha hablado hasta ahora en cinco puntos: temas tratados, decisiones tomadas, quién ha propuesto qué y qué se está discutiendo en este momento. Dime también si alguien me ha mencionado.",
    tip: "Para preguntar a Copilot durante la reunión hace falta la transcripción en directo. Si entras con más de cinco minutos de retraso, Copilot puede ofrecerte el resumen por su cuenta."
  },
  {
    id: "ideas-pros-contras", app: "Teams",
    title: "Lluvia de ideas con pros y contras",
    goal: "Salir de una reunión creativa con las opciones ordenadas y no solo con buenas sensaciones.",
    text: "Crea una tabla con las ideas propuestas en esta reunión. Columnas: idea, quién la propuso, ventajas, inconvenientes y comentarios del resto. Al final, indica en qué puntos no hay acuerdo y qué pregunta ayudaría a avanzar.",
    tip: "Copilot no funciona en reuniones organizadas fuera de tu organización. Si el organizador lo limitó a «solo durante la reunión», pídelo antes de que termine."
  },
  {
    id: "lista-desplegable-validacion", app: "Excel",
    title: "Evitar errores al rellenar una tabla compartida",
    goal: "Que varias personas rellenen la misma hoja sin escribir cada valor de una forma distinta.",
    text: "En la columna [Estado] crea una lista desplegable con estos valores: [Pendiente, En curso, Bloqueado, Cerrado]. Aplica formato condicional para que Bloqueado salga en rojo y Cerrado en gris, y dime qué filas actuales tienen un valor que no está en la lista.",
    tip: "Usa el modo Plan para ver los pasos antes de que Copilot toque el libro, sobre todo si la hoja ya está en uso."
  },
  {
    id: "panel-resumen", app: "Excel",
    title: "Un panel de resumen en una hoja nueva",
    goal: "Tener los indicadores principales a la vista sin construir el panel a mano.",
    text: "Crea una hoja nueva llamada Panel con un resumen de [tabla]: total de [importe] por [mes], los cinco [clientes] con más [importe] y un gráfico de la evolución mensual. Usa tablas dinámicas enlazadas a los datos originales para que se actualicen.",
    tip: "Pide que todo quede enlazado a los datos de origen: así el panel sigue sirviendo el mes que viene."
  },
  {
    id: "explicar-variacion", app: "Excel",
    title: "Por qué ha cambiado un indicador",
    goal: "Explicar una subida o una bajada con datos y no con intuiciones.",
    text: "Compara [indicador] de [mes actual] con [mes anterior]. Dime qué [productos, regiones o clientes] explican la mayor parte de la diferencia, si hay valores atípicos que la distorsionen y resúmelo en tres frases que pueda pegar en un correo.",
    tip: "Revisa las cifras que cite antes de reenviarlas: Copilot acierta más en la dirección del cambio que en el redondeo."
  },
  {
    id: "preguntar-al-documento", app: "Word",
    title: "Lo que me compromete este documento",
    goal: "Saber qué obligaciones y plazos acepta quien aprueba un documento largo.",
    text: "Lista las obligaciones, plazos, importes y penalizaciones que recoge este documento. Para cada uno indica quién se compromete y en qué apartado aparece. Si algo no está en el documento, dilo en lugar de suponerlo.",
    tip: "Pide siempre el apartado: si Copilot no encuentra la respuesta en el texto puede contestar con conocimiento general, y así lo notas."
  },
  {
    id: "fragmento-con-lupa", app: "Word",
    title: "Un párrafo revisado con lupa",
    goal: "Pulir el párrafo que más importa de un documento sin reescribir el resto.",
    text: "Revisa el texto seleccionado: señala las frases en voz pasiva, las que superan 30 palabras y las palabras que se repiten. Propón una alternativa para cada problema y mantén el significado y las cifras.",
    tip: "Selecciona el párrafo y elige Chat with Copilot. Microsoft indica que el chat sobre texto seleccionado todavía se está desplegando."
  },
  {
    id: "diapositiva-que-falta", app: "PowerPoint",
    title: "La diapositiva que falta",
    goal: "Completar una presentación casi terminada sin rehacer el diseño.",
    text: "Añade una diapositiva después de la [número] sobre [tema]. Título que exprese la conclusión, tres viñetas con [dato 1], [dato 2] y [dato 3], y notas del orador de dos frases. Mantén el estilo del resto de la presentación.",
    tip: "Cuanto más concreta sea la petición, mejor encaja la diapositiva. Si los datos están en otro archivo, indícalo."
  },
  {
    id: "preguntas-del-publico", app: "PowerPoint",
    title: "Las preguntas que te van a hacer",
    goal: "Llegar a la presentación con las respuestas difíciles preparadas.",
    text: "Voy a presentar esta presentación a [audiencia]. Dime las cinco preguntas más probables y las dos más incómodas, en qué diapositiva surgirán y qué dato de la presentación sirve para responder cada una. Señala las que no tengan respuesta en las diapositivas.",
    tip: "Después ensaya en voz alta con el entrenador del orador de PowerPoint: practicar el ritmo es lo que Copilot no hace por ti."
  },
  {
    id: "incorporarme-a-proyecto", app: "Chat",
    title: "Incorporarme a un proyecto ya empezado",
    goal: "Ponerte al día de un proyecto en una hora y no en una semana.",
    text: "Me incorporo al proyecto [nombre]. Con los correos, chats, reuniones y archivos a los que tengo acceso, explícame: objetivo, personas clave y su papel, decisiones tomadas hasta ahora, temas abiertos y los cinco documentos que debería leer primero, con su enlace.",
    tip: "Copilot solo ve lo que tus permisos te dejan ver. Si te acaban de dar acceso, espera un día a que se indexe todo."
  },
  {
    id: "siglas-internas", app: "Chat",
    title: "Qué significa esta sigla aquí",
    goal: "Entender la jerga de tu organización sin preguntar en cada reunión.",
    text: "En mi organización se usa [sigla o término]. Busca en mis correos, chats y documentos qué significa, en qué contexto aparece y quién lo usa más. Si encuentras más de un significado, enséñamelos todos con un ejemplo de cada uno.",
    tip: "Pide ejemplos con enlace: comprobar la fuente evita repetir una definición equivocada."
  },
  {
    id: "anunciar-un-cambio", app: "Chat",
    title: "Anunciar un cambio al equipo",
    goal: "Comunicar una novedad que afecta al trabajo de otros sin generar diez hilos de dudas.",
    text: "Redacta un mensaje para [equipo] que anuncie [cambio] a partir del [fecha]. Explica qué cambia, por qué, qué tiene que hacer cada persona y a quién preguntar. Añade debajo cinco preguntas frecuentes con su respuesta, en no más de 250 palabras en total.",
    tip: "Las preguntas frecuentes adelantan las dudas: revísalas y quita las que no quieras abrir."
  },
  {
    id: "cuaderno-preguntas-frecuentes", app: "Agentes",
    title: "Preguntas frecuentes para quien llega nuevo",
    goal: "Convertir la documentación de un cuaderno en una guía rápida para incorporaciones.",
    text: "Con las fuentes de este cuaderno, redacta diez preguntas frecuentes que haría alguien que se incorpora al equipo, con respuestas de no más de tres frases. Indica de qué fuente sale cada respuesta y marca con [PENDIENTE] lo que las fuentes no aclaran.",
    tip: "Las respuestas con [PENDIENTE] te dicen qué documentación falta en el cuaderno."
  },
  {
    id: "posturas-hilo-canal", app: "Teams",
    title: "Las posturas de un debate en el canal",
    goal: "Ver quién defiende qué en una conversación larga de un canal y qué falta para decidir.",
    text: "En esta conversación del canal sobre [asunto], haz una tabla con una fila por cada persona que haya opinado: su postura, su argumento principal y los datos que aporta. Después indica en qué puntos hay acuerdo, en cuáles no y qué información falta para decidir antes del [fecha]. Señala de qué mensaje sale cada postura.",
    tip: "Abre Copilot desde la vista ampliada de la publicación del canal. Por defecto mira los últimos 30 días y no lee imágenes, componentes Loop ni archivos compartidos en la conversación."
  },
  {
    id: "texto-a-tabla", app: "Word",
    title: "De párrafos sueltos a una tabla",
    goal: "Convertir un texto con datos mezclados en una tabla que se pueda revisar y completar.",
    text: "Convierte el texto seleccionado en una tabla con estas columnas: [columna 1], [columna 2], [columna 3] y estado. Una fila por cada [tarea, proveedor o incidencia]. Si un dato no aparece en el texto, deja la celda vacía en lugar de suponerlo y ordena las filas por [criterio]. Debajo de la tabla, indica qué filas tienen celdas vacías.",
    tip: "Selecciona el texto antes de abrir Copilot. Si la tabla no queda como esperabas, ajústala con otra instrucción, por ejemplo añadir una columna vacía para el seguimiento."
  },
  {
    id: "adaptar-a-otra-audiencia", app: "PowerPoint",
    title: "La misma presentación para otro público",
    goal: "Reaprovechar una presentación ya hecha ante un público con otras prioridades.",
    text: "Adapta las diapositivas [números] para [nueva audiencia], que ya conoce [lo que sabe] y tiene que decidir sobre [lo que le importa]. Reescribe los títulos para que respondan a sus prioridades, cambia la jerga interna por términos que entienda y quita los detalles que no necesita. No modifiques ninguna cifra. Al terminar, resume qué has cambiado en cada diapositiva.",
    tip: "Funciona con la edición de Copilot desde el chat de PowerPoint para Microsoft 365 (Windows, Mac y web). Guarda antes una copia: los cambios se aplican sobre la presentación, y en presentaciones muy grandes puede no completarse."
  }

]);

window.GUIDES = window.GUIDES.concat([
  {
    slug: "cuadernos-de-copilot",
    title: "Cuadernos de Copilot: qué son y cómo crear tu primer cuaderno",
    app: "Agentes", minutes: 6,
    summary: "Un cuaderno de Copilot reúne tus archivos, chats y notas en un solo espacio y responde solo con ese material. Cómo crearlo paso a paso, qué pedirle y en qué se diferencia del chat y de OneNote.",
    body: `
<p>Un cuaderno de Copilot es un espacio de trabajo con inteligencia artificial en el que reúnes todo lo que tiene que ver con un proyecto: conversaciones con Copilot, archivos de Microsoft 365, páginas, notas de reuniones y enlaces. A partir de ahí, Copilot responde sobre ese conjunto y no sobre todo lo que podría encontrar en tu cuenta.</p>
<h2>La diferencia está en el alcance</h2>
<p>En el chat normal, Copilot busca por todo lo que tu cuenta puede ver. En un cuaderno, según la documentación de Microsoft, las respuestas se basan únicamente en las referencias que has añadido. Es una ventaja clara cuando necesitas rigor: si la respuesta sale mal, sabes en qué material buscar el origen.</p>
<h2>Cómo montar uno útil</h2>
<ol>
<li>Crea el cuaderno desde el apartado de Cuadernos de la aplicación de Copilot, o desde OneNote en Windows.</li>
<li>Añade solo las fuentes buenas: la versión vigente del plan, las actas, el presupuesto. Los borradores obsoletos contaminan las respuestas.</li>
<li>Escribe unas instrucciones personalizadas con el tono, el formato y las reglas de ese proyecto.</li>
<li>Pregunta, y cuando algo salga bien, guárdalo como página dentro del propio cuaderno.</li>
</ol>
<p>Las referencias se mantienen al día cuando los archivos originales cambian, de modo que no hace falta volver a subir cada versión.</p>
<h2>Qué se le puede pedir</h2>
<p>Un resumen con fuentes, un cuadro de riesgos, la comparación entre dos versiones de un documento o una lista de contradicciones entre actas y presupuesto. Hay prompts preparados en la <a href="#prompts">biblioteca</a>, bajo Agentes y espacios.</p>
<p>Microsoft también ofrece resúmenes en audio de los cuadernos, y la lista de idiomas que admite incluye el español.</p>
<h2>Disponibilidad y límites</h2>
<p>Quién puede usar los cuadernos ha ido cambiando: primero con licencia de Microsoft 365 Copilot, después también con Copilot Chat y con algunas suscripciones personales, según los anuncios de Microsoft. La cuenta necesita además almacenamiento en OneDrive o SharePoint. Si no ves la opción de Cuadernos, pregunta a tu administrador antes de pensar que no existe.</p>
<p>Un cuaderno no sustituye a OneNote: OneNote sirve para tomar notas por secciones y páginas, mientras que el cuaderno de Copilot sirve para consultar un conjunto de fuentes.</p>
<h2>Sobre compartirlos</h2>
<p>Los cuadernos se pueden compartir, pero conviene revisar qué permisos tienen los archivos que has añadido. Antes de pasarlo a alguien, comprueba que esa persona también tiene permiso sobre los archivos que contiene.</p>
<h2>Preguntas frecuentes</h2>
<p><strong>¿Qué es un cuaderno en Copilot, en una frase?</strong> Un espacio de proyecto donde juntas archivos, notas y conversaciones para que Copilot responda solo a partir de ese material.</p>
<p><strong>¿Para qué sirve un cuaderno de Copilot?</strong> Para trabajar un proyecto concreto sin que se cuele información de otros: preparar un informe con sus fuentes, comparar versiones de un documento, sacar riesgos o pendientes de unas actas, o dar a alguien nuevo una forma rápida de ponerse al día.</p>
<p><strong>¿En qué se diferencia del chat de Copilot?</strong> El chat busca en todo lo que tu cuenta puede ver; el cuaderno se limita a las referencias que has añadido. Por eso es más fácil comprobar de dónde sale cada respuesta.</p>
<p><strong>¿Es lo mismo que un bloc de notas de OneNote?</strong> No. OneNote es para tomar y ordenar notas; el cuaderno de Copilot es para consultar un conjunto de fuentes, aunque puedas crearlo también desde OneNote.</p>
<p><strong>¿Necesito licencia de pago?</strong> Depende de tu cuenta y de lo que haya activado tu organización, y Microsoft ha ido ampliando el acceso. Si no ves la opción, pregunta a tu administrador.</p>
<p>Si en vez de reunir fuentes quieres que Copilot investigue o analice datos por su cuenta, eso lo hacen los agentes <a href="#guia-researcher-y-analyst">Researcher y Analyst</a>: otra forma de trabajar, complementaria a los cuadernos.</p>
<p>Y si quieres este método ya convertido en material de trabajo, el <a href="/kit-investigacion-copilot/">Kit de investigación con Copilot</a> reúne 40 prompts listos para copiar, 5 flujos completos paso a paso con Cuadernos y Researcher y una plantilla de cuaderno modelo con ejemplos rellenos.</p>`
  },
  {
    slug: "pages-de-copilot",
    title: "Copilot Pages: de la respuesta al documento compartido",
    app: "Agentes", minutes: 5,
    summary: "Cómo guardar lo que sale bien en el chat y seguir trabajándolo con otras personas.",
    body: `
<p>Una respuesta de Copilot desaparece entre mensajes. Pages resuelve eso: convierte una respuesta en una página editable que se abre junto al chat y que puedes seguir mejorando tú, Copilot y quienes la compartan.</p>
<h2>Cómo se usa</h2>
<p>Tras una respuesta que te interesa, pulsa la opción de editar en Pages que aparece debajo. Se abre una página al lado del chat. Desde ahí puedes escribir directamente, o pedirle a Copilot que amplíe una sección, recorte otra o cambie el tono. También puedes hacerle preguntas sobre lo que dice la página.</p>
<h2>Cuándo conviene</h2>
<ul>
<li>Cuando una conversación ha producido algo que quieres conservar: un plan, una tabla, una lista de preguntas.</li>
<li>Cuando varias personas tienen que aportar al mismo texto.</li>
<li>Cuando quieres pasar un borrador a Word sin copiar y pegar, porque una página se puede convertir en documento de Word.</li>
</ul>
<h2>Más que texto</h2>
<p>Las páginas admiten también tablas, listas y elementos visuales como gráficos. Una buena forma de empezar es pedir una tabla con columnas definidas y rellenar después lo que falte.</p>
<h2>Un flujo que funciona</h2>
<p>Empieza en el chat con una pregunta amplia y una lluvia de ideas. Cuando salga algo bueno, llévalo a una página. Ahí se ordena: secciones, orden, marcadores para lo pendiente. Después comparte la página con tu equipo para que comente o edite, y cierra pasando el resultado a Word si necesita formato definitivo. El prompt <a href="#prompts">De una conversación a una página de trabajo</a> ayuda con el primer paso.</p>
<h2>Detalles que conviene saber</h2>
<p>Las páginas trabajan con contenido de Microsoft 365 al que ya tienes permiso. Las fuentes externas pueden no estar totalmente soportadas. La disponibilidad depende de tu cuenta y de lo que haya decidido activar tu organización, y Microsoft indica que Pages está disponible también para quienes no tienen la licencia de pago de Copilot, siempre que cuenten con almacenamiento en OneDrive o SharePoint. Hay además una versión para cuentas personales con funciones más básicas.</p>`
  },
  {
    slug: "crear-un-agente",
    title: "Cómo crear un agente en Copilot paso a paso: constructor y Copilot Studio",
    app: "Agentes", minutes: 11,
    summary: "Crear un agente en Copilot Studio o en Microsoft 365 Copilot, paso a paso: dónde se hace, qué escribir en cada campo, cómo probarlo, cómo publicarlo y qué licencia hace falta.",
    body: `
<p>La guía de <a href="#guia-agentes-primeros-pasos">primeros pasos con agentes</a> explica cuándo tiene sentido crear uno. Esta va un nivel más abajo: qué hacer exactamente para crear tu agente, primero en el constructor de agentes de Microsoft 365 Copilot y después en Copilot Studio, la herramienta para agentes más completos.</p>
<h2>Constructor o Copilot Studio: cuál elegir</h2>
<ul>
<li><strong>Constructor de agentes de Microsoft 365 Copilot.</strong> Para un agente que responde con instrucciones y unas fuentes concretas, para ti o para tu equipo. No requiere conocimientos técnicos.</li>
<li><strong>Copilot Studio.</strong> Para agentes que necesitan herramientas y acciones, conectarse a otros sistemas, publicarse en varios canales o seguir un ciclo de pruebas y versiones más serio.</li>
</ul>
<p>Si dudas, empieza por el constructor: lo que aprendas escribiendo instrucciones vale igual en Copilot Studio.</p>
<h2>Parte 1: crear un agente en Microsoft 365 Copilot</h2>
<h2>Dónde está</h2>
<p>Abre la aplicación de Microsoft 365 Copilot y busca la opción de crear agente en el panel lateral. Los nombres exactos de los menús pueden variar según tu idioma y la versión que tenga tu organización. Lo que puedes hacer también depende de tu licencia, según indica Microsoft.</p>
<h2>Dos pestañas, dos formas de trabajar</h2>
<p>En la pestaña de descripción cuentas con tus palabras qué quieres, y el constructor va rellenando nombre, descripción e instrucciones mientras conversas. En la pestaña de configuración ajustas a mano esos campos y añades conocimiento y preguntas de ejemplo. Una tercera pestaña de prueba te deja comprobar el resultado antes de compartirlo.</p>
<h2>Qué escribir en cada campo</h2>
<p><strong>Nombre y descripción.</strong> Pensados para quien lo vea en una lista: «Asistente de compras: resuelve dudas sobre el proceso de pedidos».</p>
<p><strong>Instrucciones.</strong> Es el campo decisivo. Un esquema que funciona:</p>
<ol>
<li>Quién eres y a quién ayudas.</li>
<li>Qué fuentes usas y en qué orden de prioridad.</li>
<li>Cómo respondes: formato, extensión, idioma.</li>
<li>Qué no haces.</li>
<li>Qué dices cuando no tienes la respuesta.</li>
</ol>
<p><strong>Conocimiento.</strong> Puedes apuntar a elementos de SharePoint o a páginas web públicas, y con licencia de Copilot hay más opciones. Cuanto más acotado el conjunto, mejor responde.</p>
<p><strong>Preguntas de ejemplo.</strong> Las que verá quien abra el agente. Son una guía de uso y a la vez una prueba: si tu propio ejemplo falla, algo falla en las instrucciones.</p>
<h2>Probar con mala intención</h2>
<p>Antes de compartir, prueba diez preguntas. Ocho que debería saber, y dos que no debería poder responder. Si inventa respuestas a las dos últimas, endurece la instrucción sobre lo que hace cuando no sabe.</p>
<h2>Compartirlo</h2>
<p>Decide si es solo para ti, para un grupo o para toda la organización. Empieza con un grupo pequeño de dos o tres personas que lo usen de verdad durante una semana, y mejora con lo que encuentren.</p>
<h2>Parte 2: crear un agente en Copilot Studio</h2>
<p>Si necesitas conectar sistemas externos, flujos más complejos o control de versiones, Copilot Studio es el paso siguiente, y Microsoft permite llevar allí un agente creado en el constructor ligero. Los pasos siguientes resumen la guía de inicio rápido de Microsoft Learn (actualizada en septiembre de 2026). Copilot Studio cambia a menudo y tiene una «nueva experiencia» que se activa con un interruptor, así que los nombres de los botones pueden no coincidir del todo con lo que ves.</p>
<ol>
<li><strong>Entra en Copilot Studio</strong> con tu cuenta de trabajo en copilotstudio.microsoft.com. Llegas a la página de inicio.</li>
<li><strong>Describe el agente.</strong> En el cuadro de la página de inicio escribe qué quieres que haga, con hasta 1.024 caracteres. Sirve el mismo esquema de instrucciones de la parte 1: a quién ayuda, con qué fuentes, cómo responde y qué no hace.</li>
<li><strong>Revisa la página de resumen.</strong> Copilot Studio genera el nombre, la descripción y las instrucciones, y propone fuentes de conocimiento, herramientas, desencadenadores y canales. Las sugerencias son solo eso: acepta las que encajen y descarta el resto. Las sugerencias que no aceptes no se guardan.</li>
<li><strong>Añade conocimiento.</strong> En la sección de conocimiento, añade las fuentes: sitios web públicos, SharePoint u otras que te ofrezca tu entorno. Igual que en el constructor, menos fuentes y mejor elegidas dan respuestas más fiables.</li>
<li><strong>Prueba en el panel de prueba.</strong> Conversa con el agente en el panel lateral, cambia las instrucciones en la página de resumen y vuelve a probar. Para cambiar el saludo inicial, edita el tema de inicio de la conversación desde el propio panel de prueba.</li>
<li><strong>Añade preguntas sugeridas.</strong> Son las que verá quien abra el agente en Teams y Microsoft 365 Copilot (hasta diez). No aparecen en el panel de prueba de Copilot Studio.</li>
<li><strong>Publica.</strong> Pulsa Publicar y confirma. Después eliges dónde estará disponible: un sitio web de demostración para enseñarlo, o los canales que haya habilitado tu organización, como Teams y Microsoft 365 Copilot.</li>
</ol>
<p>Si no ves el cuadro para describir el agente, tu entorno no admite la creación en lenguaje natural y tendrás que crearlo desde la opción de nuevo agente. Si es la primera vez, pide a quien administre la plataforma en qué entorno debes trabajar.</p>
<h2>Licencias de Copilot Studio</h2>
<p>La guía de Microsoft se refiere a las suscripciones independientes de Copilot Studio. Con la licencia de prueba puedes crear y probar agentes en el panel de prueba, pero no publicarlos. Si tu organización solo tiene Copilot Studio a través de Teams, el camino es distinto y Microsoft remite a otra guía. Antes de construir nada para un grupo grande, confirma con tu administrador qué licencia tienes y cómo se factura el consumo.</p>
<h2>Errores habituales al crear un agente</h2>
<ul>
<li>Instrucciones vagas («ayuda con dudas de RR. HH.») en lugar de un encargo concreto con límites.</li>
<li>Demasiadas fuentes, algunas desactualizadas, que se contradicen entre sí.</li>
<li>No decirle qué hacer cuando no sabe la respuesta.</li>
<li>Publicar para toda la organización sin una semana de prueba con un grupo pequeño.</li>
</ul>
<p>Para la mayoría de usos cotidianos, el constructor de Microsoft 365 Copilot suele bastar. Copilot Studio merece la pena cuando el agente tiene que hacer cosas, no solo responder.</p>
<h2>Preguntas frecuentes sobre crear un agente en Copilot Studio</h2>
<p><strong>¿Cómo crear un agente en Copilot Studio, en resumen?</strong> Entra en copilotstudio.microsoft.com con tu cuenta de trabajo, describe en la página de inicio qué quieres que haga el agente, revisa el nombre, la descripción y las instrucciones que genera, añade las fuentes de conocimiento, pruébalo en el panel de prueba y pulsa Publicar para elegir en qué canales estará disponible.</p>
<p><strong>¿Cuál es la diferencia entre el constructor de agentes y Copilot Studio?</strong> El constructor de Microsoft 365 Copilot sirve para agentes que responden a partir de instrucciones y unas fuentes concretas, sin perfil técnico. Copilot Studio es para agentes que ejecutan acciones, se conectan a otros sistemas, se publican en varios canales o necesitan un ciclo de pruebas y versiones más serio.</p>
<p><strong>¿Se puede crear un agente sin pagar Copilot Studio?</strong> Con la licencia de prueba se puede crear y probar en el panel de prueba, pero no publicar. Y si tu organización solo tiene Copilot Studio a través de Teams, el camino y los límites son otros: confirma con tu administrador qué licencia tienes antes de construir nada para un grupo grande.</p>
<p><strong>¿Cuánto cuesta mantener un agente creado en Copilot Studio?</strong> Depende del consumo en Copilot Credits y de cuántas personas que lo usan tienen licencia de Microsoft 365 Copilot. La guía de <a href="#guia-copilot-studio-creditos-licencias">créditos y licencias de Copilot Studio</a> explica las tarifas por función, qué uso cubre la licencia y qué pasa cuando se agota la capacidad comprada.</p>
<p>Y si todavía no tienes claro si necesitas un agente o te basta un buen prompt, compara primero con la <a href="#prompts">biblioteca de prompts</a>: a veces la tarea se resuelve sin crear nada.</p>`
  },
  {
    slug: "researcher-y-analyst",
    title: "Researcher y Analyst en Copilot: qué son y cuándo usar cada uno",
    app: "Agentes", minutes: 6,
    summary: "Researcher investiga por ti en la web y en tus archivos de trabajo; Analyst analiza los datos de tus hojas de Excel. Cuándo usar cada uno, qué pedirles con ejemplos y cómo comprobar lo que devuelven.",
    body: `
<p>Entre los agentes que vienen preparados en Microsoft 365 Copilot hay dos pensados para trabajo de fondo: Researcher y Analyst. Los dos dedican más tiempo a razonar que el chat habitual, y tardan más en responder.</p>
<h2>Researcher: investigar con varias fuentes</h2>
<p>Está pensado para investigaciones de varios pasos: combina la búsqueda en tu información de trabajo con fuentes de la web y entrega un informe. Sirve para preparar una reunión con un cliente, entender un mercado nuevo o redactar el estado de la cuestión sobre un tema.</p>
<p>Un buen encargo incluye la decisión que debe apoyar el informe, no solo el tema. «Investiga la subida de precios de nuestro proveedor» da menos que «investiga la subida de precios de nuestro proveedor para decidir si renegociamos o cambiamos».</p>
<h2>Analyst: de los datos a las conclusiones</h2>
<p>Analyst trabaja con datos en bruto y los convierte en conclusiones. Es útil para hojas de cálculo grandes, comparaciones por periodos o para detectar patrones. Pídele que explique cómo ha llegado al resultado, para poder repetir el cálculo a mano.</p>
<h2>Lo que conviene saber</h2>
<p>Microsoft los presentó con una cuota limitada de consultas mensuales por usuario con licencia, y el límite ha podido cambiar desde entonces. También indicó diferencias en los idiomas disponibles entre los dos agentes. Consulta con tu administrador qué condiciones tiene tu organización.</p>
<h2>Cómo comprobar el resultado</h2>
<ul>
<li>Revisa las fuentes citadas: abre dos o tres, sobre todo las de las afirmaciones que más pesan.</li>
<li>Pide una sección con lo que no ha podido confirmar.</li>
<li>Compara una cifra clave con otra fuente independiente.</li>
</ul>
<p>El prompt <a href="#prompts">Investigación para una decisión</a> reúne estas ideas.</p>
<h2>Cuándo no merece la pena</h2>
<p>Para una consulta rápida, el chat normal es más ágil. Reserva estos agentes para encargos que justifiquen esperar y revisar un informe largo.</p>
<p>Y lo que Researcher encuentre puedes guardarlo en un <a href="#guia-cuadernos-de-copilot">cuaderno de Copilot</a>, para seguir preguntando sobre ese material sin volver a reunirlo.</p>
<p>Los prompts y flujos de esta guía están desarrollados, listos para copiar y pegar, en el <a href="/kit-investigacion-copilot/">Kit de investigación con Copilot</a>: 40 prompts organizados por tarea, 5 flujos completos paso a paso y una checklist de verificación para revisar lo que estos agentes devuelven.</p>`
  },
  {
    slug: "cowork-y-skills",
    title: "Cowork y skills: delegar tareas completas",
    app: "Agentes", minutes: 7,
    summary: "Qué hace Copilot Cowork, qué son las skills y cómo mantener el control de lo que ejecuta.",
    body: `
<p>El chat te da texto; Cowork hace cosas. Según la documentación de Microsoft, Copilot Cowork puede enviar correos, programar reuniones, crear documentos, publicar en Teams y gestionar tu calendario, y tú apruebas cada acción antes de que ocurra.</p>
<h2>Chat y Cowork, dos modos</h2>
<p>El chat sirve para generar contenido y respuestas dentro de una conversación. Cowork sirve para tareas de varios pasos entre aplicaciones: ordenar tu bandeja, organizar tu semana o preparar una reunión son tareas que Microsoft propone como punto de partida.</p>
<h2>Qué es una skill</h2>
<p>Una skill es un flujo de trabajo descrito con instrucciones, que da a Cowork experiencia en un tipo de tarea. Cowork incluye skills propias para trabajos habituales, y puedes añadir las tuyas. Microsoft documenta que las skills personalizadas se guardan como carpetas en tu OneDrive, cada una con un archivo de instrucciones, y que Cowork las descubre al empezar cada conversación. En la documentación se menciona un límite de veinte skills personalizadas, y conviene confirmar la cifra vigente en la página oficial.</p>
<h2>Cómo escribir una buena skill</h2>
<ol>
<li>Un solo trabajo por skill: «preparar el informe semanal», no «gestionar mi semana».</li>
<li>Pasos numerados y en orden.</li>
<li>Formato exacto del resultado, con un ejemplo corto.</li>
<li>Una regla de seguridad explícita: qué no hacer sin pedir permiso.</li>
</ol>
<h2>Extender con plugins</h2>
<p>Los plugins del almacén de aplicaciones de Microsoft 365 añaden skills y conexiones a otros servicios. Normalmente los instala un administrador o se publican por un proceso de aprobación.</p>
<h2>Control y requisitos</h2>
<p>Cowork exige licencia de Microsoft 365 Copilot, y un administrador decide quién puede usarlo en tu organización. Algunas capacidades se facturan por consumo, según la página de precios de Microsoft. Antes de montar nada serio, habla con tu administrador.</p>
<p>Mientras tanto, la regla útil es sencilla: pide siempre que Cowork te enseñe la acción antes de ejecutarla, sobre todo si implica enviar, borrar o mover algo. Un ejemplo está en la <a href="#prompts">biblioteca</a>, en el prompt de plan de semana con aprobación previa.</p>`
  },
  {
    slug: "kits-de-marca",
    title: "Kit de marca en Copilot: cómo crear tu brand kit y usarlo en PowerPoint",
    app: "PowerPoint", minutes: 6,
    summary: "Un kit de marca hace que Copilot genere presentaciones con tu logotipo, tus colores y tus fuentes, no con los suyos. Qué contiene, quién puede crearlo y cómo aplicarlo en PowerPoint paso a paso.",
    body: `
<p>Una presentación generada por IA suele salir con el aspecto del propio programa. Un kit de marca (<em>brand kit</em> en la interfaz en inglés) resuelve eso: reúne plantillas, colores, tipografías, logotipos, imágenes y voz de marca para que Copilot los use cuando genera contenido.</p>
<h2>Qué puede incluir un kit</h2>
<ul>
<li>Plantillas de PowerPoint y de otros materiales.</li>
<li>Colores y fuentes.</li>
<li>Logotipos e imágenes aprobadas.</li>
<li>Una guía de marca en PDF, que Copilot puede usar también para revisar si una presentación la cumple.</li>
<li>Descripciones de la voz y el tono de la marca.</li>
</ul>
<h2>Kits oficiales y personales</h2>
<p>Microsoft distingue entre kits oficiales, que gestionan los responsables de marca (<em>brand kit managers</em>) y se ofrecen a toda la organización, y kits personales, visibles solo para quien los crea. Para ser responsable de marca, el administrador de TI tiene que designarte, y tras la designación puede tardar hasta 24 horas en activarse el permiso, según la documentación.</p>
<h2>Dónde se crea</h2>
<p>En el apartado Crear de la aplicación de Microsoft 365 Copilot, dentro de la opción de kits de marca. Ahí das nombre al kit, subes los recursos y, si quieres, tu guía de marca. Los cambios se guardan automáticamente y quedan disponibles para el resto de la organización cuando el kit es oficial.</p>
<h2>Usarlo en PowerPoint</h2>
<ol>
<li>Abre la presentación y el panel de Copilot.</li>
<li>Pulsa el botón +.</li>
<li>Elige la opción de seleccionar marca.</li>
<li>Escoge el kit y escribe tu prompt.</li>
</ol>
<p>Existe además una opción de adherencia estricta para cuando importa más respetar los diseños aprobados que dar libertad creativa.</p>
<h2>Más allá de las diapositivas</h2>
<p>Los kits también se aplican a imágenes, pósters, banners e infografías creados desde Crear, con la marca y el color elegidos de antemano.</p>
<h2>Requisitos</h2>
<p>Crear kits requiere cuenta de trabajo o centro educativo y licencia de Copilot, y la documentación de Microsoft menciona distintos niveles según el servicio, así que confirma con tu administrador qué te corresponde. Prueba el kit con una presentación real antes de lanzarlo a toda la organización. Un prompt de partida está en la <a href="#prompts">biblioteca</a>.</p>`
  },
  {
    slug: "teams-copilot-reuniones-transcripcion",
    title: "Copilot en reuniones de Teams: por qué a veces no responde y cómo se configura",
    app: "Teams", minutes: 6,
    summary: "Los tres modos de uso en una reunión, qué cambia con la transcripción y qué puede decidir cada organizador.",
    body: `
<p>Hay reuniones de Teams en las que Copilot responde a todo y otras en las que el botón ni aparece. Casi nunca es un fallo. Depende de tres capas que se combinan: la política que ha fijado el administrador, lo que elige el organizador en las opciones de la reunión y si hay una transcripción en marcha. Conocerlas ahorra tiempo cuando alguien pregunta por qué a ti no te funciona.</p>
<p>Esta guía sirve a quien organiza reuniones y a quien asiste con licencia de Microsoft 365 Copilot. También a quien administra un tenant pequeño y quiere entender qué valor conviene dejar por defecto. Los datos proceden de la página de Microsoft Learn sobre la gestión de Copilot en reuniones y eventos de Teams, actualizada en octubre de 2026. Los nombres exactos de las opciones pueden aparecer traducidos de otra manera en tu Teams.</p>
<h2>Los tres valores posibles de una reunión</h2>
<p>Cada reunión tiene uno de estos tres estados para Copilot:</p>
<ul>
<li><strong>Solo durante la reunión.</strong> Copilot trabaja con datos de voz a texto temporales, que no se guardan cuando la reunión termina. Si una persona con licencia lo activa, funciona para todos los asistentes con licencia.</li>
<li><strong>Durante y después de la reunión.</strong> Una vez iniciada la transcripción, quienes tienen licencia pueden consultar a Copilot mientras dura la reunión y también al acabar.</li>
<li><strong>Desactivado.</strong> Nadie puede usar Copilot en esa reunión. Al apagarlo, se desactivan también la grabación y la transcripción.</li>
</ul>
<p>Cada asistente con licencia hace sus preguntas en privado: lo que preguntas tú no lo ve el resto.</p>
<h2>Cómo se combina con la transcripción</h2>
<p>La política de transcripción y la opción del organizador se cruzan. Según la tabla de Microsoft, con la transcripción permitida y la opción «solo durante», Copilot funciona durante la reunión y, para usarlo después, alguien debe iniciar una transcripción. Con la transcripción no permitida y la opción «solo durante», sigue funcionando en directo con datos temporales, y si otra persona con permiso inicia la transcripción, Copilot queda disponible también después para la parte transcrita. Con la opción «durante y después» y sin transcripción, quienes tienen licencia no pueden usarlo mientras nadie con permiso la inicie.</p>
<h2>Lo que decide el administrador</h2>
<p>La política de reunión tiene un ajuste de Copilot en el apartado de grabación y transcripción, con cuatro valores:</p>
<ol>
<li><strong>Activado.</strong> Por defecto, solo durante la reunión. El organizador puede cambiarlo.</li>
<li><strong>Activado con transcripción guardada obligatoria.</strong> Por defecto, durante y después. Es el valor que la página indica como predeterminado y el organizador no puede modificarlo.</li>
<li><strong>Activado con transcripción guardada por defecto.</strong> Por defecto, durante y después, pero el organizador puede cambiarlo.</li>
<li><strong>Desactivado.</strong> Por defecto, sin Copilot. El organizador puede activarlo en su reunión.</li>
</ol>
<p>Las políticas se asignan a usuarios o grupos, así que dos compañeros del mismo equipo pueden tener comportamientos distintos.</p>
<h2>Qué hacer si no ves Copilot</h2>
<ol>
<li>Confirma que tu cuenta tiene licencia de Microsoft 365 Copilot: la documentación describe esta función para usuarios con licencia.</li>
<li>Mira las opciones de la reunión y comprueba qué modo eligió el organizador.</li>
<li>Comprueba si hay una transcripción iniciada, sobre todo si necesitas consultar después de la reunión.</li>
<li>Descarta que la reunión tenga cifrado de extremo a extremo, porque en ese caso Copilot no está disponible.</li>
<li>Si todo encaja y sigue sin aparecer, pide al administrador que revise tu política de reunión.</li>
</ol>
<h2>Un prompt para usar durante la reunión</h2>
<p>Cuando la reunión lleva media hora y la agenda se ha desordenado, esta consulta ayuda a cerrar bien:</p>
<p><em>«Con lo hablado hasta ahora, dime qué puntos de la agenda no hemos tratado, qué acuerdos se han mencionado sin fecha y qué dos preguntas deberíamos plantear antes de terminar. Si algo no consta en la conversación, dilo».</em></p>
<p>Lo útil es la última frase: obliga a distinguir lo que se dijo de lo que Copilot supone.</p>
<h2>Límites y cuándo no conviene usarlo</h2>
<ul>
<li>No funciona en reuniones con cifrado de extremo a extremo ni, según la página, en GCC High.</li>
<li>En eventos con audiencia grande, solo el organizador, los coorganizadores y los presentadores pueden usarlo.</li>
<li>Apagar la transcripción no borra todo rastro: según las políticas de retención de Microsoft Purview de tu organización, las preguntas y respuestas de Copilot pueden conservarse con fines de cumplimiento.</li>
<li>La documentación consultada no aclara si los invitados externos pueden usarlo ni qué idiomas admite. No lo des por hecho y pruébalo antes de una reunión importante.</li>
<li>En reuniones con información muy delicada, conviene acordar antes si se activa. Si no se quiere que se use, la opción es desactivarlo en esa reunión.</li>
</ul>
<h2>Comprobaciones antes de empezar</h2>
<ul>
<li>El modo elegido para la reunión es el que necesitas.</li>
<li>Alguien con permiso iniciará la transcripción si vas a consultar después.</li>
<li>Quienes asisten han sido avisados de que Copilot estará activo.</li>
<li>Lo que Copilot atribuya a una persona se contrasta con la grabación, como se explica en la guía de <a href="#guia-teams-reuniones-con-memoria">reuniones que dejan algo útil</a> y en la de <a href="#guia-revisar-y-proteger">revisión y protección</a>.</li>
</ul>`
  },
  {
    slug: "copilot-permisos-y-etiquetas",
    title: "Qué puede ver Copilot: permisos, etiquetas de confidencialidad y lo que se guarda",
    app: "Chat", minutes: 7,
    summary: "Cómo respeta Copilot los permisos, qué cambia con el cifrado y las etiquetas, y qué queda registrado de cada consulta.",
    body: `
<p>Cuando alguien pregunta «¿puede Copilot ver mis archivos?», la respuesta corta es que ve lo que tú ya puedes ver. La respuesta útil tiene más capas: qué incluye ese «lo que puedes ver», cómo se comporta con documentos cifrados o etiquetados y qué se conserva de cada pregunta. Esta guía resume esas capas a partir de dos páginas de Microsoft Learn, la de privacidad y seguridad de Copilot (actualizada el 3 de noviembre de 2026) y la de consideraciones de Microsoft Purview (30 de junio de 2026). Va dirigida a quien usa Copilot con licencia de trabajo y a quien tiene que responder dudas de su equipo.</p>
<h2>Qué datos puede consultar</h2>
<p>Copilot combina el modelo de lenguaje con el contenido al que tu cuenta tiene acceso a través de Microsoft Graph: correos, chats, reuniones, calendario, contactos y documentos de SharePoint y OneDrive. Microsoft indica que solo muestra datos de la organización sobre los que cada persona tiene, como mínimo, permiso de lectura. También puede trabajar con el archivo que tengas abierto en una aplicación de Office, esté guardado donde esté.</p>
<p>La consecuencia práctica es incómoda: Copilot no crea permisos, pero hace más fácil encontrar lo que ya estaba demasiado abierto. Un documento compartido por error con toda la empresa puede aparecer en una respuesta con la misma facilidad con que aparece en una búsqueda.</p>
<h2>Cifrado y etiquetas de confidencialidad</h2>
<p>Según la página de Purview, Copilot respeta los derechos de uso de los contenidos cifrados con Microsoft Purview Information Protection. El permiso que importa se llama EXTRACT, que en el portal aparece como copiar y extraer contenido. Sin él, Copilot no resume ese contenido, aunque puede citarlo con un enlace. Algunos casos concretos que menciona la documentación:</p>
<ul>
<li>Si un elemento solo tiene permiso de visualización y está abierto, no puedes usar Copilot en esa aplicación con él.</li>
<li>Una política de prevención de pérdida de datos puede impedir que Copilot resuma archivos o correos con determinadas etiquetas.</li>
<li>El contenido protegido con Double Key Encryption no es accesible para Copilot ni para los agentes.</li>
<li>Las etiquetas aplicadas a un equipo, un sitio o un grupo no se heredan en los elementos que contienen.</li>
<li>Las etiquetas que protegen reuniones y chats de Teams no las reconoce Copilot.</li>
</ul>
<p>Cuando Copilot genera contenido a partir de elementos etiquetados, la etiqueta se puede heredar. Una etiqueta heredada sustituye a una manual de menor prioridad, pero no a una de mayor prioridad. Si la herencia no se puede aplicar, por ejemplo porque el destino es de solo lectura, el texto no se añade.</p>
<h2>Qué se guarda de cada consulta</h2>
<p>Microsoft explica que se almacena tu prompt, la respuesta de Copilot y las citas que la respaldan, cifrados en reposo. Los administradores pueden aplicar políticas de retención de Purview a esas interacciones, y tú puedes borrar tu historial de actividad de Copilot desde tu cuenta. Para los equipos de cumplimiento hay un matiz: la auditoría registra que hubo actividad de búsqueda, pero no el texto del prompt ni de la respuesta. Para ver el texto hace falta eDiscovery o el explorador de actividad de DSPM for AI. En Teams, si las transcripciones están desactivadas, no hay auditoría, eDiscovery ni retención de lo que Copilot hizo en esa reunión.</p>
<h2>Entrenamiento y ubicación de los datos</h2>
<p>Según Microsoft, los prompts, las respuestas y los datos a los que Copilot accede mediante Graph no se usan para entrenar los modelos de lenguaje fundacionales. Sobre la ubicación, la página explica que el tráfico de usuarios de la Unión Europea permanece dentro del límite de datos de la UE. La misma página indica que los modelos de Anthropic, que actúan como subprocesador, están excluidos actualmente de ese límite, y que el administrador decide si se usan. Si tu organización tiene requisitos estrictos de residencia, pregunta qué modelos están activados.</p>
<h2>Cómo comprobar tu propio caso</h2>
<ol>
<li>Pregunta a Copilot por un asunto que sepas que está en un sitio compartido amplio y mira si lo encuentra. Es una prueba rápida de cuánto está abierto.</li>
<li>Abre un documento con etiqueta de confidencialidad y pide un resumen. Si se niega o solo da un enlace, la protección está funcionando.</li>
<li>Revisa con tu administrador qué política de retención se aplica a las interacciones con Copilot.</li>
<li>Pregunta qué modelos y qué plugins tiene activados la organización.</li>
</ol>
<h2>Límites y cuándo no basta con esta guía</h2>
<ul>
<li>Las dos páginas consultadas no explican herramientas concretas para reducir el sobrecompartido ni su licencia, así que no las tratamos aquí. Consulta la documentación de SharePoint y Purview con tu administrador.</li>
<li>La documentación puede cambiar entre actualizaciones. Las fechas de cada página están arriba.</li>
<li>Esta guía no es asesoramiento legal ni de cumplimiento. Si manejas datos personales o regulados, la decisión corresponde a quien se encarga de la protección de datos en tu organización.</li>
</ul>
<h2>Comprobaciones rápidas</h2>
<ul>
<li>Sé qué carpetas y sitios compartidos tienen acceso amplio.</li>
<li>Los documentos delicados llevan la etiqueta adecuada y su cifrado permite o impide extraer contenido según lo previsto.</li>
<li>Mi equipo sabe qué se guarda de cada consulta y durante cuánto tiempo.</li>
</ul>
<p>Para el repaso de lo que sale en las respuestas, tienes la guía de <a href="#guia-revisar-y-proteger">revisión y protección</a>, y para ordenar la adopción en un equipo, el <a href="#guia-plan-30-dias">plan de 30 días</a>.</p>`
  },
  {
    slug: "copilot-busqueda-web-bing",
    title: "Búsqueda web en Copilot: qué sale a Bing, qué se queda dentro y cómo se controla",
    app: "Chat", minutes: 6,
    summary: "Qué consulta Copilot en la web, qué datos incluye la consulta, qué condiciones la rigen y cómo se desactiva.",
    body: `
<p>Cuando Copilot responde con una cifra de ayer o con un dato de actualidad, no lo ha sacado de tus archivos: ha consultado la web. Esa consulta pasa por Bing y se rige por reglas distintas de las que protegen tus documentos de trabajo. Esta guía explica qué se envía, qué se queda fuera, quién puede apagar la función y cómo comprobar de dónde sale cada dato. Sirve a quien usa Copilot con cuenta de trabajo y a quien, en su equipo, recibe la pregunta de si lo que se escribe en el chat acaba fuera de la empresa.</p>
<p>Los datos proceden de dos páginas de Microsoft Learn: la de datos, privacidad y seguridad de la búsqueda web en Copilot (actualizada el 3 de noviembre de 2026) y la de gestión de Copilot Chat (24 de septiembre de 2026). Los nombres de los menús pueden variar en tu tenant.</p>
<h2>Qué hace la búsqueda web</h2>
<p>Es una función opcional. Con ella activada, Copilot puede consultar el servicio de búsqueda de Bing cuando la información de la web ayuda a dar una respuesta mejor fundamentada. Quien decide si buscar o no es Copilot, según lo que preguntas: si no hay nada relevante en la web, responde sin ella. En Microsoft Copilot, que también trabaja con tus datos del trabajo, la respuesta puede separar lo que procede de los datos de tu empresa de lo que procede de la web.</p>
<p>La página indica que afecta también a Researcher, que tiene su propio interruptor de búsqueda web en la caja de entrada. Analyst y Cowork no lo tienen a nivel de usuario.</p>
<h2>Qué se envía a Bing y qué no</h2>
<p>Copilot no manda tu pregunta tal cual. Genera una consulta de pocas palabras a partir de ella. Según la documentación, esa consulta no incluye:</p>
<ul>
<li>El prompt completo, salvo que sea muy corto.</li>
<li>Archivos de Microsoft 365 ni archivos que hayas subido a Copilot.</li>
<li>Páginas web o PDF que resumas en Microsoft Edge (esto último, en Copilot Chat).</li>
<li>Datos de identidad de tu cuenta de Entra, como el nombre de usuario, el dominio o el identificador del tenant.</li>
</ul>
<p>Sí se envía la dirección IP del cliente, que Bing usa para localizar resultados. Y en Microsoft Copilot, si escribes con un documento relevante abierto o lo mencionas, ese documento puede influir en la consulta, aunque no se envía entero.</p>
<h2>Dónde acaba la protección empresarial</h2>
<p>Tus prompts y respuestas se guardan en Microsoft 365 y, según Microsoft, no salen del límite del servicio. La consulta generada es otra cosa. La página afirma que el anexo de protección de datos de Microsoft no se aplica a su uso, que tampoco le alcanzan HIPAA ni el límite de datos de la UE y que Microsoft actúa como responsable del tratamiento de esos datos. En sentido contrario, Microsoft documenta que no usa esas consultas para mejorar Bing, para perfiles publicitarios ni para entrenar modelos fundacionales, y que no las comparte con anunciantes.</p>
<p>Si en tu organización hay requisitos estrictos de residencia o contratos de encargo de tratamiento, esta diferencia es la que debe revisar quien se ocupa de la protección de datos.</p>
<h2>Cómo ver qué se ha buscado</h2>
<ol>
<li>En Copilot Chat, abre la sección de citas de una respuesta que use la web.</li>
<li>Lee las consultas exactas enviadas a Bing.</li>
<li>Si aparece algo que no querías que saliera, como el nombre de un cliente, reformula la pregunta sin ese dato.</li>
</ol>
<p>Hay dos límites: las citas no están disponibles en el panel de Copilot dentro de aplicaciones como Word o PowerPoint, y las consultas solo se conservan en el hilo de chat durante 24 horas. Para administradores, existe un registro de las consultas web que permite auditoría y eDiscovery, y el explorador de actividad de DSPM for AI de Purview las muestra junto al prompt y la respuesta. La página no indica plazos de retención.</p>
<h2>Cómo se apaga</h2>
<p><strong>Una persona usuaria</strong> puede desactivarla en la aplicación de Microsoft Copilot, en Configuración, Personalización, Avanzado. La preferencia se mantiene entre sesiones y dispositivos compatibles. Si el administrador la ha desactivado, el interruptor aparece atenuado y no se puede encender.</p>
<p><strong>Un administrador</strong> usa la política «Allow web search in Copilot», disponible en Cloud Policy service para Microsoft 365 y, según la página de gestión, también en la configuración de Copilot Control System del centro de administración. Se puede asignar a usuarios o grupos y tiene tres valores:</p>
<ol>
<li>Activada en Microsoft Copilot y en Copilot Chat.</li>
<li>Desactivada en ambos.</li>
<li>Desactivada en el modo de trabajo de Microsoft Copilot y activada en su modo web y en Copilot Chat. Esta opción también desactiva la búsqueda web en Researcher y Cowork.</li>
</ol>
<p>Si la política no se configura, la búsqueda web está disponible, salvo que la política de experiencias conectadas opcionales de Office esté desactivada. Ojo con esa vía: Microsoft advierte de que restringe Copilot y muchas otras experiencias de Microsoft 365. En los entornos GCC y DoD de Estados Unidos ocurre lo contrario: sin configurar, queda desactivada. Si se apaga en Copilot Chat, las consultas no van a Bing y responde solo con el modelo de lenguaje. Microsoft tampoco recomienda gestionarlo con bloqueos de red.</p>
<h2>Dos prompts para decidir de dónde sale cada dato</h2>
<p>Para una respuesta que solo deba apoyarse en tu material:</p>
<p><em>«Responde únicamente con lo que consta en [documento o reunión]. No uses información de la web. Si falta un dato, dime cuál falta en lugar de completarlo».</em></p>
<p>Y para cuando sí quieres la web, sin mezclar fuentes:</p>
<p><em>«Busca en la web [dato actual] y presenta por separado lo que sale de la web y lo que sale de mis archivos, con la fuente de cada cifra».</em></p>
<p>Un prompt es una petición, no un control. Lo que garantiza que no haya búsqueda es el interruptor de la persona usuaria o la política del administrador.</p>
<h2>Límites y cuándo no conviene usarla</h2>
<ul>
<li>La consulta se redacta a partir de tu prompt. Si escribes datos de un cliente, revisa qué contiene antes de enviarla o desactiva la búsqueda en esa conversación.</li>
<li>Según la página, en Copilot Chat no se pueden invocar archivos, correos ni chats de la organización, así que la web es su fuente de actualidad. Si necesitas tus datos, mira la guía sobre <a href="#guia-chat-o-licencia">Copilot Chat y la licencia completa</a>.</li>
<li>Las páginas consultadas no detallan licencias ni idiomas para la búsqueda web, y no marcan la función como vista previa. Pruébala con un caso real antes de apoyarte en ella.</li>
<li>Una cita web no demuestra que el dato sea correcto. Abre la fuente de las cifras que importan.</li>
</ul>
<h2>Comprobaciones antes de usarla en el trabajo</h2>
<ul>
<li>Sé si mi organización tiene la política configurada y con qué valor.</li>
<li>He leído una consulta real en las citas y entiendo qué sale.</li>
<li>Mi equipo sabe que la consulta generada tiene condiciones distintas de las de nuestros documentos.</li>
<li>Las cifras de la respuesta se han contrastado con su fuente, como se explica en la guía de <a href="#guia-revisar-y-proteger">revisión y protección</a>.</li>
</ul>
<p>Para entender lo que Copilot puede ver dentro de tu tenant, la guía de <a href="#guia-copilot-permisos-y-etiquetas">permisos y etiquetas</a> es el complemento.</p>`
  },
  {
    slug: "teams-recap-reuniones-licencias",
    title: "Recap de Teams: notas de IA, audio y vídeo tras la reunión y qué hace falta para verlos",
    app: "Teams", minutes: 6,
    summary: "Qué incluye el recap de una reunión o llamada, qué licencia, transcripción y grabación exige cada parte y qué sigue en vista previa.",
    body: `
<p>Al terminar una reunión de Teams aparece, en el chat y en el calendario, una pestaña llamada Recap. Lo que contiene cambia mucho de una reunión a otra: a veces trae notas, tareas, capítulos y un vídeo con destacados, y otras veces solo un resumen escueto. Casi nunca es un fallo. El recap depende de la licencia de quien lo abre y de lo que la organización permite transcribir y grabar. Esta guía explica qué incluye, qué hace falta para cada parte y dónde están los límites. Se apoya en la página de Microsoft Learn sobre el recap inteligente de Teams para llamadas, reuniones y eventos, actualizada el 2 de diciembre de 2026. Sirve a quien organiza reuniones, a quien llega a una que no pudo seguir y a quien administra Teams y tiene que explicar por qué a unas personas les sale más que a otras.</p>
<h2>Qué contiene el recap</h2>
<p>En una reunión ya terminada, el recap puede reunir notas elaboradas por IA, tareas recomendadas, marcadores en la línea de tiempo (menciones, momentos en que alguien comparte pantalla, entradas y salidas), marcas de quién habla, capítulos y temas, además de un resumen en audio y otro en vídeo. En las llamadas el contenido es menor. Las que pasan por la red telefónica ofrecen notas y tareas desde el botón Recap de la aplicación de llamadas. Las llamadas por internet entre participantes de Teams, de dos personas o de grupo, añaden quién habla, temas, menciones y capítulos.</p>
<p>La documentación lo describe para reuniones programadas en Teams o en Outlook, para las que se inician con «Reunirse ahora», para eventos y para esos tipos de llamada. Los nombres de los botones pueden aparecer de otra forma en tu idioma.</p>
<h2>Qué hace falta para verlo completo</h2>
<ul>
<li><strong>Licencia.</strong> Según la página, además de una suscripción de Microsoft 365 con Teams, cada persona necesita Teams Premium o Microsoft Copilot. El resumen en audio exige Copilot. Para las llamadas desde la red telefónica pública hace falta también Teams Phone y un plan de llamadas.</li>
<li><strong>Transcripción.</strong> Para llamadas y eventos se necesita una transcripción guardada, y también para la experiencia completa en reuniones. Hay una excepción: en reuniones programadas, quien organiza con licencia de Copilot puede generar resúmenes de IA sin guardar la transcripción.</li>
<li><strong>Grabación.</strong> La política asignada tiene que permitirla. Si está desactivada, el recap sigue existiendo, pero sin grabación, sin marcas de quién habla, sin temas y sin capítulos.</li>
</ul>
<p>Esto explica el caso más habitual: dos compañeros asisten a la misma reunión y uno ve capítulos y el otro no. La política de grabación, la de transcripción y la licencia se asignan por usuario o grupo, así que el recap no es igual para todos. Si tu duda es cómo se comporta Copilot durante la reunión, no después, la guía sobre <a href="#guia-teams-copilot-reuniones-transcripcion">por qué a veces no responde</a> cubre esa otra parte.</p>
<h2>Resumen en audio y en vídeo</h2>
<p>El resumen en audio está en vista previa pública, así que puede cambiar. Según Microsoft, junta en una sola pieza hasta ocho reuniones, solo programadas y transcritas o grabadas, y funciona en las aplicaciones de escritorio y móvil. Se guarda sesenta días en la carpeta Recordings, dentro de AudioRecaps, en tu OneDrive. Si la transcripción de una reunión es muy corta, esa reunión se deja fuera, y algunos capítulos pueden fallar y omitirse. La propia página avisa de que las voces y el contenido los genera la IA y pueden traer imprecisiones o fallos de sonido.</p>
<p>El resumen en vídeo pide una reunión grabada y transcrita. Con solo transcripción no hay vídeo, solo ideas destacadas. La reunión debe durar al menos diez minutos, se admiten hasta cien destacados por grabación y esos datos se guardan junto al archivo de la grabación, en OneDrive o SharePoint.</p>
<h2>Eventos, invitados externos e idiomas</h2>
<p>En los eventos, el recap solo lo ven organizadores, coorganizadores y presentadores. El público asistente no tiene acceso. Para enviar el recap de una reunión a personas de fuera, la pestaña tiene la opción Compartir y, dentro, compartir por Outlook. Que esas personas puedan participar en reuniones externas depende de la configuración de identidades de tu organización, y eso lo gestiona el administrador.</p>
<p>La versión multilingüe también está en vista previa pública. Traduce el recap al idioma que cada participante eligió para la transcripción traducida en vivo, y el español figura entre los idiomas admitidos junto a inglés, japonés, francés, alemán, portugués, italiano, chino simplificado y coreano. No es compatible con los eventos preparados para audiencias grandes.</p>
<h2>Cómo sacarle partido, paso a paso</h2>
<ol>
<li>Antes de una reunión importante, pregunta a tu administrador si tu política permite transcripción y grabación. Es la única forma de saber qué recap vas a tener.</li>
<li>Al empezar, comprueba que la transcripción se está guardando y, si quieres vídeo, que hay grabación. Sin ellas, parte del recap no se genera.</li>
<li>Al acabar, abre la pestaña Recap desde el chat de la reunión o desde el evento del calendario.</li>
<li>Lee primero las tareas recomendadas y contrástalas con lo que recuerdas. Son propuestas, no acuerdos.</li>
<li>Si vas a reenviarlo, usa la opción de compartir en lugar de copiar el texto a mano.</li>
</ol>
<h2>Un prompt para revisar las tareas</h2>
<p>Si tu cuenta tiene Copilot y puedes consultarlo sobre la reunión, esta petición convierte la lista de tareas en algo comprobable:</p>
<p><em>«Toma las tareas recomendadas del recap de esta reunión. Para cada una, indica quién la asumió, si se dijo de forma expresa o es una deducción tuya y la frase de la transcripción que la respalda. Si no hay frase que la respalde, escribe "sin respaldo en la transcripción"».</em></p>
<p>La última instrucción es la que importa: separa lo que se acordó de lo que la IA supone. Para lo que ocurre antes y durante la reunión hay más ideas en la guía de <a href="#guia-teams-reuniones-con-memoria">reuniones que dejan algo útil</a>.</p>
<h2>Límites y cuándo no conviene fiarse</h2>
<ul>
<li>Un recap es un resumen automático. Si una frase se solapa con otra o el audio es malo, puede atribuirse a la persona equivocada. Antes de citar a alguien por escrito, escucha el fragmento.</li>
<li>Con la transcripción activada, el contenido de la reunión queda guardado. En reuniones con información muy delicada, decidid antes si se transcribe y quién tendrá acceso.</li>
<li>Las funciones en vista previa pueden cambiar o retirarse. No montes un proceso de equipo que dependa de ellas sin comprobar su estado.</li>
<li>La página consultada remite a otra para los detalles de privacidad y seguridad del recap, y esa no se ha revisado aquí. Si te preguntan dónde se guarda cada dato o quién puede verlo, mira esa documentación antes de responder.</li>
<li>Las llamadas por la red telefónica dan menos que las reuniones. No esperes capítulos en ellas.</li>
</ul>
<h2>Qué revisar antes de fiarte del recap</h2>
<ul>
<li>Sé qué licencia tengo y cuál tienen las personas con quienes comparto el recap.</li>
<li>La transcripción se guardó y la grabación estaba permitida.</li>
<li>Las tareas se han contrastado con mis notas o con la transcripción.</li>
<li>Los nombres y cargos que aparecen son los correctos.</li>
<li>Lo que sale fuera de la organización se ha compartido con la opción prevista y no pegado a mano.</li>
</ul>`
  },
  {
    slug: "copilot-studio-creditos-licencias",
    title: "Copilot Studio: qué se cobra en Copilot Credits y qué cubre la licencia de Microsoft 365 Copilot",
    app: "Chat", minutes: 7,
    summary: "Cómo se paga un agente de Copilot Studio: tarifas en créditos, prepago o pago por uso, qué no se cobra con Microsoft 365 Copilot y qué pasa al agotarse.",
    body: `
<p>Crear un agente en Copilot Studio es rápido; saber cuánto costará cuando lo use medio departamento, no tanto. Esta guía explica cómo mide Microsoft el uso de los agentes, qué formas de pago existen, qué uso entra en la licencia de Microsoft 365 Copilot y qué ocurre cuando se agota la capacidad comprada. Sirve a quien construye agentes y a quien aprueba su publicación o vigila la factura. Si todavía no has creado ninguno, empieza por la guía de <a href="#guia-crear-un-agente">cómo crear un agente paso a paso</a>.</p>
<p>Los datos salen de las páginas de Microsoft Learn sobre facturación y licencias de Copilot Studio; la de tarifas se actualizó el 24 de noviembre de 2026. Microsoft revisa estas condiciones a menudo: confirma las cifras antes de presupuestar.</p>
<h2>La unidad de medida: Copilot Credits</h2>
<p>Desde el 1 de septiembre de 2025, el uso de los agentes se mide en Copilot Credits, que sustituyeron a los antiguos mensajes. Microsoft indica que ni la cantidad de cada paquete prepago ni la tarifa de pago por uso cambiaron con ese relevo. Cada respuesta descuenta créditos según el trabajo que hace el agente, y una misma pregunta puede combinar varias piezas y sumar sus tarifas.</p>
<h2>Las tarifas que conviene conocer</h2>
<p>Las más habituales, según la tabla de Learn para el entorno estándar de Copilot Studio:</p>
<ul>
<li><strong>Respuesta clásica</strong>, la que sale de un tema escrito a mano: 1 crédito.</li>
<li><strong>Respuesta generativa</strong>: 2 créditos.</li>
<li><strong>Acción del agente</strong>: 5 créditos.</li>
<li><strong>Consulta a los datos de la organización</strong> a través de Microsoft Graph: 10 créditos.</li>
<li><strong>Flujos del agente</strong>: 13 créditos por cada 100 acciones. Cada vez que salta el desencadenador cuenta como una acción.</li>
<li><strong>Procesamiento de documentos</strong>: 8 créditos por página.</li>
</ul>
<p>Según el ejemplo de Microsoft, una pregunta compleja respondida con datos de la organización puede costar 12 créditos: 10 por la consulta a Graph y 2 por la respuesta generativa. Los modelos de razonamiento suman un cargo por tokens.</p>
<h2>Tres formas de pagar</h2>
<ol>
<li><strong>Paquetes prepago de créditos.</strong> Se contratan en el centro de administración de Microsoft 365 y dan una capacidad mensual a la organización.</li>
<li><strong>Pago por uso.</strong> Se vincula un entorno a una suscripción de Azure mediante una directiva de facturación en el centro de administración de Power Platform. Al final de cada mes se paga solo lo consumido.</li>
<li><strong>Plan de compra anticipada.</strong> Un compromiso de un año que se adquiere en el portal de Azure y crea una bolsa de unidades utilizable en varios productos de Microsoft.</li>
</ol>
<p>Además existe una licencia de prueba. Permite crear agentes y probarlos en el panel de prueba, pero no publicarlos.</p>
<h2>Qué no se cobra a quien tiene Microsoft 365 Copilot</h2>
<p>Según Learn, cuando una persona con licencia de Microsoft 365 Copilot usa un agente pensado para empleados en Copilot Chat, Teams o SharePoint, y el agente trabaja con la identidad de esa persona, las respuestas clásicas, las generativas y las consultas a Graph no se cobran. En los informes de consumo pueden aparecer como créditos no facturados. Ese uso está sujeto a límites de uso razonable que la página no detalla.</p>
<p>Excepciones:</p>
<ul>
<li>Si el agente trabaja de forma autónoma, los flujos que inicia consumen créditos a la tarifa normal aunque la plantilla tenga licencia.</li>
<li>Los agentes que manejan aplicaciones como lo haría una persona no entran en la licencia.</li>
<li>Quien usa el agente sin licencia de Microsoft 365 Copilot sí consume créditos. Usar un agente publicado no exige licencia especial, pero ese consumo se descuenta de la capacidad de la organización.</li>
</ul>
<p>Un caso aparte son los agentes creados dentro de un entorno de Teams con Copilot Studio para Teams. Según las preguntas frecuentes de Microsoft, no consumen créditos sea quien sea quien los use. Las licencias empresariales como E3 incluyen ese plan, que permite crear agentes clásicos.</p>
<h2>Qué pasa cuando se agota la capacidad</h2>
<p>La capacidad prepago se cuenta por meses, se reinicia el día 1 y lo que no se gasta no pasa al mes siguiente. Cuando un entorno consume más de lo asignado entra en exceso, y Microsoft bloquea sus agentes al llegar al 125 % de la capacidad prepago de la organización. Un agente bloqueado deja de responder, incluso en mitad de una conversación, y muestra un aviso de que ha alcanzado su límite de uso. El administrador designado recibe un correo de aviso.</p>
<p>Tres matices. El bloqueo afecta solo al entorno en exceso, no a los demás. Los entornos con pago por uso no se bloquean al agotar el prepago. Y en los flujos, sin créditos disponibles se bloquean las ejecuciones nuevas, mientras que las que ya estaban en marcha terminan con normalidad.</p>
<h2>Cómo vigilar el consumo</h2>
<p>El consumo de toda la organización se consulta en el centro de administración de Power Platform, en Licencias, Productos y Resumen (los nombres pueden variar según el idioma de la consola). Los datos se agregan a diario y pueden llegar con retraso. Las sesiones facturadas se pueden ver agente por agente.</p>
<h2>Un prompt para estimar el gasto antes de publicar</h2>
<p>Copilot Chat puede hacer la cuenta si le das tus supuestos y las tarifas vigentes de Learn:</p>
<p><em>«Voy a publicar un agente de Copilot Studio para 40 personas, de las que 25 tienen licencia de Microsoft 365 Copilot. Cada persona le hará unas 6 preguntas al día durante 21 días laborables. Cada respuesta usa una consulta a datos de la organización (10 créditos) y una respuesta generativa (2 créditos). Además, el agente lanza un flujo autónomo que ejecuta unas 300 acciones al día (13 créditos por cada 100). Calcula los créditos mensuales que se facturarían, teniendo en cuenta que el uso de las personas con licencia no se cobra y el flujo autónomo sí. Muestra el cálculo paso a paso».</em></p>
<p>Revisa la aritmética a mano: Copilot puede equivocarse con los números.</p>
<h2>Límites y cuándo no conviene fiarse de la estimación</h2>
<ul>
<li>Las funciones en vista previa también consumen créditos a la tarifa de la tabla. Probarlas no es gratis.</li>
<li>Las tarifas de esta guía son las del entorno estándar de Copilot Studio. Microsoft documenta otros entornos de ejecución con reglas propias, y la exención de la licencia no se aplica a todos.</li>
<li>Estas páginas no dan precios ni el tamaño de los paquetes: remiten a la guía de licencias y a una calculadora de uso.</li>
<li>Si el agente va a atender a clientes o a personas de fuera, la exención por licencia de empleado no aplica y todo el consumo cuenta.</li>
<li>Un agente con muchas consultas a Graph y pocos usuarios con licencia puede salir caro; a veces basta un prompt de la <a href="#prompts">biblioteca</a>.</li>
</ul>
<h2>Comprobaciones antes de publicar un agente</h2>
<ul>
<li>Sé en qué entorno está y si ese entorno tiene prepago, pago por uso o ambos.</li>
<li>He contado cuántas personas que lo usarán tienen licencia de Microsoft 365 Copilot.</li>
<li>Sé si el agente lanza flujos autónomos y cuántas acciones ejecutan.</li>
<li>He estimado el consumo mensual con las tarifas vigentes de Learn.</li>
<li>Alguien sabe qué hacer si el agente se bloquea.</li>
<li>Hay fecha para revisar el consumo real tras el primer mes.</li>
</ul>`
  },
  {
    slug: "copilot-en-onedrive",
    title: "Copilot en OneDrive: resumir, comparar y preguntar a tus archivos sin abrirlos",
    app: "Chat", minutes: 7,
    summary: "Resúmenes, comparaciones y respuestas a partir de los archivos guardados en OneDrive: qué hace falta, los pasos en la web, formatos admitidos, límites de 5 archivos y 150 MB, permisos y créditos de IA.",
    body: `
<p>La escena se repite: una carpeta con cuatro versiones del mismo documento, un PDF largo que alguien compartió hace semanas y la duda de qué cambió entre la versión del lunes y la del jueves. Abrir cada archivo y leerlo entero es la forma lenta. Copilot en OneDrive trabaja sobre los archivos seleccionados en la propia lista de OneDrive y responde sin que haya que abrirlos uno a uno: resume, compara y contesta preguntas sobre su contenido. Esta guía explica cómo se usa desde la web, qué necesita la cuenta y dónde están sus límites, según las páginas de ayuda de Microsoft Support consultadas para escribirla.</p>
<h2>Qué hace falta para tenerlo</h2>
<p>Según Microsoft, Copilot en OneDrive está disponible en el sitio web de OneDrive y en PC con Windows. Hace falta una suscripción a Microsoft 365 Personal o Familia, o una cuenta profesional o educativa con licencia de Copilot. En los planes personales viene incluido con la suscripción; en Microsoft 365 Familia, solo lo tiene la persona titular, no el resto del grupo familiar. Para quien tiene licencia, está siempre activado, sin un interruptor que encender. Y un aviso de la propia Microsoft: no todas las funciones llegan a la vez a todas las cuentas ni a todos los mercados, así que si un botón no aparece, puede ser cuestión de despliegue y no de hacer algo mal.</p>
<h2>Resumir un archivo sin abrirlo</h2>
<ol>
<li>Entra en onedrive.com e inicia sesión con la cuenta personal, profesional o educativa.</li>
<li>Selecciona un archivo compatible, o hasta cinco si interesa un resumen conjunto.</li>
<li>Pulsa el botón Copilot, abajo a la derecha en la página de OneDrive, y elige la opción de resumir. También aparece al pasar el puntero sobre el archivo y pulsar su botón de Copilot.</li>
<li>El panel de Copilot genera el resumen. Desde ahí se puede seguir con la opción de hacer una pregunta y pedir ajustes, por ejemplo que el resumen se centre en un tema concreto.</li>
</ol>
<p>Vale para documentos de Word, presentaciones, hojas de cálculo y PDF, incluidos los archivos que otras personas han compartido contigo. El caso típico: los puntos principales de un informe largo minutos antes de la reunión en la que se va a hablar de él.</p>
<h2>Comparar versiones sin leerlas dos veces</h2>
<ol>
<li>En el sitio web de OneDrive, selecciona hasta cinco archivos.</li>
<li>Activa Copilot desde el botón de abajo a la derecha y elige comparar estos archivos, o desde el botón Copilot de la barra de comandos, o desde el menú de más acciones (…), Copilot, Comparar archivos.</li>
<li>El panel muestra las diferencias y la conversación puede seguir con más preguntas sobre los mismos archivos.</li>
</ol>
<p>Microsoft indica que la comparación detecta diferencias como la fecha, el título, la autoría, quién modificó cada archivo por última vez y cuándo, el resumen del contenido, la ubicación y las personas participantes. Sirve para versiones de un mismo documento, pero también para ofertas, contratos parecidos o currículos que hay que mirar con el mismo criterio. Aun así, la comparación es un primer barrido: si una cifra o una cláusula decide algo, la comprobación final se hace en el documento original.</p>
<h2>Preguntar a los archivos</h2>
<p>Además de resumir y comparar, se pueden hacer preguntas sobre el contenido de los archivos seleccionados y recibir la respuesta en el propio chat, sin abrir cada documento a buscar el dato. Microsoft precisa un detalle importante: las preguntas y respuestas sobre archivos funcionan, por ahora, solo desde OneDrive en la web. También responden sobre archivos de SharePoint compartidos contigo, y sobre bibliotecas de documentos cuando se entra desde el acceso rápido de OneDrive web.</p>
<p>Un prompt que aprovecha bien esta función:</p>
<p><em>«Con los archivos seleccionados, dime qué fechas de entrega aparecen en cada uno, quién es responsable de cada entrega y en qué archivo está cada dato. Si un dato no aparece en ninguno, dilo en vez de suponerlo».</em></p>
<h2>Tres prompts que dan más que el botón</h2>
<ul>
<li><strong>Resumen con destino:</strong> <em>«Resume este archivo en diez líneas como máximo, pensando en una persona que tiene que decidir si lo aprueba. Cierra con los tres riesgos que ves en el propio texto».</em></li>
<li><strong>Comparación en tabla:</strong> <em>«Compara estos archivos y presenta las diferencias en una tabla: tema, qué dice cada archivo y qué versión es más reciente en ese punto».</em></li>
<li><strong>Preguntas frecuentes a partir de un archivo:</strong> <em>«Prepara una lista de preguntas frecuentes con respuesta breve a partir de este documento, usando solo lo que el documento dice».</em> Es uno de los usos que la propia Microsoft pone como ejemplo.</li>
</ul>
<p>Hay más ideas listas para adaptar en la <a href="#prompts">biblioteca de prompts</a>.</p>
<h2>Formatos admitidos y límites que conviene saber</h2>
<ul>
<li><strong>Hasta 5 archivos por acción.</strong> Resumir, comparar y preguntar comparten ese tope; Microsoft dice que trabaja para ampliarlo.</li>
<li><strong>Archivos de menos de 150 MB.</strong></li>
<li><strong>Formatos con texto:</strong> documentos de Office (DOC, DOCX, PPT, PPTX, XLSX), los formatos nuevos FLUID y LOOP, PDF, TXT, RTF, páginas web (ASPX, HTM, HTML) y OpenDocument (ODT, ODP).</li>
<li><strong>Todavía no:</strong> imágenes, vídeos y grabaciones de reuniones, ni cuadernos de OneNote. Sin texto legible, no hay resumen.</li>
<li><strong>Las carpetas no se pueden preguntar como conjunto:</strong> la pregunta y respuesta sobre una carpeta entera no está admitida; hay que seleccionar los archivos.</li>
</ul>
<h2>Permisos: solo lo seleccionado y solo lo permitido</h2>
<p>Copilot solo se activa sobre los archivos que se seleccionan en OneDrive, y solo accede a archivos para los que la cuenta ya tiene permiso: los propios y los compartidos dentro de la organización. No abre puertas nuevas. En archivos cifrados con Microsoft Purview Information Protection, respeta los derechos de uso que tenga cada persona. Es la misma lógica que explica la guía de <a href="#guia-copilot-permisos-y-etiquetas">qué puede ver Copilot</a>, aplicada a la lista de archivos.</p>
<h2>El coste en los planes personales: créditos de IA</h2>
<p>En Microsoft 365 Personal y Familia, el uso de las funciones de IA se mide en créditos de IA. Cada acción con IA, como resumir un documento o comparar archivos, consume un crédito, y los créditos se descuentan de forma automática al usar Copilot. En cuentas profesionales o educativas manda la licencia de Copilot de la organización, no este contador personal. Antes de resumir por resumir, conviene preguntarse si la respuesta ahorra más tiempo del que cuesta la acción.</p>
<h2>Antes de fiarte de la respuesta</h2>
<ul>
<li>He seleccionado los archivos correctos, y no una versión antigua con el mismo nombre.</li>
<li>El dato importante lo he contrastado en el archivo original.</li>
<li>Si algo no aparece, Copilot lo ha dicho en vez de rellenar el hueco.</li>
<li>Sé si mi cuenta es Personal, Familia (y si soy la persona titular) o de trabajo, porque de eso depende el acceso y el coste.</li>
</ul>
<p>Cuando el trabajo ya no es consultar archivos sueltos, sino mantener un conjunto vivo de fuentes, el paso siguiente son los <a href="#guia-cuadernos-de-copilot">cuadernos de Copilot</a>. Para el día a día, en cambio, esta es probablemente la función de Copilot que más tiempo devuelve por clic: la carpeta deja de ser un montón de archivos por abrir y pasa a ser algo a lo que se le puede preguntar.</p>
<p>Ese paso siguiente, con el método ya hecho, está en el <a href="/kit-investigacion-copilot/">Kit de investigación con Copilot</a>: 40 prompts para resumir, comparar y sacar conclusiones de tus fuentes, 5 flujos paso a paso con Cuadernos y Researcher y una plantilla de cuaderno con ejemplos rellenos.</p>`
  }
]);

/* Enlace cruzado desde la guía anterior de agentes */
window.GUIDES.forEach(function (g) {
  if (g.slug === "agentes-primeros-pasos") {
    g.body += '<h2>Siguientes lecturas</h2><p>Para pasar a la práctica: <a href="#guia-crear-un-agente">crear tu primer agente paso a paso</a>, <a href="#guia-copilot-studio-creditos-licencias">cuánto cuesta un agente en Copilot Studio</a>, <a href="#guia-researcher-y-analyst">Researcher y Analyst</a> y <a href="#guia-cowork-y-skills">Cowork y skills</a>.</p>';
  }
});
