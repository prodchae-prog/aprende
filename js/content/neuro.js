// ESTUDIO 2 · NEUROCIENCIA (estilo libro de texto, con términos técnicos)
import { lessons2 } from './neuro2.js';
import { lessons3 } from './neuro3.js';
import { neuroSims } from './neurosims.js';
const Q = (q, o, a, why) => ({ q, o, a, why });
const K = (label, any) => ({ label, any });

export const lessons = [
  {
    id: 'n01', star: true, mins: 7, unlocks: [],
    title: 'La neurona',
    idea: 'La neurona es la célula que recibe, procesa y envía información en forma de señales eléctricas y químicas.',
    points: [
      'Soma (cuerpo celular): contiene el núcleo y mantiene viva la neurona.',
      'Dendritas: ramificaciones que reciben señales de otras neuronas.',
      'Axón: prolongación larga que conduce la señal hacia otras células.',
      'Vaina de mielina: capa aislante del axón que acelera la señal; esta "salta" entre los nódulos de Ranvier (conducción saltatoria).',
      'Sinapsis: punto de comunicación entre una neurona y otra célula.',
      'Potencial de acción: impulso eléctrico breve que recorre el axón. Es "todo o nada": se dispara entero o no se dispara.'
    ],
    ex: {
      est: 'Es como un grupo de WhatsApp: las dendritas son los mensajes que te llegan, el soma eres tú decidiendo, y el axón es reenviar el mensaje a otro grupo. La mielina sería tener buena cobertura: el mensaje llega mucho más rápido.',
      online: 'Como una cadena de pedidos: llega el aviso (dendritas), tú lo procesas (soma) y el envío sale por un solo camino (axón) hasta el cliente (sinapsis).',
      freelance: 'Como pasar un vídeo por el flujo de edición: entra el material (dendritas), lo montas (soma) y lo exportas hacia el cliente (axón).'
    },
    anim: { type: 'neuron', labels: ['Dendritas', 'Soma', 'Axón', 'Sinapsis'] },
    quiz: [
      Q("Una señal llega a una neurona. ¿En qué orden la recorre?", ["Axón → soma → dendritas", "Dendritas → soma → axón → terminales", "Soma → dendritas → axón", "Terminales → axón → soma"], 1, "Entra por las dendritas, se integra en el soma y sale por el axón."),
      Q("En la esclerosis múltiple se daña la mielina. ¿Qué pasa con las señales?", ["Van más rápido", "Las neuronas se multiplican", "Van más lentas o se cortan", "No cambia nada"], 2, "Sin aislante, la conducción se vuelve lenta o falla."),
      Q("Un estímulo muy débil no llega al umbral. ¿Qué pasa con el potencial de acción?", ["Se dispara a medias", "No se dispara: es todo o nada", "Se dispara más lento", "Se dispara dos veces"], 1, "O se alcanza el umbral y se dispara entero, o no hay impulso."),
      Q("¿Por qué la señal \"salta\" en los axones con mielina?", ["Porque la mielina conduce electricidad", "Porque el axón es más corto", "Porque solo se regenera en los nódulos de Ranvier", "Porque no hay sinapsis"], 2, "La mielina aísla; el impulso se regenera solo en los huecos (nódulos)."),
      Q("¿Qué parte se parece más a un cable que lleva el mensaje lejos?", ["Las dendritas", "El núcleo", "El soma", "El axón"], 3, "El axón conduce la señal a distancia.")
    ],
    keys: [
      K('que la neurona recibe y envía información', ['recib', 'envi', 'transmit', 'informacion', 'senal', 'mensaje']),
      K('alguna parte: dendritas, soma o axón', ['dendrit', 'soma', 'axon', 'cuerpo']),
      K('qué hace la mielina o la sinapsis', ['mielin', 'sinap', 'rapid'])
    ]
  },
  {
    id: 'n02', star: false, mins: 5, unlocks: [],
    title: 'Células de la glía',
    idea: 'La glía son las células que cuidan, protegen y ayudan a las neuronas. Sin ellas, las neuronas no podrían trabajar.',
    points: [
      'Astrocitos: dan soporte y nutrientes a las neuronas y forman parte de la barrera hematoencefálica.',
      'Oligodendrocitos: fabrican la mielina en el sistema nervioso central. En el periférico lo hacen las células de Schwann.',
      'Microglía: la "defensa" del cerebro; limpia restos y responde a infecciones.'
    ],
    ex: {
      est: 'Si las neuronas son las actrices de una obra de teatro, la glía es el equipo de detrás: maquillaje, luces y limpieza. No salen en escena, pero sin ellas no hay función.',
      online: 'Como el equipo invisible de una tienda online: el que empaqueta (astrocitos), el que pone el plástico de protección (oligodendrocitos) y el que revisa devoluciones y limpia (microglía).',
      freelance: 'Como tu equipo: el ordenador que te sostiene (astrocitos), el disco rápido que acelera (mielina) y el antivirus (microglía).'
    },
    anim: { type: 'glia', labels: ['Astrocito', 'Oligodendrocito', 'Microglía'] },
    quiz: [
      Q("Si faltaran los oligodendrocitos en el cerebro, ¿qué no habría?", ["Neurotransmisores", "Mielina en los axones", "Dendritas", "Sangre"], 1, "Ellos fabrican la mielina del sistema nervioso central."),
      Q("Tras una pequeña lesión, ¿qué células acuden a limpiar restos?", ["Astrocitos", "Células de Schwann", "Microglía", "Neuronas"], 2, "La microglía es la defensa y la limpieza del cerebro."),
      Q("Un nervio de la mano necesita mielina. ¿Quién la fabrica?", ["Oligodendrocitos", "Microglía", "Astrocitos", "Células de Schwann"], 3, "En el sistema nervioso periférico la mielina es cosa de las células de Schwann."),
      Q("¿Qué célula ayuda a controlar qué sustancias pasan de la sangre al cerebro?", ["Microglía", "Astrocitos", "Neuronas", "Oligodendrocitos"], 1, "Los astrocitos forman parte de la barrera hematoencefálica."),
      Q("¿Por qué se dice que la glía es tan importante como las neuronas?", ["Porque envía los mensajes", "Porque piensa", "Porque sin su soporte, protección y mielina las neuronas no funcionan bien", "No lo es"], 2, "No envía impulsos, pero mantiene todo el sistema funcionando.")
    ],
    keys: [
      K('que la glía cuida o ayuda a las neuronas', ['cuid', 'ayud', 'protege', 'soporte', 'apoy']),
      K('al menos un tipo de glía', ['astrocit', 'oligodendro', 'microgli', 'schwann'])
    ]
  },
  {
    id: 'n03', star: true, mins: 7, unlocks: [],
    title: 'Neurotransmisores',
    idea: 'Los neurotransmisores son mensajeros químicos que una neurona suelta en la sinapsis para pasar la señal a la siguiente.',
    points: [
      'Sinapsis química: el impulso llega al final del axón, se liberan vesículas con neurotransmisor a la hendidura sináptica y este se une a receptores de la otra neurona.',
      'Glutamato: el principal excitador; activa y es clave para aprender.',
      'GABA: el principal inhibidor; frena y calma la actividad.',
      'Dopamina: motivación, recompensa y movimiento.',
      'Serotonina: estado de ánimo, sueño y apetito.',
      'Acetilcolina: contracción de los músculos, atención y memoria.'
    ],
    ex: {
      est: 'Cuando por fin entiendes un ejercicio que se te resistía y sientes "¡sí!", la dopamina está reforzando ese esfuerzo para que lo quieras repetir. Por eso esta app te da puntos: aprovecha ese mismo circuito.',
      online: 'La notificación de "¡Has vendido!" en {plat} da un pequeño subidón de dopamina. Por eso cuesta tanto no mirar la app a cada rato.',
      freelance: 'El GABA es como el botón de pausa: cuando editas muchas horas, el cansancio y la calma posterior también dependen de ese freno.'
    },
    anim: { type: 'synapse', labels: ['Axón', 'Vesículas', 'Hendidura', 'Receptores'] },
    quiz: [
      Q("Una neurona libera su neurotransmisor. ¿Dónde actúa?", ["Dentro de su propio núcleo", "En la mielina", "En los receptores de la siguiente neurona, tras cruzar la hendidura", "Directamente en la sangre"], 2, "Cruza la hendidura sináptica y se une a receptores."),
      Q("Muchos tranquilizantes potencian el efecto del GABA. ¿Por qué calman?", ["Porque el GABA excita", "Porque el GABA frena la actividad neuronal", "Porque suben la dopamina", "Porque bloquean la vista"], 1, "El GABA es el principal inhibidor."),
      Q("Te llega un like y te apetece mirar otra vez. ¿Qué se activa?", ["El GABA", "La acetilcolina muscular", "La mielina", "La dopamina y el circuito de recompensa"], 3, "La dopamina refuerza lo que queremos repetir."),
      Q("Para mover un dedo, la neurona motora libera en el músculo…", ["Serotonina", "Acetilcolina", "GABA", "Melatonina"], 1, "La acetilcolina activa la contracción muscular."),
      Q("¿Cuál se asocia sobre todo al estado de ánimo, el sueño y el apetito?", ["Glutamato", "Acetilcolina", "Serotonina", "Dopamina"], 2, "Serotonina.")
    ],
    keys: [
      K('que son mensajeros químicos', ['quimic', 'mensajer', 'sustancia']),
      K('que actúan en la sinapsis entre neuronas', ['sinap', 'entre neuronas', 'hendidura', 'receptor']),
      K('al menos un neurotransmisor y lo que hace', ['dopamin', 'serotonin', 'glutamat', 'gaba', 'acetilcolin'])
    ]
  },
  {
    id: 'n04', star: false, mins: 6, unlocks: [],
    title: 'El sistema nervioso',
    idea: 'El sistema nervioso se divide en central (encéfalo y médula espinal) y periférico (los nervios que llegan a todo el cuerpo).',
    points: [
      'Sistema nervioso central (SNC): encéfalo y médula espinal. Procesa y decide.',
      'Sistema nervioso periférico (SNP): nervios que conectan el SNC con el cuerpo.',
      'Somático: movimientos voluntarios y sensaciones (mover la mano).',
      'Autónomo: funciones automáticas (latido, digestión). Tiene dos partes:',
      'Simpático: activa, "lucha o huida" (sube el pulso). Parasimpático: calma, "descanso y digestión".'
    ],
    ex: {
      est: 'Antes de salir a exponer en clase te late el corazón y te sudan las manos: es tu sistema simpático. Cuando terminas y te relajas, entra el parasimpático.',
      online: 'Cuando un cliente te escribe enfadado y te pones tensa, se activa el simpático. Respirar despacio antes de contestar ayuda a que entre el parasimpático.',
      freelance: 'Una entrega con prisa activa el simpático. Después de enviarla, el bajón de cansancio es el parasimpático tomando el mando.'
    },
    anim: { type: 'tree', labels: ['SNC', 'SNP', 'Somático', 'Autónomo'] },
    quiz: [
      Q("Tocas una sartén caliente y apartas la mano. ¿Qué sistema mueve el brazo?", ["Somático", "Parasimpático", "Simpático", "Endocrino"], 0, "Mover los músculos del esqueleto es tarea del somático."),
      Q("Ves un perro enorme corriendo hacia ti: se te acelera el corazón y se dilatan las pupilas. ¿Qué sistema?", ["Parasimpático", "Somático", "Simpático", "Ninguno"], 2, "Respuesta de lucha o huida: simpático."),
      Q("Después de comer, el cuerpo hace la digestión tranquilo. ¿Qué rama domina?", ["Simpático", "Parasimpático", "Somático", "Central"], 1, "Descanso y digestión: parasimpático."),
      Q("La médula espinal forma parte del…", ["Sistema nervioso periférico", "Sistema autónomo solo", "Sistema nervioso central", "Sistema somático solo"], 2, "SNC = encéfalo + médula espinal."),
      Q("¿Por qué respirar despacio ayuda antes de un examen?", ["Activa el simpático", "Apaga el cerebro", "Aumenta la adrenalina", "Activa el parasimpático, que calma el cuerpo"], 3, "La respiración lenta favorece la rama que relaja.")
    ],
    keys: [
      K('central (encéfalo y médula) y periférico (nervios)', ['central', 'periferic', 'medula', 'encefalo', 'nervio']),
      K('simpático y parasimpático, o somático y autónomo', ['simpatic', 'parasimpatic', 'somatic', 'autonom'])
    ]
  },
  {
    id: 'n05', star: true, mins: 7, unlocks: ['cerebelo', 'tronco'],
    title: 'Partes del cerebro',
    idea: 'El encéfalo tiene tres grandes partes: el cerebro (con dos hemisferios), el cerebelo y el tronco encefálico.',
    points: [
      'Dos hemisferios, izquierdo y derecho, unidos por el cuerpo calloso. Cada uno controla sobre todo el lado contrario del cuerpo.',
      'Corteza cerebral: capa externa arrugada (materia gris) donde se procesa lo más complejo.',
      'Cerebelo: detrás y abajo; equilibrio, coordinación y aprendizaje de movimientos.',
      'Tronco encefálico: une el cerebro con la médula. Bulbo raquídeo (respiración y ritmo cardíaco), protuberancia (puente; respiración y sueño) y mesencéfalo (reflejos visuales y auditivos, movimiento de los ojos).'
    ],
    ex: {
      est: 'Aprender a ir en bici sin pensar en cada pedalada es tu cerebelo. Respirar mientras duermes sin acordarte es tu tronco encefálico.',
      online: 'Escribir rápido en el móvil sin mirar las teclas es coordinación aprendida: cerebelo.',
      freelance: 'Usar los atajos de teclado del programa de edición sin pensar: tu cerebelo ha automatizado el movimiento.'
    },
    anim: { type: 'brainparts', labels: ['Cerebro', 'Cerebelo', 'Tronco'] },
    quiz: [
      Q("Una persona que ha bebido mucho alcohol camina tambaleándose. ¿Qué parte está más afectada?", ["Bulbo raquídeo", "Cerebelo", "Cuerpo calloso", "Lóbulo occipital"], 1, "Equilibrio y coordinación dependen del cerebelo."),
      Q("Una lesión en el hemisferio derecho afecta sobre todo al movimiento de…", ["El lado derecho del cuerpo", "Ambos lados por igual", "El lado izquierdo del cuerpo", "Solo la cara"], 2, "El control es cruzado."),
      Q("¿Por qué una lesión en el bulbo raquídeo es tan peligrosa?", ["Porque controla la respiración y el latido", "Porque controla la visión", "Porque guarda recuerdos", "Porque solo afecta al gusto"], 0, "Regula funciones vitales automáticas."),
      Q("¿Qué une los dos hemisferios para que compartan información?", ["La protuberancia", "El cerebelo", "La médula", "El cuerpo calloso"], 3, "El cuerpo calloso es el gran puente entre hemisferios."),
      Q("¿Qué es la corteza cerebral?", ["Un hueso del cráneo", "La capa externa arrugada donde se procesa lo complejo", "La médula", "El centro del cerebelo"], 1, "Es la materia gris de la superficie del cerebro.")
    ],
    keys: [
      K('las tres partes: cerebro, cerebelo y tronco', ['cerebelo', 'tronco']),
      K('qué hace alguna parte (equilibrio, respiración…)', ['equilibri', 'coordin', 'respir', 'corazon', 'cardiac', 'hemisferi', 'calloso', 'corteza'])
    ]
  },
  {
    id: 'n06', star: true, mins: 7, unlocks: ['frontal', 'parietal', 'temporal', 'occipital'],
    title: 'Los lóbulos',
    idea: 'La corteza de cada hemisferio se divide en cuatro lóbulos, cada uno especializado en tareas distintas.',
    points: [
      'Frontal: movimiento voluntario, planificación, decisiones y producción del lenguaje (área de Broca).',
      'Parietal: tacto, temperatura, dolor y sentido de dónde está tu cuerpo en el espacio.',
      'Temporal: audición, memoria y comprensión del lenguaje (área de Wernicke).',
      'Occipital: visión. Está en la parte de atrás.'
    ],
    ex: {
      est: 'En clase de idiomas, escuchar al profe usa el temporal; leer la pizarra, el occipital; levantar la mano, el frontal; y notar el bolígrafo en los dedos, el parietal.',
      online: 'Mirar fotos de producto: occipital. Decidir el precio: frontal. Escuchar un audio de un cliente: temporal.',
      freelance: 'Editar vídeo usa casi todo: ves la imagen (occipital), oyes el audio (temporal), mueves el ratón con precisión (frontal y parietal).'
    },
    anim: { type: 'lobes', labels: ['Frontal', 'Parietal', 'Temporal', 'Occipital'] },
    quiz: [
      Q("Una persona entiende lo que le dicen, pero le cuesta mucho hablar. ¿Qué área puede estar dañada?", ["Wernicke, en el temporal", "El occipital", "Broca, en el lóbulo frontal", "El cerebelo"], 2, "Producir el habla depende del área de Broca."),
      Q("Otra habla con fluidez, pero sin sentido, y no entiende bien. ¿Qué área?", ["Broca", "Wernicke, en el temporal", "Parietal", "Bulbo"], 1, "Comprender el lenguaje depende del área de Wernicke."),
      Q("Tras un golpe fuerte en la nuca, alguien ve borroso. ¿Qué lóbulo está detrás?", ["Frontal", "Temporal", "Parietal", "Occipital"], 3, "La visión se procesa en el occipital, en la parte de atrás."),
      Q("Con los ojos cerrados sabes dónde tienes la mano. ¿Qué lóbulo te lo dice?", ["Parietal", "Occipital", "Temporal", "Frontal"], 0, "El parietal integra el tacto y la posición del cuerpo."),
      Q("Escuchas una canción y la reconoces como tu favorita. ¿Qué lóbulo trabaja más?", ["Occipital", "Temporal", "Parietal", "Ninguno"], 1, "Audición y memoria: temporal.")
    ],
    keys: [
      K('los cuatro lóbulos', ['frontal', 'parietal', 'temporal', 'occipital']),
      K('qué hace al menos uno (visión, audición, tacto, planificar)', ['vision', 'ver', 'oir', 'audic', 'tacto', 'planific', 'decid', 'movimient'])
    ]
  },
  {
    id: 'n07', star: true, mins: 7, unlocks: ['prefrontal'],
    title: 'La corteza prefrontal',
    idea: 'La corteza prefrontal, en la parte delantera del lóbulo frontal, dirige las funciones ejecutivas: planificar, decidir y frenar impulsos.',
    points: [
      'Funciones ejecutivas: memoria de trabajo (mantener datos en mente), planificación, flexibilidad para cambiar de plan y control inhibitorio (frenar impulsos).',
      'Es de las últimas zonas en madurar: sigue desarrollándose hasta pasados los 20 años.',
      'Está muy conectada con el sistema límbico: equilibra lo que sientes con lo que te conviene.'
    ],
    ex: {
      est: 'Tienes examen mañana y te apetece ver otro capítulo. La parte de ti que dice "uno más no, que mañana me arrepiento" es tu corteza prefrontal frenando el impulso.',
      online: 'Resistir comprar un lote de prendas "porque está baratísimo" cuando sabes que no se van a vender es control inhibitorio.',
      freelance: 'Organizar tres encargos a la vez sin olvidar ninguno usa la memoria de trabajo y la planificación.'
    },
    anim: { type: 'prefrontal', labels: ['Impulso', 'Freno', 'Decisión'] },
    quiz: [
      Q("Quieres mirar el móvil, pero sigues estudiando. ¿Qué función ejecutiva usas?", ["Memoria a largo plazo", "Coordinación motora", "Control inhibitorio", "Visión"], 2, "Frenar un impulso es control inhibitorio."),
      Q("Haces una cuenta de cabeza con tres números a la vez. ¿Qué usas?", ["Memoria de trabajo", "El cerebelo", "Solo el hipocampo", "Reflejos"], 0, "Mantener y manipular datos unos segundos es memoria de trabajo."),
      Q("Tu plan del día falla y cambias rápido a otro. Eso es…", ["Control motor", "Atención auditiva", "Sueño", "Flexibilidad cognitiva"], 3, "Adaptar el plan a lo que pasa es flexibilidad."),
      Q("¿Por qué los adolescentes suelen arriesgar más?", ["Tienen menos neuronas", "Su corteza prefrontal aún está madurando y frena menos", "No tienen sistema límbico", "Por el cerebelo"], 1, "La prefrontal madura hasta pasados los 20 años."),
      Q("¿Qué ayuda más a una prefrontal cansada a cumplir un plan?", ["Más distracciones", "Planes de 5 horas seguidas", "Metas pequeñas y un plan escrito a la vista", "Dormir menos"], 2, "Reduces lo que tiene que sostener en la cabeza.")
    ],
    keys: [
      K('que planifica, decide o frena impulsos (funciones ejecutivas)', ['planific', 'decid', 'impuls', 'ejecutiv', 'frena', 'control']),
      K('dónde está (parte delantera del lóbulo frontal)', ['frontal', 'delanter', 'frente'])
    ]
  },
  {
    id: 'n08', star: true, mins: 7, unlocks: ['limbico'],
    title: 'El sistema límbico',
    idea: 'El sistema límbico es un conjunto de estructuras en el interior del cerebro relacionadas con las emociones, la memoria y la supervivencia.',
    points: [
      'Amígdala: detecta peligros y genera emociones como el miedo; da la "alarma".',
      'Hipocampo: forma recuerdos nuevos y ayuda a orientarte en el espacio.',
      'Tálamo: estación de relevo; reparte casi toda la información de los sentidos hacia la corteza.',
      'Hipotálamo: regula hambre, sed, temperatura y hormonas (a través de la hipófisis).'
    ],
    ex: {
      est: 'Si un perro te asustó de pequeña y hoy aún te tensas al ver uno, la amígdala da la alarma y el hipocampo guarda el recuerdo de dónde pasó.',
      online: 'Una mala reseña duele mucho más que diez buenas: la amígdala le da más peso a lo negativo.',
      freelance: 'Recordar el camino a un cliente después de ir una vez: hipocampo.'
    },
    anim: { type: 'limbic', labels: ['Amígdala', 'Hipocampo', 'Tálamo', 'Hipotálamo'] },
    quiz: [
      Q("Oyes un ruido fuerte de noche y saltas antes de pensar. ¿Qué actuó primero?", ["Hipocampo", "Amígdala", "Corteza occipital", "Cerebelo"], 1, "La amígdala da la alarma muy rápido."),
      Q("Alguien con el hipocampo dañado recuerda su infancia, pero no lo que hizo ayer. ¿Por qué?", ["El hipocampo guarda solo la infancia", "Por la amígdala", "El hipocampo es clave para formar recuerdos nuevos", "No tiene relación"], 2, "Los recuerdos antiguos ya están consolidados; los nuevos necesitan el hipocampo."),
      Q("Tienes frío y empiezas a tiritar sin decidirlo. ¿Quién lo regula?", ["Tálamo", "Amígdala", "Hipocampo", "Hipotálamo"], 3, "El hipotálamo controla la temperatura."),
      Q("Casi toda la información de los sentidos pasa primero por…", ["El tálamo", "El cerebelo", "La médula", "El hipotálamo"], 0, "El tálamo la reparte hacia la corteza."),
      Q("¿Por qué recuerdas mejor lo que te emocionó?", ["Las emociones borran recuerdos", "La amígdala refuerza lo que guarda el hipocampo", "Por el cerebelo", "No es cierto"], 1, "Emoción y memoria trabajan juntas en el sistema límbico.")
    ],
    keys: [
      K('que tiene que ver con emociones y memoria', ['emoci', 'memoria', 'recuerd', 'miedo']),
      K('al menos una estructura: amígdala, hipocampo, tálamo o hipotálamo', ['amigdala', 'hipocamp', 'talamo', 'hipotalamo'])
    ]
  },
  ...lessons2,
  ...lessons3
];

// Fichas del cerebro 3D (cada zona se abre al terminar su lección)
export const regions = {
  prefrontal: { name: 'Corteza prefrontal', lesson: 'n07', text: 'Parte delantera del lóbulo frontal. Dirige las funciones ejecutivas.', terms: ['funciones ejecutivas', 'planificación', 'control de impulsos', 'memoria de trabajo'] },
  frontal: { name: 'Lóbulo frontal', lesson: 'n06', text: 'Movimiento voluntario, decisiones y producción del lenguaje.', terms: ['área de Broca', 'corteza motora', 'planificación'] },
  parietal: { name: 'Lóbulo parietal', lesson: 'n06', text: 'Tacto, temperatura, dolor y posición del cuerpo en el espacio.', terms: ['corteza somatosensorial', 'orientación espacial'] },
  temporal: { name: 'Lóbulo temporal', lesson: 'n06', text: 'Audición, memoria y comprensión del lenguaje.', terms: ['área de Wernicke', 'corteza auditiva'] },
  occipital: { name: 'Lóbulo occipital', lesson: 'n06', text: 'Procesa la visión.', terms: ['corteza visual'] },
  cerebelo: { name: 'Cerebelo', lesson: 'n05', text: 'Equilibrio, coordinación y aprendizaje de movimientos.', terms: ['coordinación', 'equilibrio', 'aprendizaje motor'] },
  tronco: { name: 'Tronco encefálico', lesson: 'n05', text: 'Une cerebro y médula. Controla funciones vitales automáticas.', terms: ['bulbo raquídeo', 'protuberancia', 'mesencéfalo'] },
  limbico: { name: 'Sistema límbico', lesson: 'n08', text: 'Emociones, memoria y supervivencia, en el interior del cerebro.', terms: ['amígdala', 'hipocampo', 'tálamo', 'hipotálamo'] }
};

export const sims = [
  {
    id: 'sn01', after: 'n01',
    title: 'Primer día en el laboratorio',
    role: 'Técnica de laboratorio de neurociencia',
    brief: 'La investigadora, la doctora Ruiz, te enseña neuronas al microscopio y te pide que etiquetes lo que ves para su informe.',
    tasks: [
      Q('Ves muchas ramitas cortas que salen del cuerpo celular. Son…', ['Dendritas', 'Axón', 'Mielina'], 0, 'Las ramificaciones receptoras son dendritas.'),
      Q('Una prolongación larga y única que sale del cuerpo. Es…', ['El axón', 'Una dendrita', 'La sinapsis'], 0, 'El axón conduce la señal.'),
      Q('El axón tiene tramos cubiertos con huecos entre ellos. Los huecos se llaman…', ['Nódulos de Ranvier', 'Vesículas', 'Dendritas'], 0, 'La señal salta entre los nódulos de Ranvier.'),
      Q('La doctora pregunta en qué dirección viaja la señal:', ['Dendritas → soma → axón', 'Axón → soma → dendritas', 'Da igual'], 0, 'Entra por dendritas, sale por el axón.'),
      Q('Si una enfermedad dañara la mielina, ¿qué pasaría?', ['Las señales irían más lentas', 'Las neuronas verían mejor', 'Nada'], 0, 'Sin mielina la conducción es más lenta.')
    ],
    adult: 'Las técnicas de laboratorio preparan muestras, usan microscopios y apuntan con mucho cuidado lo que observan para que los investigadores saquen conclusiones. Es un trabajo de precisión y paciencia, perfecto si te gusta ver cómo funciona el cuerpo por dentro.'
  },
  {
    id: 'sn02', after: 'n03',
    title: 'Revisar un guion de divulgación',
    role: 'Divulgadora científica en un canal de vídeos',
    brief: 'Un compañero ha escrito el guion de un vídeo sobre el cerebro y tiene errores. Tu trabajo es corregirlo antes de grabar. Mezcla lecciones 1 a 3.',
    tasks: [
      Q('El guion dice: "Las neuronas reciben mensajes por el axón". ¿Qué corriges?', ['Los reciben por las dendritas', 'Está bien', 'Los reciben por la mielina'], 0, 'Las dendritas reciben; el axón envía.'),
      Q('"La glía no sirve para nada, solo rellena". ¿Qué dices?', ['Falso: cuida, nutre, hace mielina y defiende', 'Es verdad', 'Solo sirve para pensar'], 0, 'Astrocitos, oligodendrocitos y microglía tienen funciones clave.'),
      Q('"La dopamina es la hormona de la felicidad y nada más". Mejor decir…', ['Está ligada a la motivación, la recompensa y el movimiento', 'Solo sirve para dormir', 'Es un inhibidor'], 0, 'Más preciso: motivación, recompensa y movimiento.'),
      Q('"El GABA acelera la actividad cerebral". ¿Correcto?', ['No: el GABA es el principal inhibidor', 'Sí', 'Solo por la noche'], 0, 'El GABA frena; el glutamato excita.'),
      Q('"Entre dos neuronas no hay espacio". ¿Qué corriges?', ['Hay un espacio: la hendidura sináptica', 'Está bien', 'Están pegadas por mielina'], 0, 'El neurotransmisor cruza la hendidura sináptica.')
    ],
    adult: 'Las divulgadoras científicas explican ciencia para todo el mundo en vídeos, libros, museos o redes. Tienen que entenderla bien y contarla sin errores. Combina estudiar con crear contenido, algo que ya sabes hacer.'
  },
  {
    id: 'sn03', after: 'n05',
    title: 'Ayudante en una consulta de neurología',
    role: 'Auxiliar de consulta (caso de práctica, ficticio)',
    brief: 'El neurólogo te pide relacionar lo que cuentan tres pacientes ficticios con la zona del sistema nervioso implicada. Mezcla lecciones 1 a 5.',
    tasks: [
      Q('Paciente A: se tambalea al andar y le cuesta coordinar movimientos. ¿Qué zona se revisaría?', ['Cerebelo', 'Lóbulo occipital', 'Hipotálamo'], 0, 'Equilibrio y coordinación: cerebelo.'),
      Q('Paciente B tiene una lesión en el hemisferio izquierdo. ¿Qué lado del cuerpo puede notar afectado?', ['El derecho', 'El izquierdo', 'Ninguno'], 0, 'El control es cruzado.'),
      Q('Respiración y latido dependen del…', ['Bulbo raquídeo', 'Cuerpo calloso', 'Cerebelo'], 0, 'Funciones vitales: bulbo raquídeo.'),
      Q('Paciente C, ante un susto, nota el corazón a mil. ¿Qué sistema se activa?', ['Simpático', 'Parasimpático', 'Somático'], 0, 'Lucha o huida: simpático.'),
      Q('¿Qué parte comunica los dos hemisferios?', ['Cuerpo calloso', 'Médula espinal', 'Axón'], 0, 'Cuerpo calloso.')
    ],
    adult: 'En una consulta de neurología trabajan médicos, enfermeras y auxiliares que escuchan síntomas y los relacionan con zonas del sistema nervioso para decidir pruebas. Requiere conocer bien la anatomía y tratar con cuidado a las personas.'
  },
  {
    id: 'sn04', after: 'n06',
    title: 'Diseñar actividades para un aula',
    role: 'Neuroeducadora que diseña actividades para un instituto',
    brief: 'Un colegio quiere actividades que activen distintas zonas del cerebro. Te piden justificar cada una. Mezcla lecciones 1 a 6.',
    tasks: [
      Q('Una actividad de leer mapas y escuchar una audioguía activa sobre todo…', ['Occipital y temporal', 'Solo el cerebelo', 'Solo el bulbo'], 0, 'Ver: occipital. Oír: temporal.'),
      Q('Un debate donde hay que preparar argumentos y hablar usa el área de…', ['Broca, en el frontal', 'Wernicke, en el occipital', 'Ninguna'], 0, 'Producir el habla: Broca (frontal).'),
      Q('Un juego con los ojos cerrados para adivinar objetos por el tacto usa el…', ['Parietal', 'Occipital', 'Temporal'], 0, 'Tacto: parietal.'),
      Q('Malabares para mejorar la coordinación entrenan el…', ['Cerebelo', 'Hipotálamo', 'Cuerpo calloso'], 0, 'Coordinación: cerebelo.'),
      Q('¿Qué neurotransmisor conviene "activar" con pequeñas recompensas para motivar?', ['Dopamina', 'GABA', 'Acetilcolina'], 0, 'Recompensa y motivación: dopamina.')
    ],
    adult: 'La neuroeducación aplica lo que se sabe del cerebro a enseñar mejor. Quien trabaja en esto diseña clases, materiales o apps educativas, y trabaja con profesorado. Encaja con lo que estás haciendo ahora mismo con esta app.'
  },
  {
    id: 'sn05', after: 'n07',
    title: 'Una app de hábitos que no se abandone',
    role: 'Diseñadora de producto en una app de hábitos',
    brief: 'Tu equipo quiere que la gente no abandone su app de estudio. Te piden decisiones basadas en el cerebro. Mezcla lecciones 1 a 7.',
    tasks: [
      Q('Muchos usuarios abren la app con buena intención y luego se van a redes. ¿Qué función ejecutiva falla?', ['Control inhibitorio', 'Visión', 'Equilibrio'], 0, 'Frenar el impulso de distraerse.'),
      Q('Para ayudarles, ¿qué es mejor?', ['Tareas cortas y claras con un plan visible', 'Lecciones de 2 horas', 'Muchas notificaciones al azar'], 0, 'Reduce la carga de la memoria de trabajo y facilita planificar.'),
      Q('Dar puntos al terminar una tarea aprovecha la…', ['Dopamina y el circuito de recompensa', 'Mielina', 'Glía'], 0, 'Refuerza la conducta que quieres repetir.'),
      Q('Los usuarios jóvenes tienen la prefrontal aún madurando. Por eso conviene…', ['Ayudas externas: recordatorios y metas pequeñas', 'Exigirles más', 'Quitar el plan'], 0, 'Compensan un control ejecutivo aún en desarrollo.'),
      Q('Si alguien falla un día, el mensaje mejor es…', ['Uno que diga cómo volver, sin culpa', 'Uno que le haga sentir mal', 'Ninguno'], 0, 'La culpa activa el estrés; volver fácil mantiene el hábito.')
    ],
    adult: 'Las diseñadoras de producto deciden cómo funciona una app: qué pantallas hay, qué pasa al tocar cada botón y por qué. Usan psicología, datos de uso y pruebas con personas. Mezcla creatividad, organización y entender el cerebro.'
  },
  {
    id: 'sn06', after: 'n08',
    title: 'Campaña sobre el estrés en exámenes',
    role: 'Investigadora junior en un proyecto de bienestar estudiantil',
    brief: 'Preparáis una campaña para estudiantes sobre los nervios en exámenes. Tienes que explicar qué pasa en el cerebro. Junta todo lo aprendido hasta ahora.',
    tasks: [
      Q('En un examen, la sensación de alarma viene sobre todo de la…', ['Amígdala', 'Corteza occipital', 'Cerebelo'], 0, 'La amígdala da la alarma.'),
      Q('Esa alarma activa el sistema…', ['Simpático', 'Parasimpático', 'Somático'], 0, 'Sube el pulso: simpático.'),
      Q('Si estás muy nerviosa te cuesta recordar. ¿Qué estructura de la memoria se ve afectada?', ['Hipocampo', 'Bulbo', 'Cuerpo calloso'], 0, 'El estrés fuerte dificulta el trabajo del hipocampo.'),
      Q('Respirar despacio ayuda porque activa el…', ['Parasimpático', 'Simpático', 'Cerebelo'], 0, 'Calma: parasimpático.'),
      Q('¿Qué zona ayuda a frenar el pánico y volver a planificar la respuesta?', ['Corteza prefrontal', 'Lóbulo occipital', 'Tronco'], 0, 'La prefrontal regula la respuesta emocional.'),
      Q('¿Qué hace el hipotálamo en esta situación?', ['Regula hormonas del estrés a través de la hipófisis', 'Controla la vista', 'Nada'], 0, 'El hipotálamo pone en marcha la respuesta hormonal.')
    ],
    adult: 'Las investigadoras junior ayudan a diseñar estudios, preparar materiales y analizar resultados. Trabajan en universidades, hospitales o fundaciones. Es un buen camino si te gusta preguntarte "¿por qué pasa esto?" y buscar la respuesta con datos.'
  },
  ...neuroSims
];
