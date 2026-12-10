// ESTUDIO 3 · VOZ Y FRASES
// Cada lección te da qué decir y tú lo practicas hablando, grabando. La app mide cuánto duras, tu ritmo,
// tus pausas, el volumen y cuenta muletillas. En las lecciones 3 y 5 hay un simulacro: alguien hace de
// cliente o comprador y tú respondes hablando.
// voice: qué se practica. goal: meta de duración (sec) y de palabras por minuto (wpm).
// sim: guion de apoyo cuando no hay clave de Claude. Con clave, el cliente responde de forma libre.
const W = (label, rx) => ({ label, rx });

const base = { quiz: [], keys: [], points: [] };

export const lessons = [
  Object.assign({}, base, {
    id: 'v01', star: true, mins: 6, title: 'Presentarte con seguridad',
    idea: 'Tu presentación de 30 segundos responde a tres cosas: quién eres, qué haces y qué aportas. La gente recuerda sobre todo lo último que dices, así que acaba con lo que aportas.',
    points: [
      'Quién eres: tu nombre y una frase. Nada de currículum.',
      'Qué haces: concreto y sin jerga. "Edito vídeos para marcas pequeñas" vale más que "soy creativa audiovisual".',
      'Qué aportas: a quién ayudas y qué resultado consigue. Es la frase que más pesa.',
      'Frases cortas y una pausa al final de cada una. Empieza despacio: los nervios aceleran.'
    ],
    script: ['Hola, soy [tu nombre].', 'Me dedico a [lo que haces, en una frase].', 'Ayudo a [a quién] a [qué consiguen].', 'Y lo que me diferencia es [una cosa tuya].'],
    model: 'Hola, soy Laura. Edito vídeos para marcas pequeñas. Ayudo a tiendas online a que sus vídeos se vean profesionales sin gastar de más. Y lo que me diferencia es que entrego en 48 horas.',
    ex: { est: 'En una entrevista o en una feria te dan medio minuto: quien se presenta claro y termina con lo que aporta, se recuerda.' },
    voice: { mode: 'free', prompt: 'Di tu presentación de 30 segundos. Sin leer: mira a un punto y habla.', goal: { sec: [25, 35], wpm: [110, 160] } }
  }),
  Object.assign({}, base, {
    id: 'v02', star: true, mins: 7, title: 'Voz y dicción',
    idea: 'Hablar bien no es hablar rápido: es dejar que cada frase llegue. Cuatro cosas lo deciden: ritmo, pausas, volumen y muletillas, y todas dependen de cómo respiras.',
    points: [
      'Ritmo: unas 120 a 150 palabras por minuto suena natural. Más rápido cansa; mucho más lento pierde la atención.',
      'Pausas: una pausa corta tras cada idea te da aire y hace que se oiga más importante lo que sigue. Una pausa no es un fallo.',
      'Volumen y dicción: proyecta desde el diafragma, y pronuncia el final de cada palabra, que es lo que se pierde primero.',
      'Muletillas ("eh", "o sea", "vale", "pues"): aparecen cuando temes el silencio. Cámbialas por una pausa de medio segundo.'
    ],
    warm: ['Respiración 4-2-6: inspira 4 segundos por la nariz, aguanta 2 y suelta 6 por la boca. Repite 3 veces.', 'Abre bien la boca y di: a, e, i, o, u, cinco veces, exagerando.', 'Trabalenguas, primero lento y luego rápido: "Tres tristes tigres tragaban trigo en un trigal."'],
    script: ['Respiro antes de empezar.', 'Pauso después de cada idea.', 'Pronuncio el final de cada palabra.'],
    ex: { est: 'Cuando alguien te lee el menú de un restaurante con prisa, ¿recuerdas algo? Cuando lo cuenta con calma y pausas, sí.' },
    voice: { mode: 'read', read: 'Cuando hablo con calma, me escuchan mejor. Respiro antes de empezar, hago una pausa después de cada idea y pronuncio cada final de palabra. Si me trabo, no pasa nada: paro, respiro y sigo. Hablar claro no es hablar rápido, es dejar que cada frase llegue.', prompt: 'Haz primero los ejercicios de calentamiento y luego lee el texto en voz alta, con calma.', goal: { sec: [22, 38], wpm: [115, 150] } }
  }),
  Object.assign({}, base, {
    id: 'v03', star: true, mins: 9, title: 'Frases de negocios',
    idea: 'En una conversación de trabajo casi todo se resuelve con cinco movimientos: abrir, proponer, pedir, rechazar con educación y cerrar. Tener frases preparadas para cada uno te quita los nervios.',
    points: [
      'Abrir: saluda, di quién eres y pide permiso: "Buenos días, soy Marta de Estudio Luz. ¿Tiene dos minutos?"',
      'Proponer: ofrece un primer paso pequeño: "Le propongo empezar con una prueba pequeña y vemos".',
      'Pedir: concreta qué y para cuándo: "¿Podría enviarme el briefing antes del jueves? Así puedo entregarle el lunes."',
      'Rechazar sin cerrar la puerta: agradece, di que no a la petición y ofrece algo: "Lo valoro mucho, pero ahora mismo no llego. ¿Le encaja el mes que viene?"',
      'Cerrar: repite el acuerdo con quién hace qué y cuándo: "Quedamos así: yo le envío la propuesta el martes y usted me confirma el jueves."'
    ],
    script: ['Buenos días, gracias por recibirme. ¿Tiene unos minutos?', 'Le propongo que empecemos con una prueba pequeña.', '¿Podría enviarme el material antes del jueves?', 'Lo valoro mucho, pero ahora mismo no puedo; ¿le encaja el mes que viene?', 'Quedamos así: yo le envío la propuesta el martes y usted me confirma el jueves.'],
    ex: { est: 'Si un compañero de clase te pide los apuntes y no puedes, "Hoy no llego, pero te los paso el viernes" es mejor que un "no" seco: dices que no a la petición, no a la persona.' },
    voice: { mode: 'read', read: 'Buenos días, gracias por recibirme. ¿Tiene unos minutos? Le propongo que empecemos con una prueba pequeña. ¿Podría enviarme el material antes del jueves? Quedamos así: yo le envío la propuesta el martes y usted me confirma el jueves.', prompt: 'Lee las frases en voz alta con un tono amable y firme. Después, pasa al simulacro.', goal: { sec: [20, 40], wpm: [115, 160] } },
    sim: {
      who: 'una clienta que ha visto tu anuncio y duda',
      brief: 'Eres alguien que ofrece un servicio o producto. La clienta pregunta, duda y al final decide. Usa las cinco frases: abrir, proponer, pedir, rechazar con educación y cerrar.',
      turns: [
        { buyer: 'Hola, buenas. He visto tu anuncio, pero no tengo muy claro qué ofreces. ¿Me lo cuentas?', want: [W('Saludar y presentarte', '(hola|buenos|buenas)'), W('Decir qué ofreces en concreto', '(ofrezco|hago|me dedico|ayudo|vendo|servicio)')] },
        { buyer: 'Suena bien. ¿Y cómo trabajas? ¿Qué necesitarías de mí?', want: [W('Proponer un primer paso', '(propongo|podemos empezar|primer paso|empezar con|lo primero)'), W('Pedir algo concreto con educación', '(podria|necesitaria|me gustaria|le importaria|me enviaria|me mandarias|podrias)')] },
        { buyer: 'Hmm, ahora mismo no estoy segura de que me compense. ¿Me das una razón para decidirme hoy?', want: [W('Dar un beneficio concreto', '(ahorr|resultado|beneficio|ventaja|conseguir|ganar|tiempo)'), W('Mantener la calma, sin presionar', '(entiendo|comprendo|sin prisa|tranquil|tomate|tome su tiempo|piensatelo)')] },
        { buyer: 'Vale, me lo pienso. ¿Cómo quedamos?', want: [W('Cerrar con un acuerdo claro (qué y cuándo)', '(quedamos|te envio|le envio|te mando|el (lunes|martes|miercoles|jueves|viernes)|manana|esta semana)'), W('Agradecer', '(gracias)')] }
      ]
    }
  }),
  Object.assign({}, base, {
    id: 'v04', star: false, mins: 6, title: 'Explicar claro y rápido',
    idea: 'Si tienes 30 segundos para explicar algo, usa siempre la misma estructura: idea, motivo y ejemplo. Primero la conclusión, después el porqué.',
    points: [
      'Idea: la respuesta en una frase. "Conviene guardar las facturas."',
      'Motivo: por qué, en una frase. "Porque sin ellas no puedes deducir el gasto."',
      'Ejemplo: algo concreto y cercano. "Por ejemplo, si compras un micrófono y pierdes la factura, no lo restas."',
      'Si te piden más, añade; si no, termina. No cuentes todo lo que sabes.'
    ],
    script: ['La idea es [conclusión en una frase].', 'Y es así porque [motivo].', 'Por ejemplo, [caso concreto].'],
    ex: { est: 'Cuando un amigo te pregunta "¿merece la pena esta serie?", respondes: "Sí, porque engancha desde el primer capítulo; por ejemplo, el final del episodio dos." Eso es idea, motivo y ejemplo.' },
    voice: { mode: 'free', prompt: 'Responde con idea, motivo y ejemplo.', prompts: ['Explica por qué conviene guardar las facturas de tu negocio.', '¿Por qué merece la pena aprender a hablar en público?', 'Explica qué es el IVA a un amigo que no sabe nada.', '¿Por qué es mejor empezar un negocio pequeño y probar?'], goal: { sec: [20, 35], wpm: [115, 160] } }
  }),
  Object.assign({}, base, {
    id: 'v05', star: true, mins: 9, title: 'Negociar hablando',
    idea: 'Negociar no es ganar: es llegar a un precio que te compense a ti y le encaje a la otra persona. Se hace con un precio claro, una contraoferta y un "no" que no cierra la puerta. Y se empieza sabiendo tu precio mínimo.',
    points: [
      'Antes de hablar, calcula tu mínimo: costes + las horas que dedicarás × lo mínimo que quieres cobrar por hora. Por debajo de eso, pierdes.',
      'Pide primero y un poco alto: así tienes margen. No des tu mínimo de entrada.',
      'Contraoferta: cuando te piden bajar, no cedas sin más. "Ese precio no me sale, pero te lo dejo en 450 si lo cierras hoy."',
      'Decir no sin cerrar la puerta: reconoce, di que no al precio y ofrece una alternativa. "Entiendo que lo necesites más barato; con esa cifra no llego, pero puedo hacer una versión más sencilla."',
      'A cambio de rebajar, pide algo: pago por adelantado, un plazo más largo o más trabajo.'
    ],
    script: ['El precio es de [cifra], e incluye [qué incluye].', 'Entiendo que lo necesites más barato; con esa cifra no llego.', 'Lo que sí puedo hacer es [alternativa] por [cifra].', 'Si lo cerramos hoy, te lo dejo en [cifra].'],
    calc: 'minprice',
    ex: { est: 'En un mercadillo, si te dicen "¿me lo dejas a la mitad?", no respondes que sí ni que no: dices "A la mitad no, pero llévate dos por 15".' },
    voice: { mode: 'free', prompt: 'Imagina que el cliente dice: "Es caro, ¿me lo dejas más barato?". Responde con una contraoferta educada.', goal: { sec: [10, 25], wpm: [110, 160] } },
    sim: {
      who: 'un comprador que regatea',
      brief: 'Eres quien vende. Tu comprador pide rebaja. Di tu precio, no des tu mínimo de golpe, contraoferta y cierra con un acuerdo claro.',
      turns: [
        { buyer: 'Me gusta, pero es más de lo que pensaba pagar. ¿Cuánto es?', want: [W('Decir un precio claro (con número)', '[0-9]'), W('Explicar qué incluye', '(incluye|con|entra|trae)')] },
        { buyer: 'Te doy la mitad y cerramos ahora mismo.', want: [W('Decir que no a esa cifra con educación', '(entiendo|lo siento|no puedo|no llego|no me sale|no me es posible)'), W('Contraofertar con un número', '[0-9]')] },
        { buyer: 'Sigue siendo mucho. Si no, tengo otra oferta más barata.', want: [W('Defender tu valor (qué te diferencia)', '(incluye|garantia|calidad|experiencia|plazo|resultado|diferencia)'), W('Ofrecer algo a cambio o alternativa', '(si |a cambio|podria|puedo|alternativa|paquete|version)')] },
        { buyer: 'Está bien, ¿en cuánto lo dejamos entonces?', want: [W('Cerrar con un precio', '[0-9]'), W('Confirmar el siguiente paso', '(quedamos|te envio|le envio|presupuesto|factura|confirmo|empezamos|pago)')] }
      ]
    }
  }),
  Object.assign({}, base, {
    id: 'v06', star: true, mins: 7, title: 'Hablar a cámara',
    idea: 'A cámara, la energía se aplana: lo que parece mucho en persona suena normal en el vídeo. Sube un poco el tono, el ritmo y la sonrisa, y empieza con un gancho en los tres primeros segundos.',
    points: [
      'Gancho: una frase que diga para quién es y qué ganan. "Si editas vídeos y tardas horas, esto te interesa."',
      'Energía: habla como a una amiga a la que le cuentas algo que te encanta, un 10 % más viva de lo normal. Sonríe al hablar: se oye.',
      'Ritmo: frases cortas y una pausa breve entre ellas; así te siguen y puedes cortar al editar.',
      'Mira al objetivo, no a la pantalla. Y no leas: apóyate en tres ideas.',
      'Cierra con una llamada a la acción clara: "Si te ha servido, guárdalo y sígueme."'
    ],
    script: ['Si [problema], esto es para ti.', 'En 30 segundos te cuento [promesa].', 'Primero…, después…, y por último…', 'Si te ha servido, [llamada a la acción].'],
    ex: { est: 'Piensa en un vídeo corto que viste hasta el final: casi seguro empezaba con una frase directa y no con "hola, bienvenidos a mi canal".' },
    voice: { mode: 'free', prompt: 'Graba un mini vídeo de unos 40 segundos sobre algo que sepas explicar. Aquí solo se mide la voz; la imagen es cosa tuya.', goal: { sec: [30, 50], wpm: [130, 175] } }
  }),
  Object.assign({}, base, {
    id: 'v07', star: false, mins: 7, title: 'Preguntas difíciles',
    idea: 'Las objeciones y las críticas no son ataques: casi siempre son una duda disfrazada. Responde con calma en tres pasos: reconoce, responde y propón.',
    points: [
      'Reconoce: "Entiendo que te lo plantees." Eso baja la tensión y demuestra que escuchaste.',
      'Responde: con un dato o un ejemplo, no con una defensa. "En mi caso, el último cliente recuperó la inversión en dos meses."',
      'Propón o pregunta: lleva la conversación a un siguiente paso. "¿Te parece si empezamos con una prueba?"',
      'Antes de responder, respira y haz una pausa de un segundo: da calma y piensas mejor.',
      'Si no sabes la respuesta, dilo: "Déjame comprobarlo y te lo confirmo mañana."'
    ],
    script: ['Entiendo que lo veas así.', 'Lo que puedo decirte es [dato o ejemplo].', '¿Te parece si [siguiente paso]?'],
    ex: { est: 'Si un amigo te dice "esa tienda es muy cara", no le discutes: "Sí, es más cara, pero dura el triple". Reconoces y respondes.' },
    voice: { mode: 'free', prompt: 'Responde con calma: reconoce, responde y propón.', prompts: ['Es demasiado caro.', 'No me convence: he visto trabajos mejores.', 'Eso lo hace mi sobrino gratis.', 'No tienes suficiente experiencia.', 'No sé, tendría que pensarlo.'], goal: { sec: [12, 30], wpm: [110, 160] } }
  })
];

export const sims = [];
