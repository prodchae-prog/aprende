// ESTUDIO 2 · NEUROCIENCIA, lecciones 9 a 15 (memoria, plasticidad, atención, estrés, motivación, hábitos y sueño).
const Q = (q, o, a, why) => ({ q, o, a, why });
const K = (label, any) => ({ label, any });

export const lessons2 = [
  {
    id: 'n09', star: true, mins: 8, unlocks: [], title: 'Memoria',
    idea: 'La memoria no es un archivo único: son varios sistemas que codifican, consolidan, almacenan y recuperan información, y que se reconstruyen cada vez que se usan.',
    points: [
      'Memoria sensorial (fracciones de segundo), memoria a corto plazo o de trabajo (segundos, unos pocos elementos, corteza prefrontal) y memoria a largo plazo (capacidad enorme y duración muy larga).',
      'La memoria a largo plazo explícita (declarativa) se puede decir: episódica (lo que te pasó) y semántica (datos y conceptos). La implícita no se verbaliza: procedimental (montar en bici), priming y condicionamiento.',
      'Fases: codificación (atención y significado), consolidación (el hipocampo fija el recuerdo, sobre todo durante el sueño), almacenamiento (repartido por la corteza) y recuperación.',
      'La potenciación a largo plazo (LTP) es el refuerzo duradero de una sinapsis tras activarse mucho: es la base celular del aprendizaje.',
      'El caso H. M. (extirpación de ambos hipocampos) mostró amnesia anterógrada: conservaba lo antiguo y su memoria procedimental, pero no formaba recuerdos nuevos.',
      'Olvidar es normal: la curva de Ebbinghaus muestra que se pierde mucho al principio. El repaso espaciado y la recuperación activa (autoevaluarse) frenan el olvido.'
    ],
    ex: {
      est: 'Releer cinco veces los apuntes da sensación de saber; taparlos y explicar de memoria (recuperación activa) es lo que de verdad fortalece la huella. Por eso en esta app repasas con Recordar.',
      online: 'Recuerdas el precio de un producto que vendes (semántica), pero la tarde en que lo lanzaste es episódica. Distinto sistema, distinta forma de reforzarlo.',
      freelance: 'Atajos de teclado que ya haces sin pensar son memoria procedimental: se aprendió por repetición y no necesita que la expliques.'
    },
    anim: { type: 'cycle', labels: ['Codificación', 'Consolidación', 'Almacenamiento', 'Recuperación'] },
    quiz: [
      Q('Recuerdas cómo montar en bici sin poder explicarlo paso a paso. ¿Qué memoria es?', ['Episódica', 'Semántica', 'Procedimental (implícita)', 'Sensorial'], 2, 'Es una memoria implícita: se ejecuta sin evocarla con palabras.'),
      Q('Tras una lesión, alguien conserva su infancia pero no forma recuerdos nuevos. ¿Cómo se llama esto?', ['Amnesia retrógrada', 'Amnesia anterógrada', 'Olvido normal', 'Déjà vu'], 1, 'Anterógrada: no se forman recuerdos después de la lesión.'),
      Q('¿Qué estrategia refuerza más la memoria a largo plazo?', ['Releer subrayando', 'Recuperación activa con repaso espaciado', 'Estudiar todo la noche anterior', 'Copiar los apuntes'], 1, 'Recuperar de memoria y espaciar los repasos fortalece la huella.'),
      Q('La LTP es…', ['La pérdida de sinapsis', 'El refuerzo duradero de una sinapsis tras activarse mucho', 'Un neurotransmisor', 'Una zona del cerebro'], 1, 'Potenciación a largo plazo: base celular del aprendizaje.'),
      Q('¿Dónde se mantiene temporalmente un número de teléfono mientras lo marcas?', ['Memoria de trabajo', 'Memoria procedimental', 'Memoria semántica', 'Cerebelo'], 0, 'La memoria de trabajo, apoyada en la corteza prefrontal.')
    ],
    keys: [
      K('que hay varios tipos de memoria (corto y largo plazo)', ['corto', 'largo', 'trabajo', 'episod', 'semant', 'proced']),
      K('el papel del hipocampo o la consolidación', ['hipocamp', 'consolid', 'sueno']),
      K('cómo mejorar la memoria (repaso, recuperación)', ['repaso', 'repetir', 'recuper', 'espaci', 'practic'])
    ]
  },
  {
    id: 'n10', star: true, mins: 8, unlocks: [], title: 'Neuroplasticidad',
    idea: 'La neuroplasticidad es la capacidad del sistema nervioso de cambiar su estructura y su función en respuesta a la experiencia, al aprendizaje y a las lesiones.',
    points: [
      'Plasticidad sináptica: las sinapsis se fortalecen (LTP) o se debilitan (LTD) según se usan. Regla de Hebb: las neuronas que se activan juntas tienden a conectarse.',
      'Poda sináptica: el cerebro elimina conexiones poco usadas, sobre todo en la infancia y la adolescencia; lo que se usa se queda.',
      'Hay períodos sensibles (por ejemplo, para la visión o el lenguaje) en los que la experiencia moldea más el cerebro, pero la plasticidad continúa toda la vida, con menos intensidad.',
      'Tras una lesión, otras zonas pueden asumir parte de la función (reorganización cortical). La rehabilitación aprovecha esto.',
      'El aprendizaje intenso modifica el cerebro: se ha observado, por ejemplo, un hipocampo posterior mayor en taxistas de Londres que memorizan la ciudad.',
      'Favorecen la plasticidad: aprender cosas nuevas y difíciles, ejercicio físico (sube el BDNF, una proteína que apoya a las neuronas), buen sueño. El estrés crónico la reduce.'
    ],
    ex: {
      est: 'Cada vez que repasas un tema y te cuesta un poco, estás reforzando ese camino: no es que "tengas facilidad", es que lo has usado.',
      online: 'Aprender a usar una herramienta nueva al principio es lento y consciente; con práctica se vuelve rápido porque las conexiones se refuerzan.',
      freelance: 'Si dejas de practicar edición un mes, notas que pierdes soltura: lo que no se usa se debilita (LTD y poda).'
    },
    anim: { type: 'synapse', labels: ['Se usa', 'Se refuerza (LTP)', 'No se usa', 'Se poda'] },
    quiz: [
      Q('"Las neuronas que se activan juntas se conectan." ¿De quién es la idea?', ['Hebb', 'Ebbinghaus', 'Pavlov', 'Broca'], 0, 'Es la regla de Hebb.'),
      Q('¿Qué ocurre con las conexiones que casi no se usan?', ['Se refuerzan', 'Se podan', 'Se vuelven mielina', 'Nada'], 1, 'La poda sináptica elimina las poco usadas.'),
      Q('Tras un ictus, alguien recupera parte del habla con rehabilitación. ¿Qué lo explica?', ['Neurogénesis total', 'Reorganización: otras zonas asumen parte de la función', 'Que el ictus no dañó nada', 'La glía'], 1, 'La plasticidad permite reorganizar redes.'),
      Q('¿Qué factor reduce la plasticidad?', ['Ejercicio físico', 'Aprender algo nuevo', 'Estrés crónico', 'Dormir bien'], 2, 'El estrés crónico daña la plasticidad, sobre todo en el hipocampo.'),
      Q('¿Por qué los taxistas de Londres son un ejemplo clásico?', ['Tienen más neuronas desde nacimiento', 'Su hipocampo posterior es mayor tras memorizar la ciudad', 'Duermen menos', 'Usan más el cerebelo'], 1, 'La experiencia moldeó su hipocampo.')
    ],
    keys: [
      K('que el cerebro cambia con la experiencia', ['cambia', 'adapta', 'experiencia', 'plastic', 'aprend']),
      K('el refuerzo o la poda de conexiones', ['refuerz', 'poda', 'sinaps', 'conexion', 'ltp', 'hebb']),
      K('qué la favorece (ejercicio, sueño, aprender)', ['ejercicio', 'sueno', 'aprender', 'practic', 'repet'])
    ]
  },
  {
    id: 'n11', star: false, mins: 7, unlocks: [], title: 'Atención',
    idea: 'La atención es el mecanismo que selecciona qué información procesas y cuál ignoras. Es limitada: por eso hacer dos cosas difíciles a la vez no funciona.',
    points: [
      'Tipos: sostenida (mantenerla en el tiempo), selectiva (elegir un estímulo e ignorar otros), dividida (repartirla) y alternante (cambiar de tarea).',
      'Tres redes (Posner): alerta (tronco encefálico y noradrenalina), orientación (lóbulo parietal y colículo superior) y control ejecutivo (corteza prefrontal y cingulado anterior).',
      'La "multitarea" en tareas que exigen concentración es en realidad alternar rápido, y cada cambio tiene un coste de tiempo y de errores.',
      'La red por defecto se activa cuando divagas o no haces nada concreto; el control ejecutivo debe "apagarla" para concentrarte.',
      'La dopamina y la noradrenalina modulan la atención; los estímulos nuevos, emocionales o con recompensa capturan la atención de forma automática (de abajo arriba).',
      'Ayuda a la atención: eliminar distracciones (móvil fuera de la vista), bloques de trabajo con pausas, dormir bien y moverse.'
    ],
    ex: {
      est: 'Estudiar con el móvil al lado: aunque no lo cojas, parte de tu control ejecutivo se gasta en resistirte a mirarlo.',
      online: 'Contestar mensajes de clientes mientras montas un pedido te hace cambiar de tarea cada pocos minutos, y cada cambio cuesta atención.',
      freelance: 'Editar un vídeo con el chat abierto: cada aviso te saca de la tarea y volver cuesta más de lo que parece.'
    },
    anim: { type: 'org', labels: ['Alerta', 'Orientación', 'Control ejecutivo'] },
    quiz: [
      Q('Lees en una cafetería ruidosa y consigues ignorar las conversaciones. ¿Qué atención usas?', ['Sostenida', 'Selectiva', 'Alternante', 'Ninguna'], 1, 'Selectiva: eliges un estímulo e ignoras otros.'),
      Q('¿Qué es en realidad la "multitarea" en tareas difíciles?', ['Procesar dos cosas a la vez', 'Alternar rápido entre tareas, con coste', 'Una habilidad que se entrena sin límite', 'Atención sostenida'], 1, 'Es alternar, y cada cambio tiene un coste.'),
      Q('¿Qué zona se asocia con el control ejecutivo de la atención?', ['Corteza prefrontal y cingulado anterior', 'Cerebelo', 'Corteza visual', 'Bulbo raquídeo'], 0, 'La red ejecutiva depende de la corteza prefrontal.'),
      Q('Una notificación te distrae sola. ¿Qué tipo de captura es?', ['De arriba abajo', 'De abajo arriba (automática)', 'Sostenida', 'Voluntaria'], 1, 'Estímulos nuevos capturan la atención de forma automática.'),
      Q('¿Qué conviene hacer para concentrarte mejor?', ['Tener el móvil a la vista', 'Quitar distracciones y trabajar en bloques con pausas', 'Hacer varias tareas a la vez', 'Dormir menos'], 1, 'Menos distracciones y bloques con pausas.')
    ],
    keys: [
      K('que la atención es limitada o selectiva', ['limitad', 'selecc', 'filtr', 'enfoc']),
      K('que la multitarea es alternar con coste', ['multitarea', 'alterna', 'cambio', 'coste']),
      K('cómo mejorarla (menos distracciones, pausas)', ['distraccion', 'movil', 'pausa', 'bloque', 'dormir'])
    ]
  },
  {
    id: 'n12', star: false, mins: 8, unlocks: [], title: 'Emociones y estrés',
    idea: 'Las emociones son respuestas del cerebro y del cuerpo a lo que importa. El estrés es la respuesta ante una demanda percibida; útil a corto plazo, dañino si se prolonga.',
    points: [
      'La amígdala detecta lo relevante o amenazante y activa la respuesta. La corteza prefrontal la regula: valora la situación y frena o modula la reacción.',
      'Estrés agudo: el sistema simpático libera adrenalina (corazón, respiración, alerta). Es la reacción de lucha o huida.',
      'Eje HPA: el hipotálamo activa a la hipófisis, que activa a las glándulas suprarrenales, y estas liberan cortisol, que moviliza energía.',
      'Estrés crónico: el cortisol elevado de forma sostenida se asocia con peor memoria (hipocampo), peor autocontrol (prefrontal) y mayor reactividad de la amígdala.',
      'Ley de Yerkes-Dodson: un nivel moderado de activación mejora el rendimiento; muy poco aburre y demasiado bloquea.',
      'Regular las emociones: reevaluación cognitiva (reinterpretar la situación), respiración lenta (activa el parasimpático), ejercicio, sueño y apoyo social.'
    ],
    ex: {
      est: 'Antes de un examen, un poco de nervios te activa; si te bloqueas con la mente en blanco, el estrés ha pasado de moderado a excesivo.',
      online: 'Una mala reseña dispara la amígdala; releerla con calma y decidir una respuesta es la corteza prefrontal regulando.',
      freelance: 'Un plazo de entrega muy ajustado una semana motiva; semanas seguidas así es estrés crónico y baja la calidad.'
    },
    anim: { type: 'cycle', labels: ['Amenaza percibida', 'Amígdala e hipotálamo', 'Adrenalina y cortisol', 'Regulación prefrontal'] },
    quiz: [
      Q('¿Qué hormona libera el eje HPA para movilizar energía?', ['Insulina', 'Cortisol', 'Melatonina', 'Oxitocina'], 1, 'El cortisol, de las glándulas suprarrenales.'),
      Q('¿Qué zona regula y frena la respuesta de la amígdala?', ['Corteza prefrontal', 'Cerebelo', 'Corteza occipital', 'Tálamo'], 0, 'La corteza prefrontal valora y modula.'),
      Q('Un estrés moderado antes de actuar mejora el rendimiento. ¿Qué ley lo describe?', ['Hebb', 'Yerkes-Dodson', 'Weber', 'Ebbinghaus'], 1, 'Yerkes-Dodson: activación óptima intermedia.'),
      Q('¿Qué efecto se asocia con el estrés crónico?', ['Mejor memoria', 'Peor memoria y autocontrol', 'Más mielina', 'Más neuronas'], 1, 'El cortisol sostenido afecta a hipocampo y prefrontal.'),
      Q('La respiración lenta ayuda porque activa…', ['El sistema parasimpático', 'El simpático', 'La amígdala', 'El tálamo'], 0, 'El parasimpático calma al organismo.')
    ],
    keys: [
      K('amígdala y corteza prefrontal en las emociones', ['amigdal', 'prefrontal', 'regula', 'miedo']),
      K('el estrés (cortisol, eje HPA o adrenalina)', ['cortisol', 'hpa', 'adrenalina', 'estres']),
      K('cómo regular el estrés o las emociones', ['respir', 'ejercicio', 'sueno', 'reevalu', 'regular', 'calma'])
    ]
  },
  {
    id: 'n13', star: true, mins: 8, unlocks: [], title: 'Motivación y recompensa',
    idea: 'La motivación nace del circuito de recompensa, que usa la dopamina para anticipar y perseguir lo que valoramos. Entenderlo explica por qué postergamos.',
    points: [
      'Vía mesolímbica: del área tegmental ventral (ATV) al núcleo accumbens y la corteza prefrontal. Libera dopamina ante lo que anticipamos como valioso.',
      'La dopamina se asocia más con "querer" (anticipación y esfuerzo) que con "disfrutar" (placer): distinción de Berridge entre wanting y liking.',
      'Error de predicción de recompensa: la dopamina sube cuando algo es mejor de lo esperado y baja cuando es peor. Esto impulsa a aprender.',
      'Refuerzo variable (premios impredecibles) engancha mucho: es la lógica de las máquinas tragaperras y de las redes sociales.',
      'Descuento temporal: el cerebro valora más lo inmediato que lo lejano. El sistema límbico tira hacia la recompensa ya; la corteza prefrontal sostiene el objetivo futuro.',
      'Postergar suele pasar cuando la tarea parece grande, poco clara o con recompensa lejana. Ayuda dividirla en pasos pequeños, empezar solo 5 minutos y poner recompensas inmediatas.'
    ],
    ex: {
      est: 'Mirar el móvil da una recompensa inmediata; estudiar da una recompensa lejana (la nota). Por eso cuesta empezar, no porque seas vaga.',
      online: 'Cada venta o "me gusta" da un pico de dopamina; si solo trabajas para el pico, te cuesta hacer lo aburrido que da resultados a largo plazo.',
      freelance: 'Dividir "hacer el vídeo" en "escribir el guion" y "grabar la intro" crea recompensas pequeñas y cercanas.'
    },
    anim: { type: 'funnel', labels: ['Señal', 'Anticipación (dopamina)', 'Acción', 'Recompensa'] },
    quiz: [
      Q('¿Qué neurotransmisor se asocia sobre todo con la motivación y el "querer"?', ['Dopamina', 'GABA', 'Melatonina', 'Acetilcolina'], 0, 'La dopamina impulsa la anticipación y la búsqueda.'),
      Q('La dopamina sube cuando la recompensa es mejor de lo esperado. ¿Cómo se llama esto?', ['Descuento temporal', 'Error de predicción de recompensa', 'LTD', 'Habituación'], 1, 'Error de predicción de recompensa.'),
      Q('¿Por qué cuesta más empezar a estudiar que mirar el móvil?', ['Falta de inteligencia', 'La recompensa del móvil es inmediata y la del estudio es lejana', 'El móvil no activa el cerebro', 'Por el cerebelo'], 1, 'El descuento temporal favorece lo inmediato.'),
      Q('Una tarea enorme te paraliza. ¿Qué ayuda más?', ['Esperar a tener ganas', 'Dividirla en pasos pequeños y empezar 5 minutos', 'Hacerla de golpe de madrugada', 'Ignorarla'], 1, 'Los pasos pequeños dan recompensas cercanas.'),
      Q('¿Qué tipo de refuerzo engancha más?', ['Fijo y previsible', 'Variable e impredecible', 'Ninguno', 'Siempre el mismo'], 1, 'El refuerzo variable es el más potente.')
    ],
    keys: [
      K('el papel de la dopamina', ['dopamina', 'recompensa', 'motiv', 'querer']),
      K('por qué se posterga (recompensa inmediata frente a lejana)', ['inmediat', 'lejan', 'posterg', 'descuento', 'futuro']),
      K('qué ayuda (pasos pequeños, empezar poco)', ['pequen', 'paso', 'dividir', 'empezar', 'minuto'])
    ]
  },
  {
    id: 'n14', star: false, mins: 7, unlocks: [], title: 'Hábitos',
    idea: 'Un hábito es una conducta que, de tanto repetirla en un mismo contexto, se automatiza: pasa de ser decidida por la corteza a ejecutarse desde los ganglios basales.',
    points: [
      'Los ganglios basales (estriado) almacenan rutinas aprendidas. Al principio la conducta es dirigida a un objetivo y exige corteza prefrontal; con la práctica se vuelve automática.',
      'Bucle del hábito: señal (contexto o disparador), rutina (la conducta) y recompensa. La repetición en el mismo contexto lo refuerza.',
      'Tarda en formarse: en un estudio, la mediana fue de unos 66 días, con un rango enorme (de 18 a 254). No hay un número mágico.',
      'Un fallo ocasional no destruye el hábito; lo que importa es volver al día siguiente.',
      'Para crear un hábito: hacerlo fácil y pequeño, atarlo a una señal fija ("después de desayunar, 10 minutos") y premiarlo al instante. Esa es la intención de implementación.',
      'Para dejar uno malo: es más fácil cambiar la rutina y mantener la señal y la recompensa, o alejar la señal (el móvil en otra habitación).'
    ],
    ex: {
      est: 'Estudiar "cuando me apetezca" no es hábito; estudiar siempre después de comer, a la misma hora y en el mismo sitio, sí.',
      online: 'Revisar pedidos siempre al abrir el ordenador crea la señal; en pocas semanas se hace sin decidirlo.',
      freelance: 'Dejar la cámara cargada y la mesa lista la noche anterior reduce la fricción para empezar a grabar.'
    },
    anim: { type: 'cycle', labels: ['Señal', 'Rutina', 'Recompensa', 'Repetición'] },
    quiz: [
      Q('¿Qué estructura cerebral guarda las rutinas automatizadas?', ['Ganglios basales', 'Hipocampo', 'Tálamo', 'Corteza visual'], 0, 'Los ganglios basales almacenan hábitos.'),
      Q('El bucle del hábito consta de…', ['Señal, rutina y recompensa', 'Idea, esfuerzo y fracaso', 'Atención, memoria y sueño', 'Dopamina, GABA y cortisol'], 0, 'Señal, rutina y recompensa.'),
      Q('¿Cuánto tarda en formarse un hábito?', ['Siempre 21 días', 'Varía mucho; la mediana ronda los dos meses', 'Una semana', 'Un año exacto'], 1, 'No hay un número fijo: depende de la persona y de la conducta.'),
      Q('Fallas un día. ¿Qué es lo más útil?', ['Abandonar', 'Volver al día siguiente sin dramatizar', 'Compensar con el triple', 'Cambiar de hábito'], 1, 'Un fallo aislado apenas cuenta; la continuidad sí.'),
      Q('"Después de desayunar, estudio 10 minutos." Es un ejemplo de…', ['Intención de implementación', 'Memoria episódica', 'LTD', 'Atención dividida'], 0, 'Atar la conducta a una señal fija.')
    ],
    keys: [
      K('qué es un hábito (automatización por repetición)', ['automat', 'repet', 'habito', 'rutina']),
      K('el bucle señal-rutina-recompensa', ['senal', 'rutina', 'recompensa', 'disparador']),
      K('cómo crear uno (pequeño, señal fija)', ['pequen', 'facil', 'senal', 'mismo', 'despues'])
    ]
  },
  {
    id: 'n15', star: false, mins: 8, unlocks: [], title: 'Sueño',
    idea: 'Dormir no es "apagar" el cerebro: es un proceso activo donde se consolidan recuerdos, se regulan emociones y se limpia el tejido cerebral.',
    points: [
      'El sueño se organiza en ciclos de unos 90 minutos que se repiten varias veces. Cada ciclo tiene fases NREM (N1, N2, N3 o sueño profundo) y sueño REM.',
      'En el sueño profundo (N3) hay ondas lentas en el EEG; en el REM la actividad es parecida a la de vigilia, hay sueños vívidos y el cuerpo está relajado.',
      'Consolidación: el hipocampo "reproduce" lo aprendido durante el sueño profundo y lo transfiere a la corteza. Dormir tras estudiar mejora el recuerdo.',
      'El REM ayuda a procesar emociones; dormir poco aumenta la reactividad de la amígdala y baja el control prefrontal.',
      'El sistema glinfático elimina desechos metabólicos del cerebro, sobre todo durante el sueño profundo.',
      'El ritmo circadiano lo marca el núcleo supraquiasmático y depende de la luz; la melatonina sube de noche. En la adolescencia el reloj se retrasa. Recomendación: 7–9 horas en adultos y 8–10 en adolescentes.'
    ],
    ex: {
      est: 'Estudiar de noche y dormir 4 horas rinde menos que estudiar menos y dormir 8: sin sueño no se consolida lo aprendido.',
      online: 'Cerrar el ordenador a una hora fija protege el sueño, y el sueño protege las decisiones del día siguiente.',
      freelance: 'Editar de madrugada con poco sueño sube los errores: la atención y el juicio dependen del descanso.'
    },
    anim: { type: 'cycle', labels: ['N1 y N2 (ligero)', 'N3 (profundo)', 'REM', 'Nuevo ciclo'] },
    quiz: [
      Q('¿Cuánto dura aproximadamente un ciclo de sueño?', ['10 minutos', '90 minutos', '4 horas', '8 horas'], 1, 'Unos 90 minutos.'),
      Q('¿En qué fase se consolidan más los recuerdos declarativos?', ['Despertar', 'Sueño profundo (ondas lentas)', 'Siesta de 2 minutos', 'Ninguna'], 1, 'El hipocampo reproduce lo aprendido en el sueño profundo.'),
      Q('Dormir poco una semana tiende a…', ['Mejorar la memoria', 'Aumentar la reactividad de la amígdala', 'Aumentar la mielina', 'No afectar'], 1, 'La amígdala reacciona más y el control prefrontal baja.'),
      Q('¿Qué marca el ritmo circadiano principal?', ['La comida', 'El núcleo supraquiasmático y la luz', 'El cerebelo', 'El tálamo'], 1, 'El reloj biológico está en el núcleo supraquiasmático.'),
      Q('¿Qué hace el sistema glinfático?', ['Produce melatonina', 'Elimina desechos metabólicos del cerebro', 'Almacena recuerdos', 'Controla el pulso'], 1, 'Limpia el tejido, sobre todo en el sueño profundo.')
    ],
    keys: [
      K('que el sueño consolida recuerdos o limpia el cerebro', ['consolid', 'memoria', 'recuerd', 'limpi', 'glinf']),
      K('fases o ciclos del sueño', ['ciclo', 'rem', 'profundo', 'fase', 'ligero']),
      K('el ritmo circadiano, la luz o cuánto dormir', ['circadian', 'luz', 'melatonin', 'horas', 'horario'])
    ]
  }
];

export const neuro2Extra = {
  n09: [
    Q('Estudias un tema y lo repasas a los 1, 3, 7 y 20 días en vez de todo seguido. ¿Qué principio aprovechas?', ['Efecto de priming', 'Repaso espaciado', 'Amnesia anterógrada', 'Condicionamiento'], 1, 'El repaso espaciado frena la curva del olvido.'),
    Q('Recuerdas que París es la capital de Francia, sin acordarte de cuándo lo aprendiste. ¿Qué memoria es?', ['Episódica', 'Semántica', 'Procedimental', 'Sensorial'], 1, 'Semántica: datos y conceptos.')
  ],
  n10: [
    Q('Un músico practica a diario y su corteza motora de la mano crece. ¿Qué ilustra?', ['Poda', 'Plasticidad dependiente de la experiencia', 'Amnesia', 'Habituación'], 1, 'La práctica remodela el cerebro.'),
    Q('¿Qué hace el ejercicio físico por la plasticidad?', ['Nada', 'Sube el BDNF y apoya a las neuronas', 'Destruye sinapsis', 'Reduce la glía'], 1, 'Aumenta el BDNF.')
  ],
  n11: [
    Q('Tienes que revisar cifras y a la vez contestar mensajes. ¿Qué te ocurre?', ['Rindes igual', 'Pagas un coste por cambiar de tarea', 'Activas el cerebelo', 'Mejora tu memoria'], 1, 'El cambio de tarea tiene coste.'),
    Q('Divagas mirando por la ventana. ¿Qué red está más activa?', ['Red por defecto', 'Red ejecutiva', 'Corteza visual primaria', 'Ninguna'], 0, 'La red por defecto se activa al divagar.')
  ],
  n12: [
    Q('Notas el corazón acelerado antes de hablar en público. ¿Qué sistema actúa?', ['Simpático', 'Parasimpático', 'Glinfático', 'Hipocampal'], 0, 'El simpático prepara la lucha o huida.'),
    Q('Te dicen "reinterpreta la situación para calmarte". ¿Qué estrategia es?', ['Reevaluación cognitiva', 'Supresión', 'Priming', 'LTP'], 0, 'Reevaluación cognitiva, apoyada en la corteza prefrontal.')
  ],
  n13: [
    Q('Una app te da premios impredecibles y no puedes dejar de mirarla. ¿Qué mecanismo explota?', ['Refuerzo fijo', 'Refuerzo variable', 'Memoria procedimental', 'Habituación'], 1, 'El refuerzo variable activa mucho la dopamina.'),
    Q('Dices "no tengo ganas, empezaré cuando me motive". ¿Qué suele ser más útil?', ['Esperar', 'Empezar 5 minutos: la acción genera motivación', 'Dormir', 'Más café'], 1, 'Empezar suele generar la motivación, no al revés.')
  ],
  n14: [
    Q('Quieres leer cada noche. ¿Qué pones primero?', ['Una señal fija (por ejemplo, el libro en la almohada)', 'Una meta enorme', 'Un castigo', 'Nada'], 0, 'La señal fija dispara la rutina.'),
    Q('Sueles picar al ver la tele. ¿Qué es más eficaz?', ['Aguantarte con fuerza de voluntad', 'Cambiar la rutina o alejar la señal', 'Comer más', 'Cambiar de tele'], 1, 'Cambiar la rutina o la señal rompe el bucle.')
  ],
  n15: [
    Q('Aprendes una lección por la tarde. ¿Qué ayuda a consolidarla?', ['No dormir', 'Dormir bien esa noche', 'Estudiar otra cosa distinta', 'Tomar cafeína'], 1, 'El sueño profundo consolida lo aprendido.'),
    Q('Un adolescente se duerme tarde y le cuesta madrugar. ¿Qué influye?', ['Un retraso del reloj biológico en la adolescencia', 'Pereza siempre', 'Falta de memoria', 'Exceso de glía'], 0, 'En la adolescencia el reloj circadiano se retrasa.')
  ]
};

export const neuro2Terms = {
  n09: { terms: ['memoria', 'corto plazo', 'largo plazo', 'memoria de trabajo', 'episodica', 'semantica', 'procedimental', 'hipocampo', 'consolidacion', 'ltp', 'olvido', 'repaso espaciado'],
    bad: [['\\b(memoria procedimental)\\b[^.]{0,30}\\b(datos|hechos|fechas)\\b', 'La procedimental es de habilidades (como montar en bici). Los datos son memoria semántica.']],
    good: ['hipocampo[^.]{0,40}(consolid|recuerdo|fija)', 'repaso[^.]{0,20}espaci', 'episodica[^.]{0,40}(vivid|pasa|experiencia)'] },
  n10: { terms: ['neuroplasticidad', 'plasticidad', 'ltp', 'ltd', 'hebb', 'poda sinaptica', 'periodo sensible', 'bdnf', 'reorganizacion', 'neurogenesis'],
    bad: [['\\b(plasticidad)\\b[^.]{0,30}\\b(solo|unicamente)\\b[^.]{0,20}\\b(ninos|infancia)', 'La plasticidad continúa toda la vida, aunque con menos intensidad que en la infancia.']],
    good: ['plasticidad[^.]{0,40}(cambia|experiencia|aprend)', 'hebb[^.]{0,40}(juntas|conectan)', 'poda[^.]{0,40}(poco|no se usa)'] },
  n11: { terms: ['atencion', 'selectiva', 'sostenida', 'dividida', 'alternante', 'multitarea', 'control ejecutivo', 'alerta', 'orientacion', 'red por defecto', 'distraccion'],
    bad: [['\\b(multitarea)\\b[^.]{0,30}\\b(funciona|eficaz|a la vez)\\b', 'En tareas difíciles la multitarea es alternar, y cada cambio cuesta atención.']],
    good: ['multitarea[^.]{0,40}(alterna|cambio|coste)', 'atencion[^.]{0,30}(limitad|selecc)'] },
  n12: { terms: ['amigdala', 'corteza prefrontal', 'estres', 'cortisol', 'adrenalina', 'eje hpa', 'simpatico', 'parasimpatico', 'regulacion emocional', 'reevaluacion', 'yerkes'],
    bad: [['\\b(cortisol)\\b[^.]{0,30}\\b(siempre)\\b[^.]{0,20}\\b(malo|dana)', 'El cortisol es útil a corto plazo; dañan los niveles altos mantenidos.']],
    good: ['cortisol[^.]{0,40}(energia|estres|hpa)', 'prefrontal[^.]{0,40}(regula|frena|modula)', 'respiracion[^.]{0,40}(parasimpatico|calma)'] },
  n13: { terms: ['dopamina', 'recompensa', 'motivacion', 'nucleo accumbens', 'area tegmental ventral', 'error de prediccion', 'querer', 'refuerzo variable', 'descuento temporal', 'procrastinacion'],
    bad: [['\\b(dopamina)\\b[^.]{0,30}\\b(es|igual)\\b[^.]{0,15}\\b(placer|felicidad)\\b', 'La dopamina se asocia más con querer y anticipar que con el placer en sí.']],
    good: ['dopamina[^.]{0,40}(anticip|querer|motiv)', 'inmediat[^.]{0,40}(lejan|futuro)'] },
  n14: { terms: ['habito', 'ganglios basales', 'estriado', 'senal', 'rutina', 'recompensa', 'automatizacion', 'repeticion', 'intencion de implementacion'],
    bad: [['\\b(habito)\\b[^.]{0,30}\\b(21|veintiun)\\b[^.]{0,10}\\bdias\\b', 'No hay un número fijo: la mediana de un estudio fue de unos 66 días, con mucha variación.']],
    good: ['habito[^.]{0,40}(automat|repet)', 'senal[^.]{0,40}rutina[^.]{0,40}recompensa', 'ganglios basales'] },
  n15: { terms: ['sueno', 'ciclo', 'nrem', 'rem', 'sueno profundo', 'ondas lentas', 'consolidacion', 'glinfatico', 'ritmo circadiano', 'melatonina', 'nucleo supraquiasmatico'],
    bad: [['\\b(sueno)\\b[^.]{0,30}\\b(apaga|desconecta)\\b[^.]{0,15}\\bcerebro', 'El cerebro no se apaga: el sueño es un proceso activo.']],
    good: ['sueno[^.]{0,40}(consolid|memoria|limpia)', 'ciclo[^.]{0,20}90'] }
};

export const neuro2Cards = {
  n09: [['Memoria episódica', 'Recuerdo de lo que te pasó (cuándo y dónde)'], ['Memoria procedimental', 'Habilidades automáticas, como montar en bici'], ['LTP', 'Refuerzo duradero de una sinapsis tras activarse mucho'], ['Repaso espaciado', 'Repasar a intervalos crecientes para frenar el olvido']],
  n10: [['Regla de Hebb', 'Las neuronas que se activan juntas se conectan'], ['Poda sináptica', 'Eliminación de las conexiones poco usadas'], ['BDNF', 'Proteína que apoya a las neuronas; el ejercicio la aumenta'], ['Reorganización cortical', 'Otras zonas asumen funciones tras una lesión']],
  n11: [['Atención selectiva', 'Elegir un estímulo e ignorar el resto'], ['Coste de cambio de tarea', 'Tiempo y errores al alternar entre tareas'], ['Control ejecutivo', 'Red prefrontal que dirige la atención'], ['Red por defecto', 'Se activa al divagar; hay que apagarla para concentrarse']],
  n12: [['Eje HPA', 'Hipotálamo, hipófisis y suprarrenales: liberan cortisol'], ['Estrés agudo', 'Adrenalina y alerta: lucha o huida'], ['Reevaluación cognitiva', 'Reinterpretar la situación para regular la emoción'], ['Yerkes-Dodson', 'Rendimiento máximo con activación moderada']],
  n13: [['Vía mesolímbica', 'Del ATV al núcleo accumbens: circuito de la recompensa'], ['Querer frente a disfrutar', 'La dopamina impulsa el querer más que el placer'], ['Error de predicción', 'Dopamina sube si la recompensa supera lo esperado'], ['Descuento temporal', 'Se valora más lo inmediato que lo lejano']],
  n14: [['Ganglios basales', 'Guardan rutinas automatizadas'], ['Bucle del hábito', 'Señal, rutina y recompensa'], ['Intención de implementación', 'Atar una conducta a una señal fija'], ['Formación de hábitos', 'Mediana de ~66 días, con mucha variación']],
  n15: [['Ciclo de sueño', 'Unos 90 minutos con fases NREM y REM'], ['Sueño profundo (N3)', 'Ondas lentas; consolida recuerdos'], ['Sistema glinfático', 'Elimina desechos del cerebro durante el sueño'], ['Ritmo circadiano', 'Reloj de unas 24 h del núcleo supraquiasmático']]
};
