// Para analizar lo que escribes al reformular (sin necesidad de internet ni de clave).
// terms: nombres correctos de la lección (se subrayan).
// bad: [patrón, corrección, grupo a rodear]: errores típicos. Los patrones van SIN tildes y en minúsculas.
// good: [patrón]: frases bien dichas (se subrayan en verde).
import { ecoTerms } from './eco.js';
import { neuro2Terms } from './neuro2.js';
import { neuro3Terms } from './neuro3.js';
import { legalTerms } from './legal.js';
import { ade4Terms } from './ade4.js';
import { ade5Terms } from './ade5.js';
export const terms = Object.assign({}, ecoTerms, legalTerms, ade4Terms, ade5Terms, neuro2Terms, neuro3Terms, {
  a01: {
    terms: ['empresa', 'factores productivos', 'trabajo', 'capital', 'recursos naturales', 'sector primario', 'sector secundario', 'sector terciario', 'primario', 'secundario', 'terciario', 'microempresa', 'pequena', 'mediana', 'grande', 'privada', 'publica', 'mixta', 'multinacional', 'bienes', 'servicios'],
    bad: [
      ['\\b(capital)\\b[^.]{0,25}\\b(personas|empleados|trabajadores)\\b', 'El capital es el dinero y los medios (máquinas, ordenadores). Las personas son el trabajo.'],
      ['\\b(trabajo)\\b[^.]{0,25}\\b(dinero|maquinas|ordenadores)\\b', 'El trabajo son las personas. El dinero y las máquinas son capital.'],
      ['\\b(terciari\\w+)\\b[^.]{0,30}\\b(fabric\\w+|agricultura|pesca)\\b', 'Fábricas son secundario y agricultura o pesca, primario. El terciario son los servicios.'],
      ['\\b(primari\\w+)\\b[^.]{0,30}\\b(servicios|tiendas)\\b', 'El primario saca recursos (agricultura, pesca). Servicios y tiendas son terciario.']
    ],
    good: ['\\bterciari\\w+[^.]{0,30}(servicio|tienda)', 'empresa[^.]{0,40}(produc|vend)', '\\bmicroempresa[^.]{0,30}(menos de 10|10)']
  },
  a02: {
    terms: ['autonomo', 'empresario individual', 'responsabilidad limitada', 'responsabilidad ilimitada', 'sociedad limitada', 'sociedad anonima', 'sl', 'sa', 'capital minimo', 'acciones', 'irpf', 'impuesto de sociedades'],
    bad: [
      ['\\b(autonom\\w+)\\b[^.]{0,40}\\bresponsabilidad limitada\\b', 'El autónomo tiene responsabilidad ILIMITADA: responde con su dinero personal.'],
      ['\\b(sl|sociedad limitada)\\b[^.]{0,40}\\bresponsabilidad ilimitada\\b', 'La SL tiene responsabilidad LIMITADA al capital aportado.'],
      ['\\b(sa|sociedad anonima)\\b[^.]{0,30}\\b(1 ?euros?|sin capital)', 'La SA necesita 60.000 € de capital mínimo.'],
      ['\\bautonom\\w+\\b[^.]{0,40}(impuesto de sociedades)', 'El autónomo paga IRPF. El Impuesto de Sociedades es de las sociedades.']
    ],
    good: ['responsabilidad ilimitada', '\\b(sl|sociedad limitada)\\b[^.]{0,40}(responsabilidad limitada|capital aportado)', '\\b(sa|sociedad anonima)\\b[^.]{0,40}(acciones|60\\.?000)']
  },
  a03: {
    terms: ['beneficio', 'supervivencia', 'crecimiento', 'cuota de mercado', 'grupos de interes', 'responsabilidad social', 'rsc', 'clientes', 'trabajadores', 'proveedores', 'voluntaria', 'greenwashing', 'medio ambiente'],
    bad: [
      ['(cuota de mercado)[^.]{0,30}\\b(beneficio|dinero que gana)\\b', 'La cuota de mercado es la parte de las ventas del sector que es tuya, no el beneficio.'],
      ['\\b(rsc|responsabilidad social)\\b[^.]{0,40}\\b(obligatori\\w+|por ley|la ley exige)', 'La RSC es voluntaria: va más allá de lo que obliga la ley.']
    ],
    good: ['(rsc|responsabilidad social)[^.]{0,40}(voluntari|mas alla)', 'grupos? de interes[^.]{0,40}(afecta|clientes|vecinos|trabajadores)']
  },
  a04: {
    terms: ['entorno', 'pest', 'politico', 'economico', 'sociocultural', 'tecnologico', 'entorno general', 'entorno especifico', 'clientes', 'proveedores', 'competidores', 'intermediarios'],
    bad: [
      ['(entorno especifico)[^.]{0,30}\\b(pest|politic\\w+|inflacion)\\b', 'El PEST es el entorno GENERAL. El específico son clientes, proveedores, competidores e intermediarios.'],
      ['\\b(competidor\\w*)\\b[^.]{0,30}entorno general', 'Los competidores son entorno específico.']
    ],
    good: ['pest[^.]{0,40}(politic|economic|social|tecnolog)', 'entorno general[^.]{0,40}(todas|pest)']
  },
  a05: {
    terms: ['planificar', 'organizar', 'dirigir', 'controlar', 'alta direccion', 'direccion intermedia', 'nivel operativo', 'objetivos', 'estrategia'],
    bad: [
      ['\\b(planific\\w+)\\b[^.]{0,30}\\b(comparar|corregir)\\b', 'Comparar y corregir es controlar. Planificar es decidir objetivos y cómo llegar.'],
      ['\\b(organiz\\w+)\\b[^.]{0,30}\\b(motivar|liderar)\\b', 'Motivar y liderar es dirigir. Organizar es repartir tareas y medios.'],
      ['\\b(dirig\\w+)\\b[^.]{0,30}\\b(repartir tareas)\\b', 'Repartir tareas y medios es organizar. Dirigir es motivar y liderar.']
    ],
    good: ['controlar[^.]{0,40}(compar|correg)', 'planific\\w+[^.]{0,40}objetivo', 'organiz\\w+[^.]{0,40}(repart|tareas|medios)']
  },
  a06: {
    terms: ['organigrama', 'lineal', 'jerarquico', 'funcional', 'staff', 'matricial', 'jefe', 'areas', 'proyecto'],
    bad: [
      ['\\b(lineal|jerarquico)\\b[^.]{0,40}\\b(varios jefes|dos jefes)\\b', 'En el lineal cada persona tiene un solo jefe.'],
      ['\\b(staff)\\b[^.]{0,40}\\b(mandan|manda|da ordenes)\\b', 'El staff asesora pero no manda.']
    ],
    good: ['matricial[^.]{0,40}(proyecto|equipo)', 'staff[^.]{0,40}(asesor|aconsej)', 'lineal[^.]{0,40}(un solo jefe|claro)']
  },
  a07: {
    terms: ['aprovisionamiento', 'produccion', 'comercial', 'marketing', 'financiera', 'recursos humanos', 'administracion', 'almacen', 'areas'],
    bad: [
      ['\\b(aprovisionamiento)\\b[^.]{0,30}\\b(vende|vender|precio|promocion)\\b', 'Aprovisionamiento compra materiales y controla el almacén. Vender es del área comercial.'],
      ['\\b(financiera)\\b[^.]{0,30}\\b(contrat\\w+|selecc\\w+)', 'Contratar y formar a las personas es recursos humanos.'],
      ['\\b(marketing|comercial)\\b[^.]{0,30}\\b(fabric\\w+|producir)\\b', 'Fabricar es producción.']
    ],
    good: ['areas?[^.]{0,40}(distintos|conectad|depend)', 'recursos humanos[^.]{0,40}(personas|contrat|forma)']
  },
  a08: {
    terms: ['coste fijo', 'costes fijos', 'coste variable', 'costes variables', 'punto de equilibrio', 'margen', 'beneficio', 'ingresos', 'precio'],
    bad: [
      ['(costes? fijos?)[^.]{0,30}\\b(suben|aumentan|cada unidad|cada venta)\\b', 'El coste fijo no cambia con lo que vendes. El variable sube con cada unidad.'],
      ['(costes? variables?)[^.]{0,30}\\b(no cambian?|igual)\\b', 'El coste variable sube con cada unidad que vendes.'],
      ['(punto de equilibrio)[^.]{0,40}\\b(gan\\w+ mucho|maximo)', 'En el punto de equilibrio no ganas ni pierdes.']
    ],
    good: ['equilibrio[^.]{0,40}(ni gan|no gan|no pierd|cubr)', 'costes? fijos?[^.]{0,40}(no cambian?|aunque|igual)', 'margen[^.]{0,30}(precio)']
  },
  a09: {
    terms: ['inventario', 'stock', 'stock de seguridad', 'punto de pedido', 'rotacion'],
    bad: [
      ['(stock de seguridad)[^.]{0,40}\\b(volver a pedir|nivel al que)', 'El punto de pedido es el nivel al que se vuelve a pedir. El stock de seguridad es el colchón.'],
      ['(mucho stock)[^.]{0,40}\\b(gratis|no cuesta)\\b', 'Guardar stock cuesta dinero, espacio y riesgo.']
    ],
    good: ['rotacion[^.]{0,40}(veces|se vende|renueva)', 'punto de pedido[^.]{0,40}(pedir|nivel)', 'stock de seguridad[^.]{0,40}(colchon|imprevisto|por si)']
  },
  a10: {
    terms: ['reclutamiento', 'seleccion', 'contrato indefinido', 'indefinido', 'temporal', 'fijo-discontinuo', 'formativo', 'herzberg', 'motivacion', 'interno', 'externo'],
    bad: [
      ['\\b(fijo.discontinuo)\\b[^.]{0,40}\\b(todo el ano|siempre)\\b', 'El fijo-discontinuo es para trabajos de temporada.'],
      ['\\b(sueldo|salario)\\b[^.]{0,30}\\b(motiva (de verdad|mas)|lo que mas motiva)', 'Según Herzberg, el sueldo evita el descontento. Motiva aprender, la responsabilidad y el reconocimiento.']
    ],
    good: ['herzberg[^.]{0,60}(responsabilidad|reconocimiento|aprend)', 'reclutamiento (interno|externo)']
  },
  a11: {
    terms: ['dafo', 'debilidades', 'amenazas', 'fortalezas', 'oportunidades', 'interno', 'externo', 'liderazgo en costes', 'diferenciacion', 'enfoque', 'porter'],
    bad: [
      ['\\b(debilidad\\w*)\\b[^.]{0,30}\\b(entorno|fuera|externa)\\b', 'Las debilidades son internas (dependen de ti). Lo de fuera son amenazas.'],
      ['\\b(amenaza\\w*)\\b[^.]{0,30}\\b(interna|dentro de la empresa)\\b', 'Las amenazas vienen de fuera (entorno). Lo interno son debilidades.'],
      ['\\b(fortaleza\\w*)\\b[^.]{0,30}\\b(externa|del entorno)\\b', 'Las fortalezas son internas. Lo bueno de fuera son oportunidades.']
    ],
    good: ['(debilidades|fortalezas)[^.]{0,40}(intern|dependen de ti|dentro)', '(amenazas|oportunidades)[^.]{0,40}(extern|entorno|fuera)']
  },
  a12: {
    terms: ['crecimiento interno', 'crecimiento externo', 'fusion', 'adquisicion', 'cooperacion', 'exportar', 'franquicia', 'licencia', 'joint venture', 'filial', 'multinacional'],
    bad: [
      ['\\b(fusion)\\b[^.]{0,30}\\b(compra|compran)\\b', 'En una fusión dos empresas se unen. Si una compra a otra, es adquisición.'],
      ['\\b(adquisicion)\\b[^.]{0,30}\\b(se unen|unen)\\b', 'En la adquisición una empresa compra a otra. Si se unen, es fusión.']
    ],
    good: ['fusion[^.]{0,40}(unen|une|una sola)', 'adquisicion[^.]{0,40}compra', 'exportar[^.]{0,40}(vender|fuera|otros paises)']
  },
  n01: {
    terms: ['neurona', 'soma', 'dendritas', 'axon', 'mielina', 'nodulos de ranvier', 'sinapsis', 'potencial de accion', 'todo o nada', 'conduccion saltatoria', 'nucleo'],
    bad: [
      ['\\b(axon)\\b[^.]{0,30}\\b(recib\\w+)\\b', 'El axón ENVÍA la señal. Las que reciben son las dendritas.'],
      ['\\b(dendritas?)\\b[^.]{0,30}\\b(envian|envia|conducen|conduce|lejos)\\b', 'Las dendritas reciben. El axón conduce y envía.'],
      ['\\b(mielina)\\b[^.]{0,40}\\b(frena|enlentece|ralentiza|mas lent\\w+)', 'La mielina ACELERA la señal.'],
      ['(potencial de accion)[^.]{0,40}\\b(a medias|debil|gradual)', 'Es todo o nada: se dispara entero o no se dispara.']
    ],
    good: ['dendritas?[^.]{0,30}recib', 'axon[^.]{0,30}(envia|conduce|lleva)', 'mielina[^.]{0,40}(acelera|rapid|aisla)']
  },
  n02: {
    terms: ['glia', 'astrocitos', 'oligodendrocitos', 'microglia', 'celulas de schwann', 'mielina', 'barrera hematoencefalica'],
    bad: [
      ['\\b(astrocitos?)\\b[^.]{0,30}\\b(mielina|defensa|infecciones)\\b', 'Los astrocitos dan soporte y nutrientes. La mielina la hacen los oligodendrocitos y la defensa es la microglía.'],
      ['\\b(microglia)\\b[^.]{0,30}\\b(mielina|nutrientes)\\b', 'La microglía es la defensa: limpia restos y responde a infecciones.'],
      ['\\b(schwann)\\b[^.]{0,30}\\b(sistema nervioso central|cerebro)\\b', 'Las células de Schwann hacen mielina en el sistema nervioso periférico.'],
      ['\\b(oligodendrocitos?)\\b[^.]{0,30}\\b(defiende|defensa|limpia)', 'Los oligodendrocitos fabrican la mielina del sistema nervioso central.']
    ],
    good: ['oligodendrocitos?[^.]{0,40}mielina', 'microglia[^.]{0,40}(defensa|limpia|infeccion)', 'astrocitos?[^.]{0,40}(nutrientes|soporte|barrera)']
  },
  n03: {
    terms: ['neurotransmisor', 'neurotransmisores', 'sinapsis quimica', 'hendidura sinaptica', 'vesiculas', 'receptores', 'glutamato', 'gaba', 'dopamina', 'serotonina', 'acetilcolina', 'excitador', 'inhibidor'],
    bad: [
      ['\\b(gaba)\\b[^.]{0,30}\\b(excita\\w*|activa\\w*)', 'El GABA es el principal INHIBIDOR: frena y calma.'],
      ['\\b(glutamato)\\b[^.]{0,30}\\b(inhibe|inhibidor|calma|frena)', 'El glutamato es el principal EXCITADOR.'],
      ['\\b(dopamina)\\b[^.]{0,30}\\b(sueno|animo)\\b', 'La dopamina es motivación, recompensa y movimiento. Ánimo y sueño es la serotonina.'],
      ['\\b(serotonina)\\b[^.]{0,30}\\b(recompensa|motivacion|musculos)\\b', 'La serotonina es ánimo, sueño y apetito.']
    ],
    good: ['gaba[^.]{0,30}(inhib|frena|calma)', 'glutamato[^.]{0,30}(excit|activa|aprend)', 'dopamina[^.]{0,40}(motivacion|recompensa|movimiento)', 'serotonina[^.]{0,40}(animo|sueno|apetito)', 'acetilcolina[^.]{0,40}(musculo|atencion|memoria)']
  },
  n04: {
    terms: ['sistema nervioso central', 'snc', 'sistema nervioso periferico', 'snp', 'encefalo', 'medula espinal', 'somatico', 'autonomo', 'simpatico', 'parasimpatico', 'nervios'],
    bad: [
      ['\\b(simpatico)\\b[^.]{0,30}\\b(calma|descanso|digestion)\\b', 'El simpático activa ("lucha o huida"). El parasimpático calma.'],
      ['\\b(parasimpatico)\\b[^.]{0,30}\\b(lucha|huida|acelera|pulso)\\b', 'El parasimpático calma ("descanso y digestión"). El simpático activa.'],
      ['\\b(somatico)\\b[^.]{0,30}\\b(automatic\\w+|latido|digestion)\\b', 'El somático es voluntario. Lo automático es el autónomo.'],
      ['(medula espinal)[^.]{0,30}\\bperiferic\\w+', 'La médula espinal es sistema nervioso CENTRAL.']
    ],
    good: ['simpatico[^.]{0,40}(activa|lucha|huida|pulso)', 'parasimpatico[^.]{0,40}(calma|descanso|digestion)', '(snc|sistema nervioso central)[^.]{0,40}(encefalo|medula)']
  },
  n05: {
    terms: ['cerebro', 'hemisferios', 'cuerpo calloso', 'corteza cerebral', 'cerebelo', 'tronco encefalico', 'bulbo raquideo', 'protuberancia', 'mesencefalo', 'encefalo'],
    bad: [
      ['\\b(cerebelo)\\b[^.]{0,30}\\b(respiracion|pensar|razon\\w+)\\b', 'El cerebelo se ocupa del equilibrio y la coordinación. Respirar es del tronco (bulbo raquídeo).'],
      ['\\b(bulbo raquideo)\\b[^.]{0,30}\\b(equilibrio|coordinacion)\\b', 'El bulbo raquídeo controla la respiración y el ritmo cardíaco. El equilibrio es del cerebelo.'],
      ['(hemisferio izquierdo)[^.]{0,30}\\blado izquierdo\\b', 'Cada hemisferio controla sobre todo el lado CONTRARIO.'],
      ['(cuerpo calloso)[^.]{0,30}\\b(separa|equilibrio)\\b', 'El cuerpo calloso UNE los dos hemisferios.']
    ],
    good: ['cerebelo[^.]{0,40}(equilibrio|coordinacion)', 'bulbo raquideo[^.]{0,40}(respiracion|cardiaco|corazon)', 'cuerpo calloso[^.]{0,30}(une|union|conecta)']
  },
  n06: {
    terms: ['lobulo frontal', 'lobulo parietal', 'lobulo temporal', 'lobulo occipital', 'frontal', 'parietal', 'temporal', 'occipital', 'area de broca', 'area de wernicke', 'broca', 'wernicke', 'corteza'],
    bad: [
      ['\\b(occipital)\\b[^.]{0,30}\\b(oir|audicion|memoria|movimiento)\\b', 'El lóbulo occipital procesa la visión.'],
      ['\\b(temporal)\\b[^.]{0,30}\\b(vision|ver)\\b', 'El temporal es audición, memoria y comprensión del lenguaje. La visión es occipital.'],
      ['\\b(parietal)\\b[^.]{0,30}\\b(vision|audicion|decisiones)\\b', 'El parietal es tacto, temperatura, dolor y posición del cuerpo.'],
      ['\\b(broca)\\b[^.]{0,40}\\b(comprend\\w+|entender)', 'Broca PRODUCE el lenguaje. Wernicke es quien lo comprende.'],
      ['\\b(wernicke)\\b[^.]{0,40}\\b(producir|produccion|hablar)', 'Wernicke COMPRENDE el lenguaje. Broca es quien lo produce.']
    ],
    good: ['occipital[^.]{0,30}vision', 'parietal[^.]{0,40}(tacto|dolor|temperatura)', 'temporal[^.]{0,40}(audicion|memoria)', 'frontal[^.]{0,40}(movimiento|decisiones|planific)']
  },
  n07: {
    terms: ['corteza prefrontal', 'prefrontal', 'funciones ejecutivas', 'memoria de trabajo', 'planificacion', 'flexibilidad', 'control inhibitorio', 'sistema limbico', 'impulsos'],
    bad: [
      ['\\b(prefrontal)\\b[^.]{0,40}\\b(madura\\w* (primero|pronto)|antes de los 10)', 'La prefrontal es de las últimas zonas en madurar: hasta pasados los 20 años.'],
      ['(control inhibitorio)[^.]{0,30}\\b(recordar|memoria)\\b', 'El control inhibitorio es frenar impulsos. Mantener datos en mente es memoria de trabajo.'],
      ['(memoria de trabajo)[^.]{0,30}\\b(frenar|impulsos)\\b', 'Frenar impulsos es control inhibitorio. La memoria de trabajo mantiene datos en mente.']
    ],
    good: ['prefrontal[^.]{0,50}(ejecutiv|planific|decidir|frenar)', 'madur\\w+[^.]{0,40}(20|veinte)']
  },
  n08: {
    terms: ['sistema limbico', 'amigdala', 'hipocampo', 'talamo', 'hipotalamo', 'hipofisis', 'emociones', 'miedo', 'memoria'],
    bad: [
      ['\\b(amigdala)\\b[^.]{0,30}\\b(recuerdos|hambre|sed)\\b', 'La amígdala detecta peligros y genera miedo. Los recuerdos nuevos los forma el hipocampo.'],
      ['\\b(hipocampo)\\b[^.]{0,30}\\b(miedo|alarma|hambre)\\b', 'El hipocampo forma recuerdos y orienta. La alarma de miedo es de la amígdala.'],
      ['\\b(talamo)\\b[^.]{0,30}\\b(hambre|sed|temperatura)\\b', 'El tálamo reparte la información de los sentidos. Hambre, sed y temperatura es el hipotálamo.'],
      ['\\b(hipotalamo)\\b[^.]{0,30}\\b(sentidos|relevo)\\b', 'El hipotálamo regula hambre, sed, temperatura y hormonas. Los sentidos pasan por el tálamo.']
    ],
    good: ['amigdala[^.]{0,40}(peligro|miedo|alarma)', 'hipocampo[^.]{0,40}(recuerdo|memoria|orienta)', 'hipotalamo[^.]{0,40}(hambre|sed|temperatura|hormonas)', 'talamo[^.]{0,40}(sentidos|relevo|reparte)']
  }
});
