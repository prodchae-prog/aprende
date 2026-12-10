// ESTUDIO 1 · ADE Y NEGOCIOS
// Cada lección: idea clave, puntos, ejemplos (día a día de estudiante y según tu experiencia),
// animación, test de 5 preguntas e ideas clave para la reformulación.
// {plat} se cambia por la plataforma que marcaste (Shopify, Etsy, Vinted...).

const Q = (q, o, a, why) => ({ q, o, a, why });
const K = (label, any) => ({ label, any });

import { autonomo, micro, macro } from './eco.js';
import { legal } from './legal.js';
import { conta, fin } from './ade4.js';
import { inv, mkt } from './ade5.js';
import { adeSims } from './adesims.js';
import { lessons as vozLessons } from './voz.js';

export const modules = [
  { num: '1', name: 'Economía de la empresa' },
  { num: '2', name: 'Microeconomía' },
  { num: '3', name: 'Macroeconomía' },
  { num: '4', name: 'Contabilidad' },
  { num: '5', name: 'Legal y fiscal' },
  { num: '6', name: 'Finanzas de la empresa' },
  { num: '7', name: 'Mercados e inversión' },
  { num: '8', name: 'Marketing' },
  { num: '9', name: 'Voz y frases' }
];

const base = [
  {
    id: 'a01', mod: '1', star: true, mins: 6,
    title: 'Qué es una empresa y sus tipos',
    idea: 'Una empresa junta personas, dinero y medios para producir bienes o servicios y venderlos, normalmente para ganar dinero.',
    points: [
      'Usa factores productivos: trabajo (personas), capital (dinero, máquinas, ordenadores) y recursos naturales.',
      'Por sector: primario (saca recursos: agricultura, pesca), secundario (transforma: fábricas) y terciario (servicios: tiendas, apps, peluquerías).',
      'Por tamaño (criterio europeo): micro, menos de 10 trabajadores; pequeña, menos de 50; mediana, menos de 250; grande, 250 o más.',
      'Por propiedad: privada (de particulares), pública (del Estado) o mixta.',
      'Por ámbito: local, regional, nacional o multinacional.'
    ],
    ex: {
      est: 'Piensa en la cafetería donde quedas con amigas: trabajan personas (camareros), hay capital (la cafetera, el local) y vende un servicio. Es terciaria y, si tiene 4 empleados, es una microempresa.',
      online: 'Tu tienda en {plat} ya era una empresa en pequeño: tú eras el trabajo, el móvil y las prendas eran el capital, y vendías a clientes. Terciaria (comercio) y micro.',
      freelance: 'Si editas vídeos para alguien, eres una empresa de una persona: tu trabajo, tu ordenador y tus programas producen un servicio que cobras.'
    },
    anim: { type: 'factors', labels: ['Trabajo', 'Capital', 'Recursos', 'Producto o servicio'] },
    quiz: [
      Q("Tu prima vende pasteles caseros por Instagram: compra ingredientes, usa su horno y cobra a sus clientes. ¿Es una empresa?", ["Sí: organiza trabajo y medios para producir y vender", "No, porque no tiene local", "No, porque no tiene empleados", "Solo si factura más de 10.000 €"], 0, "Lo que define a una empresa es organizar factores para producir y vender, no el local ni el tamaño."),
      Q("Una empresa cultiva naranjas, hace zumo embotellado y lo vende en su web. ¿En qué sector está?", ["Solo en el primario", "Solo en el secundario", "En varios sectores a la vez", "Solo en el terciario"], 2, "Cultivar es primario, embotellar es secundario y vender es terciario. Una empresa puede abarcar varios."),
      Q("Una app tiene 8 empleados y factura 300.000 € al año. Por número de trabajadores, ¿qué tamaño tiene?", ["Pequeña", "Microempresa", "Mediana", "Grande, porque es una app"], 1, "Menos de 10 trabajadores: microempresa. Que sea digital no cambia el tamaño."),
      Q("En una peluquería, ¿qué es el capital?", ["Las peluqueras", "Los clientes", "Los secadores, las sillas y el dinero invertido", "Los cortes de pelo"], 2, "El capital son los medios materiales y el dinero. Las peluqueras son el trabajo."),
      Q("Una red de trenes del Estado y una cadena de gimnasios de particulares se diferencian sobre todo por…", ["El sector", "La propiedad", "El tamaño", "El ámbito"], 1, "Una es pública (del Estado) y otra privada (de particulares).")
    ],
    keys: [
      K('que produce o vende bienes o servicios', ['produc', 'vend', 'bien', 'servicio']),
      K('qué usa para hacerlo (personas, dinero o medios)', ['trabaj', 'persona', 'capital', 'dinero', 'medio', 'recurso']),
      K('algún tipo de empresa (sector, tamaño o propiedad)', ['sector', 'primari', 'secundari', 'terciari', 'tamano', 'pequena', 'micro', 'public', 'privad'])
    ]
  },
  {
    id: 'a02', mod: '1', star: true, mins: 7,
    title: 'Formas jurídicas: autónomo, SL y SA',
    idea: 'La forma jurídica es el "tipo legal" de la empresa. Lo más importante: si las cosas van mal, ¿pagas con tu dinero personal o solo con lo que pusiste en la empresa?',
    points: [
      'Autónomo (empresario individual): una sola persona, sin capital mínimo. Responsabilidad ilimitada: responde de las deudas con su dinero y sus cosas.',
      'Sociedad Limitada (SL): responsabilidad limitada al capital aportado. Desde 2022 se puede crear con 1 € de capital (con algunas condiciones). Es la más común en pymes.',
      'Sociedad Anónima (SA): capital mínimo de 60.000 €, dividido en acciones que se pueden vender. Pensada para empresas grandes.',
      'El autónomo paga IRPF por lo que gana; las sociedades pagan el Impuesto de Sociedades.'
    ],
    ex: {
      est: 'Imagina que montas con una amiga un puesto de pulseras y pedís material a crédito. Si sois autónomas y no vendéis, el proveedor puede reclamaros vuestro propio dinero. Si fuerais una SL, solo perderíais lo que pusisteis en la empresa.',
      online: 'Si tu tienda en {plat} creciera y vendieras mucho, pasarías de vender como particular a darte de alta como autónoma; y si entrara una socia, os convendría una SL para proteger vuestro dinero personal.',
      freelance: 'Casi todos los editores de vídeo y diseñadores empiezan como autónomos: es lo más rápido y barato, pero responden con su dinero si hay deudas.'
    },
    anim: { type: 'shield', labels: ['Autónomo', 'SL', 'SA'] },
    quiz: [
      Q("Lucía es autónoma. Su tienda debe 8.000 € y solo tiene 2.000 € en la cuenta de la tienda. ¿Qué pasa con los 6.000 € que faltan?", ["La deuda desaparece", "Responde con su dinero y bienes personales", "Lo paga el Estado", "Solo tiene que pagar 2.000 €"], 1, "El autónomo tiene responsabilidad ilimitada: las deudas alcanzan su patrimonio personal."),
      Q("Mismo caso, pero Lucía tenía una SL con 3.000 € de capital. ¿Qué arriesga, en principio?", ["Su casa y sus ahorros", "El doble del capital", "Lo que aportó a la sociedad", "Nada en absoluto"], 2, "En la SL la responsabilidad se limita a lo aportado (salvo que haya firmado avales personales)."),
      Q("Una marca quiere crecer mucho y que miles de inversores compren y vendan partes fácilmente. ¿Qué forma encaja?", ["Sociedad Anónima", "Autónoma", "Sociedad Limitada", "Ninguna"], 0, "En la SA el capital está en acciones que se transmiten libremente: pensada para empresas grandes."),
      Q("¿Por qué tantos editores de vídeo empiezan como autónomos aunque arriesguen más?", ["Porque no pagan impuestos", "Porque tiene responsabilidad limitada", "Porque es obligatorio", "Porque es lo más rápido y barato para empezar solo"], 3, "Darse de alta como autónomo es sencillo y sin capital mínimo; el precio es la responsabilidad ilimitada."),
      Q("Si una SL gana dinero, ¿qué impuesto paga la sociedad por esos beneficios?", ["IVA", "Impuesto de Sociedades", "IRPF", "Ninguno"], 1, "Las sociedades pagan Impuesto de Sociedades. El IVA es un impuesto sobre las ventas, no sobre el beneficio.")
    ],
    keys: [
      K('qué es el autónomo o empresario individual', ['autonom', 'individual']),
      K('la diferencia entre responsabilidad limitada e ilimitada', ['limitad', 'ilimitad', 'responsab', 'dinero personal', 'patrimonio']),
      K('qué es una SL o una SA', [' sl', 'sociedad limitada', ' sa', 'anonima', 'sociedad'])
    ]
  },
  {
    id: 'a03', mod: '1', star: false, mins: 5,
    title: 'Objetivos y responsabilidad social',
    idea: 'Las empresas buscan ganar dinero, pero también sobrevivir, crecer y tener buena imagen. La responsabilidad social es lo que hacen por la sociedad y el planeta más allá de lo que obliga la ley.',
    points: [
      'Objetivos típicos: beneficio, supervivencia, crecimiento y cuota de mercado (qué parte de las ventas del sector es tuya).',
      'Grupos de interés: todos a los que afecta la empresa: clientes, trabajadores, proveedores, dueños, vecinos y el medio ambiente.',
      'Responsabilidad social corporativa (RSC): compromisos voluntarios, como reducir plásticos, pagar bien o ayudar a su barrio.'
    ],
    ex: {
      est: 'Cuando una marca de ropa te dice que usa algodón reciclado o que paga un sueldo justo, te está contando su responsabilidad social. A veces es real y a veces solo marketing.',
      online: 'En {plat}, vender ropa de segunda mano ya es un plus social: alargas la vida de la prenda. Contarlo en tu perfil es usar la RSC como imagen.',
      freelance: 'Si un cliente te pide un vídeo para su campaña "eco", estás trabajando en la parte de imagen de su RSC.'
    },
    anim: { type: 'ring', labels: ['Clientes', 'Trabajadores', 'Proveedores', 'Dueños', 'Sociedad', 'Planeta'] },
    quiz: [
      Q("Una tienda baja precios aunque gane menos por prenda, para quitarle clientes a la competencia. ¿Qué objetivo persigue sobre todo?", ["Supervivencia", "Ganar cuota de mercado", "Responsabilidad social", "Reducir clientes"], 1, "Quiere quedarse con una parte mayor de las ventas del sector."),
      Q("Una empresa cumple la ley de residuos y nada más. ¿Está haciendo RSC?", ["Sí, cumplir la ley ya es RSC", "Solo si lo anuncia en redes", "No: la RSC es lo voluntario, más allá de la ley", "Solo si es grande"], 2, "Cumplir la ley es obligatorio. La RSC empieza cuando la empresa hace más de lo que le obligan."),
      Q("¿Quién es un grupo de interés de una cafetería con terraza?", ["Solo los clientes", "Solo los dueños", "También los vecinos que viven encima", "Solo Hacienda"], 2, "Los grupos de interés son todos a los que afecta la empresa: los vecinos también."),
      Q("Una marca dice en sus anuncios que es sostenible, pero produce igual que siempre. ¿Cómo se llama esto?", ["Cuota de mercado", "Greenwashing: usar la RSC solo como imagen", "Crecimiento externo", "Supervivencia"], 1, "Es lavado de imagen verde: presume de algo que no hace."),
      Q("En plena crisis, una empresa recorta gastos para no cerrar aunque no gane nada. Su objetivo ahora es…", ["Crecer", "Ganar cuota", "Sobrevivir", "Hacer RSC"], 2, "Cuando las cosas van mal, el primer objetivo es seguir existiendo.")
    ],
    keys: [
      K('algún objetivo de la empresa (beneficio, crecer, sobrevivir)', ['benefici', 'gananc', 'crec', 'sobreviv', 'cuota']),
      K('que la responsabilidad social es voluntaria y va más allá de la ley', ['voluntari', 'mas alla', 'ley', 'sociedad', 'medio ambiente', 'planeta'])
    ]
  },
  {
    id: 'a04', mod: '1', star: false, mins: 5,
    title: 'El entorno de la empresa',
    idea: 'El entorno es todo lo que rodea a la empresa y la afecta, aunque no lo controle. Hay un entorno general (afecta a todas) y uno específico (afecta a su sector).',
    points: [
      'Entorno general, análisis PEST: Político-legal (leyes, impuestos), Económico (paro, precios, tipos de interés), Sociocultural (modas, valores) y Tecnológico (nuevas apps, IA).',
      'Entorno específico: clientes, proveedores, competidores e intermediarios.',
      'La empresa no lo controla, pero sí puede adaptarse y aprovecharlo.'
    ],
    ex: {
      est: 'Cuando sube el precio del bonobús o del café, no lo decide la cafetería: es el entorno económico. Y si se pone de moda el matcha, es el entorno sociocultural.',
      online: 'Si {plat} sube sus comisiones o cambia las reglas de envío, es tu entorno específico (un intermediario). Si llega una nueva ley sobre ventas online, es el entorno político-legal.',
      freelance: 'Si sale una IA que edita vídeo sola, es el entorno tecnológico: te obliga a ofrecer algo que la IA no haga igual de bien.'
    },
    anim: { type: 'ring', labels: ['Político', 'Económico', 'Social', 'Tecnológico', 'Clientes', 'Competidores'] },
    quiz: [
      Q("El Gobierno sube el impuesto de la ropa. Para tu tienda, ¿qué parte del entorno es?", ["Sociocultural", "Tecnológico", "Político-legal", "Competidores"], 2, "Leyes e impuestos los decide el poder político: entorno político-legal."),
      Q("Se pone de moda comprar de segunda mano entre jóvenes. ¿Qué es y qué harías?", ["Entorno sociocultural; aprovecharlo con ropa vintage", "Entorno tecnológico; ignorarlo", "Entorno económico; subir precios", "No es entorno"], 0, "Modas y valores son entorno sociocultural. Lo útil es adaptarse para aprovecharlo."),
      Q("¿Cuál de estos es entorno específico de una tienda en Etsy?", ["La inflación del país", "Las elecciones", "Las comisiones de Etsy y las tiendas parecidas", "Una moda general"], 2, "Intermediarios y competidores afectan a tu sector concreto: entorno específico."),
      Q("Si no puedes controlar el entorno, ¿para qué estudiarlo?", ["Para cambiarlo", "Para adaptarte antes que los demás", "Porque lo exige la ley", "No sirve para nada"], 1, "Conocerlo te deja reaccionar antes y aprovechar los cambios."),
      Q("Sale una IA que hace fotos de producto gratis. Para un fotógrafo de tiendas online es…", ["Un cambio del entorno tecnológico que le amenaza", "Una debilidad suya", "Entorno político", "Algo que no le afecta"], 0, "Viene de fuera y es tecnológico. Tendrá que ofrecer algo que la IA no dé.")
    ],
    keys: [
      K('que el entorno es lo que rodea y afecta a la empresa sin que lo controle', ['rodea', 'afecta', 'fuera', 'no controla', 'externo']),
      K('general (PEST) y específico (clientes, competidores…)', ['general', 'especific', 'pest', 'politic', 'economic', 'competid', 'client', 'proveedor'])
    ]
  },
  {
    id: 'a05', mod: '1', star: true, mins: 7,
    title: 'Funciones de la dirección',
    idea: 'Dirigir una empresa es repetir cuatro pasos: planificar, organizar, dirigir y controlar.',
    points: [
      'Planificar: decidir qué objetivos tienes y cómo llegar a ellos.',
      'Organizar: repartir tareas, personas y medios.',
      'Dirigir (gestionar personas): motivar, comunicar y liderar al equipo.',
      'Controlar: comparar lo que ha pasado con lo planeado y corregir.',
      'Niveles: alta dirección (estrategia), dirección intermedia (cada área) y nivel operativo (el día a día).'
    ],
    ex: {
      est: 'Preparar un examen con tu grupo: planificas (qué temas y cuándo), organizas (quién resume cada tema), diriges (animas a la que se rezaga) y controlas (el día antes repasáis qué falta).',
      online: 'En tu tienda de {plat}: planificas cuántas prendas subir por semana, organizas fotos y envíos, te diriges a ti misma con un horario y controlas qué se vendió y qué no.',
      freelance: 'Con un encargo de vídeo planificas fechas, organizas el material, hablas con el cliente y controlas si vas a tiempo antes de la entrega.'
    },
    anim: { type: 'cycle', labels: ['Planificar', 'Organizar', 'Dirigir', 'Controlar'] },
    quiz: [
      Q("Una tienda decide vender 200 prendas en diciembre con 3 publicaciones por semana. ¿Qué función acaba de hacer?", ["Controlar", "Organizar", "Dirigir", "Planificar"], 3, "Fijar el objetivo y cómo llegar a él es planificar."),
      Q("A mitad de mes llevan 60 ventas de 200. ¿Qué toca?", ["Esperar a fin de mes", "Controlar: comparar con el objetivo y ajustar el plan", "Planificar todo desde cero", "Solo felicitar al equipo"], 1, "Controlar sirve para corregir a tiempo, no al final."),
      Q("¿Qué pasa si una empresa planifica muy bien pero nunca controla?", ["No sabe si va bien hasta que ya es tarde", "Todo sale mejor", "Ahorra tiempo sin riesgo", "Nada"], 0, "Sin control no hay forma de detectar desvíos."),
      Q("El equipo trabaja pero está desmotivado y discute. ¿Qué función está fallando?", ["Organizar", "Dirigir", "Controlar", "Planificar"], 1, "Motivar, comunicar y liderar es dirigir."),
      Q("¿Quién decide si la empresa abre en otra ciudad?", ["El nivel operativo", "Los clientes", "La alta dirección", "La encargada de un turno"], 2, "Las decisiones que cambian el rumbo de toda la empresa son de la alta dirección.")
    ],
    keys: [
      K('los cuatro pasos: planificar, organizar, dirigir y controlar', ['planific', 'organiz', 'dirig', 'control']),
      K('para qué sirve controlar (comparar y corregir)', ['compar', 'correg', 'medir', 'revisar', 'resultado'])
    ]
  },
  {
    id: 'a06', mod: '1', star: false, mins: 5,
    title: 'Organigramas',
    idea: 'Un organigrama es el dibujo de cómo está organizada la empresa: quién manda sobre quién y en qué áreas se divide.',
    points: [
      'Lineal o jerárquico: cada persona tiene un solo jefe. Claro, pero lento.',
      'Funcional: se divide por especialidades (ventas, finanzas…) y alguien puede tener varios jefes expertos.',
      'En línea y staff: el lineal de siempre más asesores expertos que aconsejan pero no mandan.',
      'Matricial: equipos por proyecto que mezclan personas de varias áreas.'
    ],
    ex: {
      est: 'En tu instituto o universidad: dirección arriba, luego jefaturas de departamento y luego el profesorado. Eso es un organigrama jerárquico.',
      online: 'Si tu tienda en {plat} creciera: tú arriba; debajo una persona para fotos y redes y otra para envíos y atención al cliente.',
      freelance: 'En una productora de vídeo suele haber organización matricial: para cada anuncio se juntan editor, cámara y guionista de distintos equipos.'
    },
    anim: { type: 'org', labels: ['Dirección', 'Ventas', 'Producción', 'Finanzas'] },
    quiz: [
      Q("En tu trabajo de verano tenías dos encargados que te daban órdenes contrarias. ¿Qué falla?", ["No está claro quién manda; en un lineal tendrías un solo jefe", "Nada, es normal", "Faltan clientes", "Falta stock"], 0, "Cuando alguien depende de dos jefes sin coordinarse, se generan líos."),
      Q("Una empresa contrata a una abogada que aconseja a la dirección pero no manda sobre nadie. ¿Qué es?", ["Lineal", "Staff", "Matricial", "Funcional"], 1, "Asesora sin mandar: staff."),
      Q("Para lanzar un producto se juntan una diseñadora, uno de ventas y otra de finanzas en un equipo temporal. ¿Qué estructura es?", ["Lineal", "Staff", "Matricial", "Ninguna"], 2, "Equipos por proyecto que cruzan áreas: matricial."),
      Q("¿Cuál es la gran ventaja del organigrama lineal?", ["Es el más rápido", "Está claro quién manda a quién", "Todos mandan", "No necesita jefes"], 1, "Su fuerza es la claridad; su debilidad, que es lento."),
      Q("¿Para qué sirve dibujar el organigrama de una empresa?", ["Para calcular precios", "Para decorar la web", "Para ver quién depende de quién y detectar líos", "Para vender más"], 2, "Hace visible la estructura y sus problemas.")
    ],
    keys: [
      K('que es un dibujo de la estructura de la empresa', ['dibujo', 'grafic', 'estructura', 'esquema', 'quien manda', 'jefe']),
      K('algún tipo de organigrama', ['lineal', 'jerarq', 'funcional', 'staff', 'matricial'])
    ]
  },
  {
    id: 'a07', mod: '1', star: true, mins: 7,
    title: 'Áreas funcionales',
    idea: 'Una empresa se divide en áreas que hacen trabajos distintos pero conectados: comprar, producir, vender, gestionar el dinero y a las personas.',
    points: [
      'Aprovisionamiento: compra materiales y controla el almacén.',
      'Producción: fabrica el producto o prepara el servicio.',
      'Comercial o marketing: estudia al cliente, fija precios, promociona y vende.',
      'Financiera: consigue dinero y decide en qué se invierte.',
      'Recursos humanos: selecciona, contrata, forma y motiva a las personas.',
      'Administración: facturas, contabilidad y papeles.'
    ],
    ex: {
      est: 'Una pizzería: alguien compra la harina (aprovisionamiento), el cocinero hace la pizza (producción), quien sube las fotos a Instagram hace marketing, la dueña lleva las cuentas (financiera) y elige a quién contratar (RR. HH.).',
      online: 'En tu tienda de {plat} tú hacías todas las áreas a la vez: comprar prendas (aprovisionamiento), fotos y descripción (marketing), cuentas (financiera). Por eso cansa tanto.',
      freelance: 'Como editora haces producción (editar), marketing (tu portfolio en redes) y administración (facturas) aunque seas solo una persona.'
    },
    anim: { type: 'areas', labels: ['Compras', 'Producción', 'Marketing', 'Finanzas', 'RR. HH.'] },
    quiz: [
      Q("Marketing lanza una oferta y las ventas se triplican, pero los pedidos tardan dos semanas. ¿Qué áreas no estaban preparadas?", ["Recursos humanos", "Producción y aprovisionamiento", "Financiera", "Ninguna"], 1, "Si se vende más, hay que producir y comprar más. Las áreas dependen unas de otras."),
      Q("Un cliente se queja en Instagram de una prenda. ¿Qué área se encarga?", ["Financiera", "Aprovisionamiento", "Comercial o marketing (atención al cliente)", "Recursos humanos"], 2, "La relación con el cliente es del área comercial."),
      Q("Hay que pagar al proveedor hoy, pero los clientes pagan dentro de un mes. ¿Quién lo resuelve?", ["Producción", "Financiera", "Marketing", "RR. HH."], 1, "Conseguir y gestionar el dinero es la función financiera."),
      Q("¿Por qué en una tienda online llevada por una sola persona se siente que no se llega?", ["Porque esa persona hace el trabajo de todas las áreas a la vez", "Porque no existen áreas", "Por mala suerte", "Porque solo hay marketing"], 0, "Comprar, vender, fotografiar, enviar y llevar cuentas son áreas distintas."),
      Q("Una empresa contrata a 5 personas sin formarlas y se van al mes. ¿Qué área falla?", ["Aprovisionamiento", "Producción", "Financiera", "Recursos humanos"], 3, "Seleccionar, formar y cuidar a las personas es RR. HH.")
    ],
    keys: [
      K('que la empresa se divide en áreas con trabajos distintos', ['area', 'departament', 'divid', 'parte']),
      K('al menos dos áreas (compras, producción, marketing, finanzas, RR. HH.)', ['compra', 'aprovision', 'produc', 'marketing', 'comercial', 'financ', 'recursos humanos', 'rrhh', 'personas'])
    ]
  },
  {
    id: 'a08', mod: '1', star: true, mins: 8,
    title: 'Costes y punto de equilibrio',
    idea: 'Hay costes fijos (los pagas vendas o no) y variables (suben con cada unidad). El punto de equilibrio es cuántas unidades tienes que vender para no ganar ni perder.',
    points: [
      'Coste fijo (CF): no cambia con lo que vendes, como una cuota mensual.',
      'Coste variable unitario (CVu): lo que te cuesta cada unidad, como la materia prima de cada producto.',
      'Coste total = CF + CVu × unidades. Ingresos = precio × unidades. Beneficio = ingresos − coste total.',
      'Margen por unidad = precio − CVu. Es lo que te deja cada venta para pagar los fijos.',
      'Punto de equilibrio = CF ÷ (precio − CVu). A partir de ahí, cada venta es beneficio.'
    ],
    ex: {
      est: 'Tu tarifa de móvil es fija: 10 € al mes, la uses o no. Los cafés con amigas son variables: cada café, 1,50 € más. Si vendieras pulseras a 5 € que te cuestan 2 € de material y pagas 30 € al mes por un puesto, necesitas 30 ÷ (5 − 2) = 10 pulseras para cubrir gastos.',
      online: 'En {plat}: si pagas 9 € al mes por la tienda (fijo) y cada prenda te cuesta 6 € comprarla y la vendes a 15 €, cada venta te deja 9 €. Con 1 venta al mes cubres el fijo; con 10, ganas 81 €.',
      freelance: 'Tu licencia de programa de edición es un coste fijo mensual; las horas extra de render o la música de pago por vídeo son variables.'
    },
    anim: { type: 'breakeven', labels: ['Costes', 'Ingresos', 'Equilibrio'] },
    quiz: [
      Q("En una tienda online de camisetas, ¿cuál es un coste variable?", ["La cuota mensual de la tienda", "El programa de diseño", "La camiseta en blanco que compras para cada pedido", "El dominio web"], 2, "Cuantas más camisetas vendes, más compras: es variable."),
      Q("Vendes pulseras a 6 € y el material de cada una cuesta 2 €. ¿Cuánto te deja cada pulsera para pagar los fijos?", ["6 €", "4 €", "8 €", "2 €"], 1, "Margen por unidad = 6 − 2 = 4 €."),
      Q("Tus costes fijos son 60 € al mes y cada pulsera te deja 4 €. ¿Cuántas necesitas vender para no perder?", ["10", "240", "15", "24"], 2, "Punto de equilibrio = 60 ÷ 4 = 15 pulseras."),
      Q("En ese mismo caso vendes 25 pulseras. ¿Cuánto ganas?", ["100 €", "40 €", "60 €", "25 €"], 1, "25 × 4 = 100 € de margen − 60 € de fijos = 40 €."),
      Q("Subes el precio de 6 € a 8 € y el material sigue costando 2 €. ¿Qué pasa con el punto de equilibrio?", ["Sube", "No cambia", "Baja a 10 pulseras", "Se duplica"], 2, "Ahora cada pulsera deja 6 €: 60 ÷ 6 = 10.")
    ],
    keys: [
      K('que el coste fijo no cambia aunque vendas más', ['fij']),
      K('que el coste variable sube con cada unidad', ['variabl']),
      K('qué es el punto de equilibrio (ni ganar ni perder)', ['equilibri', 'ni gan', 'cubrir', 'no perder', 'no pierd'])
    ]
  },
  {
    id: 'a09', mod: '1', star: false, mins: 5,
    title: 'Inventarios y compras',
    idea: 'El inventario (o stock) es lo que la empresa tiene guardado para vender o producir. Ni mucho (cuesta dinero guardarlo) ni poco (te quedas sin vender).',
    points: [
      'Guardar stock cuesta: espacio, dinero parado y riesgo de que pase de moda.',
      'Stock de seguridad: un pequeño colchón por si algo falla.',
      'Punto de pedido: cuando el stock baja hasta cierto nivel, se vuelve a pedir.',
      'Rotación: cuántas veces se vende y se renueva el stock en un periodo. Alta rotación suele ser buena señal.'
    ],
    ex: {
      est: 'En casa, cuando queda un solo rollo de papel, se compra más: ese es tu punto de pedido. Y el rollo extra del armario es tu stock de seguridad.',
      online: 'En reventa, comprar 50 prendas de golpe porque están baratas puede salir mal: el dinero se queda parado y algunas no se venden. Mejor comprar menos y rotar rápido.',
      freelance: 'En servicios casi no hay stock, pero sí lo hay de tiempo: si aceptas demasiados encargos a la vez, no llegas.'
    },
    anim: { type: 'stock', labels: ['Stock', 'Punto de pedido', 'Seguridad'] },
    quiz: [
      Q("Compraste 40 prendas de golpe porque estaban baratas y a los tres meses quedan 30. ¿Cuál es el problema?", ["Demasiada rotación", "Dinero parado y baja rotación", "Falta de stock", "Ninguno"], 1, "El dinero está inmovilizado en prendas que no salen."),
      Q("Una cafetería pide leche cuando le quedan 10 litros, porque el pedido tarda 2 días. Esos 10 litros son…", ["Su stock de seguridad", "Su rotación", "Su punto de pedido", "Su capital"], 2, "Es el nivel al que toca volver a pedir."),
      Q("¿Para qué guarda además 2 litros que casi nunca usa?", ["Para venderlos más caros", "Para aumentar la rotación", "Por obligación legal", "Como stock de seguridad por si el proveedor se retrasa"], 3, "Es el colchón para imprevistos."),
      Q("La tienda A renueva su stock 12 veces al año y la B, 2 veces. ¿Qué indica?", ["Que A vende más rápido lo que compra", "Que B vende más rápido", "Que son iguales", "Que A tiene más stock parado"], 0, "Más rotación: el dinero vuelve antes."),
      Q("¿Qué riesgo tiene quedarse sin stock?", ["Pagar más impuestos", "Perder ventas y clientes", "Que suba la rotación", "Ninguno"], 1, "El cliente se va a otro sitio.")
    ],
    keys: [
      K('qué es el inventario o stock', ['stock', 'inventari', 'guardad', 'almacen']),
      K('por qué no conviene ni mucho ni poco', ['mucho', 'poco', 'cuesta', 'quedarte sin', 'parado', 'equilibr'])
    ]
  },
  {
    id: 'a10', mod: '1', star: false, mins: 6,
    title: 'Recursos humanos: selección, contratos y motivación',
    idea: 'Recursos humanos se ocupa de las personas: encontrar a las adecuadas, contratarlas bien y que quieran quedarse y trabajar a gusto.',
    points: [
      'Reclutamiento interno (alguien de dentro asciende) o externo (se busca fuera: anuncios, LinkedIn, ferias).',
      'Selección: currículum, entrevistas y pruebas.',
      'Contratos en España: indefinido (lo normal), temporal (por causas concretas, como sustituir a alguien o picos de trabajo), fijo-discontinuo (trabajos de temporada) y formativo.',
      'Motivación (Herzberg): el sueldo y el ambiente evitan el descontento; lo que motiva de verdad es aprender, tener responsabilidad y reconocimiento.'
    ],
    ex: {
      est: 'Un trabajo de verano en una heladería suele ser un contrato temporal o fijo-discontinuo: trabajas solo la temporada fuerte y te vuelven a llamar al año siguiente.',
      online: 'Si tu tienda en {plat} creciera y contrataras a alguien para envíos, tendrías que elegir el contrato y pensar qué le motiva además del sueldo.',
      freelance: 'Cuando una agencia te pide portfolio y una prueba de edición, estás en su proceso de selección externa.'
    },
    anim: { type: 'funnel', labels: ['Candidatos', 'Entrevista', 'Prueba', 'Contrato'] },
    quiz: [
      Q("Una tienda asciende a encargada a una dependienta que lleva 3 años. ¿Ventaja de este reclutamiento interno?", ["Trae ideas totalmente nuevas", "Ya conoce la empresa y motiva al resto", "Siempre es más barato contratar fuera", "Ninguna"], 1, "Conoce cómo se trabaja y demuestra al equipo que se puede crecer."),
      Q("Un festival contrata a la misma gente cada verano para lo mismo. ¿Qué contrato encaja?", ["Indefinido a jornada completa todo el año", "De sustitución", "Fijo-discontinuo", "Ninguno"], 2, "Trabajos de temporada que se repiten: fijo-discontinuo."),
      Q("Te suben el sueldo, pero el trabajo sigue aburrido y no aprendes nada. Según Herzberg…", ["Te motiva al máximo", "Evita que estés descontenta, pero no te motiva de verdad", "No te afecta en nada", "Te desmotiva"], 1, "El sueldo es un factor higiénico; lo que motiva es crecer y tener responsabilidad."),
      Q("¿Qué motivaría más a una editora junior?", ["Más horas sin cambios", "Menos información sobre el proyecto", "Responsabilidad en un proyecto y reconocimiento de su trabajo", "Cambiar de jefe cada mes"], 2, "Responsabilidad, aprendizaje y reconocimiento son motivadores."),
      Q("Una empresa necesita cubrir a una trabajadora de baja por maternidad. ¿Qué contrato usa?", ["Fijo-discontinuo", "Temporal de sustitución", "Formativo", "Ninguno"], 1, "Sustituir a alguien con derecho a volver es una causa de contrato temporal.")
    ],
    keys: [
      K('que RR. HH. busca y selecciona personas', ['selec', 'busca', 'reclut', 'contrat', 'entrevista']),
      K('algún tipo de contrato o qué motiva', ['indefinid', 'temporal', 'contrato', 'motiv'])
    ]
  },
  {
    id: 'a11', mod: '1', star: true, mins: 8,
    title: 'Estrategia y análisis DAFO',
    idea: 'El DAFO es una foto de tu situación: lo que tienes dentro (debilidades y fortalezas) y lo que pasa fuera (amenazas y oportunidades). Con esa foto eliges una estrategia.',
    points: [
      'Internas (dependen de ti): Debilidades y Fortalezas.',
      'Externas (del entorno): Amenazas y Oportunidades.',
      'La idea: usar tus fortalezas para aprovechar oportunidades y corregir debilidades antes de que una amenaza las aproveche.',
      'Estrategias de Porter: liderazgo en costes (ser el más barato), diferenciación (ser distinto y mejor) o enfoque (centrarte en un grupo concreto de clientes).'
    ],
    ex: {
      est: 'DAFO para aprobar el carné de conducir. Fortaleza: tienes buena memoria. Debilidad: te pones nerviosa. Oportunidad: tu tía te deja practicar con su coche. Amenaza: hay pocas fechas de examen.',
      online: 'Si tu tienda de {plat} falló, un DAFO ayuda a ver por qué. ¿Debilidad (fotos malas, precios altos)? ¿Amenaza (mucha competencia, comisiones)? Con eso sabes qué cambiar en el siguiente intento.',
      freelance: 'Fortaleza: editas rápido para TikTok. Oportunidad: muchas marcas pequeñas quieren vídeos cortos. Estrategia de enfoque: especializarte en ese tipo de vídeo.'
    },
    anim: { type: 'dafo', labels: ['Debilidades', 'Amenazas', 'Fortalezas', 'Oportunidades'] },
    quiz: [
      Q("Tu tienda tiene fotos muy cuidadas y bonitas. En el DAFO es…", ["Una oportunidad", "Una fortaleza", "Una amenaza", "Una debilidad"], 1, "Es tuyo (interno) y positivo."),
      Q("La plataforma donde vendes baja sus comisiones. Para tu tienda es…", ["Una fortaleza", "Una debilidad", "Una oportunidad", "Una amenaza"], 2, "Viene de fuera y te favorece."),
      Q("¿Cuál es la diferencia entre una debilidad y una amenaza?", ["Son lo mismo", "La debilidad es interna y depende de ti; la amenaza viene de fuera", "La amenaza es interna", "La debilidad viene de fuera"], 1, "Lo interno lo puedes cambiar tú; lo externo, solo anticiparlo."),
      Q("Hay mucha competencia barata y tú sabes muchísimo de vintage de los 90. ¿Qué estrategia tiene más sentido?", ["Ser la más barata", "Copiar a la competencia", "Enfoque: especializarte en ese nicho", "Cerrar"], 2, "Usas tu fortaleza para un grupo concreto y te alejas de la guerra de precios."),
      Q("Una marca compite por ser distinta y mejor, no por precio. ¿Qué estrategia es?", ["Liderazgo en costes", "Diferenciación", "Ninguna", "Enfoque en precio bajo"], 1, "Diferenciación: el cliente paga por lo que la hace única.")
    ],
    keys: [
      K('qué significa cada letra (debilidades, amenazas, fortalezas, oportunidades)', ['debilidad', 'amenaza', 'fortaleza', 'oportunidad']),
      K('qué es interno y qué es externo', ['intern', 'extern', 'dentro', 'fuera', 'entorno'])
    ]
  },
  {
    id: 'a12', mod: '1', star: false, mins: 6,
    title: 'Crecimiento e internacionalización',
    idea: 'Una empresa puede crecer desde dentro (invirtiendo en sí misma) o desde fuera (comprando o uniéndose a otras), y puede salir a vender a otros países.',
    points: [
      'Crecimiento interno: abrir más tiendas, más máquinas o nuevos productos con su propio esfuerzo.',
      'Crecimiento externo: fusión (dos empresas se unen en una), adquisición (una compra otra) o cooperación (alianzas).',
      'Internacionalizar: exportar, dar licencias o franquicias, crear una empresa conjunta (joint venture) con una local o abrir filiales.',
      'Multinacional: empresa con filiales en varios países.'
    ],
    ex: {
      est: 'Una cadena de cafeterías que abre locales nuevos crece por dentro. Cuando entra en otro país con franquicias, se internacionaliza.',
      online: 'Vender en {plat} a otros países de Europa ya es exportar a pequeña escala: el reto son los envíos, los idiomas y las devoluciones.',
      freelance: 'Si te asocias con una fotógrafa para ofrecer paquetes de foto y vídeo, es crecimiento por cooperación.'
    },
    anim: { type: 'grow', labels: ['Interno', 'Externo', 'Otros países'] },
    quiz: [
      Q("Una cafetería usa sus beneficios para abrir un segundo local. ¿Qué tipo de crecimiento es?", ["Externo por fusión", "Por adquisición", "Interno", "Internacional"], 2, "Crece por su propio esfuerzo e inversión."),
      Q("Una cadena compra la cafetería de la competencia y la mantiene funcionando. Eso es…", ["Una fusión", "Una adquisición", "Una exportación", "Una licencia"], 1, "Una compra a otra: adquisición."),
      Q("Una marca española deja que un socio de México abra tiendas con su nombre a cambio de un pago. ¿Qué es?", ["Exportación", "Filial propia", "Franquicia", "Fusión"], 2, "Ceder la marca y el modelo a cambio de un pago es franquiciar."),
      Q("Vendes desde tu tienda online a clientes de Francia y lo envías desde aquí. Eso es…", ["Exportar", "Abrir una filial", "Una joint venture", "Una fusión"], 0, "Vender fuera sin instalarte allí."),
      Q("¿Cuál es un riesgo de crecer muy rápido?", ["Ninguno", "Que la organización y el dinero no den para tanto", "Que no se pueda exportar", "Que siempre bajen las ventas"], 1, "Crecer exige más dinero, personas y coordinación.")
    ],
    keys: [
      K('crecimiento interno y externo', ['intern', 'extern', 'fusion', 'adquisic', 'comprar']),
      K('alguna forma de salir a otros países', ['export', 'franquic', 'licencia', 'filial', 'otros paises', 'internacional', 'multinacional'])
    ]
  }
];

const at = (id) => base.findIndex((l) => l.id === id);
export const lessons = [
  ...base.slice(0, at('a03')), ...autonomo,
  ...base.slice(at('a03')), ...micro, ...macro,
  ...conta, ...legal, ...fin, ...inv, ...mkt,
  // Módulo 9: Voz y frases (antes era un estudio aparte). Va al final, en orden.
  // v01 se abre en cuanto terminas la primera lección de ADE: no hay que acabar los módulos 4 a 8 para practicar la voz.
  ...vozLessons.map((l, i) => Object.assign({}, l, { mod: '9' }, i === 0 ? { gate: 'a01' } : {}))
];

// SIMULADORES DE TRABAJO REAL: uno al final de cada lección ★.
// Son acumulativos: cada uno mezcla todo lo aprendido hasta esa lección.
export const sims = [
  {
    id: 'sa01', after: 'a01',
    title: 'Primer día en una consultora',
    role: 'Becaria de análisis en una consultora para pequeñas empresas',
    brief: 'Tu jefa, Marta, te pasa tres clientes nuevos y quiere una ficha rápida de cada uno antes de la reunión de las 10.',
    tasks: [
      Q('Cliente 1: "Huerta Sol", cultiva tomates y los vende a supermercados. ¿Sector?', ['Primario', 'Secundario', 'Terciario'], 0, 'Saca recursos de la naturaleza: primario. (Lección: qué es una empresa)'),
      Q('Cliente 2: "Tostadas Lab", fabrica tostadoras con 120 trabajadores. ¿Tamaño?', ['Pequeña', 'Mediana', 'Grande'], 1, 'De 50 a 249 trabajadores: mediana.'),
      Q('Cliente 3: "Clipa", una app de edición de vídeo con 6 personas. ¿Sector y tamaño?', ['Terciario y micro', 'Secundario y pequeña', 'Terciario y grande'], 0, 'Servicio digital con menos de 10 personas.'),
      Q('Marta pregunta: en Clipa, ¿cuál es su capital?', ['Los ordenadores, servidores y el dinero invertido', 'Los usuarios', 'Las ideas de la app'], 0, 'Capital: medios materiales y dinero.'),
      Q('Huerta Sol es de una familia. ¿Propiedad?', ['Pública', 'Privada', 'Mixta'], 1, 'Sus dueños son particulares: privada.')
    ],
    adult: 'En una consultora, los analistas junior pasan el día preparando fichas y datos de clientes para que el equipo decida. Se trabaja mucho con hojas de cálculo, informes y reuniones cortas. Si te gusta ordenar información y entender cómo funcionan los negocios, es un buen primer trabajo.'
  },
  {
    id: 'sa02', after: 'a02',
    title: 'Asesorar a dos emprendedoras',
    role: 'Ayudante en una gestoría',
    brief: 'Lucía y Ana quieren montar una tienda online de ropa vintage. Tu jefe te pide preparar la primera reunión. Se mezcla lo de la lección 1 con formas jurídicas.',
    tasks: [
      Q('¿En qué sector estará su tienda?', ['Secundario', 'Terciario', 'Primario'], 1, 'Comercio: terciario.'),
      Q('Les da miedo perder sus ahorros si la tienda va mal. ¿Qué les conviene?', ['Dos autónomas', 'Una SL', 'Una SA'], 1, 'La SL limita la responsabilidad al capital aportado.'),
      Q('Ana pregunta si necesitan 60.000 €. ¿Qué le dices?', ['Sí, para cualquier sociedad', 'No, eso es para la SA; la SL puede empezar con muy poco capital', 'No hace falta nada de papeles'], 1, 'Los 60.000 € son de la SA.'),
      Q('Si fuera solo Lucía, sin socia, y quisiera empezar ya, lo más rápido sería…', ['Darse de alta como autónoma', 'Crear una SA', 'Pedir permiso al ayuntamiento para una multinacional'], 0, 'Autónoma: trámite rápido, pero responsabilidad ilimitada.'),
      Q('¿Qué impuesto pagaría la SL por sus beneficios?', ['IRPF', 'Impuesto de Sociedades', 'Ninguno'], 1, 'Las sociedades pagan Impuesto de Sociedades.')
    ],
    adult: 'En una gestoría se ayuda a gente que empieza un negocio: altas, impuestos, contratos y papeles. Es un trabajo muy práctico y con mucha atención al cliente. Muchas personas de ADE empiezan aquí y aprenden cómo funciona de verdad una empresa por dentro.'
  },
  {
    id: 'sa03', after: 'a05',
    title: 'Ordenar el lanzamiento de una marca',
    role: 'Asistente de dirección en una marca de cosmética pequeña',
    brief: 'La directora, Irene, lanza un sérum nuevo en un mes y el equipo va perdido. Te pide ordenar el plan. Usarás lo de las lecciones 1, 2 y 5.',
    tasks: [
      Q('La empresa tiene 14 trabajadores y es una SL. ¿Qué es cierto?', ['Es pequeña y sus socios no responden con su dinero personal', 'Es grande y los socios responden con todo', 'Es micro y pública'], 0, 'De 10 a 49: pequeña. SL: responsabilidad limitada.'),
      Q('Irene dice: "Queremos vender 500 sérums el primer mes". Esto es…', ['Planificar', 'Controlar', 'Organizar'], 0, 'Fijar un objetivo es planificar.'),
      Q('Repartir quién hace fotos, quién escribe textos y quién gestiona envíos es…', ['Dirigir', 'Organizar', 'Controlar'], 1, 'Repartir tareas y medios es organizar.'),
      Q('Dos compañeras discuten y el equipo está desmotivado. ¿Qué función toca?', ['Dirigir', 'Planificar', 'Controlar'], 0, 'Dirigir es motivar, comunicar y liderar.'),
      Q('Tras la primera semana llevan 60 ventas. ¿Qué haces?', ['Nada, ya veremos', 'Comparar con el objetivo y proponer correcciones', 'Cambiar de empresa'], 1, 'Controlar: comparar con lo planeado y corregir.'),
      Q('¿Quién decide si la marca entra o no en un país nuevo?', ['Nivel operativo', 'Alta dirección', 'Clientes'], 1, 'Las decisiones estratégicas son de la alta dirección.')
    ],
    adult: 'Una asistente de dirección es la mano derecha de quien dirige: organiza agendas, prepara planes, sigue que las cosas se cumplan y habla con todo el equipo. Requiere orden y buena comunicación. Es una forma excelente de ver cómo se toman las decisiones.'
  },
  {
    id: 'sa04', after: 'a07',
    title: 'Un pedido grande que lo cambia todo',
    role: 'Coordinadora de operaciones en un taller de bolsos',
    brief: 'Una tienda de Francia quiere 300 bolsos en 6 semanas. Tu trabajo es coordinar a todas las áreas. Mezcla lecciones 1, 2, 5 y 7.',
    tasks: [
      Q('El taller fabrica bolsos con 40 personas. ¿Sector y tamaño?', ['Secundario, pequeña', 'Terciario, mediana', 'Primario, micro'], 0, 'Transforma materiales; menos de 50 personas.'),
      Q('Hace falta comprar cuero y hebillas extra. ¿Qué área?', ['Aprovisionamiento', 'Marketing', 'RR. HH.'], 0, 'Comprar materiales es aprovisionamiento.'),
      Q('Hay que contratar a 3 personas para 6 semanas. ¿Qué área y qué tipo de contrato encaja mejor?', ['RR. HH., temporal por pico de trabajo', 'Finanzas, indefinido', 'Marketing, sin contrato'], 0, 'RR. HH.; un pico de producción justifica un temporal.'),
      Q('El cuero se paga ahora, pero la tienda francesa paga al final. ¿Quién busca el dinero mientras?', ['Área financiera', 'Producción', 'Aprovisionamiento'], 0, 'La financiera consigue y gestiona el dinero.'),
      Q('Primero decides las fechas de cada fase. ¿Qué función de la dirección es?', ['Planificar', 'Controlar', 'Dirigir'], 0, 'Fijar fases y fechas es planificar.'),
      Q('Si marketing promete 300 bolsos y producción solo puede hacer 200, ¿cuál es el fallo?', ['Falta de coordinación entre áreas', 'Mala suerte', 'Culpa del cliente'], 0, 'Las áreas dependen unas de otras: hay que coordinarlas.')
    ],
    adult: 'Las coordinadoras de operaciones hacen que compras, producción, ventas y finanzas vayan al mismo ritmo. Usan calendarios, hojas de cálculo y muchas llamadas. Es ideal si te gusta resolver problemas y que todo encaje.'
  },
  {
    id: 'sa05', after: 'a08',
    title: '¿Es rentable esta tienda online?',
    role: 'Analista junior en una aceleradora de startups',
    brief: 'Una tienda online de fundas de móvil pide entrar en vuestro programa. Tu jefa quiere saber si el negocio se sostiene. Mezcla todo lo anterior con costes.',
    tasks: [
      Q('La tienda tiene 3 personas y vende online. ¿Qué tipo de empresa es?', ['Terciaria y micro', 'Secundaria y mediana', 'Primaria y pequeña'], 0, 'Comercio online con menos de 10 personas.'),
      Q('Pagan 300 € al mes de plataforma, programas y web. ¿Qué tipo de coste?', ['Fijo', 'Variable', 'Ninguno'], 0, 'No cambia con las ventas: fijo.'),
      { q: 'Cada funda cuesta 4 € y se vende a 10 €. ¿Cuánto deja cada venta (margen) en €?', num: true, a: 6, tol: 0, why: '10 − 4 = 6 €.' },
      { q: 'Con 300 € de fijos y 6 € de margen, ¿cuántas fundas al mes para no perder?', num: true, a: 50, tol: 0, why: '300 ÷ 6 = 50 fundas.' },
      { q: 'Venden 80 al mes. ¿Cuál es el beneficio mensual en €?', num: true, a: 180, tol: 0, why: '80 × 6 = 480 de margen − 300 fijos = 180 €.' },
      Q('Quieren contratar a alguien de marketing por 1.200 € al mes. ¿Qué pasa con su punto de equilibrio?', ['Sube mucho: necesitarán vender 250 fundas', 'Baja', 'No cambia'], 0, '(300 + 1.200) ÷ 6 = 250 fundas. Hay que vender mucho más.'),
      Q('¿Qué función de dirección estás ayudando a hacer con este análisis?', ['Controlar y planificar', 'Solo dirigir', 'Organizar el almacén'], 0, 'Revisas si los números cuadran y ayudas a planificar.')
    ],
    adult: 'En una aceleradora o en un fondo, los analistas revisan negocios nuevos y calculan si sus números se sostienen. Se trabaja con hojas de cálculo, entrevistas a fundadores e informes. Es justo lo que te ayuda a entender por qué una tienda online funciona o fracasa.'
  },
  {
    id: 'sa06', after: 'a11',
    title: 'Relanzar una tienda que no vende',
    role: 'Consultora de estrategia para pequeños comercios online',
    brief: 'Paula tiene una tienda de reventa de ropa en {plat} que vende muy poco y quiere saber si cerrar o cambiar. Este caso junta TODO el módulo: empresa, forma jurídica, dirección, áreas, costes y DAFO.',
    tasks: [
      Q('Paula vende como autónoma. Le preocupa una deuda con un proveedor. ¿Qué riesgo tiene?', ['Responde también con su dinero personal', 'Ninguno', 'Solo pierde lo invertido'], 0, 'Autónoma: responsabilidad ilimitada.'),
      { q: 'Paga 25 € al mes fijos y gana 5 € por prenda vendida. ¿Cuántas prendas al mes para no perder?', num: true, a: 5, tol: 0, why: '25 ÷ 5 = 5 prendas.' },
      Q('Sus fotos son oscuras y tarda en contestar. En el DAFO eso es…', ['Debilidad', 'Amenaza', 'Oportunidad'], 0, 'Interno y negativo: debilidad.'),
      Q('Cada vez hay más gente revendiendo lo mismo. Eso es…', ['Amenaza', 'Fortaleza', 'Debilidad'], 0, 'Externo y negativo: amenaza.'),
      Q('Paula sabe mucho de marcas vintage de los 90. Eso es…', ['Fortaleza', 'Amenaza', 'Oportunidad'], 0, 'Interno y positivo: fortaleza.'),
      Q('¿Qué estrategia le recomiendas?', ['Enfoque: especializarse en vintage de los 90 para un público concreto', 'Liderazgo en costes: ser la más barata de todas', 'Hacer lo mismo que todos'], 0, 'Con su fortaleza y tanta competencia, el enfoque la diferencia.'),
      Q('Para el relanzamiento, ¿qué va primero?', ['Planificar objetivos (p. ej., 20 ventas al mes) y luego organizar fotos y respuestas', 'Bajar precios sin más', 'Abrir en otro país'], 0, 'Planificar, organizar, dirigir y controlar.')
    ],
    adult: 'Una consultora de estrategia ayuda a negocios a decidir qué cambiar: analiza números, competencia y clientes, y propone un plan. Habla mucho con los dueños y presenta conclusiones claras. Si te gusta entender por qué algo falla y cómo arreglarlo, es tu tipo de trabajo.'
  },
  ...adeSims
];
