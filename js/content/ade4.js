// MÓDULO 4 · CONTABILIDAD (b01–b08) y MÓDULO 6 · FINANZAS DE LA EMPRESA (c01–c06).
// Basado en el Plan General de Contabilidad español (PGC y PGC de pymes) y cifras de 2026.
// Contenido para aprender, no asesoramiento: ante algo real, confirma con una gestoría o con la Agencia Tributaria.
const Q = (q, o, a, why) => ({ q, o, a, why });
const N = (q, a, tol, why) => ({ q, o: [], num: true, a, tol, why });
const K = (label, any) => ({ label, any });

export const conta = [
  {
    id: 'b01', mod: '4', star: true, mins: 8,
    title: 'Patrimonio: activo, pasivo y neto',
    idea: 'El patrimonio es todo lo que tiene una empresa y todo lo que debe. Lo que tiene es el activo, lo que debe a otros es el pasivo, y la diferencia, lo que de verdad es de los dueños, es el patrimonio neto.',
    points: [
      'Activo: bienes y derechos que la empresa controla y que le darán dinero en el futuro. Por ejemplo, el local, el ordenador, el stock, el dinero del banco y lo que los clientes le deben.',
      'Pasivo: obligaciones, es decir, deudas con terceros. Por ejemplo, el préstamo del banco, las facturas sin pagar a proveedores o los impuestos pendientes.',
      'Patrimonio neto: lo que aportaron los socios (capital) más los beneficios que se han quedado en la empresa (reservas), menos las pérdidas.',
      'La ecuación fundamental de la contabilidad es Activo = Pasivo + Patrimonio neto. Se cumple siempre: todo lo que tienes se ha financiado o con deudas o con dinero propio.',
      'Si el patrimonio neto es negativo, la empresa debe más de lo que tiene. En una sociedad, si cae por debajo de la mitad del capital, la ley obliga a actuar (ampliar capital o disolver).'
    ],
    ex: {
      est: 'Tu "patrimonio" de estudiante: tienes un portátil de 600 € y 400 € en el banco (activo, 1.000 €), y debes 200 € a tu hermana (pasivo). Tu neto es de 800 €.',
      online: 'Tu tienda en {plat} tiene 1.500 € de stock y 2.000 € en la cuenta, y debe 700 € al proveedor. Activo 3.500 €, pasivo 700 €, neto 2.800 €.',
      freelance: 'Tu cámara (1.200 €) y lo que te deben tres clientes (900 €) son activo; el préstamo de la cámara (500 €) es pasivo.'
    },
    anim: { type: 'balance', labels: ['Activo', 'Pasivo + Neto', 'Siempre iguales'] },
    quiz: [
      Q('¿Qué es el activo?', ['Lo que la empresa debe', 'Los bienes y derechos que la empresa tiene', 'Solo el dinero del banco', 'El beneficio del año'], 1, 'Activo = bienes y derechos que generarán dinero.'),
      Q('Una factura que todavía no has pagado a tu proveedor es…', ['Activo', 'Pasivo', 'Patrimonio neto', 'Un ingreso'], 1, 'Es una deuda con un tercero: pasivo.'),
      Q('Lo que un cliente te debe por una venta a 30 días es…', ['Pasivo', 'Activo (un derecho de cobro)', 'Patrimonio neto', 'Un gasto'], 1, 'Es un derecho: lo vas a cobrar.'),
      N('Una empresa tiene un activo de 50.000 € y un pasivo de 32.000 €. ¿Cuál es su patrimonio neto, en €?', 18000, 0.5, 'Neto = Activo − Pasivo = 50.000 − 32.000 = 18.000 €.'),
      Q('¿Qué ecuación se cumple siempre?', ['Activo = Pasivo − Neto', 'Activo = Pasivo + Patrimonio neto', 'Activo + Pasivo = Neto', 'Ingresos = Gastos'], 1, 'Todo lo que se tiene se financia con deudas o con fondos propios.')
    ],
    keys: [
      K('qué es el activo (lo que se tiene)', ['activo', 'bienes', 'derechos', 'tiene']),
      K('qué es el pasivo (lo que se debe)', ['pasivo', 'deuda', 'debe', 'obligacion']),
      K('el patrimonio neto o la ecuación', ['neto', 'patrimonio', 'propio', 'capital', 'igual', 'ecuacion'])
    ]
  },
  {
    id: 'b02', mod: '4', star: true, mins: 9,
    title: 'El balance',
    idea: 'El balance es una foto del patrimonio en un día concreto (normalmente el 31 de diciembre). A la izquierda va el activo y a la derecha, el patrimonio neto y el pasivo, y los dos lados suman lo mismo.',
    points: [
      'Activo no corriente: lo que se queda más de un año (local, maquinaria, ordenadores, programas, fianzas). Activo corriente: lo que se convierte en dinero en menos de un año (existencias, clientes, banco y caja).',
      'Patrimonio neto: capital, reservas y resultado del ejercicio.',
      'Pasivo no corriente: deudas que se pagan en más de un año (préstamo a 5 años). Pasivo corriente: deudas a menos de un año (proveedores, Hacienda, la parte del préstamo de este año).',
      'El activo se ordena de menos líquido a más líquido (del local al dinero), y el pasivo, de más exigible a menos, con el patrimonio neto primero según el PGC.',
      'El balance dice cómo está la empresa en un momento, no cuánto ha ganado. Para eso está la cuenta de pérdidas y ganancias (siguiente lección).'
    ],
    ex: {
      est: 'Es como hacer inventario de tu habitación un día concreto: qué tienes y qué debes ese día, no lo que pasó durante el mes.',
      online: 'El 31 de diciembre tu tienda en {plat} tiene la impresora de etiquetas (no corriente), el stock y el saldo del banco (corriente), y la factura del proveedor de enero (pasivo corriente).',
      freelance: 'El ordenador de 1.500 € que usarás 4 años es activo no corriente; las facturas emitidas que te pagarán el mes que viene son activo corriente.'
    },
    anim: { type: 'balance', labels: ['Activo', 'Neto + Pasivo', 'Mismo total'] },
    quiz: [
      Q('¿Qué muestra el balance?', ['Lo que se ganó en el año', 'El patrimonio en un día concreto', 'Solo el dinero del banco', 'Las ventas por meses'], 1, 'Es una foto en una fecha.'),
      Q('Una furgoneta de reparto que usarás varios años es…', ['Activo corriente', 'Activo no corriente', 'Pasivo corriente', 'Patrimonio neto'], 1, 'Se queda más de un año: no corriente.'),
      Q('Las existencias (el stock) son…', ['Activo corriente', 'Activo no corriente', 'Pasivo', 'Capital'], 0, 'Se venden en menos de un año.'),
      Q('Un préstamo a 4 años es, salvo la parte de este año…', ['Pasivo corriente', 'Pasivo no corriente', 'Activo corriente', 'Reservas'], 1, 'Se paga en más de un año: no corriente.'),
      N('Activo no corriente 20.000 €, activo corriente 15.000 €, pasivo total 21.000 €. ¿Cuánto es el patrimonio neto, en €?', 14000, 0.5, 'Activo total 35.000 − pasivo 21.000 = 14.000 €.')
    ],
    keys: [
      K('que el balance es una foto en un día', ['foto', 'dia', 'fecha', 'momento', '31']),
      K('corriente y no corriente', ['corriente', 'no corriente', 'largo', 'corto', 'ano']),
      K('que activo y pasivo más neto suman lo mismo', ['igual', 'suman', 'mismo', 'cuadra', 'neto'])
    ]
  },
  {
    id: 'b03', mod: '4', star: true, mins: 9,
    title: 'Cuenta de pérdidas y ganancias',
    idea: 'La cuenta de pérdidas y ganancias (PyG) explica si la empresa ha ganado o perdido dinero en un periodo: suma los ingresos, resta los gastos y llega al resultado.',
    points: [
      'Ingresos: ventas y otros ingresos. Gastos: compras, sueldos, Seguridad Social, alquiler, suministros, amortizaciones, intereses…',
      'Resultado de explotación (o BAII, beneficio antes de intereses e impuestos): ingresos de la actividad menos gastos de la actividad. Mide si el negocio en sí funciona.',
      'Resultado financiero: ingresos financieros menos gastos financieros (sobre todo, intereses de préstamos).',
      'Resultado antes de impuestos (BAI) = explotación + financiero. Menos el impuesto sobre sociedades (25 % general; 23 % para empresas con menos de 1 millón de facturación) da el resultado del ejercicio.',
      'Ingreso no es lo mismo que cobro, ni gasto que pago. Si vendes en diciembre y cobras en enero, el ingreso es de diciembre (principio de devengo).'
    ],
    ex: {
      est: 'Tu "PyG" del mes: ingresos de 400 € de clases particulares, gastos de 120 € en transporte y material. Resultado: +280 €.',
      online: 'Este trimestre tu tienda en {plat} vendió 6.000 €. Compras 2.500 €, comisiones y envíos 900 €, publicidad 600 €. Resultado de explotación: 2.000 €.',
      freelance: 'Facturaste 3.000 € en marzo aunque el cliente pague en abril: el ingreso cuenta en marzo.'
    },
    anim: { type: 'funnel', labels: ['Ingresos', '− Gastos de explotación', '± Financiero', '− Impuesto = Resultado'] },
    quiz: [
      Q('¿Qué mide la cuenta de pérdidas y ganancias?', ['El patrimonio en un día', 'Si se gana o se pierde en un periodo', 'Solo los cobros', 'El valor de la empresa'], 1, 'Ingresos menos gastos de un periodo.'),
      Q('Vendes en diciembre y cobras en febrero. ¿Cuándo cuenta el ingreso?', ['En febrero', 'En diciembre (devengo)', 'En enero', 'Nunca'], 1, 'Principio de devengo: cuando ocurre la venta.'),
      Q('Los intereses de un préstamo forman parte del…', ['Resultado de explotación', 'Resultado financiero', 'Activo', 'Capital'], 1, 'Son un gasto financiero.'),
      N('Ventas 80.000 €, gastos de explotación 62.000 €, gastos financieros 3.000 €. ¿Cuál es el resultado antes de impuestos, en €?', 15000, 0.5, '80.000 − 62.000 = 18.000 de explotación; − 3.000 = 15.000 €.'),
      N('Una pyme pequeña (menos de 1 millón de facturación) tiene un resultado antes de impuestos de 20.000 € y tributa al 23 %. ¿Cuál es el resultado del ejercicio, en €?', 15400, 0.5, '20.000 × 0,23 = 4.600 de impuesto; 20.000 − 4.600 = 15.400 €.')
    ],
    keys: [
      K('ingresos menos gastos en un periodo', ['ingreso', 'gasto', 'periodo', 'resultado', 'beneficio']),
      K('resultado de explotación o financiero', ['explotacion', 'financiero', 'baii', 'intereses']),
      K('que ingreso no es cobro (devengo) o el impuesto', ['devengo', 'cobro', 'pago', 'impuesto', 'sociedades'])
    ]
  },
  {
    id: 'b04', mod: '4', star: false, mins: 8,
    title: 'Partida doble',
    idea: 'Cada operación afecta al menos a dos cuentas y siempre se anota por partida doble: lo que se anota en el debe de unas cuentas es igual a lo que se anota en el haber de otras.',
    points: [
      'Cada elemento del patrimonio tiene su cuenta (Bancos, Clientes, Proveedores, Mercaderías, Ventas…). Las cuentas tienen dos lados: debe (izquierda) y haber (derecha).',
      'Cuentas de activo y de gasto: aumentan en el debe y disminuyen en el haber. Cuentas de pasivo, neto y de ingreso: aumentan en el haber y disminuyen en el debe.',
      'No hay deudor sin acreedor: la suma del debe siempre es igual a la suma del haber. Si no cuadra, hay un error.',
      'El libro diario recoge cada asiento por orden de fecha. El libro mayor agrupa los movimientos de cada cuenta para ver su saldo.',
      'El PGC numera las cuentas por grupos: 1 financiación básica, 2 activo no corriente, 3 existencias, 4 acreedores y deudores, 5 cuentas financieras, 6 gastos y 7 ingresos.'
    ],
    ex: {
      est: 'Pagas 50 € de la luz por el banco: sube un gasto (Suministros, debe 50) y baja el dinero (Bancos, haber 50). Dos cuentas, mismo importe.',
      online: 'Compras stock por 1.000 € a pagar en 30 días: Mercaderías (compras) en el debe y Proveedores en el haber.',
      freelance: 'Facturas 500 € y te los ingresan al momento: Bancos en el debe y Prestación de servicios (ingreso) en el haber.'
    },
    anim: { type: 'balance', labels: ['Debe', 'Haber', 'Siempre igual'] },
    quiz: [
      Q('¿Qué significa partida doble?', ['Que se anota dos veces lo mismo', 'Que cada operación afecta a al menos dos cuentas y el debe iguala al haber', 'Que hay dos contables', 'Que se paga el doble'], 1, 'Debe = haber en cada asiento.'),
      Q('Cobras 300 € de un cliente en el banco. ¿Qué cuenta va al debe?', ['Clientes', 'Bancos', 'Ventas', 'Proveedores'], 1, 'Bancos (activo) aumenta: debe. Clientes disminuye: haber.'),
      Q('¿Dónde aumentan las cuentas de pasivo?', ['En el debe', 'En el haber', 'En los dos', 'No aumentan'], 1, 'Pasivo, neto e ingresos aumentan en el haber.'),
      Q('¿En qué grupo del PGC están los gastos?', ['Grupo 2', 'Grupo 5', 'Grupo 6', 'Grupo 7'], 2, 'Grupo 6 gastos y grupo 7 ingresos.'),
      Q('¿Qué libro agrupa los movimientos de cada cuenta?', ['Libro diario', 'Libro mayor', 'Libro de visitas', 'Inventario'], 1, 'El mayor muestra el saldo de cada cuenta.')
    ],
    keys: [
      K('debe y haber', ['debe', 'haber']),
      K('que cada operación afecta a dos cuentas o cuadra', ['dos cuentas', 'iguales', 'cuadra', 'igual', 'doble']),
      K('qué cuentas suben en cada lado o los grupos', ['activo', 'gasto', 'pasivo', 'ingreso', 'grupo'])
    ]
  },
  {
    id: 'b05', mod: '4', star: false, mins: 7,
    title: 'El ciclo contable',
    idea: 'El ciclo contable es el recorrido de un ejercicio (normalmente un año): se abre con el balance inicial, se registran las operaciones día a día y se cierra con las cuentas anuales.',
    points: [
      'Apertura: se copia el balance final del año anterior como asiento de apertura.',
      'Registro: cada operación (compras, ventas, pagos, cobros, nóminas) se anota en el diario y se pasa al mayor.',
      'Regularización: al final se ajustan amortizaciones, existencias finales y periodificaciones (lo pagado este año que corresponde al siguiente), y se calculan los impuestos.',
      'Cierre: los gastos e ingresos se llevan a la cuenta de resultados (129, Resultado del ejercicio) y se hace el asiento de cierre.',
      'Cuentas anuales: balance, PyG, memoria (y en empresas mayores, estado de cambios en el neto y de flujos de efectivo). Se aprueban en la junta en los 6 meses siguientes al cierre y se depositan en el Registro Mercantil.'
    ],
    ex: {
      est: 'Es como un curso escolar: empiezas con lo que traías, vas anotando todo y en junio cierras con las notas finales.',
      online: 'En enero abres con el stock y el banco de diciembre; durante el año anotas cada venta de {plat}; en diciembre cuentas el stock que queda y cierras.',
      freelance: 'Si pagaste en diciembre un software anual que se usa hasta noviembre del año siguiente, al cerrar se periodifica la parte que corresponde al nuevo año.'
    },
    anim: { type: 'cycle', labels: ['Apertura', 'Registro diario', 'Regularización', 'Cierre y cuentas anuales'] },
    quiz: [
      Q('¿Con qué empieza el ciclo contable?', ['Con el cierre', 'Con el asiento de apertura', 'Con las cuentas anuales', 'Con el pago de impuestos'], 1, 'Se parte del balance del año anterior.'),
      Q('¿Qué se hace en la regularización?', ['Abrir cuentas nuevas', 'Ajustar amortizaciones, existencias y periodificaciones', 'Pagar a proveedores', 'Contratar personal'], 1, 'Son los ajustes de final de año.'),
      Q('¿Qué documentos forman como mínimo las cuentas anuales de una pyme?', ['Solo el balance', 'Balance, PyG y memoria', 'Solo facturas', 'El libro de visitas'], 1, 'Balance, pérdidas y ganancias y memoria.'),
      Q('¿Dónde se depositan las cuentas anuales de una sociedad?', ['En el ayuntamiento', 'En el Registro Mercantil', 'En el banco', 'No se depositan'], 1, 'Se depositan en el Registro Mercantil.'),
      Q('¿En qué plazo se aprueban las cuentas tras el cierre?', ['1 mes', '6 meses', '2 años', 'Cuando se quiera'], 1, 'La junta las aprueba en los 6 meses siguientes.')
    ],
    keys: [
      K('apertura y registro de operaciones', ['apertura', 'registr', 'diario', 'anotar']),
      K('regularización o ajustes', ['regulariz', 'ajuste', 'amortiz', 'periodific', 'existencias']),
      K('cierre y cuentas anuales', ['cierre', 'cuentas anuales', 'memoria', 'registro mercantil'])
    ]
  },
  {
    id: 'b06', mod: '4', star: false, mins: 8,
    title: 'Amortizaciones',
    idea: 'Los bienes que duran varios años (un ordenador, una furgoneta) pierden valor con el uso. La amortización reparte su coste entre los años que se usan, en lugar de cargarlo todo como gasto el año de la compra.',
    points: [
      'Se amortiza el inmovilizado (activo no corriente): maquinaria, vehículos, mobiliario, equipos informáticos, programas. El terreno no se amortiza porque no se gasta.',
      'Método lineal (el más usado): (precio de compra − valor residual) ÷ años de vida útil. Da la misma cantidad cada año.',
      'Cada año se anota un gasto (cuenta 68, Dotación a la amortización) y se acumula en la amortización acumulada (cuenta 28), que resta del valor del bien en el balance.',
      'Valor neto contable = precio de compra − amortización acumulada.',
      'Hacienda fija coeficientes máximos en sus tablas (por ejemplo, alrededor del 25 % anual para equipos informáticos). La amortización es un gasto que no supone salida de dinero ese año.'
    ],
    ex: {
      est: 'Tu portátil de 800 € te dura 4 años: "cuesta" 200 € por año de uso, no 800 € el primer año y 0 € los demás.',
      online: 'Compras una impresora de etiquetas de 300 € para tu tienda de {plat} que usarás 3 años: 100 € de amortización cada año.',
      freelance: 'Tu cámara de 2.000 € con vida útil de 5 años y valor residual de 0: 400 € de gasto al año.'
    },
    anim: { type: 'funnel', labels: ['Precio de compra', '− Amortización año 1', '− Amortización año 2', 'Valor neto contable'] },
    quiz: [
      Q('¿Qué es la amortización?', ['Pagar un préstamo de golpe', 'Repartir el coste de un bien duradero entre los años de uso', 'Vender un bien', 'Un ingreso'], 1, 'Refleja la pérdida de valor por el uso.'),
      Q('¿Qué bien NO se amortiza?', ['Un ordenador', 'Una furgoneta', 'Un terreno', 'Una máquina'], 2, 'El terreno no se desgasta.'),
      N('Compras una máquina por 12.000 €, con un valor residual de 2.000 € y 5 años de vida útil. ¿Cuánto es la amortización anual por el método lineal, en €?', 2000, 0.5, '(12.000 − 2.000) ÷ 5 = 2.000 € al año.'),
      N('Un ordenador de 1.600 € se amortiza en 4 años sin valor residual. Tras 3 años, ¿cuál es su valor neto contable, en €?', 400, 0.5, '400 € al año × 3 = 1.200 acumulados; 1.600 − 1.200 = 400 €.'),
      Q('¿La amortización supone que sale dinero del banco ese año?', ['Sí, siempre', 'No: es un gasto sin salida de dinero', 'Solo en diciembre', 'Solo si hay préstamo'], 1, 'El dinero salió al comprar; la amortización reparte el gasto.')
    ],
    keys: [
      K('reparte el coste o pérdida de valor', ['reparte', 'perdida de valor', 'desgaste', 'vida util', 'anos']),
      K('método lineal o cálculo', ['lineal', 'dividir', 'residual', 'cada ano', 'igual']),
      K('valor neto contable o amortización acumulada', ['acumulada', 'valor neto', 'contable', 'gasto'])
    ]
  },
  {
    id: 'b07', mod: '4', star: false, mins: 8,
    title: 'El IVA',
    idea: 'El IVA es un impuesto que paga quien consume al final. La empresa solo hace de intermediaria: cobra IVA en sus ventas (repercutido), paga IVA en sus compras (soportado) e ingresa a Hacienda la diferencia.',
    points: [
      'Tipos en España: 21 % general, 10 % reducido (hostelería, transporte, algunos alimentos) y 4 % superreducido (pan, leche, libros, medicamentos). En Canarias no hay IVA, sino IGIC.',
      'IVA repercutido: el que cobras en tus facturas. IVA soportado: el que pagas en las facturas de tus compras y gastos del negocio.',
      'Liquidación: repercutido − soportado. Si sale positivo, lo pagas a Hacienda; si sale negativo, se compensa en los siguientes trimestres (o se pide la devolución a final de año).',
      'Se declara con el modelo 303 cada trimestre (hasta el 20 de abril, julio y octubre, y el 30 de enero) y con el resumen anual, el modelo 390.',
      'Comercios minoristas que venden a particulares como autónomos suelen estar en recargo de equivalencia: pagan un recargo extra al proveedor y no liquidan IVA. En ventas online a otros países de la UE hay reglas especiales (ventanilla única OSS).'
    ],
    ex: {
      est: 'Compras un libro de 20 €: lleva un 4 % de IVA. La tienda se queda los 20 € de su precio y entrega a Hacienda los 0,80 € del impuesto (menos lo que ella pagó).',
      online: 'Vendes en {plat} un bolso a 121 € con IVA: 100 € son tuyos y 21 € son IVA repercutido. Si el material te costó 50 € + 10,50 € de IVA, ingresas 21 − 10,50 = 10,50 €.',
      freelance: 'Facturas un diseño de 1.000 € + 21 % = 1.210 €. Esos 210 € no son ingresos tuyos: los guardas para el modelo 303.'
    },
    anim: { type: 'funnel', labels: ['IVA que cobras', '− IVA que pagas', '= A ingresar', 'Modelo 303'] },
    quiz: [
      Q('¿Quién soporta realmente el IVA?', ['La empresa', 'El consumidor final', 'El banco', 'El proveedor'], 1, 'La empresa solo recauda la diferencia.'),
      Q('¿Qué tipo de IVA tiene el pan en España?', ['21 %', '10 %', '4 %', '0 %'], 2, 'Superreducido del 4 %.'),
      N('En un trimestre cobras 4.200 € de IVA en tus ventas y pagas 1.900 € de IVA en compras. ¿Cuánto ingresas a Hacienda, en €?', 2300, 0.5, '4.200 − 1.900 = 2.300 €.'),
      N('Un producto cuesta 250 € sin IVA, con el 21 %. ¿Cuál es el precio final, en €?', 302.5, 0.05, '250 × 1,21 = 302,50 €.'),
      Q('¿Con qué modelo se declara el IVA cada trimestre?', ['Modelo 100', 'Modelo 303', 'Modelo 130', 'Modelo 036'], 1, 'El 303 es trimestral; el 390 es el resumen anual.')
    ],
    keys: [
      K('repercutido y soportado', ['repercut', 'soportad', 'cobras', 'pagas']),
      K('que se ingresa la diferencia', ['diferencia', 'restar', 'liquid', 'ingresa', '303']),
      K('los tipos de IVA', ['21', '10', '4', 'general', 'reducido', 'superreducido'])
    ]
  },
  {
    id: 'b08', mod: '4', star: true, mins: 9,
    title: 'Ratios básicos',
    idea: 'Un ratio es una división entre dos números del balance o de la PyG que dice algo de la salud de la empresa. Solos no significan mucho: se comparan con años anteriores y con empresas del mismo sector.',
    points: [
      'Margen bruto = (ventas − coste de lo vendido) ÷ ventas. Lo que te queda de cada euro vendido tras pagar el producto.',
      'Margen neto = resultado del ejercicio ÷ ventas. Lo que te queda de verdad de cada euro tras todos los gastos e impuestos.',
      'Liquidez = activo corriente ÷ pasivo corriente. Por encima de 1, puedes pagar lo que debes a corto plazo con lo que tienes a corto; entre 1,5 y 2 se suele considerar cómodo.',
      'Endeudamiento = pasivo total ÷ (patrimonio neto + pasivo). Indica qué parte se financia con deudas.',
      'Rotación de existencias = coste de las ventas ÷ existencias medias. Cuántas veces al año "das la vuelta" al stock.'
    ],
    ex: {
      est: 'Es como mirar tus notas: un 7 en una asignatura no dice mucho, pero si el año pasado tenías un 5 y la media de la clase es 6, ya sabes cómo vas.',
      online: 'Vendes una sudadera en {plat} a 40 € y te cuesta 16 €: margen bruto del 60 %. Si tras envíos, comisiones y publicidad te quedan 8 €, el margen neto es del 20 %.',
      freelance: 'Si debes 3.000 € este trimestre y tienes 4.500 € en el banco y facturas pendientes, tu liquidez es de 1,5.'
    },
    anim: { type: 'areas', labels: ['Margen', 'Liquidez', 'Deuda', 'Rotación'] },
    quiz: [
      N('Vendes por 50.000 € y lo vendido te costó 30.000 €. ¿Cuál es el margen bruto, en %?', 40, 0.5, '(50.000 − 30.000) ÷ 50.000 = 0,40 → 40 %.'),
      N('Activo corriente 18.000 € y pasivo corriente 12.000 €. ¿Cuál es el ratio de liquidez?', 1.5, 0.01, '18.000 ÷ 12.000 = 1,5.'),
      Q('Un ratio de liquidez de 0,7 indica…', ['Mucha liquidez', 'Posibles problemas para pagar las deudas a corto plazo', 'Que no hay deudas', 'Mucho beneficio'], 1, 'Por debajo de 1, lo que tienes a corto no cubre lo que debes a corto.'),
      Q('¿Para qué sirve comparar ratios?', ['Para nada', 'Con años anteriores y con el sector, para saber si van bien', 'Solo para Hacienda', 'Para calcular el IVA'], 1, 'Un ratio aislado dice poco.'),
      N('Resultado del ejercicio 6.000 € con unas ventas de 75.000 €. ¿Cuál es el margen neto, en %?', 8, 0.05, '6.000 ÷ 75.000 = 0,08 → 8 %.')
    ],
    keys: [
      K('qué es un ratio (división entre dos datos)', ['ratio', 'division', 'dividir', 'comparar']),
      K('algún ratio concreto (margen, liquidez, endeudamiento)', ['margen', 'liquidez', 'endeud', 'rotacion']),
      K('que se comparan con otros años o el sector', ['sector', 'anos', 'comparar', 'anterior', 'competencia'])
    ]
  }
];

export const fin = [
  {
    id: 'c01', mod: '6', star: true, mins: 8,
    title: 'Fuentes de financiación',
    idea: 'Para funcionar y crecer, una empresa necesita dinero. Puede salir de dentro (lo que ella misma genera) o de fuera (socios, bancos, inversores, ayudas), y cada fuente tiene un coste y un riesgo distinto.',
    points: [
      'Financiación propia: capital de los socios y autofinanciación (beneficios que no se reparten y amortizaciones). No hay que devolverla, pero los socios esperan rentabilidad.',
      'Financiación ajena a largo plazo: préstamos bancarios, leasing (alquiler con opción de compra), préstamos ICO o de ENISA para emprendedores.',
      'Financiación ajena a corto plazo: crédito de proveedores (pagar a 30–60 días), póliza de crédito, descuento de efectos, factoring (vender tus facturas a un banco para cobrar antes) y confirming.',
      'Otras: subvenciones, business angels, capital riesgo y crowdfunding (de recompensa, de préstamo o de inversión).',
      'Regla de oro: lo que dura muchos años (activo no corriente) se financia con fondos a largo plazo; lo de corto plazo, con corto plazo. Financiar una furgoneta con una tarjeta de crédito sale caro.'
    ],
    ex: {
      est: 'Para comprarte un portátil puedes usar tus ahorros (propia), pedir dinero a tu familia (ajena, pero sin intereses) o financiarlo a 12 meses (ajena, con intereses).',
      online: 'Tu tienda en {plat} paga el stock a 60 días al proveedor y lo vende en 20: el proveedor te está financiando gratis.',
      freelance: 'Para comprar un equipo de 4.000 € puedes pedir un leasing a 3 años en lugar de pagarlo todo de golpe.'
    },
    anim: { type: 'org', labels: ['Financiación', 'Propia', 'Ajena largo', 'Ajena corto'] },
    quiz: [
      Q('Los beneficios que la empresa no reparte y reinvierte son…', ['Financiación ajena', 'Autofinanciación', 'Un préstamo', 'Una subvención'], 1, 'Son financiación propia generada por la empresa.'),
      Q('Vendes tus facturas a un banco para cobrar antes. ¿Cómo se llama?', ['Leasing', 'Factoring', 'Renting', 'Crowdfunding'], 1, 'El factoring adelanta el cobro.'),
      Q('¿Qué es el leasing?', ['Un regalo', 'Un alquiler con opción de compra al final', 'Una acción', 'Un impuesto'], 1, 'Pagas cuotas y al final puedes comprar el bien.'),
      Q('¿Cómo conviene financiar una máquina que durará 8 años?', ['Con la tarjeta de crédito', 'Con fondos a largo plazo', 'Con el crédito de proveedores', 'No se financia'], 1, 'Activos de largo plazo con financiación de largo plazo.'),
      Q('¿Cuál de estas NO hay que devolver?', ['Préstamo bancario', 'Capital aportado por los socios', 'Póliza de crédito', 'Leasing'], 1, 'El capital es propio; los socios esperan rentabilidad, no devolución.')
    ],
    keys: [
      K('propia y ajena', ['propia', 'ajena', 'socios', 'capital', 'deuda']),
      K('ejemplos concretos (préstamo, leasing, factoring, proveedores)', ['prestamo', 'leasing', 'factoring', 'proveedor', 'credito', 'subvenc', 'crowdfunding']),
      K('relación entre plazo de la inversión y de la financiación', ['largo plazo', 'corto plazo', 'plazo', 'regla'])
    ]
  },
  {
    id: 'c02', mod: '6', star: true, mins: 9,
    title: 'Flujo de caja',
    idea: 'El flujo de caja (cash flow) es el dinero que entra y sale de verdad. Una empresa puede tener beneficios y quedarse sin dinero si cobra tarde y paga pronto: muchas cierran así.',
    points: [
      'Beneficio ≠ caja. El beneficio cuenta ingresos y gastos cuando ocurren (devengo); la caja, solo cuando se cobra y se paga.',
      'Flujo de caja de explotación: cobros de clientes menos pagos de la actividad (proveedores, sueldos, alquiler, impuestos).',
      'Flujo de inversión: compras y ventas de activos (una máquina, un local). Flujo de financiación: préstamos recibidos y devueltos, aportaciones de socios y dividendos.',
      'Una forma rápida de aproximar el cash flow: beneficio neto + amortizaciones (porque la amortización es un gasto que no sale del banco).',
      'La previsión de tesorería mes a mes (cuánto entra y sale cada mes) es la herramienta para anticiparse a los meses en rojo.'
    ],
    ex: {
      est: 'Te pagan las clases particulares a final de mes, pero el abono de transporte lo pagas el día 1: aunque ganes dinero, a principios de mes puedes ir justa.',
      online: 'En noviembre compras mucho stock para el Black Friday de tu tienda en {plat}: la caja baja aunque luego venderás con beneficio.',
      freelance: 'Haces un proyecto de 5.000 € con pago a 90 días y mientras tanto pagas tu cuota de autónoma y el alquiler: beneficio sí, caja no.'
    },
    anim: { type: 'cycle', labels: ['Pagas compras', 'Produces o vendes', 'Esperas el cobro', 'Entra el dinero'] },
    quiz: [
      Q('¿Puede una empresa con beneficios quedarse sin dinero?', ['No, nunca', 'Sí, si cobra tarde y paga pronto', 'Solo si es grande', 'Solo en verano'], 1, 'Beneficio y caja no son lo mismo.'),
      Q('Devolver un préstamo es un flujo de…', ['Explotación', 'Inversión', 'Financiación', 'Ninguno'], 2, 'Préstamos y aportaciones son financiación.'),
      Q('Comprar una máquina es un flujo de…', ['Explotación', 'Inversión', 'Financiación', 'Ventas'], 1, 'Comprar activos es inversión.'),
      N('Beneficio neto 9.000 € y amortizaciones 3.000 €. Aproximación del cash flow, en €:', 12000, 0.5, '9.000 + 3.000 = 12.000 €.'),
      N('En marzo cobras 7.500 € y pagas 8.200 €. Empezaste el mes con 1.000 €. ¿Con cuánto acabas, en €?', 300, 0.5, '1.000 + 7.500 − 8.200 = 300 €.')
    ],
    keys: [
      K('dinero que entra y sale de verdad', ['entra', 'sale', 'cobro', 'pago', 'caja', 'dinero']),
      K('que beneficio no es caja', ['beneficio', 'no es lo mismo', 'distinto', 'devengo']),
      K('tipos de flujo o previsión de tesorería', ['explotacion', 'inversion', 'financiacion', 'prevision', 'tesoreria'])
    ]
  },
  {
    id: 'c03', mod: '6', star: false, mins: 8,
    title: 'Fondo de maniobra',
    idea: 'El fondo de maniobra es el colchón para el día a día: lo que tienes a corto plazo menos lo que debes a corto plazo. Si es positivo, las deudas cercanas están cubiertas.',
    points: [
      'Fondo de maniobra = activo corriente − pasivo corriente. También es igual a (patrimonio neto + pasivo no corriente) − activo no corriente: la parte de la financiación a largo que paga el corto.',
      'Positivo: la empresa tiene margen para pagar a corto plazo aunque algún cobro se retrase.',
      'Negativo: puede haber tensiones de tesorería. Hay excepciones: supermercados y comida rápida cobran al contado y pagan a proveedores a 60–90 días, y funcionan con fondo negativo.',
      'El periodo medio de maduración es el tiempo desde que pagas las compras hasta que cobras las ventas. Cuanto más largo, más fondo de maniobra necesitas.',
      'Se mejora cobrando antes, pagando más tarde (sin abusar: la ley limita a 60 días el pago entre empresas), reduciendo stock o financiando a largo plazo.'
    ],
    ex: {
      est: 'Tienes 300 € en la cuenta y una deuda de 100 € con una amiga para la semana que viene: tu fondo de maniobra es de 200 €.',
      online: 'Tu tienda en {plat} tiene 6.000 € entre stock y banco, y debe 4.000 € a proveedores este mes: fondo de maniobra de 2.000 €.',
      freelance: 'Si tus clientes te pagan a 60 días pero tus gastos son mensuales, necesitas un colchón de al menos dos meses de gastos.'
    },
    anim: { type: 'balance', labels: ['Activo corriente', 'Pasivo corriente', 'Colchón'] },
    quiz: [
      Q('¿Cómo se calcula el fondo de maniobra?', ['Activo total − pasivo total', 'Activo corriente − pasivo corriente', 'Ventas − gastos', 'Neto − capital'], 1, 'Corto plazo que tienes menos corto plazo que debes.'),
      N('Activo corriente 25.000 € y pasivo corriente 17.000 €. Fondo de maniobra, en €:', 8000, 0.5, '25.000 − 17.000 = 8.000 €.'),
      Q('¿Por qué un supermercado puede funcionar con fondo de maniobra negativo?', ['Porque no tiene stock', 'Cobra al contado y paga a proveedores a varias semanas', 'Porque no paga impuestos', 'No puede'], 1, 'Su ciclo de cobro es muy rápido.'),
      Q('¿Qué ayuda a mejorar el fondo de maniobra?', ['Cobrar más tarde', 'Tener más stock parado', 'Cobrar antes y reducir stock', 'Pagar todo al contado'], 2, 'Liberar dinero del corto plazo.'),
      Q('¿Qué es el periodo medio de maduración?', ['El tiempo que tarda en crecer la empresa', 'El tiempo desde que pagas las compras hasta que cobras las ventas', 'La duración de un préstamo', 'La edad de los socios'], 1, 'Cuanto más largo, más colchón hace falta.')
    ],
    keys: [
      K('activo corriente menos pasivo corriente', ['activo corriente', 'pasivo corriente', 'corto plazo', 'menos']),
      K('que es un colchón para pagar a corto', ['colchon', 'margen', 'pagar', 'deudas', 'cubrir']),
      K('positivo o negativo, o cómo mejorarlo', ['positivo', 'negativo', 'cobrar', 'stock', 'mejorar'])
    ]
  },
  {
    id: 'c04', mod: '6', star: true, mins: 9,
    title: 'Ratios de liquidez, endeudamiento y rentabilidad',
    idea: 'Tres preguntas resumen la salud financiera: ¿puede pagar a corto plazo? (liquidez), ¿depende mucho de deudas? (endeudamiento) y ¿saca suficiente rendimiento a lo que tiene? (rentabilidad).',
    points: [
      'Liquidez general = activo corriente ÷ pasivo corriente. Prueba ácida = (activo corriente − existencias) ÷ pasivo corriente; quita el stock porque cuesta convertirlo en dinero. Disponibilidad = tesorería ÷ pasivo corriente.',
      'Endeudamiento = pasivo total ÷ (neto + pasivo). Entre 0,4 y 0,6 se suele considerar equilibrado. Autonomía = neto ÷ pasivo.',
      'Rentabilidad económica (ROA) = BAII ÷ activo total. Mide lo que rinden los activos, sin mirar cómo se financian.',
      'Rentabilidad financiera (ROE) = resultado neto ÷ patrimonio neto. Mide lo que ganan los socios con su dinero.',
      'Apalancamiento: si el préstamo cuesta menos de lo que rinden los activos, endeudarse sube la ROE. Si cuesta más, la hunde. Más deuda = más riesgo.'
    ],
    ex: {
      est: 'Si inviertes 100 € en material para dar clases y ganas 20 € netos, tu "ROE" es del 20 %.',
      online: 'Tu tienda en {plat} tiene 10.000 € de activo y un BAII de 1.500 €: ROA del 15 %. Si pides un préstamo al 6 % para comprar más stock que rinde un 15 %, el apalancamiento te favorece.',
      freelance: 'Si tus facturas pendientes no cubren lo que debes este mes, tu prueba ácida está por debajo de 1.'
    },
    anim: { type: 'areas', labels: ['Liquidez', 'Endeudamiento', 'ROA', 'ROE'] },
    quiz: [
      N('Activo corriente 30.000 €, de los que 12.000 € son existencias. Pasivo corriente 15.000 €. ¿Prueba ácida?', 1.2, 0.01, '(30.000 − 12.000) ÷ 15.000 = 1,2.'),
      N('BAII 9.000 € y activo total 60.000 €. ¿ROA, en %?', 15, 0.05, '9.000 ÷ 60.000 = 0,15 → 15 %.'),
      N('Resultado neto 4.800 € y patrimonio neto 32.000 €. ¿ROE, en %?', 15, 0.05, '4.800 ÷ 32.000 = 0,15 → 15 %.'),
      Q('¿Qué mide la ROE?', ['Lo que rinden los activos', 'Lo que ganan los socios con su dinero', 'La liquidez', 'El IVA'], 1, 'Rentabilidad financiera, para los propietarios.'),
      Q('Pides un préstamo al 8 % para una inversión que rinde un 5 %. ¿Qué pasa con la ROE?', ['Sube', 'Baja: el apalancamiento juega en contra', 'No cambia', 'Se duplica'], 1, 'La deuda cuesta más de lo que rinde.')
    ],
    keys: [
      K('liquidez o prueba ácida', ['liquidez', 'acida', 'pagar', 'corto plazo']),
      K('endeudamiento', ['endeud', 'deuda', 'pasivo', 'autonomia']),
      K('rentabilidad económica o financiera', ['rentabilidad', 'roa', 'roe', 'economica', 'financiera', 'apalanc'])
    ]
  },
  {
    id: 'c05', mod: '6', star: true, mins: 10,
    title: 'Análisis de inversiones: VAN y plazo de recuperación',
    idea: 'Antes de invertir (una máquina, una nueva tienda) se compara lo que cuesta hoy con lo que devolverá en el futuro. Como un euro de dentro de tres años vale menos que uno de hoy, los flujos futuros se descuentan.',
    points: [
      'Plazo de recuperación (payback): cuánto tardas en recuperar lo invertido sumando los flujos de caja. Es fácil, pero no tiene en cuenta el valor del dinero en el tiempo ni lo que pasa después.',
      'VAN (valor actual neto) = −inversión + F1 ÷ (1 + k) + F2 ÷ (1 + k)² + … donde k es la tasa de descuento (lo que podrías ganar en otra inversión con riesgo parecido).',
      'Si el VAN es positivo, la inversión crea valor: interesa. Si es negativo, destruye valor. Entre varias, se elige la de mayor VAN.',
      'TIR (tasa interna de rentabilidad): la tasa que hace el VAN igual a cero. Si la TIR es mayor que k, la inversión interesa.',
      'Las previsiones de flujos son estimaciones: conviene hacer escenarios (optimista, normal y pesimista).'
    ],
    ex: {
      est: 'Un curso de 600 € que te permite cobrar 50 € más al mes por tus clases se recupera en 12 meses.',
      online: 'Una máquina de estampado de 3.000 € para tu tienda en {plat} te deja 1.200 € de caja al año: plazo de recuperación de 2,5 años.',
      freelance: 'Comprar un ordenador más potente de 2.000 € que te ahorra 5 horas a la semana puede tener un VAN muy positivo si valoras tus horas.'
    },
    anim: { type: 'breakeven', labels: ['Flujos', 'Inversión', 'Recuperada'] },
    quiz: [
      N('Inviertes 10.000 € y la inversión genera 2.500 € de caja al año. ¿En cuántos años la recuperas?', 4, 0.01, '10.000 ÷ 2.500 = 4 años.'),
      N('Inviertes 1.000 € hoy y recibes 1.100 € dentro de un año. Con una tasa de descuento del 10 %, ¿cuál es el VAN, en €?', 0, 0.5, '−1.000 + 1.100 ÷ 1,10 = −1.000 + 1.000 = 0 €.'),
      Q('Un proyecto tiene un VAN positivo. ¿Qué significa?', ['Que pierde dinero', 'Que crea valor: interesa', 'Que tarda mucho', 'Nada'], 1, 'Devuelve más de lo que cuesta, ya descontado.'),
      Q('¿Qué defecto tiene el plazo de recuperación?', ['Es difícil de calcular', 'No tiene en cuenta el valor del dinero en el tiempo ni lo posterior', 'Usa la TIR', 'Ninguno'], 1, 'Es sencillo, pero incompleto.'),
      N('Inviertes 2.000 € y recibes 1.210 € al final del año 1 y 1.210 € al final del año 2. Con una tasa del 10 %, ¿VAN aproximado, en €?', 100, 1, '1.210 ÷ 1,1 = 1.100; 1.210 ÷ 1,21 = 1.000. −2.000 + 1.100 + 1.000 = 100 €.')
    ],
    keys: [
      K('comparar lo que cuesta con lo que devuelve', ['inversion', 'devuelve', 'flujos', 'coste', 'compar']),
      K('el VAN o descontar al presente', ['van', 'valor actual', 'descont', 'tasa']),
      K('plazo de recuperación o TIR', ['plazo', 'recuper', 'payback', 'tir'])
    ]
  },
  {
    id: 'c06', mod: '6', star: false, mins: 8,
    title: 'Presupuestos',
    idea: 'Un presupuesto es el plan del año en números: cuánto esperas vender, gastar, cobrar y pagar. Luego se compara con lo real cada mes para corregir a tiempo.',
    points: [
      'Se empieza por el presupuesto de ventas (unidades × precio), porque todo lo demás depende de él.',
      'A partir de ahí: presupuesto de compras o de producción, de gastos de personal, de gastos generales (alquiler, marketing) y de inversiones.',
      'Presupuesto de tesorería: cobros y pagos mes a mes. Detecta los meses en que faltará dinero.',
      'Control presupuestario: cada mes comparas presupuesto con real y analizas las desviaciones (por qué vendiste menos o gastaste más).',
      'Tipos: incremental (lo del año pasado más un porcentaje) y base cero (cada gasto se justifica desde cero). El base cero obliga a pensar si de verdad hace falta cada gasto.'
    ],
    ex: {
      est: 'Tu presupuesto del mes: 400 € de ingresos, 150 € de comida, 50 € de transporte, 80 € de ocio y 120 € de ahorro. A fin de mes miras qué se desvió.',
      online: 'Para tu tienda en {plat} prevés vender 300 unidades al mes a 25 €: 7.500 € al mes. Si en marzo vendes 220, analizas por qué (temporada, precio, publicidad).',
      freelance: 'Presupuestas 2.500 € al mes de facturación y 600 € de gastos fijos. Si un mes facturas 1.800 €, sabes con tiempo que tienes que buscar más clientes.'
    },
    anim: { type: 'cycle', labels: ['Prever ventas', 'Prever gastos', 'Comparar con lo real', 'Corregir'] },
    quiz: [
      Q('¿Por qué presupuesto se empieza?', ['Por el de personal', 'Por el de ventas', 'Por el de tesorería', 'Por el de inversiones'], 1, 'Todo depende de lo que esperas vender.'),
      Q('¿Qué es una desviación presupuestaria?', ['Un error de cálculo', 'La diferencia entre lo presupuestado y lo real', 'Un impuesto', 'Un préstamo'], 1, 'Se analiza para corregir.'),
      N('Presupuestaste 12.000 € de ventas y vendiste 10.800 €. ¿Cuánto te has quedado por debajo de lo previsto, en %?', 10, 0.05, '(12.000 − 10.800) ÷ 12.000 = 0,10 → un 10 % por debajo.'),
      Q('¿Qué es un presupuesto base cero?', ['Uno sin dinero', 'Cada gasto se justifica desde cero', 'Copiar el del año pasado', 'Uno sin ventas'], 1, 'No se arrastran gastos por costumbre.'),
      Q('¿Qué presupuesto detecta los meses en que faltará dinero?', ['El de ventas', 'El de tesorería', 'El de marketing', 'El de personal'], 1, 'Cobros y pagos mes a mes.')
    ],
    keys: [
      K('plan en números del año', ['plan', 'prever', 'prevision', 'numeros', 'ano']),
      K('se empieza por las ventas o hay varios presupuestos', ['ventas', 'gastos', 'tesoreria', 'compras']),
      K('comparar con lo real y corregir', ['comparar', 'real', 'desviac', 'corregir', 'control'])
    ]
  }
];

export const ade4Extra = {
  b01: [Q('El dinero que hay en la cuenta del banco de la empresa es…', ['Pasivo', 'Activo', 'Patrimonio neto', 'Un gasto'], 1, 'Es un bien: activo.'),
    Q('Si el pasivo es mayor que el activo, el patrimonio neto es…', ['Positivo', 'Negativo', 'Cero', 'Igual al capital'], 1, 'Se debe más de lo que se tiene.')],
  b02: [Q('El saldo del banco va en…', ['Activo no corriente', 'Activo corriente', 'Pasivo corriente', 'Patrimonio neto'], 1, 'Es dinero disponible: activo corriente.'),
    Q('Lo que debes a Hacienda este trimestre es…', ['Activo corriente', 'Pasivo corriente', 'Pasivo no corriente', 'Reservas'], 1, 'Deuda a corto plazo.')],
  b03: [Q('Pagas en enero el alquiler de diciembre. ¿En qué mes cuenta el gasto?', ['Enero', 'Diciembre', 'Febrero', 'No cuenta'], 1, 'Devengo: cuando corresponde.'),
    Q('El BAII es el resultado…', ['Después de impuestos', 'Antes de intereses e impuestos', 'Solo de intereses', 'De caja'], 1, 'Beneficio antes de intereses e impuestos.')],
  b04: [Q('Pagas 200 € a un proveedor por el banco. ¿Qué va al haber?', ['Proveedores', 'Bancos', 'Compras', 'Ventas'], 1, 'Bancos baja: haber. Proveedores baja: debe.'),
    Q('¿En qué grupo del PGC están los ingresos?', ['5', '6', '7', '2'], 2, 'Grupo 7 ingresos.')],
  b05: [Q('Pagas en noviembre un seguro anual que cubre hasta octubre del año siguiente. ¿Qué ajuste se hace al cierre?', ['Ninguno', 'Periodificar la parte del año siguiente', 'Anular el pago', 'Duplicarlo'], 1, 'Gasto anticipado: se periodifica.'),
    Q('¿Qué cuenta recoge el resultado del ejercicio?', ['129', '400', '572', '700'], 0, 'La 129, Resultado del ejercicio.')],
  b06: [N('Una furgoneta de 24.000 € se amortiza en 8 años sin valor residual. ¿Amortización anual, en €?', 3000, 0.5, '24.000 ÷ 8 = 3.000 €.'),
    Q('¿Dónde se acumula la amortización en el balance?', ['En el pasivo', 'Restando del valor del bien en el activo', 'En el neto', 'No aparece'], 1, 'La amortización acumulada resta del activo.')],
  b07: [N('Una factura de servicios es de 800 € más el 21 % de IVA. ¿Cuánto es el IVA, en €?', 168, 0.5, '800 × 0,21 = 168 €.'),
    Q('Un trimestre pagas más IVA del que cobras. ¿Qué pasa?', ['Pagas la diferencia', 'Se compensa en los siguientes o se pide la devolución', 'Se pierde', 'Multa'], 1, 'El saldo a tu favor se compensa o se devuelve.')],
  b08: [Q('Un margen neto del 3 % en un supermercado es…', ['Siempre malo', 'Normal en ese sector', 'Imposible', 'Excelente en cualquier sector'], 1, 'Depende del sector: por eso se compara.'),
    N('Pasivo total 40.000 € y neto 60.000 €. ¿Endeudamiento?', 0.4, 0.01, '40.000 ÷ 100.000 = 0,4.')],
  c01: [Q('Una plataforma donde muchas personas aportan pequeñas cantidades a cambio de una recompensa es…', ['Leasing', 'Crowdfunding', 'Factoring', 'Confirming'], 1, 'Crowdfunding de recompensa.'),
    Q('Pagar a tu proveedor a 60 días es una forma de…', ['Financiación propia', 'Financiación ajena a corto plazo', 'Inversión', 'Subvención'], 1, 'Crédito comercial de proveedores.')],
  c02: [Q('¿Qué herramienta anticipa los meses sin dinero?', ['El balance', 'La previsión de tesorería mensual', 'El IVA', 'La memoria'], 1, 'Cobros y pagos previstos por mes.'),
    Q('¿Por qué se suma la amortización al beneficio para aproximar la caja?', ['Por error', 'Porque es un gasto que no sale del banco', 'Porque es un ingreso', 'Por ley'], 1, 'No es una salida de dinero.')],
  c03: [N('Neto 30.000 €, pasivo no corriente 20.000 €, activo no corriente 42.000 €. Fondo de maniobra, en €:', 8000, 0.5, '(30.000 + 20.000) − 42.000 = 8.000 €.'),
    Q('Por ley, ¿cuál es el plazo máximo general de pago entre empresas en España?', ['15 días', '60 días', '180 días', 'Sin límite'], 1, 'La ley de morosidad fija 60 días.')],
  c04: [Q('Un endeudamiento de 0,9 indica…', ['Que casi todo se financia con deudas', 'Mucha autonomía', 'Mucha liquidez', 'Mucho beneficio'], 0, 'El 90 % es deuda: riesgo alto.'),
    Q('¿Qué ratio quita las existencias?', ['Liquidez general', 'Prueba ácida', 'ROE', 'Endeudamiento'], 1, 'La prueba ácida.')],
  c05: [Q('Si la TIR de un proyecto es del 12 % y tu tasa de descuento es del 8 %…', ['No interesa', 'Interesa: rinde más de lo que exiges', 'Es igual', 'No se puede saber'], 1, 'TIR > k → VAN positivo.'),
    Q('¿Por qué se descuentan los flujos futuros?', ['Por los impuestos', 'Porque un euro futuro vale menos que uno de hoy', 'Por la inflación solo', 'Por costumbre'], 1, 'Valor del dinero en el tiempo.')],
  c06: [Q('Gastaste 20 % más en publicidad de lo previsto y vendiste un 30 % más. ¿Cómo se valora?', ['Siempre mal', 'Hay que analizarlo: la desviación puede ser buena', 'Siempre bien', 'No importa'], 1, 'Las desviaciones se explican, no solo se cuentan.'),
    Q('¿Qué es un presupuesto incremental?', ['Empezar de cero', 'El del año pasado más un porcentaje', 'Uno sin gastos', 'Uno solo de ventas'], 1, 'Se parte de lo anterior.')]
};

const T = (terms, bad, good) => ({ terms, bad, good });
export const ade4Terms = {
  b01: T(['patrimonio', 'activo', 'pasivo', 'patrimonio neto', 'bienes', 'derechos', 'obligaciones', 'capital', 'reservas'], [['\\b(pasivo)\\b[^.]{0,30}\\b(lo que tiene|bienes)\\b', 'El pasivo es lo que se debe; lo que se tiene es el activo.']], ['activo[^.]{0,30}(pasivo)[^.]{0,30}neto', 'neto[^.]{0,30}(diferencia|menos)']),
  b02: T(['balance', 'activo corriente', 'activo no corriente', 'pasivo corriente', 'pasivo no corriente', 'patrimonio neto', 'existencias', 'tesoreria'], [['\\b(balance)\\b[^.]{0,30}\\b(lo que gana|beneficio del ano)\\b', 'El balance es una foto del patrimonio; lo que se gana lo dice la PyG.']], ['balance[^.]{0,30}(foto|momento|dia)', 'corriente[^.]{0,30}(ano|corto)']),
  b03: T(['cuenta de perdidas y ganancias', 'ingresos', 'gastos', 'resultado de explotacion', 'resultado financiero', 'baii', 'impuesto sobre sociedades', 'devengo'], [['\\b(ingreso)\\b[^.]{0,20}\\b(es lo mismo que|igual que)\\b[^.]{0,10}\\bcobro', 'Ingreso y cobro no son lo mismo: el ingreso cuenta cuando ocurre (devengo).']], ['ingresos[^.]{0,30}menos[^.]{0,20}gastos', 'devengo']),
  b04: T(['partida doble', 'debe', 'haber', 'asiento', 'libro diario', 'libro mayor', 'cuenta', 'saldo', 'pgc'], [['\\b(activo)\\b[^.]{0,30}\\b(aumenta|sube)\\b[^.]{0,15}\\bhaber', 'Las cuentas de activo aumentan en el debe.']], ['debe[^.]{0,30}haber', '(iguales|cuadra)']),
  b05: T(['ciclo contable', 'apertura', 'regularizacion', 'periodificacion', 'cierre', 'cuentas anuales', 'memoria', 'registro mercantil'], [], ['apertura[^.]{0,60}cierre', 'cuentas anuales']),
  b06: T(['amortizacion', 'inmovilizado', 'vida util', 'valor residual', 'metodo lineal', 'amortizacion acumulada', 'valor neto contable'], [['\\b(terreno)\\b[^.]{0,30}\\b(se amortiza)\\b', 'El terreno no se amortiza.']], ['(reparte|repartir)[^.]{0,40}(anos|vida)', 'valor neto contable']),
  b07: T(['iva', 'repercutido', 'soportado', 'liquidacion', 'modelo 303', 'modelo 390', 'tipo general', 'reducido', 'superreducido', 'recargo de equivalencia'], [['\\b(iva)\\b[^.]{0,30}\\b(es un ingreso|es mio|es de la empresa)\\b', 'El IVA que cobras no es un ingreso tuyo: es de Hacienda.']], ['repercutido[^.]{0,40}soportado', '21']),
  b08: T(['ratio', 'margen bruto', 'margen neto', 'liquidez', 'endeudamiento', 'rotacion', 'sector', 'comparar'], [], ['compar[^.]{0,40}(sector|anos)', 'liquidez[^.]{0,30}(1|uno)']),
  c01: T(['financiacion propia', 'financiacion ajena', 'autofinanciacion', 'capital', 'prestamo', 'leasing', 'factoring', 'credito de proveedores', 'subvencion', 'crowdfunding'], [], ['largo plazo[^.]{0,40}largo', 'propia[^.]{0,30}ajena']),
  c02: T(['flujo de caja', 'cash flow', 'cobros', 'pagos', 'tesoreria', 'explotacion', 'inversion', 'financiacion', 'prevision'], [['\\b(beneficio)\\b[^.]{0,20}\\b(es lo mismo que|igual que)\\b[^.]{0,10}\\b(caja|dinero)', 'Beneficio y caja no son lo mismo.']], ['beneficio[^.]{0,40}(no|distinto)[^.]{0,20}caja']),
  c03: T(['fondo de maniobra', 'activo corriente', 'pasivo corriente', 'colchon', 'periodo medio de maduracion'], [], ['activo corriente[^.]{0,30}pasivo corriente']),
  c04: T(['liquidez', 'prueba acida', 'endeudamiento', 'autonomia', 'rentabilidad economica', 'rentabilidad financiera', 'roa', 'roe', 'apalancamiento'], [], ['roe[^.]{0,40}(socios|neto)', 'roa[^.]{0,40}activo']),
  c05: T(['inversion', 'van', 'valor actual neto', 'tir', 'tasa de descuento', 'plazo de recuperacion', 'payback', 'flujos de caja'], [['\\b(van)\\b[^.]{0,20}\\b(negativo)\\b[^.]{0,20}\\b(interesa|bueno)', 'Con VAN negativo la inversión no interesa.']], ['van[^.]{0,20}positivo', 'descont']),
  c06: T(['presupuesto', 'ventas', 'tesoreria', 'desviacion', 'control presupuestario', 'base cero', 'incremental'], [], ['compar[^.]{0,30}real', 'ventas[^.]{0,30}(primero|empieza)'])
};

export const ade4Cards = {
  b01: [['Activo', 'Bienes y derechos de la empresa'], ['Pasivo', 'Deudas con terceros'], ['Patrimonio neto', 'Activo − pasivo: lo que es de los dueños'], ['Ecuación contable', 'Activo = pasivo + patrimonio neto']],
  b02: [['Balance', 'Foto del patrimonio en una fecha'], ['Activo no corriente', 'Lo que dura más de un año'], ['Activo corriente', 'Lo que se convierte en dinero en menos de un año'], ['Pasivo corriente', 'Deudas a menos de un año']],
  b03: [['PyG', 'Ingresos − gastos de un periodo'], ['BAII', 'Beneficio antes de intereses e impuestos'], ['Devengo', 'Se cuenta cuando ocurre, no cuando se cobra o paga'], ['Impuesto sobre sociedades', '25 % general; 23 % pymes pequeñas']],
  b04: [['Partida doble', 'Debe = haber en cada asiento'], ['Debe', 'Lado izquierdo; aumentan activo y gastos'], ['Haber', 'Lado derecho; aumentan pasivo, neto e ingresos'], ['Libro mayor', 'Movimientos y saldo de cada cuenta']],
  b05: [['Asiento de apertura', 'Arranca el año con el balance anterior'], ['Regularización', 'Ajustes de fin de año'], ['Periodificación', 'Llevar un gasto o ingreso a su año'], ['Cuentas anuales', 'Balance, PyG y memoria']],
  b06: [['Amortización', 'Reparto del coste de un bien entre sus años de uso'], ['Método lineal', '(Precio − residual) ÷ años'], ['Amortización acumulada', 'Suma de lo amortizado; resta del activo'], ['Valor neto contable', 'Precio − amortización acumulada']],
  b07: [['IVA repercutido', 'El que cobras en tus ventas'], ['IVA soportado', 'El que pagas en tus compras'], ['Modelo 303', 'Declaración trimestral del IVA'], ['Tipos de IVA', '21 %, 10 % y 4 %']],
  b08: [['Margen bruto', '(Ventas − coste de lo vendido) ÷ ventas'], ['Margen neto', 'Resultado ÷ ventas'], ['Liquidez', 'Activo corriente ÷ pasivo corriente'], ['Endeudamiento', 'Pasivo ÷ (neto + pasivo)']],
  c01: [['Autofinanciación', 'Beneficios no repartidos y amortizaciones'], ['Leasing', 'Alquiler con opción de compra'], ['Factoring', 'Vender facturas para cobrar antes'], ['Regla de oro', 'Largo plazo con fondos a largo']],
  c02: [['Flujo de caja', 'Dinero que entra y sale de verdad'], ['Beneficio ≠ caja', 'Se puede ganar y quedarse sin dinero'], ['Flujo de inversión', 'Compra y venta de activos'], ['Previsión de tesorería', 'Cobros y pagos mes a mes']],
  c03: [['Fondo de maniobra', 'Activo corriente − pasivo corriente'], ['Fondo negativo', 'Posible tensión de tesorería (salvo cobro al contado)'], ['Periodo medio de maduración', 'De pagar compras a cobrar ventas'], ['Plazo legal de pago', '60 días entre empresas']],
  c04: [['Prueba ácida', '(AC − existencias) ÷ PC'], ['ROA', 'BAII ÷ activo total'], ['ROE', 'Resultado neto ÷ patrimonio neto'], ['Apalancamiento', 'Deuda que sube la ROE si cuesta menos de lo que rinde']],
  c05: [['Plazo de recuperación', 'Tiempo hasta recuperar la inversión'], ['VAN', 'Flujos descontados − inversión'], ['TIR', 'Tasa que hace el VAN cero'], ['Tasa de descuento', 'Rentabilidad que exiges por el riesgo']],
  c06: [['Presupuesto', 'Plan del año en números'], ['Presupuesto de tesorería', 'Cobros y pagos por mes'], ['Desviación', 'Diferencia entre previsto y real'], ['Base cero', 'Cada gasto se justifica desde cero']]
};
