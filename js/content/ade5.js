// MÓDULO 7 · MERCADOS E INVERSIÓN (d01–d09) y MÓDULO 8 · MARKETING (e01–e05).
// Contenido para aprender, no asesoramiento financiero: invertir tiene riesgo y las rentabilidades pasadas no garantizan las futuras.
const Q = (q, o, a, why) => ({ q, o, a, why });
const N = (q, a, tol, why) => ({ q, o: [], num: true, a, tol, why });
const K = (label, any) => ({ label, any });

export const inv = [
  {
    id: 'd01', mod: '7', star: true, mins: 8,
    title: 'Cómo es el trabajo de un gestor',
    idea: 'Un gestor de inversiones (gestor de carteras o de fondos) decide en qué invertir el dinero de otras personas para conseguir rentabilidad con un riesgo controlado, siguiendo unas reglas pactadas.',
    points: [
      'Tipos: gestor de un fondo de inversión (decide para miles de partícipes), gestor de carteras o banca privada (para clientes concretos) y gestor patrimonial independiente. Detrás hay analistas que estudian empresas y mercados.',
      'Trabaja con un mandato o folleto que fija qué puede comprar, cuánto riesgo puede asumir y con qué índice se le compara (el benchmark).',
      'Una gestión activa intenta batir al mercado eligiendo valores; una gestión pasiva (indexada) copia un índice con costes muy bajos.',
      'Su día a día: leer noticias y resultados de empresas, revisar la cartera, hablar con analistas y directivos, decidir compras y ventas, controlar el riesgo y explicar los resultados a los clientes.',
      'En España, la CNMV supervisa los fondos y gestoras. Para asesorar a clientes se exige una certificación (por ejemplo, EFA o EFPA, o el CFA para análisis).'
    ],
    ex: {
      est: 'Es como la persona que organiza el dinero común de un viaje de fin de curso: tiene unas reglas (no arriesgar el dinero del hotel) y rinde cuentas al grupo.',
      online: 'Si un día tu tienda en {plat} genera excedentes, un gestor te preguntaría para cuándo necesitas el dinero y cuánto riesgo aceptas antes de proponerte nada.',
      freelance: 'Como freelance, tu plan de pensiones o tu fondo indexado lo gestiona alguien con un mandato: comprar acciones de todo el mundo copiando un índice.'
    },
    anim: { type: 'cycle', labels: ['Analizar', 'Decidir', 'Controlar el riesgo', 'Rendir cuentas'] },
    quiz: [
      Q('¿Qué hace un gestor de inversiones?', ['Concede préstamos', 'Decide en qué invertir el dinero de otros con unas reglas', 'Cobra impuestos', 'Hace la contabilidad'], 1, 'Busca rentabilidad con un riesgo controlado.'),
      Q('¿Qué es el benchmark de un fondo?', ['Su comisión', 'El índice con el que se compara su resultado', 'El nombre del gestor', 'Un impuesto'], 1, 'Es la referencia para saber si lo hace bien.'),
      Q('Un fondo que copia el índice S&P 500 con comisiones muy bajas es de gestión…', ['Activa', 'Pasiva o indexada', 'Privada', 'Libre'], 1, 'Copia un índice: gestión pasiva.'),
      Q('¿Quién supervisa los fondos de inversión en España?', ['El Banco Central Europeo', 'La CNMV', 'Hacienda', 'El ayuntamiento'], 1, 'Comisión Nacional del Mercado de Valores.'),
      Q('¿Qué documento fija qué puede comprar el gestor de un fondo?', ['Su currículum', 'El folleto o mandato', 'La factura', 'El balance'], 1, 'Establece la política de inversión.')
    ],
    keys: [
      K('invierte dinero de otros buscando rentabilidad', ['invierte', 'dinero de otros', 'clientes', 'rentabilidad']),
      K('con reglas o riesgo controlado (mandato, benchmark)', ['reglas', 'mandato', 'folleto', 'riesgo', 'benchmark']),
      K('gestión activa o pasiva, o su día a día', ['activa', 'pasiva', 'indexad', 'analiza', 'noticias'])
    ]
  },
  {
    id: 'd02', mod: '7', star: true, mins: 8,
    title: 'Dónde busca información',
    idea: 'Un buen inversor decide con datos, no con rumores. Las fuentes más fiables son las oficiales y las que publica la propia empresa; las redes sociales sirven como pista, nunca como prueba.',
    points: [
      'Información de la empresa: cuentas anuales, informes trimestrales, presentaciones a inversores y la web de relación con inversores.',
      'Reguladores: la CNMV publica hechos relevantes, folletos y los datos fundamentales de cada fondo (el documento DFI o KID); en EE. UU., la SEC.',
      'Datos de mercado y economía: bancos centrales (BCE, Banco de España), INE y Eurostat (inflación, paro, PIB), y terminales profesionales como Bloomberg o Refinitiv.',
      'Prensa económica e informes de analistas: útiles para entender el contexto, pero con sus propios intereses y sesgos.',
      'Señales de alerta: promesas de rentabilidad alta y segura, presión para decidir ya, entidades no registradas en la CNMV (consulta su lista de «chiringuitos financieros») y consejos de influencers que cobran por promocionar.'
    ],
    ex: {
      est: 'Antes de fiarte de un vídeo que dice que una acción "va a explotar", miras las cuentas de la empresa y si quien lo dice está registrado en la CNMV.',
      online: 'Para saber si un proveedor que cotiza en bolsa va bien, buscas su último informe trimestral en su web de inversores.',
      freelance: 'Si un cliente te ofrece pagarte en una criptomoneda "que solo puede subir", es una señal de alerta, no una oportunidad.'
    },
    anim: { type: 'funnel', labels: ['Rumores y redes', 'Prensa y analistas', 'Reguladores', 'Cuentas de la empresa'] },
    quiz: [
      Q('¿Cuál es la fuente más fiable sobre una empresa?', ['Un influencer', 'Sus cuentas e informes oficiales', 'Un foro', 'Un anuncio'], 1, 'Los datos oficiales están auditados y regulados.'),
      Q('¿Dónde compruebas si una entidad está autorizada en España?', ['En la CNMV', 'En Instagram', 'En el INE', 'En el ayuntamiento'], 0, 'La CNMV tiene registros y una lista de entidades no autorizadas.'),
      Q('¿Qué documento resume los datos clave de un fondo?', ['El DFI o KID', 'La nómina', 'El modelo 303', 'La memoria'], 0, 'Datos fundamentales para el inversor.'),
      Q('¿Cuál es una señal de alerta de fraude?', ['Rentabilidad alta y garantizada', 'Informes auditados', 'Registro en la CNMV', 'Comisiones explicadas'], 0, 'Alta rentabilidad sin riesgo no existe.'),
      Q('¿Quién publica en España la inflación y el paro?', ['La CNMV', 'El INE', 'Un banco privado', 'Hacienda'], 1, 'El Instituto Nacional de Estadística.')
    ],
    keys: [
      K('fuentes oficiales (empresa, CNMV, INE, bancos centrales)', ['oficial', 'cnmv', 'ine', 'informe', 'cuentas', 'banco central']),
      K('que las redes no son prueba', ['redes', 'influencer', 'rumor', 'foro', 'pista']),
      K('señales de alerta de fraude', ['alerta', 'fraude', 'garantiz', 'chiringuito', 'prisa'])
    ]
  },
  {
    id: 'd03', mod: '7', star: true, mins: 8,
    title: 'Los pasos del trabajo',
    idea: 'Invertir bien sigue un orden: primero conocer a quien invierte (objetivo, plazo y riesgo), después decidir el reparto (asignación de activos), elegir los productos, y luego vigilar y reequilibrar.',
    points: [
      'Perfil: para qué es el dinero, cuándo se necesitará (horizonte), cuánta caída se soporta sin vender por miedo, y si hay un colchón de emergencia (de 3 a 6 meses de gastos) antes de invertir.',
      'Asignación de activos: qué porcentaje en renta variable, renta fija y liquidez. Es la decisión que más influye en el resultado.',
      'Selección: qué fondos, acciones o bonos concretos, mirando costes, diversificación y calidad.',
      'Seguimiento: revisar periódicamente (no cada día), comparar con el benchmark y controlar que el riesgo sigue siendo el pactado.',
      'Reequilibrio: cuando una parte crece mucho, se vende algo de ella y se compra de lo que quedó atrás para volver al reparto objetivo.'
    ],
    ex: {
      est: 'Si ahorras para un máster dentro de un año, no tiene sentido meterlo en bolsa: el horizonte es corto.',
      online: 'Si quieres invertir los beneficios de tu tienda en {plat}, primero apartas el dinero del stock y de los impuestos; solo inviertes el sobrante a largo plazo.',
      freelance: 'Como tus ingresos varían, primero construyes un colchón de 6 meses de gastos; después inviertes cada mes una cantidad fija.'
    },
    anim: { type: 'funnel', labels: ['Perfil', 'Asignación de activos', 'Selección', 'Seguimiento y reequilibrio'] },
    quiz: [
      Q('¿Qué va primero?', ['Elegir una acción', 'Conocer el objetivo, el plazo y el riesgo', 'Reequilibrar', 'Mirar el precio de hoy'], 1, 'Sin perfil no se puede decidir nada.'),
      Q('¿Qué decisión influye más en el resultado de una cartera?', ['La hora de compra', 'La asignación de activos', 'El banco elegido', 'El color del gráfico'], 1, 'El reparto entre tipos de activos.'),
      Q('Tu cartera era 60 % acciones y 40 % bonos; ahora es 70/30 porque la bolsa subió. ¿Qué es reequilibrar?', ['No hacer nada', 'Vender algo de acciones y comprar bonos para volver al 60/40', 'Vender todo', 'Comprar más acciones'], 1, 'Volver al reparto objetivo.'),
      Q('¿Qué conviene tener antes de invertir?', ['Un préstamo', 'Un colchón de emergencia', 'Muchas tarjetas', 'Nada'], 1, 'De 3 a 6 meses de gastos.'),
      Q('Necesitarás el dinero en 8 meses. ¿Qué encaja mejor?', ['Bolsa', 'Liquidez o renta fija a corto plazo', 'Criptomonedas', 'Acciones de una sola empresa'], 1, 'Horizonte corto: poco riesgo.')
    ],
    keys: [
      K('perfil: objetivo, plazo y riesgo', ['objetivo', 'plazo', 'horizonte', 'riesgo', 'perfil']),
      K('asignación de activos o selección', ['asignacion', 'reparto', 'renta fija', 'renta variable', 'seleccion']),
      K('seguimiento o reequilibrio', ['seguimiento', 'revisar', 'reequilibr', 'vigilar'])
    ]
  },
  {
    id: 'd04', mod: '7', star: false, mins: 9,
    title: 'Interés compuesto e inflación',
    idea: 'Con interés compuesto, los intereses generan a su vez intereses, y con el tiempo el crecimiento se acelera. La inflación hace lo contrario: cada año el mismo dinero compra menos.',
    points: [
      'Interés simple: ganas siempre sobre el capital inicial. Interés compuesto: ganas también sobre los intereses acumulados. Capital final = C × (1 + r)ⁿ.',
      'Regla del 72: dividiendo 72 entre la rentabilidad anual en % sale aproximadamente cuántos años tarda en duplicarse el dinero (al 6 %, unos 12 años).',
      'El tiempo es el ingrediente principal: empezar pronto con poco suele superar a empezar tarde con más.',
      'Inflación: subida general de precios. El BCE intenta mantenerla cerca del 2 % anual. Con un 2 % de inflación, 1.000 € pierden alrededor de un 18 % de poder de compra en 10 años.',
      'Rentabilidad real ≈ rentabilidad nominal − inflación. Una cuenta al 1 % con un 3 % de inflación pierde un 2 % real al año.'
    ],
    ex: {
      est: 'Si a los 20 años apartas 50 € al mes al 6 %, a los 60 tienes casi 100.000 €; si empiezas a los 40, unos 23.000 €. Pones menos de la mitad y obtienes mucho menos.',
      online: 'Si los costes de tu tienda en {plat} suben un 4 % y tus precios siguen igual, tu margen real baja aunque vendas lo mismo.',
      freelance: 'Si llevas tres años cobrando la misma tarifa con una inflación acumulada del 10 %, en realidad cobras un 10 % menos.'
    },
    anim: { type: 'grow', labels: ['Capital', 'Intereses', 'Intereses sobre intereses'] },
    quiz: [
      N('Inviertes 1.000 € al 5 % anual compuesto durante 2 años. ¿Cuánto tienes al final, en €?', 1102.5, 0.5, '1.000 × 1,05² = 1.102,50 €.'),
      N('Con la regla del 72, ¿en cuántos años se duplica el dinero al 8 % anual?', 9, 0.01, '72 ÷ 8 = 9 años.'),
      Q('¿Qué diferencia al interés compuesto del simple?', ['Nada', 'Los intereses generan más intereses', 'Que es más barato', 'Que no tiene riesgo'], 1, 'Se reinvierten los intereses.'),
      N('Tu depósito da un 3 % y la inflación es del 2 %. ¿Rentabilidad real aproximada, en %?', 1, 0.05, '3 − 2 = 1 %.'),
      Q('¿Qué objetivo de inflación tiene el BCE?', ['0 %', 'Cerca del 2 %', '10 %', 'No tiene'], 1, 'Estabilidad de precios en torno al 2 %.')
    ],
    keys: [
      K('interés compuesto: intereses sobre intereses', ['compuesto', 'intereses sobre', 'reinvert', 'acumul']),
      K('la importancia del tiempo o regla del 72', ['tiempo', 'pronto', '72', 'duplic']),
      K('inflación o rentabilidad real', ['inflacion', 'precios', 'real', 'poder de compra'])
    ]
  },
  {
    id: 'd05', mod: '7', star: true, mins: 9,
    title: 'Riesgo, rentabilidad y volatilidad',
    idea: 'A más rentabilidad esperada, más riesgo. No existe una inversión que rinda mucho, sea segura y se pueda sacar cuando quieras a la vez: siempre se sacrifica algo.',
    points: [
      'Riesgo es la posibilidad de que el resultado sea distinto al esperado, incluso perder dinero. Tipos: de mercado, de crédito (que no te paguen), de liquidez (no poder vender), de divisa y de inflación.',
      'Volatilidad: cuánto sube y baja el precio. Se mide con la desviación típica. La bolsa mundial ha tenido una volatilidad de alrededor del 15 % anual.',
      'Caída máxima (drawdown): la mayor bajada desde un máximo. En 2008 muchas bolsas cayeron más de un 50 %. Saber cuánto aguantarías es clave para no vender en el peor momento.',
      'Triángulo de la inversión: rentabilidad, riesgo y liquidez. Mejorar uno suele empeorar otro.',
      'El horizonte reduce el riesgo de la bolsa: en periodos cortos puede ir muy mal; en periodos de 15 años o más, históricamente las pérdidas han sido mucho menos frecuentes (sin garantía).'
    ],
    ex: {
      est: 'Un depósito es como una autopista: llegas tarde pero seguro. La bolsa es una carretera de montaña: puedes llegar antes, pero hay curvas que marean.',
      online: 'Meter todo lo que gana tu tienda de {plat} en una sola acción tecnológica es mucho riesgo: si cae un 40 %, no podrás pagar el stock de Navidad.',
      freelance: 'Si tus ingresos ya son volátiles, quizá prefieras una cartera más tranquila para no sumar sustos.'
    },
    anim: { type: 'breakeven', labels: ['Riesgo', 'Rentabilidad', 'Equilibrio'] },
    quiz: [
      Q('¿Qué relación hay entre rentabilidad y riesgo?', ['Ninguna', 'A más rentabilidad esperada, más riesgo', 'A más rentabilidad, menos riesgo', 'Siempre son iguales'], 1, 'No hay rentabilidad alta sin riesgo.'),
      Q('¿Qué mide la volatilidad?', ['El beneficio', 'Cuánto sube y baja un precio', 'El IVA', 'Los dividendos'], 1, 'La variabilidad, con la desviación típica.'),
      Q('Una inversión promete un 20 % anual garantizado. ¿Qué piensas?', ['Es una gran oportunidad', 'Señal de alerta: alto rendimiento sin riesgo no existe', 'Es normal', 'Es un depósito'], 1, 'Probablemente sea un fraude.'),
      N('Una acción vale 100 €, sube a 150 € y luego cae a 90 €. ¿Cuál es la caída máxima desde el máximo, en %?', 40, 0.05, '(150 − 90) ÷ 150 = 0,40 → 40 %.'),
      Q('¿Qué tres cosas forman el triángulo de la inversión?', ['Precio, marca y color', 'Rentabilidad, riesgo y liquidez', 'IVA, IRPF y sociedades', 'Activo, pasivo y neto'], 1, 'Mejorar una suele empeorar otra.')
    ],
    keys: [
      K('más rentabilidad implica más riesgo', ['mas riesgo', 'relacion', 'rentabilidad', 'riesgo']),
      K('volatilidad o caídas', ['volatil', 'sube y baja', 'caida', 'drawdown', 'desviacion']),
      K('liquidez, horizonte o tipos de riesgo', ['liquidez', 'horizonte', 'plazo', 'credito', 'divisa'])
    ]
  },
  {
    id: 'd06', mod: '7', star: false, mins: 8,
    title: 'Renta fija y renta variable',
    idea: 'Con renta fija prestas dinero a un Estado o a una empresa a cambio de intereses pactados. Con renta variable compras un trozo de una empresa (acciones) y ganas si a la empresa le va bien.',
    points: [
      'Renta fija: Letras del Tesoro (hasta 12 meses), bonos (de 2 a 5 años) y obligaciones del Estado (más de 5 años), y bonos de empresas. El cupón es el interés periódico.',
      'Riesgos de la renta fija: impago (de crédito; las agencias califican con notas como AAA o BBB) y de tipos de interés: si los tipos suben, el precio de los bonos que ya existen baja.',
      'Renta variable: acciones. Ganas por dividendos (reparto de beneficios) y por subida del precio. No hay nada pactado: puede subir o bajar mucho.',
      'Históricamente, a largo plazo, la renta variable ha rendido más que la fija, a cambio de más volatilidad.',
      'Mezclarlas equilibra: la renta fija suele amortiguar las caídas de la bolsa (aunque no siempre; en 2022 cayeron las dos).'
    ],
    ex: {
      est: 'Renta fija es prestarle 100 € a un amigo serio que te devolverá 103 € en un año. Renta variable es poner 100 € en su foodtruck: si va bien, ganas mucho; si cierra, lo pierdes.',
      online: 'Si tu tienda en {plat} creciera y saliera a bolsa, los que compran acciones serían socios; si pides un préstamo, ese banco tiene "renta fija" contigo.',
      freelance: 'Un bono del Estado a 1 año es una forma tranquila de guardar los impuestos que pagarás el próximo año.'
    },
    anim: { type: 'balance', labels: ['Renta fija', 'Renta variable', 'Tu cartera'] },
    quiz: [
      Q('Comprar un bono es…', ['Ser socio de una empresa', 'Prestar dinero a cambio de intereses', 'Comprar una casa', 'Pagar un impuesto'], 1, 'Renta fija: eres acreedor.'),
      Q('Las Letras del Tesoro tienen un plazo de…', ['Hasta 12 meses', '10 años', '30 años', 'Sin plazo'], 0, 'Corto plazo, hasta 12 meses.'),
      Q('Si los tipos de interés suben, el precio de los bonos que ya existen…', ['Sube', 'Baja', 'No cambia', 'Se duplica'], 1, 'Los nuevos pagan más, los antiguos valen menos.'),
      Q('¿Cómo gana dinero quien tiene acciones?', ['Con cupones fijos', 'Con dividendos y subida del precio', 'Con el IVA', 'Con intereses garantizados'], 1, 'Sin nada pactado.'),
      N('Un bono de 1.000 € paga un cupón del 4 % anual. ¿Cuánto cobras de intereses al año, en €?', 40, 0.5, '1.000 × 0,04 = 40 €.')
    ],
    keys: [
      K('renta fija es prestar a cambio de intereses', ['prestar', 'prestamo', 'interes', 'bono', 'letra', 'cupon']),
      K('renta variable es ser propietario (acciones)', ['acciones', 'socio', 'propietario', 'dividend', 'empresa']),
      K('diferencia de riesgo o tipos de interés', ['riesgo', 'tipos', 'volatil', 'precio', 'impago'])
    ]
  },
  {
    id: 'd07', mod: '7', star: false, mins: 8,
    title: 'Fondos de inversión: TER y benchmark',
    idea: 'Un fondo de inversión junta el dinero de muchas personas y un gestor lo invierte. Para elegir uno, lo más importante es cuánto cuesta (TER) y si lo hace mejor o peor que su índice de referencia (benchmark).',
    points: [
      'Compras participaciones; su valor (valor liquidativo) sube o baja con lo que tiene el fondo. Hay fondos de renta fija, variable, mixtos, monetarios e indexados. Los ETF son fondos que cotizan en bolsa.',
      'TER (gastos corrientes): lo que cuesta al año en % de tu dinero, ya descontado del valor. Indexados: alrededor del 0,1–0,3 %; fondos activos: a menudo 1–2 %. Puede haber también comisiones de suscripción o de reembolso.',
      'Benchmark: el índice con el que se compara el fondo. La mayoría de los fondos de gestión activa no consigue batir a su índice a largo plazo después de costes.',
      'Un 1,5 % de diferencia de costes al año parece poco, pero en 30 años puede comerse alrededor de un tercio del resultado final por el efecto compuesto.',
      'En España, los traspasos entre fondos no tributan hasta que se vende (diferimiento fiscal). Los ETF no tienen esa ventaja.'
    ],
    ex: {
      est: 'Es como hacer un bote común para comprar algo grande: cada una tiene su parte, y quien lo gestiona cobra una pequeña comisión.',
      online: 'Si inviertes los beneficios de tu tienda en {plat} en un fondo indexado global con un TER del 0,2 %, compras de una vez un trocito de miles de empresas.',
      freelance: 'Antes de contratar el fondo que te ofrece tu banco, miras su TER en el DFI y lo comparas con un indexado del mismo tipo.'
    },
    anim: { type: 'factors', labels: ['Partícipe 1', 'Partícipe 2', 'Partícipe 3', 'Fondo'] },
    quiz: [
      Q('¿Qué es el TER de un fondo?', ['Su rentabilidad', 'Lo que cuesta al año en % de tu dinero', 'Un impuesto', 'El nombre del gestor'], 1, 'Gastos corrientes totales.'),
      Q('¿Qué suele pasar con los fondos activos frente a su benchmark a largo plazo?', ['Casi todos lo baten', 'La mayoría no lo bate después de costes', 'Son iguales', 'No se compara'], 1, 'Los costes pesan mucho.'),
      N('Inviertes 10.000 € en un fondo con un TER del 1,5 %. ¿Cuánto pagas el primer año, aproximadamente, en €?', 150, 0.5, '10.000 × 0,015 = 150 €.'),
      Q('¿Qué ventaja fiscal tienen los fondos en España?', ['No tributan nunca', 'Los traspasos entre fondos no tributan hasta vender', 'No tienen IVA', 'Ninguna'], 1, 'Diferimiento fiscal en traspasos.'),
      Q('¿Qué es un ETF?', ['Un depósito', 'Un fondo que cotiza en bolsa', 'Un bono', 'Un préstamo'], 1, 'Se compra y vende como una acción.')
    ],
    keys: [
      K('qué es un fondo (dinero de muchos que gestiona alguien)', ['fondo', 'muchas personas', 'gestor', 'participacion']),
      K('el TER o los costes', ['ter', 'coste', 'comision', 'gastos']),
      K('el benchmark o la comparación', ['benchmark', 'indice', 'comparar', 'batir'])
    ]
  },
  {
    id: 'd08', mod: '7', star: true, mins: 8,
    title: 'Diversificación y carteras',
    idea: 'Diversificar es no poner todos los huevos en la misma cesta: repartir el dinero entre muchas empresas, sectores, países y tipos de activos para que un golpe no lo hunda todo.',
    points: [
      'Si una empresa quiebra y tienes 100, pierdes un 1 %; si solo tienes esa, lo pierdes todo. Diversificar reduce el riesgo específico de cada empresa.',
      'El riesgo de mercado (una crisis global) no se elimina diversificando; se gestiona con el reparto entre renta variable, renta fija y liquidez, y con el horizonte.',
      'Correlación: lo que importa es combinar activos que no se mueven igual. Diez bancos españoles no diversifican tanto como bolsa mundial más bonos.',
      'Carteras de ejemplo: conservadora (20–30 % acciones), equilibrada (50–60 %) y dinámica (80–100 %). Una regla orientativa es poner más renta fija cuanto más cerca está la meta.',
      'Un fondo indexado mundial ya contiene miles de empresas de decenas de países: diversificación barata en un solo producto.'
    ],
    ex: {
      est: 'Si estudias solo para una pregunta del examen y cae otra, suspendes. Si repasas todo el temario un poco, nunca te hundes.',
      online: 'Si tu tienda depende solo de {plat} y cambia el algoritmo, se hunden tus ventas. Vender también por tu web o redes es diversificar.',
      freelance: 'Tener 4 clientes medianos en vez de 1 grande es diversificar tus ingresos.'
    },
    anim: { type: 'ring', labels: ['Acciones España', 'Acciones mundo', 'Bonos', 'Liquidez', 'Sectores'] },
    quiz: [
      Q('¿Qué es diversificar?', ['Comprar una sola acción muy buena', 'Repartir entre muchos activos para reducir riesgo', 'Vender todo', 'Invertir solo en bonos'], 1, 'No todo en la misma cesta.'),
      Q('¿Qué riesgo NO se elimina diversificando?', ['El de una empresa concreta', 'El de mercado (crisis global)', 'El de un sector', 'Ninguno'], 1, 'Una crisis afecta a casi todo.'),
      Q('¿Qué cartera diversifica más?', ['5 bancos españoles', 'Un fondo de bolsa mundial y bonos', '1 tecnológica', '3 eléctricas'], 1, 'Distintos países, sectores y activos.'),
      N('Tienes 20.000 € y quieres una cartera 60 % acciones y 40 % bonos. ¿Cuánto pones en bonos, en €?', 8000, 0.5, '20.000 × 0,40 = 8.000 €.'),
      Q('Faltan 2 años para tu meta. ¿Qué cartera encaja mejor?', ['Dinámica, 100 % acciones', 'Conservadora, más renta fija', 'Una sola acción', 'Criptomonedas'], 1, 'Horizonte corto, menos riesgo.')
    ],
    keys: [
      K('repartir entre muchos activos', ['repartir', 'reparto', 'cesta', 'muchas', 'variedad']),
      K('reduce el riesgo de una empresa o sector', ['riesgo', 'reduce', 'empresa', 'sector', 'pais']),
      K('correlación o tipo de cartera', ['correlac', 'conservador', 'equilibrad', 'dinamic', 'indexad', 'bonos'])
    ]
  },
  {
    id: 'd09', mod: '7', star: true, mins: 10,
    title: 'Simulador de cartera',
    idea: 'Aquí juntas todo el módulo: decides el reparto, calculas cuánto valdría la cartera, mides el impacto de los costes y practicas el reequilibrio con números.',
    points: [
      'Paso 1: define el caso. Por ejemplo, Clara tiene 25 años, 10.000 € ahorrados (aparte de su colchón) y quiere invertir 15 años. Acepta caídas grandes sin vender.',
      'Paso 2: asignación. Con ese plazo y esa tolerancia, una cartera dinámica de 80 % renta variable mundial y 20 % renta fija es razonable.',
      'Paso 3: productos. Un fondo indexado mundial (TER 0,2 %) y uno de renta fija global (TER 0,15 %). Coste medio ponderado: 0,8 × 0,2 + 0,2 × 0,15 = 0,19 %.',
      'Paso 4: escenarios. Si la cartera rindiera un 5 % anual neto, en 15 años: 10.000 × 1,05¹⁵ ≈ 20.790 €. En un mal año, con una caída de la bolsa del 30 %, la parte de acciones (8.000 €) caería 2.400 €.',
      'Paso 5: reequilibrio una vez al año para volver al 80/20, y aportaciones mensuales para aprovechar el interés compuesto.'
    ],
    ex: {
      est: 'Haz el ejercicio con tus números: cuánto tienes, para cuándo y cuánta caída aguantarías sin dormir mal.',
      online: 'Simula qué parte de los beneficios de tu tienda en {plat} puedes invertir sin tocar el dinero del stock y de los impuestos.',
      freelance: 'Con ingresos irregulares, simula una aportación mínima fija y otra extra en los meses buenos.'
    },
    anim: { type: 'cycle', labels: ['Perfil', 'Reparto', 'Productos', 'Revisar y reequilibrar'] },
    quiz: [
      N('Clara invierte 10.000 €: 80 % en acciones. ¿Cuánto pone en acciones, en €?', 8000, 0.5, '10.000 × 0,8 = 8.000 €.'),
      N('Las acciones (8.000 €) caen un 30 % y los bonos (2.000 €) no cambian. ¿Cuánto vale la cartera, en €?', 7600, 0.5, '8.000 × 0,7 = 5.600; + 2.000 = 7.600 €.'),
      N('Tras esa caída, para volver al 80/20 sobre 7.600 €, ¿cuánto debería haber en acciones, en €?', 6080, 0.5, '7.600 × 0,8 = 6.080 €. Hay 5.600, así que compra 480 € de acciones vendiendo bonos.'),
      N('Coste medio de una cartera 50 % en un fondo con TER 0,2 % y 50 % en uno con TER 1,2 %. ¿TER medio, en %?', 0.7, 0.01, '0,5 × 0,2 + 0,5 × 1,2 = 0,7 %.'),
      Q('Tras una gran caída, ¿qué hace un buen plan?', ['Vender todo por miedo', 'Mantener el plan y reequilibrar', 'Dejar de aportar para siempre', 'Pedir un préstamo para comprar'], 1, 'La disciplina evita vender en el peor momento.')
    ],
    keys: [
      K('definir perfil y reparto', ['perfil', 'reparto', 'asignacion', '80', 'plazo']),
      K('calcular el valor o los costes', ['calcul', 'coste', 'ter', 'valor', 'interes compuesto']),
      K('reequilibrar o mantener el plan', ['reequilibr', 'mantener', 'plan', 'disciplina'])
    ]
  }
];

export const mkt = [
  {
    id: 'e01', mod: '8', star: true, mins: 8,
    title: 'Mercado y segmentación',
    idea: 'No se vende a "todo el mundo". Segmentar es dividir el mercado en grupos de personas con necesidades parecidas y elegir a cuál (o cuáles) te diriges: tu público objetivo.',
    points: [
      'Mercado: personas o empresas con una necesidad, dinero para cubrirla y disposición a comprar. Se distingue el mercado potencial (todos los que podrían comprar) del real (los que ya compran).',
      'Criterios de segmentación: geográficos (dónde viven), demográficos (edad, sexo, ingresos), psicográficos (estilo de vida, valores, personalidad) y conductuales (cuándo compran, cuánto, qué buscan, fidelidad).',
      'Un buen segmento es medible, suficientemente grande, accesible (puedes llegar a él) y diferente de otros.',
      'Estrategias: indiferenciada (mismo producto para todos), diferenciada (una oferta para cada segmento) y concentrada o de nicho (un segmento pequeño muy bien atendido).',
      'Posicionamiento: el lugar que quieres ocupar en la mente de tu público ("la más barata", "la más sostenible", "la más exclusiva"). Se resume en una frase.'
    ],
    ex: {
      est: 'Una academia de idiomas no se dirige igual a estudiantes de bachillerato (aprobar) que a profesionales (trabajar fuera).',
      online: 'Tu tienda en {plat} de ropa de segunda mano puede apuntar a mujeres de 20 a 35 años, urbanas, a las que les importa la sostenibilidad y buscan prendas únicas: un nicho claro.',
      freelance: 'En lugar de "hago diseño para quien sea", te posicionas como "diseño de marca para cafeterías independientes".'
    },
    anim: { type: 'funnel', labels: ['Mercado total', 'Segmentos', 'Público objetivo', 'Posicionamiento'] },
    quiz: [
      Q('¿Qué es segmentar?', ['Bajar precios', 'Dividir el mercado en grupos con necesidades parecidas', 'Vender a todos igual', 'Hacer publicidad'], 1, 'Para elegir a quién dirigirse.'),
      Q('"Personas que compran cada semana y valoran la rapidez" es un criterio…', ['Geográfico', 'Demográfico', 'Conductual', 'Legal'], 2, 'Se basa en cómo compran.'),
      Q('Una marca que solo hace ropa para escalada es una estrategia…', ['Indiferenciada', 'Diferenciada', 'Concentrada o de nicho', 'Masiva'], 2, 'Un segmento pequeño muy bien atendido.'),
      Q('"Estilo de vida sostenible y valores ecológicos" es un criterio…', ['Psicográfico', 'Geográfico', 'Demográfico', 'Conductual'], 0, 'Valores y estilo de vida.'),
      Q('¿Qué es el posicionamiento?', ['Dónde está la tienda', 'El lugar que quieres ocupar en la mente del cliente', 'El precio', 'El logo'], 1, 'Se resume en una idea clara.')
    ],
    keys: [
      K('dividir el mercado en grupos', ['dividir', 'grupos', 'segment', 'parecid']),
      K('criterios (geográfico, demográfico, psicográfico, conductual)', ['geograf', 'demograf', 'psicograf', 'conduct', 'edad']),
      K('público objetivo, nicho o posicionamiento', ['publico objetivo', 'nicho', 'posicion', 'elegir'])
    ]
  },
  {
    id: 'e02', mod: '8', star: true, mins: 8,
    title: 'Las 4P',
    idea: 'El marketing mix son las cuatro decisiones que controla una empresa para llegar a su público: producto, precio, distribución (place) y promoción. Tienen que encajar entre sí.',
    points: [
      'Producto: qué vendes y qué problema resuelve. Incluye calidad, diseño, marca, envase, garantía y servicio posventa.',
      'Precio: cuánto cobras. Se fija mirando costes (con un margen), competencia y valor que percibe el cliente. Estrategias: penetración (bajo para entrar), descremado (alto al principio), psicológico (19,99 €) y de paquete.',
      'Distribución: cómo llega el producto al cliente. Canal directo (vendes tú) o indirecto (tiendas, marketplaces). Incluye logística, stock y plazos de entrega.',
      'Promoción (comunicación): publicidad, redes sociales, relaciones públicas, promociones de ventas, venta personal y marketing directo (email).',
      'Coherencia: un producto de lujo con precio bajo y anuncios de oferta confunde. Hoy se añaden otras P en servicios: personas, procesos y evidencia física.'
    ],
    ex: {
      est: 'Una cafetería de especialidad (producto cuidado) cobra 3,50 € el café (precio alto), está en un barrio concreto (distribución) y se da a conocer en Instagram (promoción).',
      online: 'En tu tienda de {plat}: producto = prendas seleccionadas; precio = medio; distribución = envío en 48 h; promoción = vídeos cortos y email a clientas.',
      freelance: 'Tu "producto" son tus servicios, tu precio es por proyecto, tu canal es tu web y LinkedIn, y tu promoción, tus casos de éxito.'
    },
    anim: { type: 'dafo', labels: ['Producto', 'Precio', 'Distribución', 'Promoción'] },
    quiz: [
      Q('¿Cuáles son las 4P?', ['Personas, planes, pagos y premios', 'Producto, precio, distribución y promoción', 'Patrimonio, pasivo, precio y producto', 'Publicidad, prensa, PR y posventa'], 1, 'Product, price, place y promotion.'),
      Q('Una consola sale a un precio alto y luego baja. ¿Qué estrategia de precio es?', ['Penetración', 'Descremado', 'Psicológico', 'Paquete'], 1, 'Alto al principio para quien más paga.'),
      Q('Vender a través de un marketplace es un canal…', ['Directo', 'Indirecto', 'Ninguno', 'Promocional'], 1, 'Hay un intermediario.'),
      Q('Un descuento del 2x1 forma parte de…', ['Producto', 'Distribución', 'Promoción', 'Contabilidad'], 2, 'Es una promoción de ventas.'),
      N('Un producto te cuesta 12 € y quieres un margen del 50 % sobre el coste. ¿A qué precio (sin IVA) lo vendes, en €?', 18, 0.05, '12 × 1,5 = 18 €.')
    ],
    keys: [
      K('las cuatro P', ['producto', 'precio', 'distribucion', 'promocion', 'place']),
      K('alguna estrategia o canal concreto', ['penetracion', 'descremado', 'canal', 'directo', 'publicidad', 'redes']),
      K('que tienen que ser coherentes', ['coheren', 'encajar', 'juntas', 'mix'])
    ]
  },
  {
    id: 'e03', mod: '8', star: false, mins: 8,
    title: 'Estudio de mercado',
    idea: 'Un estudio de mercado recoge información sobre clientes, competencia y entorno para tomar decisiones con datos y no con intuiciones: si hay demanda, a qué precio y cómo llegar.',
    points: [
      'Fuentes secundarias: datos que ya existen (INE, informes del sector, estudios publicados, datos de Google Trends, reseñas de la competencia). Son baratas y rápidas.',
      'Fuentes primarias: datos que recoges tú. Cuantitativas (encuestas a muchas personas, con números) y cualitativas (entrevistas en profundidad, grupos de discusión u observación, para entender el porqué).',
      'Pasos: definir el problema, diseñar la investigación, recoger datos, analizarlos y sacar conclusiones con decisiones concretas.',
      'Una buena encuesta tiene preguntas claras, sin dirigir la respuesta ("¿No te parece genial…?") y una muestra que represente a tu público.',
      'Prueba barata: lanzar un producto mínimo (una preventa, una página de aterrizaje, un test A/B) y medir lo que la gente HACE, no solo lo que dice.'
    ],
    ex: {
      est: 'Antes de montar un servicio de clases, preguntas a 30 familias de tu barrio qué necesitan, cuánto pagarían y qué horarios les vienen bien.',
      online: 'Antes de lanzar una colección en {plat}, publicas fotos de 3 diseños y mides cuál recibe más guardados y mensajes.',
      freelance: 'Entrevistas a 5 clientes potenciales durante 20 minutos para saber qué les frustra de su proveedor actual.'
    },
    anim: { type: 'cycle', labels: ['Definir el problema', 'Recoger datos', 'Analizar', 'Decidir'] },
    quiz: [
      Q('Un informe del INE sobre consumo es una fuente…', ['Primaria', 'Secundaria', 'Cualitativa', 'Inventada'], 1, 'Datos que ya existen.'),
      Q('Entrevistar en profundidad a 6 personas es una técnica…', ['Cuantitativa', 'Cualitativa', 'Secundaria', 'Contable'], 1, 'Busca entender el porqué.'),
      Q('¿Qué falla en "¿No crees que este producto es increíble?"', ['Es muy corta', 'Dirige la respuesta', 'Está en español', 'Nada'], 1, 'Una pregunta neutral no sugiere la respuesta.'),
      Q('¿Qué es más fiable para saber si comprarán?', ['Lo que dicen que harían', 'Lo que hacen (preventa, clics, compras)', 'La opinión de tu familia', 'Tu intuición'], 1, 'El comportamiento real pesa más que la intención.'),
      Q('¿Cuál es el primer paso de un estudio de mercado?', ['Hacer la encuesta', 'Definir el problema', 'Analizar datos', 'Lanzar el producto'], 1, 'Saber qué quieres averiguar.')
    ],
    keys: [
      K('recoger información para decidir', ['informacion', 'datos', 'decidir', 'decision']),
      K('fuentes primarias o secundarias', ['primaria', 'secundaria', 'encuesta', 'entrevista', 'ine']),
      K('cuantitativo, cualitativo o probar con lo que hacen', ['cuantitativ', 'cualitativ', 'prueba', 'preventa', 'test'])
    ]
  },
  {
    id: 'e04', mod: '8', star: false, mins: 7,
    title: 'Ciclo de vida del producto',
    idea: 'Los productos pasan por fases, como las personas: introducción, crecimiento, madurez y declive. En cada fase cambian las ventas, los beneficios y lo que conviene hacer.',
    points: [
      'Introducción: pocas ventas, costes altos, beneficios negativos. Objetivo: dar a conocer el producto y conseguir los primeros clientes.',
      'Crecimiento: las ventas suben rápido, llegan competidores y aparecen los beneficios. Objetivo: ganar cuota de mercado y mejorar el producto.',
      'Madurez: ventas altas pero estables, mucha competencia y guerra de precios. Es la fase más larga. Objetivo: fidelizar, diferenciarse y buscar nuevos usos o mercados.',
      'Declive: las ventas bajan (nuevas tecnologías, cambio de gustos). Opciones: retirar el producto, mantenerlo con mínimos costes o relanzarlo.',
      'La duración varía mucho: una moda puede durar meses y la Coca-Cola lleva más de un siglo en madurez gracias a renovar su comunicación.'
    ],
    ex: {
      est: 'Los reproductores de MP3 crecieron mucho en los 2000 y entraron en declive con los móviles y el streaming.',
      online: 'Una tendencia viral en {plat} (por ejemplo, un accesorio concreto) pasa de introducción a declive en pocos meses: compra stock con cuidado.',
      freelance: 'Un servicio muy nuevo, como crear contenido con una herramienta de IA recién salida, está en introducción: tienes que explicar qué es antes de venderlo.'
    },
    anim: { type: 'breakeven', labels: ['Ventas', 'Beneficios', 'Madurez'] },
    quiz: [
      Q('¿En qué fase suele haber pérdidas por los costes de lanzamiento?', ['Introducción', 'Crecimiento', 'Madurez', 'Declive'], 0, 'Pocas ventas y mucha inversión.'),
      Q('Ventas altas y estables, mucha competencia y guerra de precios. ¿Qué fase es?', ['Introducción', 'Crecimiento', 'Madurez', 'Declive'], 2, 'Es la fase más larga.'),
      Q('¿Qué conviene en la fase de crecimiento?', ['Retirar el producto', 'Ganar cuota y mejorar el producto', 'Dejar de anunciarlo', 'Subir mucho los precios siempre'], 1, 'Aprovechar el tirón.'),
      Q('Las cámaras de fotos compactas, tras los móviles, están en…', ['Introducción', 'Crecimiento', 'Madurez', 'Declive'], 3, 'Las ventas cayeron con los móviles.'),
      Q('¿Qué puede hacer una marca en declive?', ['Solo cerrar', 'Retirarlo, mantenerlo con pocos costes o relanzarlo', 'Nada', 'Subir el IVA'], 1, 'Hay varias opciones.')
    ],
    keys: [
      K('las fases (introducción, crecimiento, madurez, declive)', ['introduc', 'crecimiento', 'madurez', 'declive']),
      K('que cambian ventas y beneficios', ['ventas', 'beneficio', 'cambian', 'competencia']),
      K('qué hacer en cada fase', ['relanz', 'fideliz', 'dar a conocer', 'cuota', 'retirar'])
    ]
  },
  {
    id: 'e05', mod: '8', star: false, mins: 9,
    title: 'Marketing digital',
    idea: 'El marketing digital usa internet para atraer, convertir y fidelizar clientes, y tiene una ventaja enorme: casi todo se puede medir. Se trabaja como un embudo, del desconocido a la clienta fiel.',
    points: [
      'Embudo: atraer (que te descubran), considerar (que te comparen), convertir (que compren) y fidelizar (que repitan y te recomienden).',
      'Canales: SEO (aparecer en Google sin pagar), SEM o anuncios de pago (Google Ads, Meta Ads), redes sociales, email marketing, contenidos (blog, vídeos) e influencers.',
      'Métricas clave: CTR (clics ÷ impresiones), tasa de conversión (compras ÷ visitas), CAC (coste de conseguir un cliente) y LTV (lo que te deja un cliente a lo largo del tiempo). Un negocio sano tiene un LTV bastante mayor que su CAC (a menudo se busca 3 a 1).',
      'ROAS: ingresos generados por la publicidad ÷ lo que cuesta la publicidad.',
      'Normas: el RGPD exige consentimiento para enviar emails comerciales y para las cookies no necesarias; la publicidad con influencers debe identificarse como tal (#publi).'
    ],
    ex: {
      est: 'Una academia publica vídeos útiles (atraer), ofrece una clase gratis (considerar), vende el curso (convertir) y manda un boletín con consejos (fidelizar).',
      online: 'Gastas 200 € en anuncios para tu tienda de {plat} y consigues 20 ventas: tu CAC es de 10 €. Si cada clienta te deja 35 € de margen a lo largo del año, el LTV supera al CAC.',
      freelance: 'Tu web aparece en Google por "diseñadora de marca para cafeterías" (SEO) y conviertes con un formulario de contacto.'
    },
    anim: { type: 'funnel', labels: ['Atraer', 'Considerar', 'Convertir', 'Fidelizar'] },
    quiz: [
      N('Un anuncio se ve 10.000 veces y recibe 250 clics. ¿Cuál es el CTR, en %?', 2.5, 0.05, '250 ÷ 10.000 = 0,025 → 2,5 %.'),
      N('Tu web tiene 4.000 visitas y 80 compras. ¿Tasa de conversión, en %?', 2, 0.05, '80 ÷ 4.000 = 0,02 → 2 %.'),
      N('Gastas 600 € en publicidad y consigues 30 clientes nuevos. ¿CAC, en €?', 20, 0.05, '600 ÷ 30 = 20 €.'),
      Q('Aparecer en Google sin pagar por cada clic es…', ['SEM', 'SEO', 'Email', 'Influencers'], 1, 'Posicionamiento orgánico.'),
      Q('¿Qué hace falta para enviar emails comerciales en la UE?', ['Nada', 'Consentimiento de la persona', 'Pagar a Google', 'Un NIF'], 1, 'Lo exige el RGPD.')
    ],
    keys: [
      K('el embudo (atraer, convertir, fidelizar)', ['embudo', 'atraer', 'convert', 'fideliz']),
      K('canales (SEO, anuncios, redes, email)', ['seo', 'sem', 'anuncio', 'redes', 'email', 'influencer']),
      K('métricas (CTR, conversión, CAC, LTV)', ['ctr', 'conversion', 'cac', 'ltv', 'medir', 'roas'])
    ]
  }
];

export const ade5Extra = {
  d01: [Q('¿Qué diferencia a la gestión activa de la pasiva?', ['Ninguna', 'La activa intenta batir al índice; la pasiva lo copia', 'La pasiva es ilegal', 'La activa es gratis'], 1, 'Activa elige valores; pasiva copia.'),
    Q('¿Qué certificación es habitual para asesorar a clientes en España?', ['El carné de conducir', 'EFA o EFPA', 'El modelo 303', 'Ninguna'], 1, 'Certificaciones de asesoramiento financiero.')],
  d02: [Q('¿Qué es un "chiringuito financiero"?', ['Un bar', 'Una entidad que ofrece inversiones sin autorización', 'Un fondo indexado', 'Un banco central'], 1, 'La CNMV publica advertencias.'),
    Q('Un influencer recomienda una acción y cobra de esa empresa. ¿Qué hay?', ['Nada raro', 'Un conflicto de interés', 'Una garantía', 'Información oficial'], 1, 'Sus intereses no son los tuyos.')],
  d03: [Q('¿Cada cuánto conviene revisar una cartera a largo plazo?', ['Cada hora', 'Periódicamente, por ejemplo cada 6 o 12 meses', 'Nunca', 'Solo cuando cae'], 1, 'Mirarla a diario invita a errores.'),
    Q('¿Qué es el horizonte temporal?', ['El precio', 'Cuándo necesitarás el dinero', 'La comisión', 'El país'], 1, 'Marca cuánto riesgo puedes asumir.')],
  d04: [N('Tienes 2.000 € al 4 % compuesto durante 2 años. ¿Capital final, en €?', 2163.2, 0.5, '2.000 × 1,04² = 2.163,20 €.'),
    Q('Si la inflación es mayor que lo que te da tu cuenta, tu dinero…', ['Crece en términos reales', 'Pierde poder de compra', 'No cambia', 'Se duplica'], 1, 'Rentabilidad real negativa.')],
  d05: [Q('No poder vender una inversión cuando lo necesitas es riesgo de…', ['Crédito', 'Liquidez', 'Divisa', 'Inflación'], 1, 'Riesgo de liquidez.'),
    Q('Que la empresa a la que prestaste no te pague es riesgo de…', ['Mercado', 'Crédito', 'Liquidez', 'Divisa'], 1, 'Riesgo de crédito o impago.')],
  d06: [Q('Una calificación AAA indica…', ['Mucho riesgo de impago', 'Muy poco riesgo de impago', 'Que es una acción', 'Que no paga cupón'], 1, 'Máxima calidad crediticia.'),
    Q('El reparto de beneficios a los accionistas se llama…', ['Cupón', 'Dividendo', 'Interés', 'Prima'], 1, 'Dividendo.')],
  d07: [Q('¿Dónde encuentras el TER de un fondo?', ['En el DFI o KID', 'En Instagram', 'En la factura de la luz', 'No se publica'], 0, 'En los datos fundamentales.'),
    Q('Un fondo monetario invierte en…', ['Acciones de riesgo', 'Activos a muy corto plazo y bajo riesgo', 'Criptomonedas', 'Inmuebles'], 1, 'Muy conservador.')],
  d08: [Q('¿Qué indica una correlación baja entre dos activos?', ['Que se mueven igual', 'Que no se mueven igual: combinarlos diversifica', 'Que son el mismo', 'Que no tienen riesgo'], 1, 'Es lo que buscas al diversificar.'),
    Q('Un solo fondo indexado mundial te da…', ['Una empresa', 'Miles de empresas de muchos países', 'Solo bonos', 'Solo España'], 1, 'Diversificación barata.')],
  d09: [N('10.000 € al 5 % anual durante 15 años. Valor aproximado (redondea a la decena), en €:', 20790, 15, '10.000 × 1,05¹⁵ ≈ 20.789 €.'),
    Q('¿Para qué sirve aportar cada mes una cantidad fija?', ['Para nada', 'Comprar a distintos precios y aprovechar el interés compuesto', 'Evitar impuestos', 'Garantizar ganancias'], 1, 'Suaviza el precio medio y suma tiempo.')],
  e01: [Q('¿Qué hace "bueno" a un segmento?', ['Que sea muy pequeño', 'Medible, suficiente, accesible y diferente', 'Que no tenga dinero', 'Que nadie lo conozca'], 1, 'Así merece la pena dirigirse a él.'),
    Q('"Jóvenes de 18 a 25 años con ingresos bajos" es un criterio…', ['Demográfico', 'Psicográfico', 'Conductual', 'Geográfico'], 0, 'Edad e ingresos.')],
  e02: [Q('Lanzar una app a un precio muy bajo para conseguir usuarios rápido es…', ['Descremado', 'Penetración', 'Psicológico', 'De lujo'], 1, 'Precio de penetración.'),
    Q('Vender 19,99 € en lugar de 20 € es un precio…', ['Psicológico', 'De paquete', 'De penetración', 'De coste'], 0, 'Parece más barato.')],
  e03: [Q('Lanzas una preventa para medir el interés antes de fabricar. ¿Qué es?', ['Una prueba barata con comportamiento real', 'Publicidad engañosa', 'Una fuente secundaria', 'Un balance'], 0, 'Mides lo que la gente hace.'),
    Q('¿Qué es una muestra representativa?', ['Las personas que conoces', 'Un grupo que se parece a tu público', 'Cualquier grupo', 'Solo tu familia'], 1, 'Así los resultados sirven para todo el público.')],
  e04: [Q('¿En qué fase es más importante fidelizar y diferenciarse?', ['Introducción', 'Madurez', 'Declive', 'Ninguna'], 1, 'Hay mucha competencia.'),
    Q('¿Qué fase suele ser la más larga?', ['Introducción', 'Crecimiento', 'Madurez', 'Declive'], 2, 'La madurez.')],
  e05: [N('Gastas 500 € en anuncios y generan 2.000 € en ventas. ¿ROAS?', 4, 0.01, '2.000 ÷ 500 = 4.'),
    Q('¿Qué significa LTV?', ['Coste de un anuncio', 'Lo que te deja un cliente a lo largo del tiempo', 'Un impuesto', 'Clics por impresión'], 1, 'Valor del cliente en el tiempo.')]
};

const T = (terms, bad, good) => ({ terms, bad, good });
export const ade5Terms = {
  d01: T(['gestor', 'cartera', 'fondo de inversion', 'mandato', 'folleto', 'benchmark', 'gestion activa', 'gestion pasiva', 'indexado', 'cnmv'], [], ['(dinero|ahorro)[^.]{0,30}(otros|clientes)', 'benchmark']),
  d02: T(['cnmv', 'cuentas anuales', 'informe trimestral', 'dfi', 'kid', 'ine', 'banco central', 'chiringuito', 'fuente oficial'], [['\\b(redes|influencer)\\b[^.]{0,30}\\b(fiable|prueba|seguro)\\b', 'Las redes pueden dar pistas, pero no son una fuente fiable.']], ['cnmv', 'oficial']),
  d03: T(['perfil', 'horizonte', 'tolerancia al riesgo', 'asignacion de activos', 'seleccion', 'seguimiento', 'reequilibrio', 'colchon'], [], ['asignacion de activos', 'reequilibr']),
  d04: T(['interes compuesto', 'interes simple', 'regla del 72', 'inflacion', 'rentabilidad real', 'poder de compra', 'bce'], [['\\b(compuesto)\\b[^.]{0,30}\\b(siempre sobre el capital inicial)\\b', 'Eso es el interés simple: el compuesto genera intereses sobre intereses.']], ['intereses[^.]{0,20}sobre[^.]{0,20}intereses', '72']),
  d05: T(['riesgo', 'rentabilidad', 'volatilidad', 'desviacion tipica', 'caida maxima', 'drawdown', 'liquidez', 'horizonte'], [['\\b(alta rentabilidad)\\b[^.]{0,30}\\b(sin riesgo|segura|garantizada)\\b', 'No existe alta rentabilidad sin riesgo.']], ['mas rentabilidad[^.]{0,30}mas riesgo']),
  d06: T(['renta fija', 'renta variable', 'bono', 'letras del tesoro', 'obligaciones', 'cupon', 'acciones', 'dividendo', 'tipos de interes', 'rating'], [['\\b(acciones)\\b[^.]{0,30}\\b(interes fijo|garantizado)\\b', 'Las acciones no tienen nada pactado ni garantizado.']], ['tipos[^.]{0,30}suben[^.]{0,30}(baja|cae)']),
  d07: T(['fondo de inversion', 'participaciones', 'valor liquidativo', 'ter', 'comisiones', 'benchmark', 'indexado', 'etf', 'traspaso'], [], ['ter[^.]{0,30}(coste|ano)', 'traspaso']),
  d08: T(['diversificacion', 'cartera', 'correlacion', 'riesgo especifico', 'riesgo de mercado', 'renta fija', 'renta variable', 'indexado'], [['\\b(diversificar)\\b[^.]{0,30}\\b(elimina todo el riesgo)\\b', 'Diversificar no elimina el riesgo de mercado.']], ['(misma|una) cesta', 'correlac']),
  d09: T(['asignacion', 'reequilibrio', 'interes compuesto', 'ter', 'escenario', 'aportaciones', 'horizonte'], [], ['reequilibr', 'escenario']),
  e01: T(['mercado', 'segmentacion', 'segmento', 'publico objetivo', 'nicho', 'demografico', 'geografico', 'psicografico', 'conductual', 'posicionamiento'], [], ['dividir[^.]{0,30}(mercado|grupos)', 'publico objetivo']),
  e02: T(['marketing mix', 'producto', 'precio', 'distribucion', 'promocion', 'penetracion', 'descremado', 'canal', 'coherencia'], [], ['producto[^.]{0,40}precio[^.]{0,40}(distribucion|place)']),
  e03: T(['estudio de mercado', 'fuentes primarias', 'fuentes secundarias', 'encuesta', 'entrevista', 'cuantitativo', 'cualitativo', 'muestra', 'test a/b'], [], ['primaria[^.]{0,40}secundaria', 'muestra']),
  e04: T(['ciclo de vida', 'introduccion', 'crecimiento', 'madurez', 'declive', 'cuota de mercado', 'relanzamiento'], [], ['introduccion[^.]{0,60}declive']),
  e05: T(['marketing digital', 'embudo', 'seo', 'sem', 'ctr', 'conversion', 'cac', 'ltv', 'roas', 'email marketing', 'rgpd'], [['\\b(seo)\\b[^.]{0,30}\\b(pagar por clic|anuncios de pago)\\b', 'El SEO es aparecer sin pagar por clic; los anuncios de pago son SEM.']], ['ltv[^.]{0,30}cac', 'embudo'])
};

export const ade5Cards = {
  d01: [['Gestor de inversiones', 'Invierte el dinero de otros con unas reglas'], ['Benchmark', 'Índice con el que se compara'], ['Gestión pasiva', 'Copiar un índice con costes bajos'], ['CNMV', 'Supervisa fondos y gestoras en España']],
  d02: [['DFI o KID', 'Documento con los datos clave de un fondo'], ['Fuente primaria fiable', 'Cuentas e informes de la empresa'], ['Chiringuito financiero', 'Entidad no autorizada'], ['Señal de alerta', 'Rentabilidad alta y garantizada']],
  d03: [['Horizonte', 'Cuándo necesitarás el dinero'], ['Asignación de activos', 'Reparto entre renta variable, fija y liquidez'], ['Reequilibrio', 'Volver al reparto objetivo'], ['Colchón de emergencia', '3 a 6 meses de gastos']],
  d04: [['Interés compuesto', 'Intereses que generan intereses'], ['Regla del 72', '72 ÷ rentabilidad = años para duplicar'], ['Inflación', 'Subida general de precios'], ['Rentabilidad real', 'Nominal − inflación']],
  d05: [['Volatilidad', 'Cuánto sube y baja un precio'], ['Drawdown', 'Mayor caída desde un máximo'], ['Triángulo de la inversión', 'Rentabilidad, riesgo y liquidez'], ['Riesgo de crédito', 'Que no te paguen']],
  d06: [['Renta fija', 'Prestar a cambio de intereses'], ['Renta variable', 'Ser propietario con acciones'], ['Cupón', 'Interés periódico de un bono'], ['Tipos y bonos', 'Si suben los tipos, baja el precio del bono']],
  d07: [['Fondo de inversión', 'Dinero de muchos que gestiona un profesional'], ['TER', 'Coste anual en % de tu dinero'], ['ETF', 'Fondo que cotiza en bolsa'], ['Traspaso', 'Cambiar de fondo sin tributar todavía']],
  d08: [['Diversificar', 'Repartir para que un golpe no lo hunda todo'], ['Correlación', 'Si dos activos se mueven igual'], ['Riesgo de mercado', 'El que no se elimina diversificando'], ['Cartera equilibrada', 'En torno a 50–60 % acciones']],
  d09: [['Cartera 80/20', '80 % renta variable, 20 % renta fija'], ['Coste ponderado', 'Media de los TER según el peso'], ['Escenarios', 'Probar casos buenos y malos'], ['Aportación periódica', 'Invertir una cantidad fija cada mes']],
  e01: [['Segmentar', 'Dividir el mercado en grupos parecidos'], ['Público objetivo', 'El segmento al que te diriges'], ['Nicho', 'Segmento pequeño muy bien atendido'], ['Posicionamiento', 'El lugar que ocupas en la mente del cliente']],
  e02: [['Marketing mix', 'Producto, precio, distribución y promoción'], ['Penetración', 'Precio bajo para entrar'], ['Descremado', 'Precio alto al principio'], ['Canal indirecto', 'Vender a través de intermediarios']],
  e03: [['Fuente secundaria', 'Datos que ya existen'], ['Fuente primaria', 'Datos que recoges tú'], ['Cualitativo', 'Entrevistas para entender el porqué'], ['Cuantitativo', 'Encuestas con números']],
  e04: [['Introducción', 'Pocas ventas, pérdidas, dar a conocer'], ['Crecimiento', 'Ventas en subida, llegan competidores'], ['Madurez', 'Ventas estables, mucha competencia'], ['Declive', 'Ventas en caída: retirar o relanzar']],
  e05: [['Embudo', 'Atraer, considerar, convertir y fidelizar'], ['CTR', 'Clics ÷ impresiones'], ['CAC', 'Coste de conseguir un cliente'], ['LTV', 'Lo que te deja un cliente en el tiempo']]
};
