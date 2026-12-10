// SIMULADORES DE NEUROCIENCIA para las lecciones ★ desde la 9 (v24).
// Casos ficticios para practicar. Las imágenes son esquemas del visor (js/scan.js), no escáneres reales.
const Q = (q, o, a, why, fig) => (fig ? { q, o, a, why, fig } : { q, o, a, why });
const F = (mod, view, st) => ({ type: 'scan', mod, view, fixed: 0, states: [st] });

export const neuroSims = [
  {
    id: 'sn07', after: 'n09',
    title: 'Plan de estudio para una opositora',
    role: 'Asesora de aprendizaje en una academia',
    brief: 'Marta prepara unas oposiciones y dice que «estudia mucho pero se le olvida todo». Revisa su forma de estudiar y propón cambios. Mezcla las lecciones de neurona, sinapsis, hipocampo y memoria.',
    tasks: [
      Q('Marta relee el temario 4 veces seguidas el mismo día. ¿Qué le propones?', ['Repasos espaciados con recuperación activa (tapar y explicar)', 'Releer 8 veces', 'Subrayar con más colores'], 0, 'Espaciar y recuperar de memoria fortalece la huella.'),
      Q('Estudia hasta las 3 de la madrugada antes de los simulacros. ¿Qué le explicas?', ['Que el sueño consolida lo aprendido (hipocampo)', 'Que da igual dormir', 'Que el café sustituye al sueño'], 0, 'Sin sueño profundo se consolida peor.'),
      Q('Recuerda fechas y leyes (datos). ¿Qué memoria usa?', ['Semántica', 'Procedimental', 'Sensorial'], 0, 'Datos y conceptos: semántica.'),
      Q('¿Qué ocurre en sus sinapsis cuando repasa algo muchas veces?', ['Se refuerzan (LTP)', 'Se rompen', 'Se llenan de mielina'], 0, 'La potenciación a largo plazo es la base del aprendizaje.'),
      Q('Le dices que se autoevalúe con tarjetas. ¿Por qué funciona?', ['Recuperar de memoria fortalece el recuerdo', 'Porque son de colores', 'No funciona'], 0, 'Es el efecto de la práctica de recuperación.')
    ],
    adult: 'Las asesoras de aprendizaje y las psicopedagogas ayudan a estudiantes y profesionales a aprender mejor con lo que dice la ciencia de la memoria. Trabajan en academias, colegios, universidades o por su cuenta, y combinan explicar con escuchar mucho.'
  },
  {
    id: 'sn08', after: 'n10',
    title: 'Sesión de rehabilitación tras un ictus',
    role: 'Ayudante en un centro de neurorrehabilitación (caso ficticio)',
    brief: 'Antonio, de 62 años, tuvo un ictus en el hemisferio izquierdo hace tres semanas. La terapeuta te pide que entiendas su caso para explicarle a su familia por qué la rehabilitación importa. Mezcla las lecciones 1 a 10.',
    tasks: [
      Q('Antonio mueve peor la mano derecha. ¿Por qué, si la lesión es a la izquierda?', ['El control del cuerpo es cruzado', 'Es casualidad', 'Por la vista'], 0, 'Cada hemisferio controla el lado contrario.'),
      Q('Le cuesta hablar. ¿Qué zona del hemisferio izquierdo puede estar afectada?', ['El área de Broca (lóbulo frontal)', 'El cerebelo', 'El lóbulo occipital'], 0, 'La producción del habla depende sobre todo del área de Broca.'),
      Q('La familia pregunta si puede mejorar. ¿Qué les explicas?', ['Sí: con práctica, otras zonas pueden asumir parte de la función (plasticidad)', 'No, el cerebro no cambia', 'Solo con medicamentos'], 0, 'La reorganización cortical es la base de la rehabilitación.'),
      Q('¿Qué tipo de práctica favorece más la recuperación?', ['Repetida, intensa y con objetivos concretos', 'Una vez al mes', 'Ninguna, mejor reposo total'], 0, 'Lo que se usa se refuerza.'),
      Q('Además de practicar, ¿qué ayuda a la plasticidad?', ['Dormir bien y moverse', 'Estar estresado', 'Aislarse'], 0, 'El sueño y el ejercicio favorecen el aprendizaje del cerebro.')
    ],
    adult: 'En neurorrehabilitación trabajan fisioterapeutas, logopedas, terapeutas ocupacionales y neuropsicólogas. Ayudan a personas tras un ictus o un accidente a recuperar movimiento, habla y autonomía. Es un trabajo muy humano: ves progresos poco a poco.'
  },
  {
    id: 'sn09', after: 'n13',
    title: 'Diseñar una app que no enganche',
    role: 'Diseñadora de experiencia en una empresa de apps de bienestar',
    brief: 'Tu empresa quiere una app que ayude a hacer ejercicio sin crear dependencia. Revisa las propuestas del equipo con lo que sabes de atención, estrés y motivación. Mezcla las lecciones 1 a 13.',
    tasks: [
      Q('Alguien propone premios sorpresa cada pocos minutos para que la gente no deje la app. ¿Qué dices?', ['Es refuerzo variable: engancha y no es lo que buscamos', 'Perfecto, cuanto más enganche mejor', 'No tiene efecto'], 0, 'El refuerzo variable es la lógica de las tragaperras.'),
      Q('¿Qué ayuda más a empezar a hacer ejercicio?', ['Proponer metas pequeñas y empezar con 5 minutos', 'Una meta enorme el primer día', 'Esperar a tener ganas'], 0, 'Pasos pequeños dan recompensas cercanas.'),
      Q('Las notificaciones constantes sobre otras cosas…', ['Rompen la atención: cada cambio de tarea cuesta', 'Mejoran la concentración', 'No afectan'], 0, 'La captura automática de la atención tiene coste.'),
      Q('Un usuario dice que la app le estresa con avisos de «¡vas tarde!». ¿Qué ocurre en su cerebro?', ['Se activa la respuesta de estrés (amígdala, cortisol)', 'Sube la melatonina', 'Nada'], 0, 'Un aviso amenazante dispara la alarma.'),
      Q('¿Qué neurotransmisor se asocia con anticipar la recompensa?', ['Dopamina', 'GABA', 'Melatonina'], 0, 'La dopamina impulsa el querer.')
    ],
    adult: 'Las diseñadoras de experiencia (UX) deciden cómo se usa una app para que sea útil y agradable. Cada vez más empresas buscan perfiles que entiendan el cerebro para diseñar de forma ética, sin trucos que enganchan.'
  },
  {
    id: 'sn10', after: 'ne01',
    title: 'Noche en urgencias',
    role: 'Técnica en imagen para el diagnóstico (caso ficticio)',
    brief: 'Llega Pablo, de 19 años, tras una caída en patinete. El médico pide una TAC urgente. Tú haces la prueba y le ayudas a entender lo que ve. Mezcla las lecciones de anatomía con TAC.',
    tasks: [
      Q('¿Por qué se pide una TAC y no una resonancia?', ['Es muy rápida y detecta bien el sangrado', 'No usa radiación', 'Ve mejor la sustancia blanca'], 0, 'En urgencias manda la rapidez.'),
      Q('Esta es la TAC de Pablo. ¿Qué te llama la atención?', ['Una mancha blanca: posible sangrado', 'Todo normal', 'Falta un hemisferio'], 0, 'La sangre reciente es hiperdensa: blanca.', F('ct', 'axial', { shift: true, marks: [{ r: 'parietalL', k: 'blood' }] })),
      Q('La mancha sale a la derecha de la imagen. ¿De qué lado de Pablo está?', ['Izquierdo', 'Derecho', 'No se sabe'], 0, 'Convención radiológica: su izquierda sale a la derecha.'),
      Q('La línea media está curvada. ¿Qué significa?', ['El sangrado empuja estructuras (efecto de masa)', 'Es normal', 'Es un artefacto'], 0, 'Es un signo de gravedad.'),
      Q('La zona parietal izquierda procesa el tacto del lado…', ['Derecho del cuerpo', 'Izquierdo del cuerpo', 'De la cara solo'], 0, 'El procesamiento es cruzado.')
    ],
    adult: 'Las técnicas superiores en imagen para el diagnóstico hacen las TAC, resonancias y radiografías: colocan a la persona, ajustan el equipo y cuidan la seguridad. Es un ciclo formativo de FP de dos años con mucha salida en hospitales.'
  },
  {
    id: 'sn11', after: 'ne02',
    title: 'Revisar una resonancia con la radióloga',
    role: 'Residente de radiología en prácticas (caso ficticio)',
    brief: 'La doctora Navarro te enseña a describir una resonancia de forma ordenada: técnica, plano, estructuras y hallazgos. Mezcla anatomía, TAC y resonancia.',
    tasks: [
      Q('¿Qué secuencia es esta?', ['T2: el líquido es blanco', 'T1: el líquido es negro', 'TAC'], 0, 'En T2 el agua brilla.', F('t2', 'axial', {})),
      Q('¿Y este plano?', ['Sagital', 'Axial', 'Coronal'], 0, 'De perfil: sagital.', F('t1', 'sagital', {})),
      Q('Antes de entrar, la paciente dice que lleva un marcapasos antiguo. ¿Qué haces?', ['Avisar: hay que comprobar si es compatible con el imán', 'Nada', 'Subir el volumen'], 0, 'Algunos implantes no son compatibles con la RM.'),
      Q('Sospechan una lesión con edema. ¿Qué secuencia la resalta mejor?', ['FLAIR', 'T1 sin contraste', 'Radiografía'], 0, 'FLAIR apaga el líquido y resalta las lesiones.'),
      Q('En este corte de frente, ¿qué estructuras oscuras hay en el centro?', ['Los ventrículos (líquido)', 'Hueso', 'Sangre'], 0, 'En T1 el líquido es negro.', F('t1', 'coronal', {}))
    ],
    adult: 'Las radiólogas son médicas especialistas que interpretan imágenes y escriben el informe que usan otros médicos. Hace falta Medicina y luego 4 años de especialidad (MIR). Mucha atención al detalle y trabajo con ordenador.'
  },
  {
    id: 'sn12', after: 'ne03',
    title: 'Montar un experimento de resonancia funcional',
    role: 'Investigadora junior en un laboratorio de neuroimagen',
    brief: 'Tu grupo quiere estudiar qué zonas se activan al ver comida. Ayuda a diseñar el experimento y a leer los primeros mapas. Mezcla resonancia y fMRI con anatomía.',
    tasks: [
      Q('¿Cómo se diseña la tarea?', ['Alternar bloques de ver comida y de reposo, y comparar', 'Solo ver comida una vez', 'Pedir que duerman'], 0, 'La fMRI compara condiciones.'),
      Q('La persona movió la mano durante la prueba. ¿Qué mano, según el mapa?', ['La derecha', 'La izquierda', 'Ninguna'], 0, 'Se activa la corteza motora izquierda (a la derecha de la imagen).', F('fmri', 'axial', { marks: [{ r: 'motorL' }] })),
      Q('Un compañero dice: «se ilumina el accumbens, así que los participantes son adictos a la comida». ¿Qué le dices?', ['Es inferencia inversa: una zona participa en muchas cosas', 'Tiene razón', 'El accumbens no existe'], 0, 'No se puede deducir una emoción de una sola zona.'),
      Q('¿Por qué hay que corregir la estadística?', ['Para no encontrar actividad falsa por azar (como en el salmón muerto)', 'Para que salgan más colores', 'No hace falta'], 0, 'Se hacen miles de comparaciones a la vez.'),
      Q('¿Qué zona se activaría al ver las fotos?', ['Corteza visual (occipital)', 'Bulbo raquídeo', 'Médula'], 0, 'Ver activa el lóbulo occipital.', F('fmri', 'axial', { marks: [{ r: 'occipital' }] }))
    ],
    adult: 'En los laboratorios de neuroimagen trabajan psicólogas, biólogas, físicas e ingenieras. Diseñan experimentos, analizan datos con programación y escriben artículos. Suele hacerse un máster y un doctorado, y gusta a quien combina curiosidad y números.'
  },
  {
    id: 'sn13', after: 'nc01',
    title: 'Taller de ansiedad en un instituto',
    role: 'Psicóloga educativa',
    brief: 'Te piden un taller para alumnos de bachillerato con ansiedad ante los exámenes. Prepara qué contarás usando la neurociencia. Mezcla estrés, emociones y lo que se ve en el cerebro.',
    tasks: [
      Q('Una alumna pregunta qué pasa en su cerebro cuando se bloquea. Mejor explicación:', ['La amígdala da la alarma y la prefrontal regula peor', 'Se le apaga el cerebro', 'Le falta inteligencia'], 0, 'Alarma alta, freno bajo.'),
      Q('Les enseñas este mapa. ¿Qué representa el azul?', ['Menos actividad en la prefrontal: el freno trabaja menos', 'Agua', 'Más actividad'], 0, 'El azul indica menos actividad relativa.', F('fmri', 'coronal', { marks: [{ r: 'amygdalaL' }, { r: 'amygdalaR' }, { r: 'dlpfcL', k: 'cold' }, { r: 'dlpfcR', k: 'cold' }] })),
      Q('¿Qué técnica práctica les propones antes del examen?', ['Respiración lenta para activar el parasimpático', 'Tomar mucho café', 'No dormir para repasar'], 0, 'La respiración lenta calma la respuesta de estrés.'),
      Q('Un alumno pregunta si un escáner puede diagnosticar su ansiedad. ¿Qué respondes?', ['No: se diagnostica hablando con un profesional', 'Sí, con una TAC', 'Sí, con un EEG'], 0, 'Las diferencias en la imagen son promedios de grupo.'),
      Q('Según Yerkes-Dodson, un poco de nervios…', ['Puede mejorar el rendimiento', 'Siempre lo empeora', 'No influye'], 0, 'Activación moderada = rendimiento óptimo.')
    ],
    adult: 'Las psicólogas educativas trabajan en colegios e institutos: ayudan con dificultades de aprendizaje, ansiedad y convivencia, y forman a profesores y familias. Hace falta el grado en Psicología y, para la parte sanitaria, el máster de psicología general sanitaria.'
  },
  {
    id: 'sn14', after: 'nc02',
    title: 'Corregir un artículo sobre depresión',
    role: 'Periodista de salud en un medio digital',
    brief: 'Un colaborador ha escrito un artículo sobre depresión y el cerebro con frases dudosas. Revísalo antes de publicarlo. Mezcla depresión, motivación y lectura de imágenes.',
    tasks: [
      Q('El artículo dice: «La depresión es falta de voluntad». ¿Qué corriges?', ['Hay redes cerebrales que funcionan distinto; no es falta de voluntad', 'Está bien', 'Es solo tristeza'], 0, 'Prefrontal y recompensa menos activas, área 25 más activa.'),
      Q('«Con una resonancia se ve si alguien tiene depresión». Mejor decir…', ['Los estudios ven diferencias medias de grupo; no sirven para diagnosticar a una persona', 'Correcto', 'Se ve con una radiografía'], 0, 'Diagnóstico clínico.'),
      Q('El artículo incluye este mapa. ¿Qué pie de foto es correcto?', ['Área 25 más activa y prefrontal menos activa (promedio de grupo)', 'Tumor cerebral', 'Cerebro sano'], 0, 'Patrón típico en estudios de depresión.', F('fmri', 'sagital', { marks: [{ r: 'sgacc' }, { r: 'pfc', k: 'cold' }] })),
      Q('«No disfrutar de nada» se llama…', ['Anhedonia', 'Amnesia', 'Ataxia'], 0, 'Menor respuesta del sistema de recompensa.'),
      Q('¿Qué tratamiento con base científica puedes mencionar?', ['Psicoterapia, fármacos, ejercicio o estimulación magnética', 'Solo descansar', 'Ninguno funciona'], 0, 'Actúan sobre estas redes.')
    ],
    adult: 'Las periodistas de salud traducen la ciencia médica para el público y deben comprobar cada dato. Trabajan en medios, gabinetes de comunicación de hospitales o fundaciones. Un error puede hacer daño, así que precisión y fuentes fiables son lo primero.'
  },
  {
    id: 'sn15', after: 'nc03',
    title: 'Charla para familias de adolescentes',
    role: 'Orientadora en un instituto',
    brief: 'Las familias de 3.º de la ESO preguntan por qué sus hijos arriesgan tanto, duermen tarde y viven pegados al móvil. Prepara respuestas con base. Mezcla adolescencia, sueño, recompensa y sustancias.',
    tasks: [
      Q('«¿Por qué arriesga más con sus amigos delante?»', ['El sistema de recompensa responde muy fuerte a lo social y la prefrontal madura más tarde', 'Por mala educación', 'Por el cerebelo'], 0, 'Acelerador antes que freno.'),
      Q('«No hay manera de que se acueste pronto»', ['El reloj circadiano se retrasa en la adolescencia', 'Es solo pereza', 'Le falta melatonina siempre'], 0, 'Es un cambio biológico; ayuda reducir pantallas por la noche.'),
      Q('Les muestras este mapa de un chico de 14 años. ¿Qué destaca?', ['Recompensa muy activa y prefrontal aún en obras', 'Tumor', 'Atrofia'], 0, 'Desequilibrio típico de la adolescencia.', F('fmri', 'sagital', { marks: [{ r: 'accumbens' }, { r: 'vta' }, { r: 'pfc', k: 'cold' }] })),
      Q('«¿Afecta el alcohol más a su edad?»', ['Sí: el cerebro aún está madurando y es más sensible', 'No, igual que a un adulto', 'Solo si es mucho cada día'], 0, 'Los atracones se asocian con peor desarrollo de sustancia gris y blanca.'),
      Q('¿Hasta qué edad aproximadamente madura el cerebro?', ['Alrededor de los 25', '12', '16'], 0, 'La prefrontal es la última.')
    ],
    adult: 'Las orientadoras de instituto acompañan al alumnado en estudios, decisiones y bienestar, y hablan mucho con las familias. Se accede con un grado (Psicología o Pedagogía) y el máster de profesorado en la especialidad de orientación.'
  },
  {
    id: 'sn16', after: 'nc06',
    title: 'Consulta de memoria',
    role: 'Neuropsicóloga en una unidad de memoria (caso ficticio)',
    brief: 'Carmen, de 74 años, viene con su hija porque olvida conversaciones recientes. Revisa las pruebas de imagen con el neurólogo y explica el plan a la familia. Mezcla memoria, escáneres y alzhéimer.',
    tasks: [
      Q('Carmen recuerda su infancia pero no lo que cenó ayer. ¿Qué estructura falla primero en el alzhéimer?', ['Hipocampo', 'Cerebelo', 'Corteza visual'], 0, 'Forma los recuerdos nuevos.'),
      Q('Esta es su resonancia. ¿Qué ves?', ['Atrofia: surcos anchos, ventrículos grandes e hipocampos pequeños', 'Un tumor', 'Una hemorragia'], 0, 'Patrón de atrofia.', F('t1', 'coronal', { atrophy: true, marks: [{ r: 'hippoL', k: 'small' }, { r: 'hippoR', k: 'small' }] })),
      Q('Y este es su PET con FDG. ¿Qué indican las zonas verdes de atrás?', ['Que gastan menos glucosa (hipometabolismo)', 'Que trabajan más', 'Que hay sangre'], 0, 'Patrón temporoparietal típico.', F('pet', 'axial', { marks: [{ r: 'parietalL', k: 'hypo' }, { r: 'parietalR', k: 'hypo' }, { r: 'pcc', k: 'hypo' }] })),
      Q('¿Qué proteínas se acumulan en esta enfermedad?', ['Beta-amiloide y tau', 'Insulina', 'Hemoglobina'], 0, 'Placas y ovillos.'),
      Q('La hija pregunta qué puede hacer ella para reducir su propio riesgo. ¿Qué dices?', ['Ejercicio, oír bien, tensión controlada, no fumar, vida social y dormir bien', 'Nada, es genético siempre', 'Evitar leer'], 0, 'Cerca del 45 % se asocia a factores modificables (Lancet 2024).')
    ],
    adult: 'Las neuropsicólogas evalúan la memoria, la atención y el lenguaje con pruebas y diseñan la estimulación cognitiva. Trabajan en hospitales, unidades de memoria y centros de día. Se llega desde Psicología con formación específica en neuropsicología.'
  },
  {
    id: 'sn17', after: 'nc10',
    title: 'Programa de bienestar para una empresa',
    role: 'Consultora de bienestar laboral',
    brief: 'Una empresa con mucho estrés y soledad en teletrabajo te pide un programa de 8 semanas. Diséñalo con lo que sabes del cerebro. Mezcla estrés, hábitos, sueño, soledad y calma.',
    tasks: [
      Q('Antes de reuniones difíciles, ¿qué ejercicio breve propones?', ['Respiración lenta, unas 6 por minuto', 'Un café doble', 'Revisar el correo'], 0, 'Activa el parasimpático.'),
      Q('Este mapa muestra a la plantilla tras 8 semanas de práctica (promedio). ¿Qué ha cambiado?', ['Menos alarma (amígdala en azul) y más regulación prefrontal', 'Más estrés', 'Nada'], 0, 'Patrón de calma.', F('fmri', 'coronal', { marks: [{ r: 'amygdalaL', k: 'cold' }, { r: 'amygdalaR', k: 'cold' }, { r: 'dlpfcL', o: 0.7 }, { r: 'dlpfcR', o: 0.7 }] })),
      Q('Varias personas en teletrabajo se sienten solas. ¿Qué propones?', ['Contactos pequeños y frecuentes y proyectos en equipo', 'Más horas solas', 'Nada, es normal'], 0, 'Conexión frecuente con un objetivo común.'),
      Q('Para que el programa se mantenga, ¿cómo se crea el hábito?', ['Atar la práctica a una señal fija, empezar pequeño y premiarlo', 'Hacerlo cuando apetezca', 'Una sesión larga al año'], 0, 'Señal, rutina y recompensa.'),
      Q('¿Qué onda del EEG esperarías ver más en una sesión de relajación?', ['Alfa', 'Beta', 'Gamma'], 0, 'Alfa: relajación.', { type: 'scan', mod: 'eeg', fixed: 0, states: [{ wave: 'alfa', hz: '' }] })
    ],
    adult: 'Las consultoras de bienestar laboral diseñan programas de salud mental, pausas y hábitos para empresas. Vienen de la psicología, los recursos humanos o la salud. Es un sector en crecimiento: cada vez más empresas lo piden.'
  }
];
