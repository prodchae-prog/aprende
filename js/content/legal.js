// MÓDULO 5 · LEGAL Y FISCAL (España, cifras de 2026).
// Contenido para aprender, no asesoramiento: las cifras cambian cada año y cada comunidad puede variar.
// Antes de decidir algo real, confirma en la Agencia Tributaria, la Seguridad Social o con una gestoría.
// Las lecciones con ejercicio de cálculo llevan una pregunta numérica en el test (num: true).
const Q = (q, o, a, why) => ({ q, o, a, why });
const N = (q, a, tol, why) => ({ q, o: [], num: true, a, tol, why });
const K = (label, any) => ({ label, any });

export const legal = [
  {
    id: 'l01', mod: '5', star: true, mins: 8,
    title: 'Derecho mercantil: contratos y obligaciones de quien vende',
    idea: 'Cuando vendes, la ley te obliga a informar con claridad, entregar lo prometido, aceptar devoluciones y responder por los defectos. Lo que cambia según vendas a particulares (consumidores) o a otras empresas es cuánta protección tiene quien compra.',
    points: [
      'Una venta es un contrato de compraventa: acuerdo sobre qué se compra y a qué precio. En una tienda online nace cuando el cliente confirma el pedido y tú aceptas; no hace falta firmar nada en papel.',
      'Antes de que compren tienes que informar: quién eres (nombre, NIF, dirección y correo), el precio final con impuestos y envío, el plazo de entrega y las condiciones (aviso legal, política de devoluciones y de privacidad).',
      'Si vendes a consumidores, tienen 14 días naturales para desistir y devolver sin dar motivos (no vale para productos personalizados ni perecederos). Les devuelves el dinero en un máximo de 14 días desde que te avisan, y puedes esperar a recibir el producto.',
      'Garantía legal: 3 años en productos nuevos y, en los de segunda mano, 2 años (se puede pactar 1). Si hay un defecto de origen, el cliente elige entre reparar o sustituir, y si no se arregla, rebaja o devolución.',
      'Datos y comunicaciones: pide consentimiento para boletines y cookies, y cumple el reglamento de protección de datos (RGPD). Si vendes por Etsy o Shopify, la plataforma pone reglas, pero la responsable ante el cliente sigues siendo tú.'
    ],
    ex: {
      est: 'Compras unas zapatillas online y a los 10 días te las quieres quedar sin pagar: no puedes. Pero sí puedes devolverlas sin dar explicaciones, porque estás dentro de los 14 días de desistimiento.',
      online: 'Si vendes en {plat} un llavero personalizado con el nombre de la clienta, ahí no hay derecho de desistimiento. Si es un producto normal, tienes que aceptar la devolución en 14 días y escribirlo en tu política.',
      freelance: 'Si vendes un pack de plantillas descargables, informa antes de que el contenido digital no se puede devolver una vez descargado, y que la clienta lo acepta al comprar. Sin esa información, la devolución puede reclamarse.'
    },
    anim: { type: 'funnel', labels: ['Informas', 'Pide el cliente', 'Entregas', 'Garantía y devolución'] },
    quiz: [
      Q('Una clienta compra una mochila online y a los 8 días quiere devolverla sin motivo. ¿Qué pasa?', ['No puede, ya la usó', 'Puede devolverla: tiene 14 días naturales de desistimiento', 'Solo si hay un defecto', 'Solo si paga la tienda el envío'], 1, 'En ventas a consumidores hay 14 días naturales para desistir sin dar motivo.'),
      Q('¿Cuál de estos productos NO se puede devolver por desistimiento?', ['Una camiseta de serie', 'Una taza con una foto que el cliente te mandó', 'Un libro', 'Unas gafas'], 1, 'Los productos personalizados quedan fuera del desistimiento.'),
      Q('Un móvil nuevo se estropea al año por un fallo de fábrica. ¿Qué garantía legal tiene?', ['6 meses', '1 año', '3 años', 'Ninguna, si no hay factura'], 2, 'Los productos nuevos tienen 3 años de garantía legal.'),
      Q('¿Cuál es información que debes mostrar antes de que compren?', ['El precio final con impuestos y envío', 'Tus márgenes de beneficio', 'Cuánto te costó el producto', 'Tus ventas del mes'], 0, 'El comprador debe conocer el precio final y las condiciones antes de pagar.'),
      Q('Vendes por una plataforma tipo marketplace. Un cliente reclama un defecto. ¿Quién responde?', ['Solo la plataforma', 'Nadie, es un marketplace', 'Tú, como vendedora', 'El mensajero'], 2, 'La plataforma pone las reglas, pero quien vende responde ante el cliente.')
    ],
    keys: [
      K('que el cliente puede desistir/devolver en 14 días', ['14', 'desist', 'devolver', 'devolucion']),
      K('qué información hay que dar o garantía de 3 años', ['informar', 'informacion', 'garantia', '3 anos', 'tres anos', 'aviso legal', 'privacidad']),
      K('que quien vende es responsable ante el cliente', ['responsable', 'responde', 'vendedor', 'vendedora', 'cliente'])
    ]
  },
  {
    id: 'l02', mod: '5', star: true, mins: 8,
    title: 'Contrato de trabajo y sus tipos',
    idea: 'Un contrato de trabajo es el acuerdo por el que alguien trabaja para una empresa, bajo su dirección, a cambio de un salario. Hoy la regla es el contrato indefinido, y los temporales solo se permiten por razones concretas.',
    points: [
      'Se reconoce una relación laboral por dos cosas: dependes de las órdenes de la empresa (horario, forma de trabajar) y los resultados son de la empresa (ajenidad). Si hay eso, aunque te llamen "autónoma", puede ser un falso autónomo.',
      'Indefinido: sin fecha de fin y es el contrato general. Fijo discontinuo: indefinido para trabajos que se repiten por temporadas (campañas, verano) y te llaman cada vez.',
      'Temporal: solo por circunstancias de la producción (máx. 6 meses, ampliable a 12 por convenio) o por sustitución de otra persona. Si no hay causa real, se considera indefinido.',
      'Formativos: formación en alternancia (trabajar y estudiar a la vez) y para obtener práctica profesional (tras terminar los estudios). Tienen salario y cotizan.',
      'Jornada completa o parcial (proporcional en horas y sueldo). Periodo de prueba: hasta 6 meses para titulados técnicos y 2 para el resto (3 si la empresa tiene menos de 25 personas), salvo lo que diga el convenio. El convenio colectivo de tu sector fija salarios y condiciones mínimas.'
    ],
    ex: {
      est: 'Una cafetería contrata a Lucía solo para el verano, y lo repite cada año: ahí un fijo discontinuo encaja mejor que renovar temporales una y otra vez.',
      online: 'Si contratas ayuda para empaquetar pedidos en Navidad, necesitas un contrato por circunstancias de la producción. No puedes pagarla sin darla de alta.',
      freelance: 'Si trabajas para un solo cliente, con su horario y con sus herramientas, durante meses, aunque factures como autónoma podrías ser en realidad una empleada.'
    },
    anim: { type: 'org', labels: ['Indefinido', 'Fijo discontinuo', 'Temporal', 'Formativo'] },
    quiz: [
      Q('¿Cuál es el contrato general en España hoy?', ['Temporal', 'Indefinido', 'De prácticas', 'Verbal sin alta'], 1, 'Desde la reforma de 2021 la regla es el contrato indefinido.'),
      Q('Una heladería necesita personal cada verano y vuelve a llamar a las mismas personas. ¿Qué contrato encaja?', ['Prácticas', 'Fijo discontinuo', 'A prueba', 'Autónomo'], 1, 'El fijo discontinuo es un indefinido para trabajos cíclicos.'),
      Q('¿Qué dos razones permiten un contrato temporal?', ['Que sea barato o rápido', 'Circunstancias de la producción o sustitución', 'Que el trabajador sea joven o mayor', 'Que sea en verano'], 1, 'Solo por circunstancias de la producción o por sustituir a alguien.'),
      Q('Trabajas 6 meses para un solo cliente, con su horario y sus normas, y le facturas. ¿Qué podría ser?', ['Un falso autónomo', 'Una socia', 'Una proveedora normal', 'Una becaria'], 0, 'Dependencia y ajenidad indican relación laboral aunque se facture.'),
      Q('Un contrato de 20 horas semanales en vez de 40 es…', ['Ilegal', 'Un contrato a tiempo parcial', 'Siempre temporal', 'De formación'], 1, 'Es una jornada parcial, con sueldo proporcional.')
    ],
    keys: [
      K('qué es un contrato indefinido y temporal', ['indefinid', 'temporal', 'fijo']),
      K('que el temporal necesita una causa', ['causa', 'circunstancias', 'sustitucion', 'produccion']),
      K('algún otro tipo (formativo, parcial, discontinuo)', ['formativ', 'practica', 'parcial', 'discontinu'])
    ]
  },
  {
    id: 'l03', mod: '5', star: true, mins: 9,
    title: 'Nómina: salario bruto, deducciones y neto',
    idea: 'La nómina es el recibo de tu sueldo: parte del salario bruto, le quita la Seguridad Social y el IRPF, y lo que queda es el salario neto, que es lo que llega a tu cuenta.',
    points: [
      'Salario bruto: todo lo que gana la persona antes de descuentos (salario base más complementos y pagas extra). Es el que figura en el contrato.',
      'Deducción de la Seguridad Social del trabajador: en 2026 es de alrededor del 6,5 % del salario (contingencias comunes 4,7 %, desempleo 1,55 %, formación 0,10 % y MEI 0,15 %).',
      'Retención del IRPF: la empresa adelanta a Hacienda un porcentaje de tu sueldo según tu salario y tu situación familiar; en la declaración anual se ajusta.',
      'Neto o líquido a percibir = bruto − Seguridad Social − IRPF. Ejemplo: de 1.800 € brutos, con 6,5 % y 11 %, se quedan 1.485 €.',
      'Las pagas extra pueden venir prorrateadas (repartidas en las 12 nóminas) o pagarse aparte en verano y Navidad; el bruto anual es el mismo.'
    ],
    ex: {
      est: 'En tu primer trabajo de verano te ofrecen 1.400 € brutos al mes, pero a tu cuenta llegan unos 1.200 €: la diferencia es Seguridad Social e IRPF, no un engaño.',
      online: 'Si un día contratas a alguien para atender tu tienda en {plat}, lo que ella ve como "bruto" no es lo que tú pagas: pagas más, y ella recibe menos.',
      freelance: 'Si te contratan en una productora, mira en la nómina el neto, no el bruto: es con lo que vas a pagar tu alquiler.'
    },
    anim: { type: 'funnel', labels: ['Salario bruto', 'Seguridad Social', 'IRPF', 'Neto'] },
    quiz: [
      Q('¿Cuál es el salario neto?', ['Lo que figura en el contrato', 'Lo que cobra la persona tras restar Seguridad Social e IRPF', 'Lo que paga la empresa en total', 'El salario base solo'], 1, 'Neto = lo que llega a la cuenta.'),
      Q('¿Quién ingresa a Hacienda la retención del IRPF de tu nómina?', ['Tú, cada trimestre', 'La empresa, descontándola de tu nómina', 'Nadie', 'El banco'], 1, 'La empresa la retiene y la ingresa por ti.'),
      Q('Salario bruto de 1.500 € con deducciones del 20 % en total. ¿Cuánto es el neto?', ['1.200 €', '1.300 €', '1.350 €', '1.000 €'], 0, '1.500 − 20 % (300) = 1.200 €.'),
      Q('Una persona dice: "En mi contrato pone 24.000 € y cobro menos de 2.000 € al mes." ¿Por qué?', ['Le roban', 'El bruto anual incluye lo que se descuenta en deducciones', 'Se paga menos en verano', 'Las pagas extra no se cobran'], 1, 'El bruto no es lo que llega: hay que restar Seguridad Social e IRPF.'),
      N('Una trabajadora tiene un salario bruto de 1.800 € al mes (pagas prorrateadas). Le descuentan un 6,5 % de Seguridad Social y un 11 % de retención del IRPF. ¿Cuánto es su salario neto al mes, en €?', 1485, 0.5, '6,5 % de 1.800 = 117 €; 11 % de 1.800 = 198 €. 1.800 − 117 − 198 = 1.485 €.')
    ],
    keys: [
      K('qué es el bruto y el neto', ['bruto', 'neto', 'liquido']),
      K('qué se descuenta (Seguridad Social e IRPF)', ['seguridad social', 'irpf', 'deduccion', 'retencion', 'descuent']),
      K('la fórmula o que el neto es lo que llega', ['menos', 'resta', 'llega', 'cobra', 'cuenta'])
    ]
  },
  {
    id: 'l04', mod: '5', star: false, mins: 8,
    title: 'Seguridad Social y cotizaciones',
    idea: 'Con la Seguridad Social, trabajadores y empresas pagan juntos para cubrir pensiones, bajas, paro y sanidad. Para la empresa, contratar cuesta más que el bruto, porque además paga su parte.',
    points: [
      'Cotizar es pagar un porcentaje del salario a la Seguridad Social. Lo pagan los dos: la empresa y el trabajador.',
      'Qué cubre: jubilación, incapacidad y bajas por enfermedad, desempleo (paro), accidentes de trabajo y permisos por nacimiento y cuidado. Cuanto más cotizas, más derechos acumulas.',
      'En 2026 el trabajador paga en torno al 6,5 % y la empresa en torno al 30,65 % más una cuota por accidentes de trabajo que depende de la actividad. Esa parte de la empresa no sale en la nómina del trabajador.',
      'Hay una base mínima y una máxima: en 2026 la máxima ronda los 5.100 € al mes, y por encima de eso ya no se cotiza más por contingencias comunes.',
      'La empresa debe dar de alta a la persona en la Seguridad Social antes de que empiece a trabajar; trabajar sin alta es una infracción grave. Las autónomas cotizan por su cuenta en el RETA.'
    ],
    ex: {
      est: 'Tu amiga cobra 1.500 € brutos al mes. Para la cafetería donde trabaja, ella cuesta más de 1.900 €, porque además del bruto el local paga su parte de la Seguridad Social.',
      online: 'Si crecieras con {plat} y contratases a una persona, calcula siempre bruto + Seguridad Social de empresa: ese es el coste real, no solo lo que ella ve en la nómina.',
      freelance: 'Si trabajas como autónoma, pagas tu cuota en el RETA, y si contratas a alguien, además pagas la parte de empresa por esa persona.'
    },
    anim: { type: 'factors', labels: ['Empresa', 'Trabajador', 'Seguridad Social', 'Prestaciones'] },
    quiz: [
      Q('¿Quién paga las cotizaciones de un trabajador por cuenta ajena?', ['Solo el trabajador', 'Solo la empresa', 'Los dos, cada uno su parte', 'Hacienda'], 2, 'Empresa y trabajador cotizan cada uno su parte.'),
      Q('¿Cuál de estas cosas cubre la Seguridad Social?', ['Pensión de jubilación', 'Vacaciones pagadas', 'Gastos del alquiler', 'Regalos de empresa'], 0, 'Cubre pensiones, bajas, paro y más.'),
      Q('La empresa paga en torno al…', ['6 % del salario', '30 % del salario además del bruto', '0 %', '100 % del neto'], 1, 'La parte de empresa ronda el 30 % del salario bruto (más accidentes de trabajo).'),
      Q('¿Cuándo debe darse de alta a una persona contratada?', ['Cuando cobre', 'Antes de empezar a trabajar', 'Al cabo de un mes', 'Solo si dura más de un año'], 1, 'El alta es previa al inicio del trabajo.'),
      N('Un empleado tiene un salario bruto de 1.800 € al mes. La empresa paga además un 30,65 % de Seguridad Social (sin contar accidentes de trabajo). ¿Cuál es el coste total mensual de ese empleado para la empresa, en €?', 2351.7, 0.5, '30,65 % de 1.800 = 551,70 €. Coste total = 1.800 + 551,70 = 2.351,70 €.')
    ],
    keys: [
      K('que cotizan empresa y trabajador', ['empresa', 'trabajador', 'cotiz']),
      K('qué cubre (pensión, paro, baja)', ['pension', 'paro', 'baja', 'jubilacion', 'desempleo', 'prestacion']),
      K('que el coste para la empresa es mayor que el bruto', ['coste', 'mas que', 'ademas', 'bruto'])
    ]
  },
  {
    id: 'l05', mod: '5', star: false, mins: 8,
    title: 'Despido y finiquito',
    idea: 'El finiquito es el pago de lo que la empresa te debe cuando acaba el contrato. La indemnización es otra cosa: solo existe en algunos casos de despido o de fin de contrato.',
    points: [
      'Finiquito (liquidación): los días trabajados del último mes, las vacaciones no disfrutadas y la parte proporcional de las pagas extra si no están prorrateadas. Se paga siempre, aunque te vayas tú.',
      'Dimisión: te vas tú, con el preaviso que marque el convenio. Cobras el finiquito, pero ni indemnización ni, en general, paro.',
      'Despido disciplinario por incumplimiento grave: si el despido es procedente, no hay indemnización. Si es improcedente, 33 días de salario por año trabajado, con tope de 24 mensualidades.',
      'Despido objetivo (por causas económicas, técnicas u organizativas): 20 días de salario por año, con tope de 12 mensualidades, y 15 días de preaviso. Fin de contrato temporal: 12 días por año.',
      'Para reclamar un despido tienes 20 días hábiles. Si no estás de acuerdo con el finiquito, firma "no conforme" en lugar de callarte, y consulta un sindicato o un abogado laboralista.'
    ],
    ex: {
      est: 'Dejas tu trabajo de verano a mitad de mes: cobrarás los días que trabajaste y las vacaciones sin disfrutar, pero ninguna indemnización, porque te fuiste tú.',
      online: 'Si despides a la persona que te ayuda con los envíos de {plat}, no basta con decírselo: tienes que dar una causa, una carta y calcular finiquito e indemnización.',
      freelance: 'Si te despiden de una productora, apunta la fecha de la carta: desde ahí cuentan los 20 días hábiles para reclamar.'
    },
    anim: { type: 'funnel', labels: ['Termina el contrato', 'Finiquito', 'Indemnización (si corresponde)'] },
    quiz: [
      Q('¿Qué incluye normalmente un finiquito?', ['Solo la indemnización', 'Días trabajados, vacaciones sin disfrutar y pagas extra proporcionales', 'El sueldo de los próximos meses', 'Nada si dimites'], 1, 'Es la liquidación de lo pendiente.'),
      Q('Dimites voluntariamente. ¿Qué te corresponde?', ['Finiquito, sin indemnización', 'Indemnización de 33 días por año', 'Nada', 'Indemnización de 20 días por año'], 0, 'Al dimitir cobras el finiquito, pero no hay indemnización.'),
      Q('¿Cuántos días de salario por año de trabajo se pagan en un despido improcedente?', ['12', '20', '33', '45 siempre'], 2, 'Son 33 días por año, con tope de 24 mensualidades.'),
      Q('¿De cuánto es el plazo para reclamar contra un despido?', ['20 días hábiles', '1 año', '3 días', 'No hay plazo'], 0, 'Son 20 días hábiles desde el despido.'),
      N('Una trabajadora cobra 1.500 € brutos al mes (pagas prorrateadas) y deja la empresa. Trabajó 12 días del último mes y le quedan 5 días de vacaciones sin disfrutar. Usa un salario diario de 1.500 ÷ 30. ¿Cuánto es su finiquito, en €?', 850, 0.5, 'Salario diario = 50 €. Días trabajados: 12 × 50 = 600 €. Vacaciones: 5 × 50 = 250 €. Finiquito = 850 €.')
    ],
    keys: [
      K('qué es el finiquito', ['finiquito', 'liquidacion', 'pendiente']),
      K('que la indemnización es distinta', ['indemniz', 'improcedente', 'dias por ano', '33', '20 dias']),
      K('qué pasa si dimites o hay despido', ['dimit', 'despid', 'procedente'])
    ]
  },
  {
    id: 'l06', mod: '5', star: true, mins: 9,
    title: 'IVA',
    idea: 'El IVA es un impuesto sobre lo que se consume. Lo paga quien compra, pero lo cobra y lo ingresa en Hacienda quien vende: tú no pierdes dinero, solo lo recoges y lo entregas.',
    points: [
      'Tipos en España: general 21 %, reducido 10 % (por ejemplo, hostelería y transporte de viajeros) y superreducido 4 % (pan, leche, huevos, frutas, verduras y libros).',
      'IVA repercutido: el que cobras a tus clientes. IVA soportado: el que pagas en tus compras y gastos del negocio. Cada trimestre se ingresa: repercutido − soportado.',
      'Si el soportado es mayor que el repercutido, no pagas: el resultado es negativo y se compensa o devuelve. Se presenta con el modelo 303 (del 1 al 20 de abril, julio y octubre, y hasta el 30 de enero).',
      'Hay actividades exentas, como la educación o los servicios sanitarios, y no cobran IVA.',
      'Vendiendo a consumidores de otros países de la UE, desde julio de 2021 se aplica el IVA del país del cliente a partir de 10.000 € al año de ventas, y se declara con la ventanilla única (OSS).'
    ],
    ex: {
      est: 'Un café de 1,10 € en una cafetería lleva IVA incluido: la tienda se queda con 1 € y entrega 0,10 € a Hacienda (tipo 10 %).',
      online: 'Si vendes en {plat} un producto de 100 € + IVA, cobras 121 €. Los 21 € no son tuyos: son del IVA que ingresas, tras restar el IVA de tus compras.',
      freelance: 'Si facturas 1.000 € por un vídeo, añade 21 % de IVA: 1.210 € en total. El cliente paga los 1.210 € y tú ingresas 210 € al trimestre, menos el IVA de tus gastos.'
    },
    anim: { type: 'factors', labels: ['IVA repercutido', 'IVA soportado', 'Diferencia', 'Hacienda'] },
    quiz: [
      Q('¿Cuál es el tipo general del IVA en España?', ['4 %', '10 %', '21 %', '25 %'], 2, 'El tipo general es el 21 %.'),
      Q('¿Quién soporta realmente el IVA en una venta a un consumidor?', ['La empresa', 'El consumidor', 'Hacienda', 'El banco'], 1, 'Lo paga quien compra; la empresa solo lo cobra y lo ingresa.'),
      Q('Cobras 2.000 € de IVA a tus clientes y pagas 800 € de IVA en tus compras. ¿Cuánto ingresas?', ['2.000 €', '800 €', '1.200 €', '2.800 €'], 2, 'Repercutido − soportado = 2.000 − 800 = 1.200 €.'),
      Q('¿Qué tipo de IVA tiene normalmente el pan?', ['4 %', '10 %', '21 %', 'Exento'], 0, 'El pan es superreducido, el 4 %.'),
      N('Emites una factura por servicios con una base imponible de 400 € y un IVA del 21 %. ¿Cuánto es el IVA de esa factura, en €?', 84, 0.05, '21 % de 400 = 84 €. El total de la factura sería 484 €.')
    ],
    keys: [
      K('qué es el IVA y quién lo paga', ['iva', 'consum', 'compra']),
      K('repercutido menos soportado', ['repercut', 'soportad', 'diferencia', 'restar']),
      K('algún tipo (21, 10, 4)', ['21', '10', '4 ', 'general', 'reducido'])
    ]
  },
  {
    id: 'l07', mod: '5', star: true, mins: 10,
    title: 'IRPF e impuesto de sociedades',
    idea: 'El IRPF es el impuesto sobre la renta de las personas: cuanto más ganas, mayor porcentaje pagas, pero solo por la parte que supera cada tramo. El impuesto de sociedades es el equivalente para las empresas con forma de sociedad.',
    points: [
      'IRPF progresivo: tramos con tipos crecientes. Como referencia usamos la escala general (estatal + autonómica por defecto): 19 % hasta 12.450 €, 24 % hasta 20.200 €, 30 % hasta 35.200 €, 37 % hasta 60.000 €, 45 % hasta 300.000 € y 47 % por encima. Cada comunidad puede variar los tramos.',
      'Un tramo solo se aplica a la parte que lo supera: si cruzas a un tramo mayor, no pagas ese tipo por todo tu dinero.',
      'Una autónoma paga IRPF por sus beneficios (ingresos − gastos deducibles): cada trimestre adelanta el 20 % (modelo 130) y, en la renta anual (abril a junio), se ajusta. Si facturas a empresas, estas suelen retenerte el 15 %, y el 7 % durante los tres primeros años de actividad.',
      'Impuesto de sociedades (IS): lo paga la sociedad (SL, SA) por su beneficio. El tipo general es el 25 %; las empresas nuevas pueden tener el 15 % los dos primeros años con beneficios, y las microempresas y pymes tienen tipos reducidos.',
      'La base: ingresos menos gastos deducibles. Si no tienes factura de un gasto, normalmente no se puede deducir.'
    ],
    ex: {
      est: 'Si ganas 20.000 € al año, no pagas el 24 % de los 20.000 €: pagas el 19 % de los primeros 12.450 € y el 24 % solo de lo que pasa de ahí.',
      online: 'Si tu tienda en {plat} deja 15.000 € de beneficio al año, el IRPF sale de ese beneficio, no de lo que vendes: por eso guardar facturas de gastos baja lo que pagas.',
      freelance: 'Cuando le facturas a una productora, en la factura verás una retención del 15 %, o del 7 % si llevas menos de tres años. Es dinero que ya adelantaste a Hacienda.'
    },
    anim: { type: 'funnel', labels: ['Ingresos', 'Menos gastos', 'Base', 'Tramos', 'Cuota'] },
    quiz: [
      Q('Un IRPF progresivo significa que…', ['Todos pagan lo mismo', 'Se paga un porcentaje mayor cuanto más se gana', 'Solo pagan las empresas', 'Se paga menos cuanto más se gana'], 1, 'Los tipos suben con los tramos de renta.'),
      Q('Al pasar a un tramo mayor, ¿qué ocurre con el dinero de los tramos anteriores?', ['Todo se grava al nuevo tipo', 'Sigue pagando el tipo de su tramo', 'Queda exento', 'Se devuelve'], 1, 'Cada tramo grava solo la parte que le corresponde.'),
      Q('¿Qué paga una SL sobre su beneficio?', ['IRPF', 'Impuesto de sociedades (25 % de tipo general)', 'Solo IVA', 'Nada hasta 100.000 €'], 1, 'Las sociedades tributan por el impuesto de sociedades.'),
      Q('Una autónoma tiene 30.000 € de ingresos y 10.000 € de gastos deducibles. ¿Sobre qué cantidad calcula el IRPF?', ['30.000 €', '10.000 €', '20.000 €', '40.000 €'], 2, 'La base es ingresos menos gastos: 20.000 €.'),
      N('Aplica la escala de referencia (19 % hasta 12.450 €; 24 % de 12.450 a 20.200 €; 30 % de 20.200 a 35.200 €) a una base de 30.000 €. ¿Cuánta cuota sale, en €?', 7165.5, 1, '12.450 × 19 % = 2.365,50. (20.200 − 12.450) × 24 % = 1.860. (30.000 − 20.200) × 30 % = 2.940. Total = 7.165,50 €.')
    ],
    keys: [
      K('que el IRPF es progresivo y por tramos', ['progresiv', 'tramo']),
      K('qué es el impuesto de sociedades', ['sociedad', 'empresa', 'beneficio', '25']),
      K('que la base son ingresos menos gastos', ['gasto', 'ingreso', 'base', 'beneficio', 'deduc'])
    ]
  },
  {
    id: 'l08', mod: '5', star: true, mins: 9,
    title: 'Facturas, plazos y obligaciones de un negocio',
    idea: 'Una factura es el documento que prueba una venta y sirve para cobrar, declarar el IVA y deducir gastos. Si está incompleta, puede darte problemas con el cliente y con Hacienda.',
    points: [
      'Una factura completa lleva: número (y serie), fecha, tus datos y los del cliente (nombre, NIF, dirección), descripción de lo vendido, base imponible, tipo y cuota de IVA, retención de IRPF si aplica, y el total.',
      'Se emite al hacer la operación o, si el cliente es una empresa, a más tardar el día 16 del mes siguiente. Los tickets simplificados valen para ventas pequeñas a particulares.',
      'Guarda las facturas al menos 4 años para Hacienda, y los libros contables 6 años. Numera siempre de forma correlativa y no dejes huecos.',
      'Cobros: entre empresas, el plazo máximo de pago es de 60 días, y si se retrasan tienes derecho a intereses de demora. Mejor poner por escrito la fecha y la forma de pago.',
      'Calendario de una autónoma: cada trimestre, IVA (modelo 303) y pago a cuenta del IRPF (modelo 130); en el año, la renta, de abril a junio. Una SL añade el impuesto de sociedades, en julio. Hacienda está implantando sistemas de facturación verificable (Verifactu): comprueba la fecha que te toca.'
    ],
    ex: {
      est: 'El recibo de un café es un ticket simplificado. Si pides factura para tu empresa, el local tiene que incluir tu NIF y desglosar el IVA.',
      online: 'En tu tienda de {plat}, cada pedido de un cliente particular puede ir con ticket, pero si una empresa te lo pide, necesitas emitir factura completa con su NIF y su dirección.',
      freelance: 'Tu factura a una productora debe llevar tu base, el 21 % de IVA, la retención del 15 % (o 7 %) y el total a cobrar. Si no incluyes la retención, el cliente te pagará una cantidad distinta de la que esperas.'
    },
    anim: { type: 'funnel', labels: ['Vendes', 'Emites factura', 'Cobras', 'Declaras'] },
    quiz: [
      Q('¿Qué dato NO puede faltar en una factura?', ['Número y fecha', 'Tu color favorito', 'El precio de coste', 'Tu cuenta personal de redes'], 0, 'Número, fecha, datos de las partes, descripción, IVA y total son obligatorios.'),
      Q('¿Cuánto tiempo conviene guardar las facturas para Hacienda?', ['1 mes', '6 meses', 'Al menos 4 años', 'No hace falta'], 2, 'Hacienda puede revisar hasta 4 años atrás.'),
      Q('Una factura por 1.000 € de base, con IVA del 21 %, lleva un total de…', ['1.021 €', '1.210 €', '1.200 €', '790 €'], 1, '1.000 + 21 % (210) = 1.210 €.'),
      Q('Tu cliente, una empresa, te paga a los 90 días. ¿Qué dice la ley como plazo máximo de pago entre empresas?', ['30 días siempre', '60 días', '120 días', 'No hay límite'], 1, 'El plazo máximo es de 60 días.'),
      N('Haces una factura a una productora: base imponible de 800 €, IVA del 21 % y una retención de IRPF del 15 %. ¿Cuánto cobrarás en total, en €?', 848, 0.05, 'IVA: 21 % de 800 = 168 €. Retención: 15 % de 800 = 120 €. Total = 800 + 168 − 120 = 848 €.')
    ],
    keys: [
      K('qué lleva una factura correcta', ['numero', 'fecha', 'nif', 'iva', 'base', 'total', 'datos']),
      K('plazos o cuánto guardarlas', ['plazo', '4 anos', 'cuatro', 'guardar', '60 dias', 'trimestr']),
      K('alguna obligación (IVA, IRPF, renta, sociedades)', ['iva', 'irpf', 'renta', 'sociedades', 'trimestr', 'modelo'])
    ]
  }
];

export const legalExtra = {
  l01: [
    Q('Vendes un cuaderno estándar y un cliente lo devuelve a los 12 días sin explicar el motivo. ¿Tienes que aceptarlo?', ['No, porque ya pasó una semana', 'Sí: está dentro de los 14 días naturales', 'Solo si estaba defectuoso', 'Solo si compra otro'], 1, 'El desistimiento permite devolver en 14 días naturales sin dar motivo.'),
    Q('Tu web no dice quién eres ni cuánto cuesta el envío hasta el último paso. ¿Qué falla?', ['Nada, se puede decir luego', 'El deber de informar antes de que compren', 'El IVA', 'La garantía'], 1, 'La información previa (identidad, precio total y condiciones) es obligatoria.')
  ],
  l02: [
    Q('Una empresa encadena contratos temporales de 3 meses a la misma persona durante dos años para el mismo puesto. ¿Qué es lo probable?', ['Es correcto', 'Se considera fraude y el contrato puede pasar a indefinido', 'Es un contrato de formación', 'Es un fijo discontinuo automáticamente'], 1, 'Sin causa real, la temporalidad abusiva se transforma en indefinido.'),
    Q('Te contratan con periodo de prueba en una empresa de 10 personas, para un puesto no técnico. ¿Cuánto puede durar como máximo, salvo convenio?', ['1 mes', '3 meses', '6 meses', '1 año'], 1, 'En empresas de menos de 25 personas, para no técnicos, el máximo es de 3 meses.')
  ],
  l03: [
    Q('Si tu bruto anual es de 21.000 € y te pagan en 14 pagas, ¿cuánto es el bruto de cada paga?', ['1.500 €', '1.750 €', '2.000 €', '1.400 €'], 0, '21.000 ÷ 14 = 1.500 €.'),
    Q('Una nómina muestra un bruto de 2.000 € y un neto de 1.650 €. ¿Qué son los 350 € de diferencia?', ['Un error de la empresa', 'Seguridad Social e IRPF que se descuentan', 'Un préstamo', 'El coste de la empresa'], 1, 'La diferencia son las deducciones: Seguridad Social e IRPF.')
  ],
  l04: [
    Q('Alguien trabaja sin alta, "en negro". ¿Qué pierde?', ['Nada', 'Cotización para la jubilación, el paro y las bajas', 'Solo impuestos', 'Las vacaciones'], 1, 'Sin alta no cotiza, y no suma derechos ni protección.'),
    Q('La empresa paga 551,70 € de Seguridad Social por un empleado de 1.800 € brutos. ¿Qué porcentaje es?', ['Un 6,5 %', 'Un 15 %', 'Un 30,65 %', 'Un 50 %'], 2, '551,70 ÷ 1.800 = 0,3065.')
  ],
  l05: [
    Q('Una empleada con 3 años de antigüedad y 18.000 € brutos al año sufre un despido improcedente. ¿Cuánto es su indemnización aproximada (33 días por año)?', ['Unos 1.500 €', 'Unos 4.900 €', 'Unos 9.000 €', 'Unos 18.000 €'], 1, '18.000 ÷ 365 = 49,3 € al día. 49,3 × 33 × 3 ≈ 4.882 €.'),
    Q('Te despiden y firmas el recibo del finiquito. ¿Qué te conviene hacer si no estás de acuerdo con la cantidad?', ['Firmar sin más', 'Firmar "no conforme" y consultar', 'No firmar y no volver', 'Pagar a la empresa'], 1, 'Firmar "no conforme" mantiene abierta la reclamación.')
  ],
  l06: [
    Q('Una factura de 250 € de base con IVA del 21 % tiene un total de…', ['271 €', '302,50 €', '300 €', '250 €'], 1, '21 % de 250 = 52,50. Total: 302,50 €.'),
    Q('En un trimestre repercutes 600 € de IVA y soportas 900 €. ¿Qué pasa?', ['Pagas 300 €', 'Pagas 1.500 €', 'No pagas: te sale a compensar 300 €', 'Debes 600 €'], 2, '600 − 900 = −300: no ingresas; se compensa o devuelve.')
  ],
  l07: [
    Q('Una SL gana 40.000 € netos de beneficio antes de impuestos con un tipo del 25 %. ¿Cuánto paga de impuesto de sociedades?', ['4.000 €', '10.000 €', '12.000 €', '25.000 €'], 1, '25 % de 40.000 = 10.000 €.'),
    Q('Facturas a una empresa y te retienen un 15 % de IRPF. ¿Qué significa?', ['Pierdes ese dinero', 'Ya adelantaste ese IRPF y se descuenta de tu declaración', 'Es un recargo', 'Es el IVA'], 1, 'La retención es un adelanto del IRPF que luego se regulariza en la renta.')
  ],
  l08: [
    Q('Tu cliente te pide una factura y a ti se te olvida poner su NIF. ¿Qué problema trae?', ['Ninguno', 'Puede no valer para deducir el IVA ni el gasto', 'Cobras más', 'Se anula la venta'], 1, 'Sin los datos del cliente, la factura puede no ser válida para deducir.'),
    Q('¿Por qué conviene numerar las facturas de forma correlativa y sin huecos?', ['Por estética', 'Porque Hacienda espera ver una serie ordenada y sin saltos', 'Porque sube el IVA', 'Para cobrar antes'], 1, 'Una serie ordenada demuestra que no se ocultan ventas.')
  ]
};

export const legalTerms = {
  l01: { terms: ['contrato', 'compraventa', 'desistimiento', 'garantia', 'consumidor', 'devolucion', 'informacion', 'aviso legal', 'privacidad', 'rgpd', 'cookies', 'personalizado'],
    bad: [['\\b(desistimiento|devolucion)\\b[^.]{0,30}\\b(6 meses|un ano|1 ano|30 dias)', 'El desistimiento a consumidores es de 14 días naturales.'], ['\\bgarantia\\b[^.]{0,30}\\b(6 meses|1 ano|un ano)\\b[^.]{0,20}\\bnuev', 'En productos nuevos la garantía legal es de 3 años.']],
    good: ['14[^.]{0,20}dias', '(garantia)[^.]{0,30}(3|tres)', '(vendedor|vendedora|tu)[^.]{0,30}(responde|responsable)'] },
  l02: { terms: ['contrato', 'indefinido', 'temporal', 'fijo discontinuo', 'formativo', 'parcial', 'periodo de prueba', 'convenio', 'falso autonomo', 'dependencia', 'ajenidad', 'sustitucion', 'produccion'],
    bad: [['\\b(temporal)\\b[^.]{0,30}\\b(sin causa|cuando quiera|siempre)', 'El temporal solo se permite por causa real: producción o sustitución.']],
    good: ['indefinido[^.]{0,30}(general|regla|normal)', 'temporal[^.]{0,30}(causa|produccion|sustitucion)', 'falso autonomo'] },
  l03: { terms: ['bruto', 'neto', 'liquido', 'nomina', 'seguridad social', 'irpf', 'retencion', 'deducciones', 'prorrata', 'prorrateadas', 'pagas extra', 'devengos'],
    bad: [['\\b(neto)\\b[^.]{0,20}\\b(mas|mayor)\\b[^.]{0,15}\\bque (el )?bruto', 'El neto siempre es menor que el bruto: se le restan deducciones.']],
    good: ['neto[^.]{0,30}(bruto)[^.]{0,30}(menos|resta|quitando)', 'bruto[^.]{0,40}(seguridad social|irpf)'] },
  l04: { terms: ['seguridad social', 'cotizar', 'cotizacion', 'empresa', 'trabajador', 'pension', 'paro', 'desempleo', 'baja', 'alta', 'base de cotizacion', 'reta', 'coste'],
    bad: [['\\b(solo)\\b[^.]{0,15}\\b(trabajador|empresa)\\b[^.]{0,15}\\b(cotiza|paga)', 'Cotizan los dos: la empresa y el trabajador.']],
    good: ['(empresa)[^.]{0,30}(trabajador)[^.]{0,30}(cotiz|pag)', 'alta[^.]{0,30}(antes|empezar)'] },
  l05: { terms: ['finiquito', 'indemnizacion', 'despido', 'improcedente', 'procedente', 'objetivo', 'dimision', 'preaviso', 'vacaciones', 'pagas extra', 'antiguedad', 'no conforme'],
    bad: [['\\b(finiquito)\\b[^.]{0,20}\\b(es|igual)\\b[^.]{0,15}\\bindemnizacion', 'El finiquito es la liquidación de lo pendiente; la indemnización es distinta.']],
    good: ['finiquito[^.]{0,40}(vacaciones|dias trabajados|pendiente)', 'improcedente[^.]{0,30}33', 'objetivo[^.]{0,30}20'] },
  l06: { terms: ['iva', 'repercutido', 'soportado', 'tipo general', 'reducido', 'superreducido', 'modelo 303', 'trimestre', 'base imponible', 'cuota', 'exento', 'oss'],
    bad: [['\\b(iva)\\b[^.]{0,25}\\b(lo paga|paga)\\b[^.]{0,15}\\b(el vendedor|la empresa)\\b', 'Quien soporta el IVA es el consumidor final; la empresa lo cobra y lo ingresa.']],
    good: ['repercutido[^.]{0,30}(menos|resta)[^.]{0,20}soportado', 'iva[^.]{0,30}21', 'consumidor[^.]{0,30}(paga|soporta)'] },
  l07: { terms: ['irpf', 'progresivo', 'tramo', 'tramos', 'tipo', 'base', 'ingresos', 'gastos deducibles', 'sociedades', 'retencion', 'pago fraccionado', 'cuota'],
    bad: [['\\b(tramo)\\b[^.]{0,30}\\b(todo|todos)\\b[^.]{0,15}\\b(dinero|ingresos)', 'Cada tramo solo grava la parte que lo supera, no todos tus ingresos.']],
    good: ['tramo[^.]{0,40}(parte|solo|supera)', 'sociedades[^.]{0,30}(beneficio|25)', 'ingresos[^.]{0,20}(menos|gastos)'] },
  l08: { terms: ['factura', 'numero', 'nif', 'base imponible', 'iva', 'retencion', 'total', 'plazo', 'cobro', 'modelo 303', 'modelo 130', 'trimestre', 'verifactu'],
    bad: [['\\b(factura)\\b[^.]{0,25}\\b(sin|no hace falta)\\b[^.]{0,15}\\b(nif|datos)', 'La factura completa lleva los datos de las dos partes, incluido el NIF.']],
    good: ['factura[^.]{0,40}(numero|fecha|nif)', 'guardar[^.]{0,20}(4|cuatro)'] }
};

export const legalCards = {
  l01: [['Desistimiento', 'Derecho del consumidor a devolver en 14 días naturales sin dar motivo'], ['Garantía legal', '3 años en productos nuevos; en segunda mano, 2 (pactable a 1)'], ['Deber de informar', 'Antes de comprar: quién eres, precio final, plazos y condiciones'], ['Aviso legal', 'Texto de la web con tus datos y condiciones de uso y compra']],
  l02: [['Contrato indefinido', 'Sin fecha de fin; es el contrato general'], ['Fijo discontinuo', 'Indefinido para trabajos que se repiten por temporadas'], ['Temporal', 'Solo por circunstancias de la producción o por sustitución'], ['Falso autónomo', 'Quien factura como autónomo pero trabaja con dependencia y ajenidad']],
  l03: [['Salario bruto', 'Lo que se gana antes de deducciones'], ['Salario neto', 'Lo que llega a la cuenta: bruto menos Seguridad Social e IRPF'], ['Retención IRPF', 'Adelanto del impuesto que la empresa descuenta y paga a Hacienda'], ['Prorrata de pagas', 'Repartir las pagas extra en las 12 nóminas']],
  l04: [['Cotización', 'Porcentaje del salario que se paga a la Seguridad Social'], ['Coste total del empleado', 'Bruto más la Seguridad Social a cargo de la empresa'], ['Base máxima', 'Tope mensual sobre el que se cotiza (unos 5.100 € en 2026)'], ['Alta en la Seguridad Social', 'Registro previo al inicio del trabajo']],
  l05: [['Finiquito', 'Liquidación de lo pendiente: días trabajados, vacaciones y pagas proporcionales'], ['Indemnización', 'Compensación por algunos despidos o fines de contrato'], ['Despido improcedente', '33 días de salario por año, máximo 24 mensualidades'], ['Despido objetivo', '20 días por año, máximo 12 mensualidades']],
  l06: [['IVA repercutido', 'El que cobras a tus clientes'], ['IVA soportado', 'El que pagas en tus compras y gastos'], ['Tipo general del IVA', '21 %; hay reducido (10 %) y superreducido (4 %)'], ['Modelo 303', 'Declaración trimestral del IVA']],
  l07: [['IRPF progresivo', 'Tipo creciente por tramos de renta'], ['Base imponible', 'Ingresos menos gastos deducibles'], ['Impuesto de sociedades', 'Impuesto de las sociedades sobre su beneficio (25 % de tipo general)'], ['Retención', 'Parte del IRPF que paga quien te paga a ti, por adelantado']],
  l08: [['Factura completa', 'Número, fecha, datos de ambas partes, descripción, base, IVA y total'], ['Factura simplificada', 'Ticket para ventas pequeñas, sin los datos del cliente'], ['Morosidad', 'Retraso en el pago: máximo 60 días entre empresas'], ['Modelo 130', 'Pago trimestral a cuenta del IRPF de las autónomas']]
};
