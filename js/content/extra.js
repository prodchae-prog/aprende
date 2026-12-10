// Preguntas 6 y 7 de cada test (el test completo tiene 7 preguntas).
// Se añaden a las 5 que ya hay en ade.js y neuro.js.
import { ecoExtra } from './eco.js';
import { neuro2Extra } from './neuro2.js';
import { neuro3Extra } from './neuro3.js';
import { legalExtra } from './legal.js';
import { ade4Extra } from './ade4.js';
import { ade5Extra } from './ade5.js';
const Q = (q, o, a, why) => ({ q, o, a, why });

export const extra = Object.assign({}, ecoExtra, legalExtra, ade4Extra, ade5Extra, neuro2Extra, neuro3Extra, {
  a01: [
    Q('Una fábrica de juguetes tiene 120 empleados y pertenece a varios accionistas particulares. ¿Cómo se clasifica por sector, tamaño y propiedad?',
      ['Terciaria, grande y pública', 'Secundaria, mediana y privada', 'Primaria, pequeña y privada', 'Secundaria, grande y mixta'], 1,
      'Fabrica (secundario), tiene entre 50 y 249 trabajadores (mediana) y es de particulares (privada).'),
    Q('Una tienda con 12 empleados vende por toda España. ¿Cómo la clasificas por tamaño y ámbito?',
      ['Microempresa y local', 'Mediana y regional', 'Pequeña y multinacional', 'Pequeña y nacional'], 3,
      'Entre 10 y 49 trabajadores es pequeña, y vender en todo el país es ámbito nacional.')
  ],
  a02: [
    Q('Dos amigas quieren montar un negocio con 3.000 € y no quieren arriesgar la casa de sus familias si sale mal. ¿Qué forma les encaja mejor?',
      ['SA, porque protege más', 'Cada una como autónoma por separado', 'SL: responden solo con lo que aportan', 'Ninguna protege el patrimonio personal'], 2,
      'La SL limita la responsabilidad al capital aportado y se crea con poco dinero. La SA exige 60.000 €.'),
    Q('¿Por qué una SA, con 60.000 € de capital mínimo, rara vez es buena idea para una tienda pequeña?',
      ['Porque exige mucho más capital del que el negocio necesita y está pensada para empresas grandes', 'Porque no tiene responsabilidad limitada', 'Porque no puede pagar impuestos', 'Porque no puede tener socios'], 0,
      'La SA está pensada para empresas grandes con muchos accionistas. Para empezar pequeño, el autónomo o la SL son más prácticos.')
  ],
  a03: [
    Q('Una marca de ropa publica cada año cuánta agua ahorra y paga a sus costureras por encima del mínimo legal, sin que nadie se lo exija. ¿Qué es?',
      ['Un objetivo de supervivencia', 'Cumplir la ley', 'Responsabilidad social corporativa', 'Ganar cuota de mercado'], 2,
      'Son compromisos voluntarios que van más allá de la ley: es RSC.'),
    Q('Una fábrica contamina el río del pueblo. ¿Qué grupos de interés salen afectados aunque no compren nada?',
      ['Solo los clientes', 'Ninguno: no tienen relación con la empresa', 'Solo los dueños', 'Los vecinos y el medio ambiente'], 3,
      'Los grupos de interés son todos a los que afecta la empresa, también quienes no son clientes.')
  ],
  a04: [
    Q('El banco central sube los tipos de interés y los créditos de las empresas se encarecen. ¿Qué parte del entorno general es?',
      ['Económico', 'Político-legal', 'Sociocultural', 'Tecnológico'], 0,
      'Tipos de interés, precios y paro son entorno económico.'),
    Q('Abre un supermercado grande justo al lado de una tienda de barrio. ¿Qué tipo de entorno es y por qué?',
      ['General, porque es político', 'Específico, porque es un proveedor', 'General, porque afecta a todas las empresas', 'Específico, porque es un competidor'], 3,
      'Un competidor afecta a las empresas de su sector: entorno específico.')
  ],
  a05: [
    Q('Tu grupo debe entregar un trabajo el viernes. El lunes decidís quién hace cada parte y con qué materiales. ¿Qué función de la dirección es?',
      ['Controlar', 'Organizar', 'Planificar', 'Dirigir'], 1,
      'Repartir tareas y medios es organizar. Planificar sería fijar el objetivo y el plan.'),
    Q('Una jefa ve que no llegan al objetivo del mes y no cambia nada: "ya se arreglará". ¿Qué parte del ciclo falla?',
      ['Corregir: controlar solo sirve si luego se actúa', 'Planificar el objetivo', 'Contratar a más gente', 'Nada: lo importante era comparar'], 0,
      'Controlar es comparar y corregir. Si no se corrige, el control no sirve.')
  ],
  a06: [
    Q('Una empresa de 8 personas donde todas informan directamente al dueño. ¿Qué organigrama tiene más sentido?',
      ['Matricial con cinco áreas', 'Lineal sencillo', 'Funcional con varios jefes por persona', 'Staff con tres asesores'], 1,
      'Con tan poca gente basta un lineal: cada uno tiene un jefe y todo está claro.'),
    Q('En un equipo matricial, una diseñadora recibe órdenes contradictorias de su jefa de departamento y del jefe del proyecto. ¿Qué inconveniente típico es este?',
      ['Que nadie sabe cuál es el proyecto', 'Que es demasiado lento por tener un solo jefe', 'Que no hay jefes', 'Conflictos por depender de dos jefes a la vez'], 3,
      'Es el riesgo de la estructura matricial: dos jefes pueden pedir cosas distintas.')
  ],
  a07: [
    Q('Una tienda vende bien, pero siempre se queda sin producto y los pedidos al proveedor llegan tarde. ¿Qué área hay que mejorar?',
      ['Recursos humanos', 'Aprovisionamiento', 'Marketing', 'Financiera'], 1,
      'Comprar a tiempo y controlar el almacén es aprovisionamiento.'),
    Q('Una empresa lanza un producto sin preguntar nunca a los clientes qué quieren ni cuánto pagarían. ¿Qué área ha fallado?',
      ['Producción', 'Aprovisionamiento', 'Comercial o marketing', 'Financiera'], 2,
      'Estudiar al cliente, fijar precio y promocionar es trabajo del área comercial.')
  ],
  a08: [
    Q('Un puesto de bocadillos paga 90 € al mes de alquiler. Vende cada bocadillo a 4 € y los ingredientes cuestan 1 €. ¿Cuántos debe vender al mes para no perder?',
      ['90', '23', '30', '18'], 2,
      'Cada bocadillo deja 4 − 1 = 3 €. Punto de equilibrio: 90 ÷ 3 = 30.'),
    Q('Ese mismo puesto vende 50 bocadillos en un mes. ¿Cuál es su beneficio?',
      ['60 €', '110 €', '150 €', '200 €'], 0,
      '50 × 3 € = 150 € de margen. Menos 90 € de alquiler: 60 € de beneficio.')
  ],
  a09: [
    Q('Una pastelería guarda nata que caduca en 3 días. ¿Por qué tener un stock enorme de nata sería mala idea?',
      ['Porque sube la rotación', 'Porque nunca cabe en la nevera', 'Porque exige más stock de seguridad', 'Porque parte se estropearía y el dinero quedaría parado'], 3,
      'Guardar stock cuesta: se pierde producto y el dinero invertido no vuelve.'),
    Q('Una tienda vende 5 unidades al día y su proveedor tarda 4 días en entregar. ¿A partir de qué nivel de stock tiene que pedir, como mínimo, para no quedarse sin nada?',
      ['5 unidades', '20 unidades', '4 unidades', '9 unidades'], 1,
      'Durante la espera venderá 5 × 4 = 20 unidades. Ese es el punto de pedido mínimo; el stock de seguridad se suma encima.')
  ],
  a10: [
    Q('Una empresa necesita a alguien con un perfil muy concreto que nadie de la plantilla tiene. ¿Qué reclutamiento le conviene?',
      ['Externo: buscar fuera con anuncios o redes profesionales', 'Interno: ascender a alguien', 'Ninguno: no hace falta buscar', 'Solo pruebas, sin entrevistas'], 0,
      'Si el perfil no existe dentro, hay que buscar fuera: reclutamiento externo.'),
    Q('A una empleada le dan un proyecto propio y su jefe reconoce su trabajo delante del equipo. Según Herzberg, ¿qué tipo de factor es?',
      ['Higiénico: evita el descontento', 'Un factor salarial', 'Motivador: aumenta la motivación de verdad', 'No es ninguno'], 2,
      'Responsabilidad y reconocimiento son factores motivadores, no solo higiénicos.')
  ],
  a11: [
    Q('Una tienda tiene poco dinero para invertir y, además, una nueva ley prohíbe sus envases actuales. ¿Cómo se clasifican estas dos cosas en el DAFO?',
      ['Fortaleza y oportunidad', 'Debilidad y amenaza', 'Amenaza y debilidad', 'Debilidad y oportunidad'], 1,
      'Poco dinero propio es una debilidad (interna). La ley viene de fuera y la perjudica: amenaza.'),
    Q('Una marca de zapatillas compra enormes cantidades y puede vender más barato que nadie. ¿Qué estrategia de Porter sigue?',
      ['Enfoque en un nicho', 'Diferenciación', 'Ninguna', 'Liderazgo en costes'], 3,
      'Competir siendo la más barata gracias a sus costes bajos es liderazgo en costes.')
  ],
  a12: [
    Q('Dos empresas medianas deciden unirse y formar una sola, desapareciendo las dos anteriores. ¿Qué es?',
      ['Una fusión', 'Una adquisición', 'Una franquicia', 'Crecimiento interno'], 0,
      'Cuando dos empresas se unen en una nueva es una fusión. En la adquisición una compra a la otra.'),
    Q('Una cadena abre una filial propia en Portugal en vez de exportar desde España. ¿Qué ventaja y qué riesgo tiene?',
      ['Menos control y menos inversión', 'Ningún riesgo, es la misma empresa', 'Más control, pero más inversión y más riesgo', 'Solo paga impuestos en España'], 2,
      'Tener filial propia da control sobre el negocio local, pero exige invertir más y asumir más riesgo.')
  ],
  n01: [
    Q('Una enfermedad destruye la mielina de los axones de una persona. ¿Qué efecto esperarías en la transmisión de señales?',
      ['Irían más rápidas', 'No cambiarían', 'Irían más lentas o se interrumpirían', 'Solo fallarían las dendritas'], 2,
      'La mielina acelera la señal (conducción saltatoria). Sin ella, la transmisión se enlentece o falla.'),
    Q('Un estímulo muy débil no llega a activar una neurona. Según el principio de todo o nada, ¿qué ocurre?',
      ['No se dispara ningún potencial de acción', 'Se dispara un potencial más pequeño', 'Se dispara a mitad de velocidad', 'Se dispara pasados unos segundos'], 0,
      'El potencial de acción se dispara entero o no se dispara; no hay disparos a medias.')
  ],
  n02: [
    Q('En la esclerosis múltiple el sistema inmunitario ataca la mielina del cerebro y de la médula. ¿Qué células fabrican esa mielina en el sistema nervioso central?',
      ['Astrocitos', 'Oligodendrocitos', 'Microglía', 'Células de Schwann'], 1,
      'Los oligodendrocitos hacen la mielina en el SNC. Las células de Schwann lo hacen en el periférico.'),
    Q('Tras una infección en el cerebro, ¿qué células de la glía acuden a limpiar restos y a defender?',
      ['Astrocitos', 'Oligodendrocitos', 'Células de Schwann', 'Microglía'], 3,
      'La microglía es la defensa del cerebro: limpia restos y responde a infecciones.')
  ],
  n03: [
    Q('Un fármaco calmante potencia el efecto del GABA. ¿Qué esperas que pase con la actividad neuronal?',
      ['Aumenta mucho', 'Se destruye la mielina', 'No cambia', 'Disminuye: hay más inhibición y más calma'], 3,
      'El GABA es el principal inhibidor: más GABA, menos actividad.'),
    Q('En el párkinson mueren neuronas que producen dopamina. ¿Qué función se ve afectada de forma muy visible?',
      ['La visión', 'El movimiento', 'Solo la digestión', 'El oído'], 1,
      'La dopamina participa en la motivación, la recompensa y el movimiento. Su pérdida provoca temblor y lentitud al moverse.')
  ],
  n04: [
    Q('Corres para no perder el autobús y notas el corazón acelerado. ¿Qué parte del sistema nervioso autónomo se activa?',
      ['El simpático', 'El parasimpático', 'El somático', 'Ninguna'], 0,
      'El simpático es el de "lucha o huida": sube el pulso. El somático no es autónomo.'),
    Q('Decides mover la mano para coger el móvil. ¿Qué parte del sistema nervioso periférico lo hace posible?',
      ['El autónomo', 'El simpático', 'El somático', 'El parasimpático'], 2,
      'El somático controla los movimientos voluntarios y las sensaciones.')
  ],
  n05: [
    Q('Tras un golpe en la parte baja de atrás de la cabeza, una persona piensa con claridad pero pierde el equilibrio y la coordinación. ¿Qué zona se ha dañado más probablemente?',
      ['Tronco encefálico', 'Cuerpo calloso', 'Corteza prefrontal', 'Cerebelo'], 3,
      'El cerebelo está detrás y abajo, y se ocupa del equilibrio y la coordinación.'),
    Q('Un ictus daña el hemisferio izquierdo. ¿En qué lado del cuerpo se notará sobre todo?',
      ['En el izquierdo', 'En el derecho', 'En los dos por igual', 'En ninguno'], 1,
      'Cada hemisferio controla sobre todo el lado contrario del cuerpo.')
  ],
  n06: [
    Q('Tras un golpe en la nuca, alguien deja de ver bien aunque sus ojos están sanos. ¿Qué lóbulo ha sido afectado?',
      ['Frontal', 'Temporal', 'Occipital', 'Parietal'], 2,
      'La visión se procesa en el lóbulo occipital, en la parte de atrás.'),
    Q('Una persona entiende bien lo que le dicen, pero le cuesta muchísimo hablar con fluidez. ¿Qué zona es la principal sospechosa?',
      ['Área de Broca, en el lóbulo frontal', 'Área de Wernicke, en el lóbulo temporal', 'Lóbulo occipital', 'Cerebelo'], 0,
      'El área de Broca produce el lenguaje. Wernicke se ocupa de comprenderlo.')
  ],
  n07: [
    Q('Estás en un examen, te apetece mirar el móvil y te frenas. ¿Qué función ejecutiva usas?',
      ['Memoria de trabajo', 'Control inhibitorio', 'Flexibilidad', 'Reflejo visual'], 1,
      'Frenar un impulso es control inhibitorio.'),
    Q('¿Por qué a los 16 años suele costar más frenar un impulso que a los 30?',
      ['Porque aún no existe la amígdala', 'Porque todavía no hay hipocampo', 'Porque falta mielina en el cerebelo', 'Porque la corteza prefrontal sigue madurando hasta pasados los 20'], 3,
      'La prefrontal es de las últimas zonas en madurar y ayuda a frenar impulsos.')
  ],
  n08: [
    Q('Oyes un ruido fuerte de noche y el corazón se te dispara antes de pensar nada. ¿Qué estructura ha dado la alarma?',
      ['La amígdala', 'El hipocampo', 'El tálamo', 'El hipotálamo'], 0,
      'La amígdala detecta peligros y genera miedo antes de que lo pienses.'),
    Q('Tras una lesión, alguien recuerda su infancia pero no consigue formar recuerdos nuevos. ¿Qué estructura es la más probable afectada?',
      ['La amígdala', 'El hipotálamo', 'El hipocampo', 'El tálamo'], 2,
      'El hipocampo forma los recuerdos nuevos.')
  ]
});
