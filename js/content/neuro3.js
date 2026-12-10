// ESTUDIO 2 · NEUROCIENCIA · Apartado A «Leer un escáner» (ne01–ne05) y Apartado B «Cómo se ve en el cerebro» (nc01–nc10).
// Las imágenes son ESQUEMAS (js/scan.js), no escáneres reales. Lo que se ve en los casos son diferencias medias de grupo
// en estudios de investigación: no sirven para diagnosticar a una persona concreta.
const Q = (q, o, a, why, fig) => (fig ? { q, o, a, why, fig } : { q, o, a, why });
const K = (label, any) => ({ label, any });
const S = (mod, views, states) => ({ type: 'scan', mod, views, states });
const F = (mod, view, st) => ({ type: 'scan', mod, view, fixed: 0, states: [st] });

const A = { sec: 'esc' }, B = { sec: 'casos', gate: 'ne05' };

export const lessons3 = [
  // ================= APARTADO A · LEER UN ESCÁNER =================
  {
    ...A, gate: 'n08', id: 'ne01', star: true, mins: 8, unlocks: [], title: 'Radiografía y TAC',
    commons: 'CT scan brain',
    idea: 'La TAC (tomografía axial computarizada, o «escáner») usa rayos X que giran alrededor de la cabeza para obtener cortes. Lo que ves en gris es densidad: cuanto más denso, más blanco.',
    points: [
      'Una radiografía simple de cráneo solo enseña bien el hueso; el cerebro casi no se ve. Por eso para el cerebro se usa la TAC, que reconstruye cortes con el ordenador.',
      'Escala de grises: hueso muy blanco (hiperdenso), aire negro, líquido cefalorraquídeo (LCR) gris oscuro y el cerebro gris medio. La sangre recién salida se ve blanca.',
      'La densidad se mide en unidades Hounsfield: agua 0, aire −1000 y hueso alrededor de +1000.',
      'Es muy rápida (segundos): es la prueba de urgencias para golpes en la cabeza, sospecha de sangrado o ictus.',
      'Usa radiación ionizante (poca, pero se evita repetir sin motivo, sobre todo en niñas, niños y embarazadas). A veces se inyecta contraste yodado.',
      'Convención radiológica: miras el corte como si estuvieras a los pies de la persona, así que su lado derecho sale a la IZQUIERDA de la imagen.'
    ],
    ex: { est: 'Alguien se cae de la bici y se golpea la cabeza: en urgencias le hacen una TAC en minutos para descartar un sangrado (una mancha blanca donde no debería haber nada).' },
    anim: S('ct', ['axial', 'coronal'], [
      { name: 'Sano', note: 'Hueso blanco, cerebro gris, líquido (ventrículos y surcos) oscuro.' },
      { name: 'Hemorragia', shift: true, marks: [{ r: 'parietalL', k: 'blood', t: 'Sangre', v: 'axial' }, { r: 'temporalL', k: 'blood', t: 'Sangre', v: 'coronal' }], note: 'La sangre reciente es más densa que el cerebro: se ve blanca. Si empuja, desplaza la línea media.' }
    ]),
    quiz: [
      Q('En una TAC, ¿de qué color se ve el hueso?', ['Negro', 'Blanco', 'Gris medio', 'Rojo'], 1, 'El hueso es lo más denso: hiperdenso, blanco.'),
      Q('¿Qué es la mancha blanca de esta TAC?', ['Aire', 'Sangre reciente (hemorragia)', 'Líquido cefalorraquídeo', 'Grasa'], 1, 'La sangre recién salida es más densa que el cerebro y se ve blanca.', F('ct', 'axial', { shift: true, marks: [{ r: 'parietalL', k: 'blood' }] })),
      Q('¿Por qué en urgencias se elige la TAC?', ['No usa radiación', 'Es muy rápida', 'Ve mejor la sustancia blanca', 'Mide la actividad'], 1, 'Se hace en segundos, ideal para urgencias.'),
      Q('En una imagen radiológica, la derecha de la persona aparece…', ['A la derecha de la imagen', 'A la izquierda de la imagen', 'Arriba', 'No importa'], 1, 'Se mira como desde los pies: su derecha queda a tu izquierda.'),
      Q('En unidades Hounsfield, el agua vale…', ['−1000', '0', '+1000', '100'], 1, 'Agua 0, aire −1000, hueso alrededor de +1000.')
    ],
    keys: [
      K('que la TAC usa rayos X y cortes', ['rayos', 'cortes', 'tac', 'tomograf']),
      K('que se ve la densidad (blanco denso, negro aire)', ['densidad', 'blanco', 'negro', 'gris', 'hueso']),
      K('para qué sirve (urgencias, sangrado, rapidez)', ['urgencia', 'rapid', 'sangr', 'hemorrag', 'golpe'])
    ]
  },
  {
    ...A, id: 'ne02', star: true, mins: 9, unlocks: [], title: 'Resonancia magnética',
    commons: 'MRI brain T1 T2',
    idea: 'La resonancia magnética (RM) usa un imán muy potente y ondas de radio para «escuchar» a los protones del agua del cuerpo. No usa radiación y ve el cerebro con mucho más detalle que la TAC.',
    points: [
      'Los protones del hidrógeno se alinean con el imán; un pulso de radio los desordena y, al volver, emiten una señal distinta según el tejido.',
      'T1: el líquido sale negro y la sustancia blanca más clara que la gris. Es la imagen «anatómica», buena para ver formas y tamaños.',
      'T2: el líquido sale blanco. Lo que tiene más agua (edema, inflamación, muchas lesiones) brilla. FLAIR es un T2 en el que se «apaga» el líquido para ver mejor las lesiones.',
      'Tres planos: axial (de arriba abajo, como rodajas), sagital (de perfil, divide derecha e izquierda) y coronal (de frente, como mirando a la cara).',
      'Dura de 20 a 45 minutos, hace mucho ruido y el tubo es estrecho. No se puede entrar con metales sin comprobar (algunos marcapasos e implantes). A veces se inyecta gadolinio como contraste.',
      'Variantes: la difusión (DWI) detecta el ictus en minutos, y la tractografía (DTI) dibuja los haces de sustancia blanca.'
    ],
    ex: { est: 'Para estudiar unas migrañas raras o una epilepsia se pide una RM: no hay prisa, pero hace falta detalle.' },
    anim: S('t1', ['axial', 'sagital', 'coronal'], [
      { name: 'T1', note: 'T1: líquido negro, sustancia blanca clara. Cambia de corte arriba.' },
      { name: 'T2', mod: 't2', note: 'T2: el líquido brilla blanco. Lo que tiene agua de más (edema) también brillaría.' }
    ]),
    quiz: [
      Q('¿Qué usa la resonancia para formar la imagen?', ['Rayos X', 'Un imán y ondas de radio', 'Ultrasonidos', 'Radiactividad'], 1, 'Imán potente y pulsos de radio, sin radiación ionizante.'),
      Q('En esta imagen el líquido de los ventrículos es blanco. ¿Qué secuencia es?', ['T1', 'T2', 'TAC', 'PET'], 1, 'En T2 el agua brilla.', F('t2', 'axial', {})),
      Q('¿Qué plano corta el cerebro de perfil, separando derecha e izquierda?', ['Axial', 'Sagital', 'Coronal', 'Transversal'], 1, 'El sagital es el de perfil.'),
      Q('¿Qué es FLAIR?', ['Un T1 con contraste', 'Un T2 en el que se apaga el líquido', 'Una TAC rápida', 'Un tipo de EEG'], 1, 'Así resaltan las lesiones junto a los ventrículos.'),
      Q('¿Qué hay que comprobar antes de una resonancia?', ['Si has comido', 'Si llevas metales o implantes', 'Tu grupo sanguíneo', 'Nada'], 1, 'El imán puede mover o calentar algunos metales.')
    ],
    keys: [
      K('que usa imán y ondas de radio, sin radiación', ['iman', 'magnet', 'radio', 'radiacion']),
      K('diferencia T1 y T2 (líquido negro o blanco)', ['t1', 't2', 'liquido', 'negro', 'blanco', 'flair']),
      K('los planos axial, sagital y coronal', ['axial', 'sagital', 'coronal', 'plano', 'corte'])
    ]
  },
  {
    ...A, id: 'ne03', star: true, mins: 9, unlocks: [], title: 'Resonancia funcional (fMRI)',
    commons: 'fMRI brain activation',
    idea: 'La resonancia funcional no fotografía neuronas «encendidas»: mide cambios en la oxigenación de la sangre (señal BOLD) que aparecen cuando una zona trabaja más, y los pinta en colores sobre una RM.',
    points: [
      'Cuando una zona se activa, llega más sangre oxigenada de la que gasta. La hemoglobina con y sin oxígeno se comporta distinto en el imán: eso es la señal BOLD.',
      'La respuesta llega con 4 a 6 segundos de retraso: ve bien DÓNDE (milímetros) pero mal CUÁNDO (segundos).',
      'Los colores son estadística: se compara una tarea con el reposo, y se pintan los puntos donde la diferencia es poco probable que sea casual. Rojo y amarillo = más que en reposo; azul = menos.',
      'Casi todo el cerebro está activo siempre. «Se ilumina» quiere decir «se activa un poco más que en la otra condición».',
      'Error típico: «la zona X se activa, así que la persona siente Y». Una zona participa en muchas funciones (es la inferencia inversa).',
      'En 2009 un estudio «encontró actividad» en un salmón muerto sin corregir bien la estadística: por eso los análisis serios corrigen las comparaciones múltiples.'
    ],
    ex: { est: 'En un estudio te piden que muevas la mano derecha durante 20 segundos y luego descanses, varias veces. Se activa la corteza motora del lado izquierdo, porque cada hemisferio controla el lado contrario.' },
    anim: S('fmri', ['axial'], [
      { name: 'Reposo', note: 'En reposo no hay diferencias que pintar: el cerebro trabaja, pero es la referencia.' },
      { name: 'Mover la mano derecha', marks: [{ r: 'motorL', t: 'Corteza motora izq.' }], note: 'La mano derecha la mueve el hemisferio izquierdo, que sale a la derecha de la imagen.' },
      { name: 'Ver una imagen', marks: [{ r: 'occipital', t: 'Corteza visual' }], note: 'Mirar algo activa el lóbulo occipital, atrás.' }
    ]),
    quiz: [
      Q('¿Qué mide realmente la resonancia funcional?', ['La electricidad de cada neurona', 'Cambios en la oxigenación de la sangre (BOLD)', 'La glucosa', 'Los pensamientos'], 1, 'Mide la señal BOLD, ligada al riego sanguíneo.'),
      Q('La persona movió una mano. ¿Cuál, viendo esta imagen?', ['La derecha', 'La izquierda', 'Las dos', 'Ninguna'], 0, 'Se activa la corteza motora izquierda (a la derecha de la imagen), que mueve la mano derecha.', F('fmri', 'axial', { marks: [{ r: 'motorL' }] })),
      Q('¿Qué significa el color azul en un mapa de fMRI?', ['Zona muerta', 'Menos actividad que en la condición de referencia', 'Agua', 'Hueso'], 1, 'Azul suele indicar desactivación relativa.'),
      Q('¿Cuál es su punto débil?', ['La resolución en el tiempo (segundos)', 'La resolución en el espacio', 'Usa radiación', 'Solo ve hueso'], 0, 'La señal llega con segundos de retraso.'),
      Q('«Se activa la ínsula, luego siente asco.» ¿Qué error es?', ['Inferencia inversa', 'Artefacto metálico', 'Convención radiológica', 'Ninguno'], 0, 'Una zona participa en muchas funciones.')
    ],
    keys: [
      K('que mide el oxígeno de la sangre (BOLD)', ['bold', 'oxigen', 'sangre', 'riego']),
      K('que los colores son comparación estadística', ['estadist', 'compar', 'reposo', 'tarea', 'color']),
      K('sus límites (retraso, inferencia inversa)', ['retras', 'segundo', 'inferencia', 'limit', 'cuidado'])
    ]
  },
  {
    ...A, id: 'ne04', star: false, mins: 8, unlocks: [], title: 'EEG: las ondas cerebrales',
    commons: 'electroencephalography EEG',
    idea: 'El electroencefalograma (EEG) registra con electrodos en el cuero cabelludo la actividad eléctrica sumada de millones de neuronas de la corteza. Ve muy bien el CUÁNDO (milisegundos) y mal el DÓNDE.',
    points: [
      'No es una foto del cerebro: son líneas que suben y bajan. Cada línea es un electrodo (Fp frontal, C central, P parietal, O occipital).',
      'Ondas por frecuencia: delta (0,5–4 Hz, sueño profundo), theta (4–8 Hz, somnolencia), alfa (8–13 Hz, relajada con los ojos cerrados), beta (13–30 Hz, concentración y alerta) y gamma (más de 30 Hz).',
      'Más lento y más amplio = neuronas más sincronizadas (sueño). Más rápido y pequeño = más desincronizadas (despierta y procesando).',
      'Usos: diagnosticar epilepsia (puntas y ondas), estudiar el sueño (polisomnografía) y valorar el coma. Es barato, portátil y sin riesgos.',
      'Los potenciales evocados miden la respuesta a un estímulo repetido (un sonido, una luz) promediando muchas veces.',
      'La magnetoencefalografía (MEG) mide los campos magnéticos de esa misma actividad, con mejor localización, pero es mucho más cara.'
    ],
    ex: { est: 'En una unidad del sueño te ponen electrodos y duermes allí: el EEG muestra cuándo pasas de alfa (relajada) a ondas lentas (sueño profundo) y a REM.' },
    anim: { type: 'scan', mod: 'eeg', states: [
      { name: 'Relajada, ojos cerrados', wave: 'alfa', hz: 'alfa 8–13 Hz', color: '#7fe3a8', note: 'Alfa: ondas regulares, más claras atrás (occipital).' },
      { name: 'Concentrada', wave: 'beta', hz: 'beta 13–30 Hz', color: '#ffd166', note: 'Beta: rápidas y pequeñas.' },
      { name: 'Sueño profundo', wave: 'delta', hz: 'delta 0,5–4 Hz', color: '#7aa7ff', note: 'Delta: lentas y grandes, neuronas muy sincronizadas.' }
    ] },
    quiz: [
      Q('¿Qué mide el EEG?', ['El riego sanguíneo', 'La actividad eléctrica de la corteza', 'La glucosa', 'La densidad del hueso'], 1, 'Actividad eléctrica sumada de muchas neuronas.'),
      Q('¿Qué ondas ves aquí: lentas y muy grandes?', ['Beta', 'Alfa', 'Delta', 'Gamma'], 2, 'Delta: sueño profundo.', { type: 'scan', mod: 'eeg', fixed: 0, states: [{ wave: 'delta', hz: '', color: '#7aa7ff' }] }),
      Q('¿Cuándo predominan las ondas alfa?', ['Concentrada en un examen', 'Relajada con los ojos cerrados', 'Sueño profundo', 'Nunca'], 1, 'Alfa: relajación con ojos cerrados.'),
      Q('¿Cuál es el punto fuerte del EEG?', ['Saber exactamente dónde', 'Saber cuándo, en milisegundos', 'Ver tumores', 'Ver hueso'], 1, 'Resolución temporal excelente.'),
      Q('¿Para qué enfermedad es clave el EEG?', ['Epilepsia', 'Fractura', 'Diabetes', 'Asma'], 0, 'Las crisis tienen patrones eléctricos.')
    ],
    keys: [
      K('que mide la actividad eléctrica con electrodos', ['electr', 'electrodo', 'cuero']),
      K('los tipos de ondas (alfa, beta, delta, theta)', ['alfa', 'beta', 'delta', 'theta', 'onda']),
      K('para qué sirve (sueño, epilepsia) o su ventaja temporal', ['sueno', 'epileps', 'milisegund', 'tiempo'])
    ]
  },
  {
    ...A, id: 'ne05', star: false, mins: 8, unlocks: [], title: 'PET y SPECT',
    commons: 'PET scan brain FDG',
    idea: 'En el PET se inyecta una sustancia con una pequeña marca radiactiva (trazador) y una cámara detecta dónde se acumula. Con el trazador FDG (una glucosa) se ve qué zonas consumen más energía.',
    points: [
      'El color no es la anatomía, es la cantidad de trazador: rojo y amarillo = mucho, verde y azul = poco. Cada estudio trae su barra de colores.',
      'La corteza y los núcleos profundos (sustancia gris) consumen mucha glucosa; la sustancia blanca, poca.',
      'Con FDG se ven zonas que funcionan menos (hipometabolismo): en el alzhéimer, típicamente parietal, temporal y cingulado posterior.',
      'Hay trazadores para cosas concretas: placas de amiloide, proteína tau, receptores de dopamina (párkinson).',
      'El SPECT es parecido, más barato y con menos detalle; suele medir el riego sanguíneo.',
      'Usa radiación y la imagen es borrosa, así que se combina con TAC o RM (PET-TAC, PET-RM) para saber dónde está cada cosa.'
    ],
    ex: { est: 'Una persona con fallos de memoria se hace un PET con FDG: si las zonas de atrás y de los lados gastan menos glucosa de lo normal, apoya la sospecha de alzhéimer, junto con otras pruebas.' },
    anim: S('pet', ['axial', 'sagital'], [
      { name: 'Sano', note: 'La corteza capta mucha glucosa (naranja y amarillo); la sustancia blanca, poca (azul).' },
      { name: 'Alzhéimer', marks: [{ r: 'parietalL', k: 'hypo', v: 'axial' }, { r: 'parietalR', k: 'hypo', v: 'axial' }, { r: 'pcc', k: 'hypo', v: 'axial' }, { r: 'precuneus', k: 'hypo', v: 'sagital' }, { r: 'pcc', k: 'hypo', v: 'sagital' }], note: 'Zonas parietales y cingulado posterior en verde: gastan menos glucosa.' }
    ]),
    quiz: [
      Q('¿Qué mide un PET con FDG?', ['Densidad del hueso', 'Consumo de glucosa', 'Electricidad', 'Agua'], 1, 'El FDG es una glucosa marcada.'),
      Q('En este PET, ¿qué indican las zonas verdes de atrás?', ['Más actividad', 'Menos consumo de glucosa (hipometabolismo)', 'Hueso', 'Sangre'], 1, 'Patrón típico del alzhéimer: parietal posterior hipometabólico.', F('pet', 'axial', { marks: [{ r: 'parietalL', k: 'hypo' }, { r: 'parietalR', k: 'hypo' }] })),
      Q('¿Qué diferencia al SPECT del PET?', ['No usa trazador', 'Más barato y menos detallado', 'Usa imán', 'Es un EEG'], 1, 'Similar, más accesible y con menos resolución.'),
      Q('¿Por qué se combina el PET con TAC o RM?', ['Para ahorrar', 'Porque el PET es borroso y hace falta la anatomía', 'Para quitar radiación', 'No se combina'], 1, 'Aporta función; la TAC o la RM aportan dónde.'),
      Q('¿Qué zona capta poca glucosa en un cerebro sano?', ['Corteza', 'Sustancia blanca', 'Tálamo', 'Estriado'], 1, 'La sustancia blanca son cables, gasta menos.')
    ],
    keys: [
      K('que usa un trazador radiactivo', ['trazador', 'radiactiv', 'inyect', 'fdg']),
      K('que los colores son cantidad de consumo o trazador', ['glucosa', 'consumo', 'metabol', 'color']),
      K('un uso (alzhéimer, amiloide, párkinson)', ['alzheim', 'amiloide', 'parkinson', 'tau', 'demencia'])
    ]
  },

  // ================= APARTADO B · CÓMO SE VE EN EL CEREBRO =================
  {
    ...B, id: 'nc01', star: true, mins: 8, unlocks: [], title: 'Ansiedad y estrés',
    commons: 'amygdala fMRI anxiety',
    idea: 'En la ansiedad, la amígdala (la alarma) reacciona más fuerte y más rato ante lo que parece amenaza, y la corteza prefrontal, que la debería calmar, la regula menos. Se ve en estudios de grupo, no en el escáner de una persona.',
    points: [
      'En fMRI, ante caras de miedo o enfado, la amígdala se activa más en personas con ansiedad que sin ella, en promedio.',
      'La conexión entre la corteza prefrontal (medial y ventral) y la amígdala es más débil: el «freno» llega peor.',
      'La ínsula, que registra las sensaciones del cuerpo (corazón, respiración), también suele estar más activa: por eso se notan tanto los síntomas físicos.',
      'El estrés crónico mantiene alto el cortisol, lo que se asocia con menos volumen del hipocampo y más reactividad de la amígdala. Es reversible en buena parte.',
      'La ansiedad se diagnostica por lo que cuenta la persona, no por imagen. Ningún escáner dice «tienes ansiedad».',
      'La terapia cognitivo-conductual, el ejercicio y algunos fármacos reducen esa hiperreactividad: en estudios antes y después, la amígdala se calma.'
    ],
    ex: { est: 'Si te pones a mil por un mensaje sin contestar, tu amígdala ha dado la alarma; respirar lento y preguntarte «¿qué pruebas tengo?» es tu corteza prefrontal recuperando el mando.' },
    anim: S('fmri', ['coronal', 'axial'], [
      { name: 'Sin ansiedad', marks: [{ r: 'amygdalaL', o: 0.45, v: 'coronal' }, { r: 'amygdalaR', o: 0.45, v: 'coronal' }, { r: 'dlpfcL', v: 'coronal', o: 0.6 }, { r: 'pfc', v: 'axial', o: 0.6 }], note: 'Ante una cara amenazante, la amígdala reacciona y la prefrontal la regula.' },
      { name: 'Con ansiedad', marks: [{ r: 'amygdalaL', t: 'Amígdala', v: 'coronal' }, { r: 'amygdalaR', v: 'coronal' }, { r: 'insulaL', t: 'Ínsula', v: 'coronal' }, { r: 'dlpfcL', k: 'cold', v: 'coronal' }, { r: 'insulaL', v: 'axial', t: 'Ínsula' }, { r: 'insulaR', v: 'axial' }, { r: 'pfc', k: 'cold', v: 'axial', t: 'Prefrontal' }], note: 'Más alarma (amígdala, ínsula) y menos freno (prefrontal en azul). Promedio de grupo.' }
    ]),
    quiz: [
      Q('¿Qué estructura se activa más ante amenazas en la ansiedad?', ['Cerebelo', 'Amígdala', 'Corteza visual', 'Bulbo'], 1, 'La amígdala es la alarma.'),
      Q('En este mapa, ¿qué zona está en azul (menos activa)?', ['Amígdala', 'Corteza prefrontal', 'Ínsula', 'Ventrículos'], 1, 'El freno prefrontal trabaja menos.', F('fmri', 'coronal', { marks: [{ r: 'amygdalaL' }, { r: 'amygdalaR' }, { r: 'dlpfcL', k: 'cold' }, { r: 'dlpfcR', k: 'cold' }] })),
      Q('¿Por qué se notan tanto los síntomas del cuerpo?', ['Por el cerebelo', 'Por la ínsula, que registra las sensaciones internas', 'Por la vista', 'No se notan'], 1, 'La ínsula hace interocepción.'),
      Q('¿Se puede diagnosticar la ansiedad con una fMRI?', ['Sí, siempre', 'No: las diferencias son de promedio de grupo', 'Solo con TAC', 'Solo con EEG'], 1, 'Diagnóstico clínico.'),
      Q('¿Qué efecto tiene la terapia en estos estudios?', ['Ninguno', 'Reduce la reactividad de la amígdala', 'Agranda los ventrículos', 'Apaga la prefrontal'], 1, 'Antes y después se ve más calma.')
    ],
    keys: [
      K('amígdala más reactiva', ['amigdal', 'alarma', 'reactiv']),
      K('menos regulación prefrontal', ['prefrontal', 'freno', 'regul']),
      K('que no se diagnostica por imagen o que mejora con tratamiento', ['diagnost', 'promedio', 'terapia', 'tratamiento', 'ejercicio'])
    ]
  },
  {
    ...B, id: 'nc02', star: true, mins: 8, unlocks: [], title: 'Depresión',
    commons: 'depression brain imaging',
    idea: 'En la depresión no hay «una mancha»: hay redes que funcionan distinto. En promedio, la corteza prefrontal dorsolateral trabaja menos y una zona llamada cingulado subgenual (área 25) trabaja más.',
    points: [
      'El cingulado subgenual (debajo de la parte delantera del cuerpo calloso) se asocia con la tristeza; en la depresión suele estar hiperactivo.',
      'La corteza prefrontal dorsolateral (planificar, decidir, iniciativa) suele estar menos activa: por eso cuesta empezar cosas.',
      'La red por defecto está más conectada con la rumiación: dar vueltas a lo mismo.',
      'En depresiones largas o repetidas, el hipocampo es algo más pequeño en promedio (estrés y cortisol); puede recuperarse con tratamiento.',
      'El sistema de recompensa responde menos a lo agradable: anhedonia, no disfrutar de lo que antes gustaba.',
      'Tratamientos que actúan en estas redes: psicoterapia, antidepresivos, ejercicio y la estimulación magnética transcraneal, que se dirige a la prefrontal dorsolateral izquierda.'
    ],
    ex: { est: 'Alguien con depresión no es que «no quiera»: el circuito que pone en marcha la acción (prefrontal y recompensa) está apagado, y el de dar vueltas, encendido.' },
    anim: S('fmri', ['sagital', 'coronal'], [
      { name: 'Sin depresión', marks: [{ r: 'pfc', o: 0.6, v: 'sagital' }, { r: 'accumbens', o: 0.6, v: 'sagital' }, { r: 'dlpfcL', o: 0.6, v: 'coronal' }], note: 'Actividad prefrontal y de recompensa normales.' },
      { name: 'Con depresión', marks: [{ r: 'sgacc', t: 'Área 25', v: 'sagital' }, { r: 'pfc', k: 'cold', t: 'Prefrontal', v: 'sagital' }, { r: 'accumbens', k: 'cold', v: 'sagital' }, { r: 'pcc', o: 0.7, v: 'sagital', t: 'Red por defecto' }, { r: 'dlpfcL', k: 'cold', v: 'coronal', t: 'Prefrontal DL' }, { r: 'hippoL', k: 'small', v: 'coronal', t: 'Hipocampo' }, { r: 'hippoR', k: 'small', v: 'coronal' }], note: 'Área 25 y red por defecto más activas; prefrontal y recompensa menos. Hipocampo algo menor. Promedios de grupo.' }
    ]),
    quiz: [
      Q('¿Qué zona suele estar hiperactiva en la depresión?', ['Cingulado subgenual (área 25)', 'Corteza visual', 'Cerebelo', 'Bulbo'], 0, 'Se asocia con la tristeza.'),
      Q('En este corte, ¿qué zona marcada en azul trabaja menos?', ['Cerebelo', 'Corteza prefrontal', 'Tronco', 'Ventrículo'], 1, 'La prefrontal hipoactiva cuesta iniciativa.', F('fmri', 'sagital', { marks: [{ r: 'sgacc' }, { r: 'pfc', k: 'cold' }] })),
      Q('¿Qué es la anhedonia?', ['Dormir mucho', 'No disfrutar de lo que antes gustaba', 'Ansiedad', 'Un fármaco'], 1, 'Menor respuesta del sistema de recompensa.'),
      Q('¿Qué red se relaciona con la rumiación?', ['Red por defecto', 'Red motora', 'Red visual', 'Ninguna'], 0, 'Dar vueltas a lo mismo.'),
      Q('La estimulación magnética transcraneal se dirige a…', ['La prefrontal dorsolateral izquierda', 'El cerebelo', 'El ojo', 'El hipocampo'], 0, 'Para reactivar la prefrontal.')
    ],
    keys: [
      K('menos actividad prefrontal', ['prefrontal', 'iniciativa', 'menos activ']),
      K('cingulado subgenual o red por defecto más activa', ['subgenual', 'area 25', 'red por defecto', 'rumi']),
      K('recompensa, hipocampo o tratamientos', ['recompensa', 'anhedon', 'hipocamp', 'terapia', 'tratamiento', 'estimulacion'])
    ]
  },
  {
    ...B, id: 'nc03', star: true, mins: 8, unlocks: [], title: 'El cerebro adolescente',
    commons: 'adolescent brain development MRI',
    idea: 'El cerebro madura de atrás hacia delante y no termina hasta alrededor de los 25 años. En la adolescencia el sistema de recompensa ya está a tope, pero la corteza prefrontal, que frena, aún se está terminando.',
    points: [
      'La sustancia gris se adelgaza (poda de conexiones poco usadas) y la sustancia blanca aumenta (más mielina, cables más rápidos).',
      'La maduración va de atrás (zonas sensoriales y motoras) hacia delante: la corteza prefrontal es la última.',
      'El núcleo accumbens (recompensa) responde muy fuerte, sobre todo con amigos delante: en estudios de conducción simulada, los adolescentes arriesgan más si les miran sus amigos.',
      'Por ese desequilibrio, la búsqueda de emociones y el riesgo suben en esta etapa: es biología, no solo «rebeldía».',
      'El reloj del sueño se retrasa: sueño tarde de forma natural. Madrugar mucho choca con eso.',
      'Mucha plasticidad: es la mejor ventana para aprender, y también la más sensible al estrés, al alcohol y a otras drogas.'
    ],
    ex: { est: 'A los 15 te pareció buena idea algo que a los 25 jamás harías: tu acelerador (recompensa) estaba listo y tu freno (prefrontal) seguía en obras.' },
    anim: S('t1', ['sagital', 'axial'], [
      { name: '14 años', mod: 'fmri', marks: [{ r: 'accumbens', t: 'Recompensa', v: 'sagital' }, { r: 'vta', v: 'sagital' }, { r: 'pfc', k: 'cold', t: 'Prefrontal en obras', v: 'sagital' }, { r: 'striatumL', v: 'axial', t: 'Recompensa' }, { r: 'striatumR', v: 'axial' }, { r: 'pfc', k: 'cold', v: 'axial' }], note: 'El acelerador (recompensa) responde más que el freno (prefrontal).' },
      { name: '25 años', mod: 'fmri', marks: [{ r: 'accumbens', o: 0.6, v: 'sagital' }, { r: 'pfc', t: 'Prefrontal madura', v: 'sagital' }, { r: 'striatumL', o: 0.5, v: 'axial' }, { r: 'striatumR', o: 0.5, v: 'axial' }, { r: 'pfc', v: 'axial', t: 'Prefrontal' }], note: 'La prefrontal ya regula y la recompensa está más equilibrada.' }
    ]),
    quiz: [
      Q('¿Hasta qué edad aproximadamente madura el cerebro?', ['12', '18', 'Alrededor de 25', '40'], 2, 'La prefrontal termina hacia los 25.'),
      Q('¿Qué zona madura la última?', ['Corteza visual', 'Corteza prefrontal', 'Cerebelo', 'Tronco'], 1, 'Va de atrás hacia delante.'),
      Q('En este mapa adolescente, ¿qué está más activo?', ['La prefrontal', 'El sistema de recompensa', 'El cerebelo', 'Nada'], 1, 'Acelerador antes que freno.', F('fmri', 'sagital', { marks: [{ r: 'accumbens' }, { r: 'vta' }, { r: 'pfc', k: 'cold' }] })),
      Q('¿Qué pasa con la sustancia blanca en la adolescencia?', ['Disminuye', 'Aumenta por la mielina', 'No cambia', 'Desaparece'], 1, 'Más mielina, conexiones más rápidas.'),
      Q('¿Por qué los adolescentes se duermen más tarde?', ['Por pereza', 'El reloj circadiano se retrasa', 'Por la vista', 'Por el cerebelo'], 1, 'Es un cambio biológico.')
    ],
    keys: [
      K('que madura hasta los 25 o de atrás hacia delante', ['25', 'madur', 'atras', 'delante']),
      K('recompensa fuerte y prefrontal inmadura', ['recompensa', 'accumbens', 'prefrontal', 'freno', 'acelerador']),
      K('poda, mielina o plasticidad', ['poda', 'mielina', 'plastic', 'sustancia'])
    ]
  },
  {
    ...B, id: 'nc04', star: false, mins: 8, unlocks: [], title: 'TDAH',
    commons: 'ADHD brain imaging',
    idea: 'El TDAH (trastorno por déficit de atención e hiperactividad) es una diferencia en el desarrollo del cerebro, no falta de voluntad ni de inteligencia. En promedio, las redes que sostienen la atención y frenan impulsos (frontoestriatales) trabajan distinto.',
    points: [
      'Afecta a alrededor del 5 % de la infancia y al 2–3 % de las personas adultas. Tiene una heredabilidad alta (en torno al 70–80 %).',
      'En estudios de grupo, la corteza alcanza su grosor máximo unos 3 años más tarde, sobre todo en zonas prefrontales: maduración retrasada, no ausente.',
      'En tareas de frenar una respuesta, la prefrontal derecha y el estriado (ganglios basales) se activan menos.',
      'La red por defecto (divagar) no se «apaga» bien durante las tareas: la mente se va sola.',
      'La dopamina y la noradrenalina están implicadas; el metilfenidato y otros fármacos aumentan su disponibilidad y mejoran la atención en muchas personas.',
      'Ayudan: estructura externa (listas, alarmas, tareas cortas), ejercicio, buen sueño y terapia. Muchas personas con TDAH tienen también gran creatividad y energía.'
    ],
    ex: { est: 'Empiezas a estudiar, y a los dos minutos estás pensando en otra cosa sin haberlo decidido: en el TDAH la red de divagar se cuela con más fuerza.' },
    anim: S('fmri', ['axial', 'sagital'], [
      { name: 'Sin TDAH', marks: [{ r: 'dlpfcR', t: 'Prefrontal', v: 'axial' }, { r: 'striatumR', v: 'axial', t: 'Estriado' }, { r: 'striatumL', v: 'axial', o: 0.6 }, { r: 'pfc', v: 'sagital', t: 'Prefrontal' }, { r: 'pcc', k: 'cold', v: 'sagital', t: 'Red por defecto' }], note: 'Tarea de frenar un impulso: prefrontal y estriado activos; la red por defecto se apaga (azul).' },
      { name: 'Con TDAH', marks: [{ r: 'dlpfcR', o: 0.35, v: 'axial' }, { r: 'striatumR', o: 0.3, v: 'axial' }, { r: 'pcc', v: 'axial', t: 'Red por defecto' }, { r: 'pfc', o: 0.4, v: 'sagital' }, { r: 'pcc', v: 'sagital', t: 'Red por defecto' }, { r: 'precuneus', v: 'sagital', o: 0.7 }], note: 'En promedio, menos prefrontal y estriado, y la red de divagar no se apaga.' }
    ]),
    quiz: [
      Q('¿Qué es el TDAH?', ['Falta de voluntad', 'Una diferencia del neurodesarrollo', 'Falta de inteligencia', 'Una lesión'], 1, 'Es del desarrollo del cerebro.'),
      Q('¿Qué redes trabajan distinto en promedio?', ['Frontoestriatales', 'Visuales', 'Del olfato', 'Ninguna'], 0, 'Prefrontal y ganglios basales.'),
      Q('En esta imagen durante una tarea, ¿qué red sigue activa cuando debería apagarse?', ['Red motora', 'Red por defecto', 'Corteza visual', 'Cerebelo'], 1, 'La red de divagar se cuela.', F('fmri', 'sagital', { marks: [{ r: 'pcc' }, { r: 'precuneus', o: 0.7 }, { r: 'pfc', o: 0.4 }] })),
      Q('¿Qué neurotransmisores están implicados?', ['Dopamina y noradrenalina', 'Solo melatonina', 'Insulina', 'Ninguno'], 0, 'Los fármacos aumentan su disponibilidad.'),
      Q('¿Qué ayuda en el día a día?', ['Tareas largas sin pausas', 'Estructura externa y tareas cortas', 'Dormir poco', 'Nada'], 1, 'Listas, alarmas y bloques cortos.')
    ],
    keys: [
      K('que es del neurodesarrollo, no falta de voluntad', ['desarrollo', 'voluntad', 'madur', 'retras']),
      K('redes frontoestriatales o red por defecto', ['prefrontal', 'estriado', 'frontoestri', 'red por defecto', 'divag']),
      K('dopamina, tratamiento o estrategias', ['dopamina', 'metilfen', 'estructura', 'lista', 'tratamiento'])
    ]
  },
  {
    ...B, id: 'nc05', star: false, mins: 8, unlocks: [], title: 'Tumores y cáncer cerebral',
    commons: 'glioblastoma MRI',
    idea: 'Un tumor cerebral es un crecimiento anormal de células dentro del cráneo. En la resonancia se ve como una masa, a menudo con un anillo que capta contraste, rodeada de edema (hinchazón) que empuja las estructuras de alrededor.',
    points: [
      'Primarios (nacen en el cerebro: gliomas, meningiomas) frente a metástasis (vienen de otro cáncer: pulmón, mama, melanoma). En personas adultas, las metástasis son más frecuentes.',
      'El meningioma es el primario más común y casi siempre benigno. El glioblastoma es el maligno más agresivo.',
      'En RM T1 con contraste, muchos tumores malignos captan en anillo (borde blanco) con el centro oscuro (necrosis).',
      'En T2 o FLAIR, el edema de alrededor brilla. Si la masa es grande, desplaza la línea media (efecto de masa).',
      'Síntomas: dolor de cabeza que va a más y empeora al tumbarse, crisis epilépticas, pérdida de fuerza o habla, cambios de carácter. Lo más habitual en un dolor de cabeza NO es un tumor.',
      'El diagnóstico definitivo es la biopsia. En la infancia son los tumores sólidos más frecuentes (por ejemplo, el meduloblastoma en el cerebelo).'
    ],
    ex: { est: 'En las fotos de internet de «tumor cerebral» verás un círculo con borde blanco: es el contraste acumulándose en el borde del tumor en una resonancia T1.' },
    anim: S('t1', ['axial', 'coronal'], [
      { name: 'Sano · T1 contraste', note: 'Cerebro simétrico, línea media recta.' },
      { name: 'Tumor · T1 contraste', shift: true, marks: [{ r: 'frontalL', k: 'mass', t: 'Realce en anillo', v: 'axial' }, { r: 'dlpfcL', k: 'mass', t: 'Tumor', v: 'coronal' }], note: 'Borde blanco (capta contraste), centro oscuro y línea media desplazada.' },
      { name: 'Tumor · T2', mod: 't2', shift: true, marks: [{ r: 'frontalL', k: 'mass', t: 'Edema', v: 'axial' }, { r: 'dlpfcL', k: 'mass', t: 'Edema', v: 'coronal' }], note: 'En T2, el edema de alrededor brilla.' }
    ]),
    quiz: [
      Q('¿Qué tipo de tumor cerebral es más frecuente en personas adultas?', ['Metástasis de otro cáncer', 'Meduloblastoma', 'Ninguno', 'Fractura'], 0, 'Las metástasis superan a los primarios.'),
      Q('¿Qué ves en esta RM T1 con contraste?', ['Hemorragia', 'Masa con realce en anillo y efecto de masa', 'Ventrículos normales', 'Atrofia'], 1, 'Borde que capta contraste y línea media desplazada.', F('t1', 'axial', { shift: true, marks: [{ r: 'frontalL', k: 'mass' }] })),
      Q('¿Qué brilla alrededor del tumor en T2?', ['Hueso', 'Edema', 'Aire', 'Grasa'], 1, 'El edema tiene agua: brilla en T2.'),
      Q('¿Cuál es el tumor primario más común y suele ser benigno?', ['Glioblastoma', 'Meningioma', 'Metástasis', 'Meduloblastoma'], 1, 'El meningioma.'),
      Q('¿Cómo se confirma el tipo de tumor?', ['Con un EEG', 'Con biopsia', 'Con un análisis de orina', 'Con la imagen basta'], 1, 'La biopsia da el diagnóstico definitivo.')
    ],
    keys: [
      K('qué es un tumor (primario o metástasis)', ['primario', 'metastas', 'crecimiento', 'celulas']),
      K('cómo se ve (anillo, contraste, edema, efecto de masa)', ['anillo', 'contraste', 'edema', 'masa', 'desplaz']),
      K('síntomas o diagnóstico (biopsia)', ['biopsia', 'sintoma', 'cabeza', 'crisis'])
    ]
  },
  {
    ...B, id: 'nc06', star: true, mins: 8, unlocks: [], title: 'Alzhéimer y envejecimiento',
    commons: 'Alzheimer brain atrophy MRI',
    idea: 'Con la edad el cerebro encoge un poco; en el alzhéimer encoge mucho más y antes, empezando por el hipocampo. En la imagen se ve atrofia: surcos anchos, ventrículos grandes y un hipocampo pequeño.',
    points: [
      'Causa biológica: placas de beta-amiloide fuera de las neuronas y ovillos de proteína tau dentro, que acaban matándolas.',
      'Empieza por el hipocampo y la corteza entorrinal (memoria reciente) y se extiende a las zonas temporales y parietales.',
      'En la RM: hipocampos pequeños, surcos ensanchados y ventrículos agrandados (el líquido ocupa lo que deja el tejido).',
      'En el PET con FDG: menos consumo de glucosa en las zonas parietales, temporales y en el cingulado posterior. El PET de amiloide muestra las placas.',
      'El envejecimiento normal también reduce algo el volumen, pero sin esa pérdida tan marcada del hipocampo ni la pérdida de autonomía.',
      'Prevención: según una comisión de The Lancet de 2024, cerca del 45 % de las demencias se asocian a 14 factores modificables: oír bien, estudiar, ejercicio, tensión, no fumar, poco alcohol, vida social, sueño, entre otros.'
    ],
    ex: { est: 'Tu abuela recuerda su boda con detalle pero no lo que comió hoy: el hipocampo, que forma recuerdos nuevos, es lo primero que se daña.' },
    anim: S('t1', ['coronal', 'axial'], [
      { name: 'Sano, 70 años', note: 'Surcos finos, ventrículos pequeños, hipocampos llenos.' },
      { name: 'Alzhéimer', atrophy: true, marks: [{ r: 'hippoL', k: 'small', t: 'Hipocampo', v: 'coronal' }, { r: 'hippoR', k: 'small', v: 'coronal' }], note: 'Atrofia: surcos anchos, ventrículos grandes, hipocampos encogidos.' }
    ]),
    quiz: [
      Q('¿Qué proteínas se acumulan en el alzhéimer?', ['Insulina y glucagón', 'Beta-amiloide y tau', 'Hemoglobina', 'Melatonina'], 1, 'Placas de amiloide y ovillos de tau.'),
      Q('¿Qué zona se daña primero?', ['Cerebelo', 'Hipocampo', 'Corteza visual', 'Tronco'], 1, 'Por eso falla la memoria reciente.'),
      Q('¿Qué se ve en esta RM?', ['Un tumor', 'Atrofia: surcos anchos, ventrículos grandes', 'Hemorragia', 'Un cerebro joven'], 1, 'Patrón de atrofia.', F('t1', 'coronal', { atrophy: true, marks: [{ r: 'hippoL', k: 'small' }, { r: 'hippoR', k: 'small' }] })),
      Q('¿Por qué los ventrículos se ven más grandes?', ['Se inflaman', 'El líquido ocupa el espacio del tejido perdido', 'Por el contraste', 'No cambian'], 1, 'Es atrofia ex vacuo.'),
      Q('Según The Lancet (2024), ¿qué parte de las demencias se asocia a factores modificables?', ['Casi ninguna', 'Cerca del 45 %', 'Todas', 'El 5 %'], 1, '14 factores, cerca del 45 %.')
    ],
    keys: [
      K('placas de amiloide y tau', ['amiloide', 'tau', 'placa', 'ovillo']),
      K('atrofia, hipocampo o ventrículos grandes', ['atrofia', 'hipocamp', 'ventricul', 'surco']),
      K('prevención o diferencia con el envejecimiento normal', ['prevenc', 'ejercicio', 'edad', 'envejec', 'factores'])
    ]
  },
  {
    ...B, id: 'nc07', star: false, mins: 8, unlocks: [], title: 'Cannabis y alcohol en jóvenes',
    commons: 'cannabinoid receptor CB1 brain',
    idea: 'El cerebro adolescente, aún en obras, es más sensible a las sustancias. El THC del cannabis actúa en receptores CB1, muy abundantes en hipocampo, prefrontal y cerebelo. El alcohol en atracón se asocia con menos sustancia gris y peor sustancia blanca.',
    points: [
      'El sistema endocannabinoide regula la memoria, el apetito y la poda sináptica. El THC lo «secuestra» desde fuera.',
      'Receptores CB1: hipocampo (memoria), corteza prefrontal (atención, decisiones), ganglios basales y cerebelo (movimiento y coordinación).',
      'El uso frecuente desde edades tempranas se asocia con peor memoria y atención. El consumo diario de cannabis muy potente aumenta el riesgo de psicosis en personas vulnerables.',
      'Atracones de alcohol (beber mucho en poco tiempo) en la adolescencia: en estudios que siguen a jóvenes durante años, menos volumen de sustancia gris prefrontal y peor integridad de la sustancia blanca.',
      'Correlación no es causa: parte de las diferencias existían antes del consumo. Los estudios longitudinales (como ABCD o IMAGEN) ayudan a separarlo.',
      'Buena noticia: al dejar de consumir, muchas funciones se recuperan en parte; cuanto antes, mejor.'
    ],
    ex: { est: 'Si tras fumar se olvida lo que acabas de decir, es el THC actuando en el hipocampo, que es justo donde se forman los recuerdos nuevos.' },
    anim: S('fmri', ['sagital', 'axial'], [
      { name: 'Dónde actúa el THC', marks: [{ r: 'hippo', t: 'Hipocampo', v: 'sagital' }, { r: 'pfc', t: 'Prefrontal', v: 'sagital' }, { r: 'cerebellum', t: 'Cerebelo', v: 'sagital' }, { r: 'striatumL', v: 'axial', t: 'G. basales' }, { r: 'striatumR', v: 'axial' }, { r: 'pfc', v: 'axial', t: 'Prefrontal' }], note: 'Mapa de densidad de receptores CB1 (no es actividad): ahí se nota el cannabis.' },
      { name: 'Atracones de alcohol', marks: [{ r: 'pfc', k: 'cold', t: 'Menos gris', v: 'sagital' }, { r: 'hippo', k: 'cold', v: 'sagital', t: 'Hipocampo' }, { r: 'cerebellum', k: 'cold', v: 'sagital' }, { r: 'pfc', k: 'cold', v: 'axial', t: 'Prefrontal' }], note: 'Zonas con menos volumen o peor desarrollo en promedio en jóvenes que hacen atracones.' }
    ]),
    quiz: [
      Q('¿En qué receptores actúa el THC?', ['CB1', 'GABA-A', 'Insulina', 'Oxitocina'], 0, 'Receptores cannabinoides tipo 1.'),
      Q('Este mapa muestra dónde hay más receptores CB1. ¿Qué función se afecta en la zona marcada atrás y abajo?', ['Coordinación (cerebelo)', 'Visión', 'Olfato', 'Respiración'], 0, 'El cerebelo coordina el movimiento.', F('fmri', 'sagital', { marks: [{ r: 'cerebellum' }] })),
      Q('¿Por qué la adolescencia es más sensible?', ['El cerebro aún está madurando', 'Por el tamaño', 'No lo es', 'Por la vista'], 0, 'La poda y la mielinización siguen activas.'),
      Q('¿Qué riesgo aumenta el consumo diario de cannabis muy potente?', ['Psicosis en personas vulnerables', 'Miopía', 'Diabetes', 'Ninguno'], 0, 'Especialmente si hay vulnerabilidad.'),
      Q('¿Qué significa «correlación no es causa» aquí?', ['Que el alcohol es sano', 'Que parte de las diferencias podían existir antes del consumo', 'Que no hay estudios', 'Nada'], 1, 'Por eso se siguen jóvenes durante años.')
    ],
    keys: [
      K('THC y receptores CB1 (hipocampo, prefrontal, cerebelo)', ['thc', 'cb1', 'receptor', 'hipocamp', 'cerebelo']),
      K('efectos del alcohol en atracón', ['alcohol', 'atracon', 'sustancia gris', 'sustancia blanca']),
      K('vulnerabilidad adolescente o recuperación', ['adolesc', 'madur', 'recuper', 'joven', 'sensible'])
    ]
  },
  {
    ...B, id: 'nc08', star: false, mins: 7, unlocks: [], title: 'El cerebro durante el sexo',
    commons: 'brain reward system fMRI',
    idea: 'Durante la excitación y el orgasmo se activan el sistema de recompensa (dopamina), el hipotálamo (hormonas como la oxitocina) y zonas del cuerpo sentido, mientras que partes de la corteza que vigilan y juzgan se calman.',
    points: [
      'Excitación: hipotálamo (deseo y hormonas), área tegmental ventral y núcleo accumbens (dopamina, recompensa), ínsula y corteza somatosensorial (sensaciones del cuerpo).',
      'Orgasmo: pico de dopamina y de oxitocina; se activa también el cerebelo. En estudios con PET, la corteza orbitofrontal lateral y la amígdala bajan su actividad: menos autocontrol y menos alerta.',
      'Los patrones generales son muy parecidos en mujeres y hombres.',
      'Después: sube la prolactina (sensación de saciedad y, en hombres, el periodo refractario) y la oxitocina favorece el apego y la calma.',
      'El enamoramiento usa el mismo circuito de recompensa (área tegmental ventral y núcleo caudado), por eso se parece a una «adicción natural».',
      'El estrés y la ansiedad (amígdala alerta) son de las causas más comunes de que cueste excitarse: el cerebro necesita sentirse seguro.'
    ],
    ex: { est: 'Que la cabeza «se desconecte» un momento en el orgasmo tiene base: la corteza orbitofrontal, que evalúa y controla, se calma.' },
    anim: S('fmri', ['sagital', 'coronal'], [
      { name: 'Reposo', note: 'Referencia: sin diferencias marcadas.' },
      { name: 'Excitación', marks: [{ r: 'hypothal', t: 'Hipotálamo', v: 'sagital' }, { r: 'vta', t: 'ATV', v: 'sagital' }, { r: 'accumbens', t: 'Accumbens', v: 'sagital' }, { r: 'hypothal', v: 'coronal', t: 'Hipotálamo' }, { r: 'insulaL', v: 'coronal', t: 'Ínsula' }, { r: 'insulaR', v: 'coronal' }, { r: 'accumbensL', v: 'coronal' }, { r: 'accumbensR', v: 'coronal' }], note: 'Deseo, recompensa y sensación del cuerpo.' },
      { name: 'Orgasmo', marks: [{ r: 'vta', v: 'sagital' }, { r: 'accumbens', v: 'sagital' }, { r: 'cerebellum', t: 'Cerebelo', v: 'sagital' }, { r: 'ofc', k: 'cold', t: 'Orbitofrontal', v: 'sagital' }, { r: 'amygdala', k: 'cold', v: 'sagital' }, { r: 'amygdalaL', k: 'cold', t: 'Amígdala', v: 'coronal' }, { r: 'amygdalaR', k: 'cold', v: 'coronal' }, { r: 'hypothal', v: 'coronal' }], note: 'Pico de recompensa; control (orbitofrontal) y alerta (amígdala) en azul.' }
    ]),
    quiz: [
      Q('¿Qué neurotransmisor de la recompensa sube durante el sexo?', ['Dopamina', 'GABA', 'Melatonina', 'Cortisol'], 0, 'Vía ATV → accumbens.'),
      Q('¿Qué hormona del apego libera el hipotálamo?', ['Oxitocina', 'Insulina', 'Adrenalina', 'Tiroxina'], 0, 'La oxitocina favorece la unión.'),
      Q('En este mapa, ¿qué zona en azul baja su actividad en el orgasmo?', ['Orbitofrontal (control)', 'Cerebelo', 'ATV', 'Hipotálamo'], 0, 'Menos evaluación y autocontrol.', F('fmri', 'sagital', { marks: [{ r: 'vta' }, { r: 'accumbens' }, { r: 'ofc', k: 'cold' }] })),
      Q('¿Los patrones cerebrales son muy distintos entre mujeres y hombres?', ['Sí, totalmente', 'No, son muy parecidos', 'Solo en el cerebelo', 'No se ha estudiado'], 1, 'En general se parecen mucho.'),
      Q('¿Por qué el estrés dificulta la excitación?', ['Por la vista', 'La amígdala en alerta frena el sistema', 'Por el cerebelo', 'No influye'], 1, 'El cerebro necesita sentirse seguro.')
    ],
    keys: [
      K('recompensa o dopamina', ['recompensa', 'dopamina', 'accumbens', 'atv']),
      K('hipotálamo u oxitocina', ['hipotalamo', 'oxitocina', 'hormona', 'prolactina']),
      K('que el control (orbitofrontal) o la alerta bajan', ['orbitofrontal', 'control', 'amigdal', 'calma', 'baja'])
    ]
  },
  {
    ...B, id: 'nc09', star: false, mins: 7, unlocks: [], title: 'Soledad',
    commons: 'social pain anterior cingulate fMRI',
    idea: 'Sentirse excluida duele «de verdad»: el rechazo social activa zonas que también participan en el dolor físico. La soledad que dura mucho pone al cerebro en modo vigilancia.',
    points: [
      'Soledad es sentir que tus relaciones no cubren lo que necesitas; no es lo mismo que estar sola. Elegir estar a solas (solitud) puede ser reparador.',
      'En el experimento Cyberball (un juego de pasarse una pelota en el que de repente te excluyen), se activan el cingulado anterior dorsal y la ínsula anterior, que también procesan el malestar del dolor físico.',
      'La soledad crónica se asocia con hipervigilancia social: la amígdala detecta antes las señales de rechazo, lo que a veces hace que la persona se aísle más.',
      'También se asocia con más cortisol, inflamación y peor sueño. Su efecto en la salud se compara con el de factores de riesgo clásicos como el tabaco.',
      'En personas que se sienten solas, la red por defecto está más conectada: más tiempo imaginando y recordando relaciones.',
      'Qué ayuda: contactos pequeños y frecuentes, actividades compartidas con un objetivo común y revisar las interpretaciones de rechazo («¿y si no era por mí?»).'
    ],
    ex: { est: 'Que te dejen fuera de un grupo de chat puede doler en el pecho: el cingulado anterior trata ese rechazo con parte del mismo sistema que trata el dolor físico.' },
    anim: S('fmri', ['coronal', 'sagital'], [
      { name: 'Incluida', marks: [{ r: 'accumbensL', o: 0.6, v: 'coronal' }, { r: 'accumbensR', o: 0.6, v: 'coronal' }, { r: 'accumbens', o: 0.6, v: 'sagital' }], note: 'Jugando con otras personas: algo de recompensa.' },
      { name: 'Excluida', marks: [{ r: 'dacc', t: 'Cingulado anterior', v: 'coronal' }, { r: 'insulaL', t: 'Ínsula', v: 'coronal' }, { r: 'insulaR', v: 'coronal' }, { r: 'acc', t: 'Cingulado anterior', v: 'sagital' }, { r: 'amygdala', v: 'sagital', o: 0.7 }], note: 'El rechazo activa zonas que también procesan el dolor físico.' }
    ]),
    quiz: [
      Q('¿Soledad y estar sola son lo mismo?', ['Sí', 'No: soledad es sentir que faltan relaciones que necesitas', 'Solo en la vejez', 'Solo en jóvenes'], 1, 'Se puede estar acompañada y sentirse sola.'),
      Q('En este mapa tras ser excluida, ¿qué zona central está activa?', ['Cerebelo', 'Cingulado anterior', 'Corteza visual', 'Tronco'], 1, 'Comparte procesamiento con el dolor físico.', F('fmri', 'coronal', { marks: [{ r: 'dacc' }, { r: 'insulaL' }, { r: 'insulaR' }] })),
      Q('¿Qué es la hipervigilancia social?', ['Ver mejor de lejos', 'Detectar antes señales de rechazo', 'Dormir más', 'Nada'], 1, 'La amígdala en modo alerta.'),
      Q('¿Cómo se llama el experimento del juego de la pelota?', ['Cyberball', 'Stroop', 'Go/No-go', 'Salmón'], 0, 'Cyberball, de Eisenberger y colegas.'),
      Q('¿Qué ayuda contra la soledad?', ['Aislarse más', 'Contactos pequeños y frecuentes, y actividades compartidas', 'Dormir menos', 'Nada'], 1, 'Pasos pequeños y objetivos comunes.')
    ],
    keys: [
      K('que el rechazo activa zonas del dolor', ['dolor', 'cingulado', 'insula', 'rechazo', 'exclu']),
      K('diferencia soledad y estar sola', ['sola', 'solitud', 'sentir', 'relacion']),
      K('vigilancia, salud o qué ayuda', ['vigilan', 'amigdal', 'cortisol', 'salud', 'contacto', 'ayuda'])
    ]
  },
  {
    ...B, id: 'nc10', star: true, mins: 8, unlocks: [], title: 'Calma y libertad: el cerebro sin estrés',
    commons: 'meditation brain EEG',
    idea: 'Cuando te sientes en calma y libre, el cerebro cambia de modo: la alarma (amígdala) baja, el sistema parasimpático frena el cuerpo, la corteza prefrontal regula mejor y la mente da menos vueltas.',
    points: [
      'Respirar lento (unas 6 respiraciones por minuto) activa el nervio vago y el sistema parasimpático: baja el pulso y la amígdala recibe menos señales de alarma.',
      'Tras semanas de práctica de atención plena (mindfulness), varios estudios ven menos reactividad de la amígdala y más conexión prefrontal–amígdala.',
      'Los meditadores con experiencia muestran menos actividad de la red por defecto: menos rumiación y menos «piloto automático».',
      'En el EEG, la calma se ve como más ondas alfa (y theta en meditación profunda).',
      'Un paseo de 90 minutos por la naturaleza redujo la rumiación y la actividad de la corteza prefrontal subgenual frente a pasear por la ciudad (estudio de Bratman, 2015).',
      'Sentirte libre y dueña de tus decisiones (autonomía) alimenta la motivación intrínseca: el circuito de recompensa responde más a lo que eliges que a lo que te imponen.'
    ],
    ex: { est: 'Después de un rato en la playa o en el campo sin el móvil, notas la cabeza «limpia»: menos vueltas (red por defecto) y menos alarma (amígdala).' },
    anim: S('fmri', ['sagital', 'coronal'], [
      { name: 'Con estrés', marks: [{ r: 'amygdala', t: 'Amígdala', v: 'sagital' }, { r: 'pcc', t: 'Red por defecto', v: 'sagital' }, { r: 'mpfc', v: 'sagital', o: 0.8 }, { r: 'sgacc', v: 'sagital', o: 0.7 }, { r: 'amygdalaL', t: 'Amígdala', v: 'coronal' }, { r: 'amygdalaR', v: 'coronal' }, { r: 'insulaL', v: 'coronal', o: 0.7 }], note: 'Alarma alta y mente dando vueltas.' },
      { name: 'En calma', marks: [{ r: 'amygdala', k: 'cold', v: 'sagital' }, { r: 'pcc', k: 'cold', v: 'sagital', t: 'Menos rumiación' }, { r: 'pfc', t: 'Prefrontal', v: 'sagital', o: 0.8 }, { r: 'amygdalaL', k: 'cold', v: 'coronal', t: 'Alarma baja' }, { r: 'amygdalaR', k: 'cold', v: 'coronal' }, { r: 'dlpfcL', v: 'coronal', o: 0.7 }, { r: 'dlpfcR', v: 'coronal', o: 0.7 }], note: 'La amígdala y la red por defecto bajan (azul); la prefrontal regula.' }
    ]),
    quiz: [
      Q('¿Qué sistema activa la respiración lenta?', ['Simpático', 'Parasimpático', 'Glinfático', 'Ninguno'], 1, 'Vía nervio vago.'),
      Q('En este mapa en calma, ¿qué zona en azul se ha calmado?', ['Amígdala', 'Cerebelo', 'Corteza visual', 'Tronco'], 0, 'La alarma baja.', F('fmri', 'coronal', { marks: [{ r: 'amygdalaL', k: 'cold' }, { r: 'amygdalaR', k: 'cold' }, { r: 'dlpfcL', o: 0.7 }] })),
      Q('¿Qué onda del EEG aumenta en calma?', ['Alfa', 'Beta', 'Gamma', 'Ninguna'], 0, 'Alfa: relajación.', { type: 'scan', mod: 'eeg', fixed: 0, states: [{ wave: 'alfa', hz: '' }] }),
      Q('¿Qué hizo un paseo por la naturaleza en el estudio de Bratman?', ['Más rumiación', 'Menos rumiación y menos actividad prefrontal subgenual', 'Nada', 'Más estrés'], 1, 'Frente a pasear por la ciudad.'),
      Q('¿Qué alimenta la sensación de autonomía?', ['La motivación intrínseca', 'El cortisol', 'La rumiación', 'La amígdala'], 0, 'Lo que eliges motiva más.')
    ],
    keys: [
      K('amígdala o alarma más baja', ['amigdal', 'alarma', 'calma', 'baja']),
      K('parasimpático, respiración o naturaleza', ['parasimp', 'respir', 'vago', 'naturaleza', 'paseo']),
      K('red por defecto, mindfulness o autonomía', ['red por defecto', 'rumia', 'mindful', 'medita', 'autonom', 'libre'])
    ]
  }
];

const QQ = Q;
export const neuro3Extra = {
  ne01: [QQ('Sin ver la imagen: una mancha oscura en la TAC con la misma densidad que el aire indica…', ['Aire', 'Hueso', 'Sangre reciente', 'Calcio'], 0, 'El aire es lo menos denso: negro.'),
    QQ('¿Qué prueba pedirías primero ante un golpe fuerte en la cabeza con vómitos?', ['TAC', 'PET', 'EEG', 'Ninguna'], 0, 'Rápida y detecta sangrados.')],
  ne02: [QQ('¿Qué plano es este corte de frente?', ['Axial', 'Sagital', 'Coronal', 'Oblicuo'], 2, 'De frente, como mirando a la cara.', F('t1', 'coronal', {})),
    QQ('¿Qué técnica de RM detecta un ictus en minutos?', ['Difusión (DWI)', 'T1', 'TAC', 'PET'], 0, 'La difusión ve el tejido que sufre.')],
  ne03: [QQ('¿Qué está mirando esta persona según la imagen?', ['Moviendo la mano', 'Viendo algo', 'Durmiendo', 'Oliendo'], 1, 'Se activa la corteza visual occipital.', F('fmri', 'axial', { marks: [{ r: 'occipital' }] })),
    QQ('¿Qué enseñó el estudio del salmón muerto?', ['Que los peces piensan', 'Que hay que corregir la estadística', 'Que la fMRI no sirve', 'Nada'], 1, 'Sin corrección aparecen falsos positivos.')],
  ne04: [QQ('¿Qué letra lleva el electrodo de la zona de atrás?', ['Fp', 'C', 'O', 'T'], 2, 'O de occipital.'),
    QQ('Ondas rápidas y pequeñas mientras resuelves un problema: ¿cuáles?', ['Delta', 'Beta', 'Theta', 'Alfa'], 1, 'Beta: concentración.')],
  ne05: [QQ('¿Qué trazador del PET muestra las placas del alzhéimer?', ['FDG', 'Trazador de amiloide', 'Gadolinio', 'Yodo'], 1, 'El PET de amiloide.'),
    QQ('En un PET, el color rojo o amarillo significa…', ['Hueso', 'Mucha captación del trazador', 'Sangre', 'Peligro'], 1, 'Cantidad de trazador, según la barra de colores.')],
  nc01: [QQ('¿Qué hormona del estrés crónico se asocia con menos volumen del hipocampo?', ['Cortisol', 'Oxitocina', 'Melatonina', 'Dopamina'], 0, 'Cortisol elevado mantenido.'),
    QQ('¿Qué técnica de imagen se usa para ver la reacción de la amígdala a caras?', ['fMRI', 'TAC', 'Radiografía', 'EEG solo'], 0, 'Mide activación durante la tarea.')],
  nc02: [QQ('Le cuesta empezar cualquier tarea y no disfruta de nada. ¿Qué circuitos encajan?', ['Prefrontal y recompensa poco activos', 'Cerebelo hiperactivo', 'Corteza visual', 'Ninguno'], 0, 'Iniciativa y disfrute bajos.'),
    QQ('¿Qué le pasa al hipocampo en depresiones largas, en promedio?', ['Crece mucho', 'Es algo más pequeño', 'Desaparece', 'Nada'], 1, 'Puede recuperarse con tratamiento.')],
  nc03: [QQ('Con sus amigos mirando, un adolescente arriesga más al conducir en un simulador. ¿Qué zona lo explica?', ['Núcleo accumbens (recompensa)', 'Corteza visual', 'Bulbo', 'Cerebelo'], 0, 'La recompensa social pesa mucho.'),
    QQ('¿Qué pasa con la sustancia gris en la adolescencia?', ['Se adelgaza por la poda', 'Se duplica', 'Desaparece', 'No cambia'], 0, 'Se eliminan conexiones poco usadas.')],
  nc04: [QQ('¿Qué indica que la corteza alcance su grosor máximo unos 3 años más tarde?', ['Maduración retrasada, no ausente', 'Daño cerebral', 'Menos inteligencia', 'Nada'], 0, 'Es un retraso en el desarrollo.'),
    QQ('¿Qué heredabilidad aproximada tiene el TDAH?', ['5 %', '30 %', '70–80 %', '100 %'], 2, 'Es de las más altas en psiquiatría.')],
  nc05: [QQ('En T2, ¿qué es la zona brillante alrededor de este tumor?', ['Edema', 'Hueso', 'Aire', 'Sangre antigua'], 0, 'Agua de más alrededor de la masa.', F('t2', 'axial', { shift: true, marks: [{ r: 'frontalL', k: 'mass' }] })),
    QQ('Un dolor de cabeza normal, ¿suele ser un tumor?', ['Sí, casi siempre', 'No, casi nunca', 'Siempre', 'Depende del día'], 1, 'Las señales de alarma son otras: va a más, crisis, déficits.')],
  nc06: [QQ('Recuerda su infancia pero no lo de esta mañana. ¿Qué zona falla?', ['Hipocampo', 'Cerebelo', 'Corteza motora', 'Tronco'], 0, 'Forma recuerdos nuevos.'),
    QQ('En el PET con FDG del alzhéimer, ¿qué zonas gastan menos?', ['Parietales, temporales y cingulado posterior', 'Solo el cerebelo', 'La corteza visual', 'Ninguna'], 0, 'Patrón temporoparietal.')],
  nc07: [QQ('¿Qué sistema natural «secuestra» el THC?', ['Endocannabinoide', 'Inmunitario', 'Digestivo', 'Glinfático'], 0, 'Regula memoria, apetito y poda.'),
    QQ('¿Qué es un atracón de alcohol?', ['Beber mucho en poco tiempo', 'Una copa con la comida', 'No beber', 'Beber agua'], 0, 'Concentra el daño.')],
  nc08: [QQ('¿Qué hormona sube tras el orgasmo y da sensación de saciedad?', ['Prolactina', 'Cortisol', 'Insulina', 'Adrenalina'], 0, 'Prolactina.'),
    QQ('¿Qué circuito comparten el enamoramiento y la recompensa?', ['ATV y núcleo caudado', 'Cerebelo', 'Corteza visual', 'Bulbo'], 0, 'Por eso se parece a una adicción natural.')],
  nc09: [QQ('¿Qué técnica se usó en el experimento Cyberball?', ['fMRI', 'TAC', 'Radiografía', 'PET de amiloide'], 0, 'Para ver activación durante la exclusión.'),
    QQ('¿Qué le pasa a la red por defecto en personas que se sienten solas?', ['Más conectada', 'Desaparece', 'Nada', 'Se vuelve motora'], 0, 'Más tiempo imaginando relaciones.')],
  nc10: [QQ('¿Cuántas respiraciones por minuto aproximadamente activan bien el parasimpático?', ['6', '30', '60', '1'], 0, 'Respiración lenta, unas 6.'),
    QQ('¿Qué red baja su actividad en meditadores con experiencia?', ['Red por defecto', 'Red visual', 'Red motora', 'Ninguna'], 0, 'Menos rumiación.')]
};

const T = (terms, bad, good) => ({ terms, bad, good });
export const neuro3Terms = {
  ne01: T(['tac', 'tomografia', 'rayos x', 'densidad', 'hiperdenso', 'hipodenso', 'hounsfield', 'hemorragia', 'contraste', 'radiacion'], [['\\b(tac)\\b[^.]{0,30}\\b(sin radiacion|no usa radiacion)\\b', 'La TAC sí usa radiación (rayos X). La que no usa es la resonancia.']], ['sangre[^.]{0,30}blanc', 'hueso[^.]{0,30}blanc']),
  ne02: T(['resonancia', 'iman', 'protones', 't1', 't2', 'flair', 'axial', 'sagital', 'coronal', 'gadolinio', 'difusion'], [['\\b(resonancia)\\b[^.]{0,30}\\b(rayos x|radiacion ionizante)\\b', 'La resonancia usa un imán y ondas de radio, sin radiación ionizante.']], ['t2[^.]{0,30}(liquido|agua)[^.]{0,20}blanc', 'sagital[^.]{0,30}perfil']),
  ne03: T(['fmri', 'resonancia funcional', 'bold', 'oxigeno', 'hemoglobina', 'activacion', 'estadistica', 'inferencia inversa'], [['\\b(fmri|resonancia funcional)\\b[^.]{0,30}\\b(neuronas encendidas|ve las neuronas)\\b', 'Mide la oxigenación de la sangre, no las neuronas directamente.']], ['bold[^.]{0,40}(oxigen|sangre)', 'retraso[^.]{0,20}segundo']),
  ne04: T(['eeg', 'electroencefalograma', 'electrodos', 'alfa', 'beta', 'theta', 'delta', 'gamma', 'epilepsia', 'potenciales evocados'], [['\\b(alfa)\\b[^.]{0,30}\\b(sueno profundo)\\b', 'En el sueño profundo dominan las ondas delta; alfa es relajación con los ojos cerrados.']], ['delta[^.]{0,30}(sueno|profundo)', 'alfa[^.]{0,30}(relaj|ojos)']),
  ne05: T(['pet', 'spect', 'trazador', 'fdg', 'glucosa', 'hipometabolismo', 'amiloide', 'radiactivo'], [['\\b(pet)\\b[^.]{0,30}\\b(sin radiacion|iman)\\b', 'El PET usa un trazador radiactivo.']], ['fdg[^.]{0,30}glucosa', 'colores?[^.]{0,30}(cantidad|trazador)']),
  nc01: T(['ansiedad', 'amigdala', 'corteza prefrontal', 'insula', 'cortisol', 'hipocampo', 'regulacion', 'terapia cognitivo-conductual'], [['\\b(escaner|fmri)\\b[^.]{0,30}\\b(diagnostica)\\b[^.]{0,20}ansiedad', 'La ansiedad se diagnostica por clínica, no por imagen.']], ['amigdala[^.]{0,40}(mas|reactiv|activ)', 'prefrontal[^.]{0,40}(regula|frena)']),
  nc02: T(['depresion', 'cingulado subgenual', 'area 25', 'prefrontal dorsolateral', 'red por defecto', 'rumiacion', 'anhedonia', 'hipocampo', 'estimulacion magnetica'], [['\\b(depresion)\\b[^.]{0,30}\\b(es querer|falta de voluntad)\\b', 'No es falta de voluntad: hay redes que funcionan distinto.']], ['subgenual[^.]{0,30}(hiper|mas)', 'anhedonia']),
  nc03: T(['adolescencia', 'maduracion', 'poda', 'mielina', 'sustancia gris', 'sustancia blanca', 'nucleo accumbens', 'corteza prefrontal', 'recompensa'], [['\\b(cerebro)\\b[^.]{0,30}\\b(termina|maduro)\\b[^.]{0,15}\\b(18|12)\\b', 'Sigue madurando hasta alrededor de los 25 años.']], ['prefrontal[^.]{0,40}(ultima|tarde|25)', 'mielina[^.]{0,30}(aumenta|mas)']),
  nc04: T(['tdah', 'neurodesarrollo', 'frontoestriatal', 'estriado', 'dopamina', 'noradrenalina', 'metilfenidato', 'red por defecto', 'heredabilidad'], [['\\b(tdah)\\b[^.]{0,30}\\b(falta de voluntad|pereza|vago)\\b', 'Es una diferencia del neurodesarrollo, no falta de voluntad.']], ['tdah[^.]{0,40}(desarrollo|madur)', 'dopamina']),
  nc05: T(['tumor', 'glioma', 'glioblastoma', 'meningioma', 'metastasis', 'contraste', 'realce en anillo', 'edema', 'efecto de masa', 'biopsia'], [['\\b(dolor de cabeza)\\b[^.]{0,30}\\b(siempre|casi siempre)\\b[^.]{0,15}tumor', 'Casi nunca un dolor de cabeza es un tumor.']], ['anillo', 'edema[^.]{0,30}(brilla|t2)']),
  nc06: T(['alzheimer', 'beta-amiloide', 'amiloide', 'tau', 'hipocampo', 'atrofia', 'ventriculos', 'hipometabolismo', 'demencia', 'envejecimiento'], [['\\b(alzheimer)\\b[^.]{0,30}\\b(normal|parte de la edad)\\b', 'No es envejecimiento normal: hay una pérdida mucho mayor.']], ['hipocampo[^.]{0,30}(primero|pequen|atrof)', 'amiloide[^.]{0,30}tau']),
  nc07: T(['cannabis', 'thc', 'receptores cb1', 'endocannabinoide', 'hipocampo', 'cerebelo', 'alcohol', 'atracon', 'psicosis', 'sustancia blanca'], [['\\b(cannabis)\\b[^.]{0,30}\\b(no afecta|inofensivo)\\b', 'En adolescentes con uso frecuente se asocia con peor memoria y atención.']], ['cb1[^.]{0,40}(hipocamp|prefrontal|cerebelo)', 'correlacion[^.]{0,30}causa']),
  nc08: T(['dopamina', 'oxitocina', 'prolactina', 'hipotalamo', 'nucleo accumbens', 'area tegmental ventral', 'orbitofrontal', 'insula', 'recompensa'], [['\\b(sexo|orgasmo)\\b[^.]{0,30}\\b(apaga el cerebro|cerebro apagado)\\b', 'No se apaga: se activan recompensa e hipotálamo y se calman zonas de control.']], ['dopamina[^.]{0,30}recompensa', 'orbitofrontal[^.]{0,30}(baja|calma|menos)']),
  nc09: T(['soledad', 'solitud', 'exclusion', 'cyberball', 'cingulado anterior', 'insula', 'hipervigilancia', 'red por defecto', 'dolor social'], [['\\b(soledad)\\b[^.]{0,20}\\b(es estar sola|igual que estar sola)\\b', 'La soledad es sentir que faltan relaciones; estar sola puede ser elegido y reparador.']], ['rechazo[^.]{0,40}dolor', 'cingulado']),
  nc10: T(['calma', 'parasimpatico', 'nervio vago', 'respiracion', 'amigdala', 'mindfulness', 'red por defecto', 'alfa', 'naturaleza', 'autonomia'], [['\\b(calma)\\b[^.]{0,30}\\b(simpatico)\\b', 'La calma la trae el parasimpático; el simpático es el de alerta.']], ['amigdala[^.]{0,30}(baja|menos)', 'parasimpatico'])
};

export const neuro3Cards = {
  ne01: [['TAC', 'Cortes con rayos X; se ve la densidad'], ['Hiperdenso', 'Más blanco: hueso, sangre reciente'], ['Unidades Hounsfield', 'Agua 0, aire −1000, hueso ~+1000'], ['Convención radiológica', 'La derecha del paciente sale a la izquierda']],
  ne02: [['Resonancia magnética', 'Imán y ondas de radio, sin radiación'], ['T1', 'Líquido negro; imagen anatómica'], ['T2 / FLAIR', 'Líquido blanco; FLAIR lo apaga y resalta lesiones'], ['Planos', 'Axial (rodajas), sagital (perfil), coronal (frente)']],
  ne03: [['Señal BOLD', 'Cambio de oxigenación de la sangre'], ['Mapa de fMRI', 'Estadística: tarea frente a reposo'], ['Inferencia inversa', 'Deducir una emoción porque se activa una zona'], ['Retraso hemodinámico', 'La señal llega 4–6 s tarde']],
  ne04: [['EEG', 'Actividad eléctrica de la corteza con electrodos'], ['Ondas alfa', '8–13 Hz, relajada con ojos cerrados'], ['Ondas delta', '0,5–4 Hz, sueño profundo'], ['Ondas beta', '13–30 Hz, concentración']],
  ne05: [['PET', 'Trazador radiactivo; muestra función'], ['FDG', 'Glucosa marcada: consumo de energía'], ['Hipometabolismo', 'Zona que gasta menos glucosa'], ['SPECT', 'Parecido al PET, más barato, menos detalle']],
  nc01: [['Amígdala en la ansiedad', 'Reacciona más a la amenaza'], ['Freno prefrontal', 'Regula menos a la amígdala'], ['Ínsula', 'Registra las sensaciones del cuerpo'], ['Diagnóstico de ansiedad', 'Clínico, nunca por imagen']],
  nc02: [['Área 25', 'Cingulado subgenual, hiperactivo en la depresión'], ['Prefrontal dorsolateral', 'Menos activa: cuesta iniciar'], ['Anhedonia', 'No disfrutar de lo que antes gustaba'], ['EMT', 'Estimulación magnética sobre la prefrontal izquierda']],
  nc03: [['Maduración cerebral', 'De atrás hacia delante, hasta ~25 años'], ['Poda y mielina', 'Menos gris, más blanca'], ['Desequilibrio adolescente', 'Recompensa fuerte, prefrontal inmadura'], ['Sueño adolescente', 'El reloj se retrasa']],
  nc04: [['TDAH', 'Diferencia del neurodesarrollo'], ['Red frontoestriatal', 'Atención e inhibición, menos activa en promedio'], ['Maduración cortical', 'Pico de grosor ~3 años más tarde'], ['Metilfenidato', 'Aumenta dopamina y noradrenalina']],
  nc05: [['Metástasis', 'Tumor que viene de otro cáncer; el más frecuente en adultos'], ['Realce en anillo', 'Borde que capta contraste en T1'], ['Edema', 'Hinchazón que brilla en T2'], ['Efecto de masa', 'Desplaza la línea media']],
  nc06: [['Alzhéimer', 'Placas de amiloide y ovillos de tau'], ['Atrofia', 'Surcos anchos y ventrículos grandes'], ['Hipocampo', 'Lo primero que se daña'], ['14 factores (Lancet 2024)', 'Cerca del 45 % de las demencias, modificables']],
  nc07: [['Receptores CB1', 'Donde actúa el THC: hipocampo, prefrontal, cerebelo'], ['Endocannabinoide', 'Sistema natural de memoria, apetito y poda'], ['Atracón', 'Mucho alcohol en poco tiempo'], ['Correlación y causa', 'Parte de las diferencias existían antes']],
  nc08: [['Excitación', 'Hipotálamo, recompensa e ínsula'], ['Orgasmo', 'Pico de dopamina y oxitocina; baja la orbitofrontal'], ['Prolactina', 'Saciedad y periodo refractario'], ['Oxitocina', 'Apego y calma']],
  nc09: [['Soledad', 'Sentir que faltan relaciones que necesitas'], ['Cyberball', 'Juego de exclusión social en el escáner'], ['Dolor social', 'Cingulado anterior e ínsula'], ['Hipervigilancia social', 'Detectar antes el rechazo']],
  nc10: [['Parasimpático', 'Frena el cuerpo; se activa respirando lento'], ['Mindfulness', 'Menos reactividad de la amígdala'], ['Red por defecto en calma', 'Menos rumiación'], ['Autonomía', 'Elegir alimenta la motivación intrínseca']]
};
