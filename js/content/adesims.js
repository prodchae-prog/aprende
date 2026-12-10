// SIMULADORES DE ADE para las lecciones ★ de los módulos 1 (autónoma) a 8 (v25).
// Casos ficticios. Son acumulativos: mezclan lo aprendido hasta esa lección.
const Q = (q, o, a, why) => ({ q, o, a, why });
const N = (q, a, tol, why) => ({ q, o: [], num: true, a, tol, why });

export const adeSims = [
  {
    id: 'sa07', after: 'a13',
    title: 'Primera consulta en una gestoría',
    role: 'Auxiliar administrativa en una gestoría',
    brief: 'Lucía quiere vender bolsos que fabrica ella en {plat} y viene a preguntar qué tiene que hacer. Atiéndela con lo que sabes de empresa y de ser autónoma.',
    tasks: [
      Q('Lucía vende 3 bolsos al mes de forma habitual. ¿Tiene que darse de alta?', ['Sí, en Hacienda y en la Seguridad Social (RETA)', 'No, solo si factura más de 10.000 €', 'Solo en el ayuntamiento'], 0, 'Fabricar y vender de forma habitual es una actividad económica.'),
      Q('¿Qué cuota pagará el primer año si se acoge a la tarifa plana?', ['80 € al mes', '300 € al mes', 'Nada'], 0, 'La tarifa plana es de 80 € al mes durante 12 meses.'),
      Q('¿Qué impuestos presenta cada trimestre?', ['IVA (modelo 303) y pago a cuenta del IRPF (modelo 130)', 'Solo el impuesto de sociedades', 'Ninguno'], 0, '303 y 130 cada trimestre.'),
      Q('Lucía paga con la misma tarjeta sus compras personales y las telas. ¿Qué le aconsejas?', ['Separar una cuenta solo para el negocio', 'Está bien así', 'Pagar todo en efectivo'], 0, 'Mezclar dinero dificulta las cuentas y los impuestos.'),
      Q('Si un día quiere protegerse de las deudas del negocio con su patrimonio personal, ¿qué forma jurídica estudiaría?', ['Una sociedad limitada (SL)', 'Seguir de autónoma', 'Una comunidad de bienes'], 0, 'En la SL responde con lo aportado, no con su patrimonio.')
    ],
    adult: 'Las gestorías dan de alta a autónomos y empresas, presentan sus impuestos y llevan sus nóminas. Se entra con un ciclo de administración y finanzas o con ADE, y es un trabajo con clientes muy variados y mucho calendario.'
  },
  {
    id: 'sa08', after: 'mi01',
    title: 'Fijar precios en un mercadillo',
    role: 'Analista de precios en una empresa de eventos',
    brief: 'Organizas un mercadillo de segunda mano y los puestos te piden ayuda con los precios. Usa oferta, demanda y lo aprendido del módulo 1.',
    tasks: [
      Q('Un puesto sube el precio de sus chaquetas de 20 € a 35 €. ¿Qué esperas?', ['Que venda menos chaquetas', 'Que venda más', 'Que no cambie nada'], 0, 'Ley de la demanda.'),
      Q('Llega una ola de frío. ¿Qué pasa con la demanda de abrigos?', ['La curva se desplaza a la derecha: se quiere más a cualquier precio', 'Se mueve por la misma curva', 'Baja'], 0, 'Cambia otra cosa que no es el precio: se desplaza la curva.'),
      Q('Sobran muchas camisetas a 15 € al final del día. ¿Qué indica?', ['Hay exceso de oferta: el precio está por encima del equilibrio', 'Falta oferta', 'El precio es perfecto'], 0, 'Si sobra producto, conviene bajar el precio.'),
      Q('Si se apuntan el doble de puestos vendiendo libros, ¿qué tenderá a pasar con su precio?', ['Bajará', 'Subirá', 'No cambia'], 0, 'Más oferta con la misma demanda hace bajar el precio.'),
      Q('Un puesto pregunta si debe darse de alta por vender sus cosas viejas una vez. ¿Qué dices?', ['No: vender cosas propias usadas de forma puntual no es una actividad', 'Sí, siempre', 'Solo si vende ropa'], 0, 'Comprar para revender o fabricar de forma habitual sí lo es.')
    ],
    adult: 'Los analistas de precios (pricing) estudian cuánto cobrar según la demanda, la competencia y los costes. Trabajan en comercio, viajes, eventos y apps. Hace falta manejar datos y Excel, y entender la microeconomía que acabas de ver.'
  },
  {
    id: 'sa09', after: 'ma01',
    title: 'Informe económico para un banco',
    role: 'Becaria en el servicio de estudios de un banco',
    brief: 'Tu jefa te pide un resumen de cómo va la economía para un informe a clientes. Usa PIB y lo aprendido antes.',
    tasks: [
      N('El PIB de un país pasó de 500.000 millones a 515.000 millones en un año. ¿Cuál es el crecimiento, en %?', 3, 0.05, '(515.000 − 500.000) ÷ 500.000 = 3 %.'),
      Q('El PIB cayó dos trimestres seguidos. ¿Cómo se llama?', ['Recesión', 'Inflación', 'Expansión'], 0, 'Recesión técnica.'),
      N('Un país tiene un PIB de 1.400.000 millones y 47 millones de habitantes. ¿PIB per cápita, en € (redondea a la unidad)?', 29787, 2, '1.400.000.000.000 ÷ 47.000.000 ≈ 29.787 €.'),
      Q('¿Qué parte del PIB es comprar una máquina nueva una empresa?', ['Inversión', 'Consumo', 'Exportaciones'], 0, 'PIB = C + I + G + (X − M).'),
      Q('¿Por qué se usa el PIB per cápita para comparar países?', ['Porque tiene en cuenta cuántos habitantes hay', 'Porque es más grande', 'Porque incluye la inflación siempre'], 0, 'Reparte el PIB entre la población.')
    ],
    adult: 'Los servicios de estudios de bancos, consultoras y organismos públicos analizan la economía y hacen previsiones. Se llega desde Economía o ADE, y pide escribir bien, manejar datos y explicar lo complejo de forma sencilla.'
  },
  {
    id: 'sa10', after: 'ma02',
    title: 'Revisar precios con la inflación',
    role: 'Responsable de compras en una cadena de cafeterías',
    brief: 'Los proveedores suben precios y tu jefe pregunta si hay que subir las tarifas. Usa inflación, paro, PIB y lo anterior.',
    tasks: [
      N('El café costaba 8 € el kilo y ahora cuesta 8,60 €. ¿Cuánto ha subido, en %?', 7.5, 0.05, '0,60 ÷ 8 = 7,5 %.'),
      Q('La inflación general es del 3 % y tu sueldo sube un 1 %. ¿Qué pasa con tu poder de compra?', ['Baja', 'Sube', 'No cambia'], 0, 'Tu sueldo sube menos que los precios.'),
      N('En una ciudad hay 200.000 personas activas y 24.000 en paro. ¿Tasa de paro, en %?', 12, 0.05, '24.000 ÷ 200.000 = 12 %.'),
      Q('Un camarero deja su trabajo y tarda 3 semanas en encontrar otro. ¿Qué paro es?', ['Friccional', 'Estructural', 'Cíclico'], 0, 'Entre un trabajo y otro.'),
      Q('¿Qué objetivo de inflación tiene el BCE?', ['Cerca del 2 %', '0 %', '10 %'], 0, 'Estabilidad de precios.')
    ],
    adult: 'Las responsables de compras negocian con proveedores, vigilan precios y deciden cuándo comprar. Trabajan en cadenas, industria y comercio online, y combinan números con negociación.'
  },
  {
    id: 'sa11', after: 'b01',
    title: 'Inventario de una tienda de bicis',
    role: 'Auxiliar contable',
    brief: 'Una tienda de bicicletas te da sus datos y quiere saber cuánto es «suyo» de verdad. Usa patrimonio y lo aprendido antes.',
    tasks: [
      Q('Las bicis en el almacén son…', ['Activo', 'Pasivo', 'Patrimonio neto'], 0, 'Bienes de la empresa: activo (existencias).'),
      Q('El préstamo del banco para el local es…', ['Pasivo', 'Activo', 'Un ingreso'], 0, 'Es una deuda.'),
      N('Tiene local 60.000 €, bicis 25.000 €, banco 5.000 € y clientes que le deben 2.000 €. ¿Activo total, en €?', 92000, 0.5, '60.000 + 25.000 + 5.000 + 2.000 = 92.000 €.'),
      N('Debe 40.000 € al banco y 7.000 € a proveedores. Con el activo anterior, ¿patrimonio neto, en €?', 45000, 0.5, '92.000 − 47.000 = 45.000 €.'),
      Q('El dueño pregunta si la tienda es una SL o si es autónomo. ¿Importa para su patrimonio personal?', ['Sí: de autónomo responde con sus bienes personales', 'No, nunca', 'Solo para el IVA'], 0, 'La forma jurídica marca la responsabilidad.')
    ],
    adult: 'Las auxiliares contables registran facturas, cuadran cuentas y preparan datos para el contable. Es una puerta de entrada al mundo de la empresa con FP de administración o un grado.'
  },
  {
    id: 'sa12', after: 'b02',
    title: 'Montar el balance de cierre',
    role: 'Contable junior',
    brief: 'El 31 de diciembre tienes que ordenar el balance de una pequeña panadería. Usa activo corriente y no corriente, pasivo y neto.',
    tasks: [
      Q('El horno, que durará 10 años, va en…', ['Activo no corriente', 'Activo corriente', 'Pasivo corriente'], 0, 'Dura más de un año.'),
      Q('La harina en el almacén va en…', ['Activo corriente (existencias)', 'Activo no corriente', 'Pasivo'], 0, 'Se consume en menos de un año.'),
      Q('La parte del préstamo que se paga este año va en…', ['Pasivo corriente', 'Pasivo no corriente', 'Patrimonio neto'], 0, 'Vence en menos de un año.'),
      N('Activo no corriente 48.000 €, activo corriente 12.000 €, pasivo no corriente 20.000 €, pasivo corriente 9.000 €. ¿Patrimonio neto, en €?', 31000, 0.5, '60.000 − 29.000 = 31.000 €.'),
      N('Con esos datos, ¿cuál es el ratio de liquidez (redondea a 2 decimales)?', 1.33, 0.01, '12.000 ÷ 9.000 = 1,33.')
    ],
    adult: 'Las contables preparan el balance y la cuenta de resultados, cuadran las cuentas y trabajan con auditores y gestorías. Es un perfil muy demandado en cualquier empresa.'
  },
  {
    id: 'sa13', after: 'b03',
    title: '¿Ha ganado dinero la academia?',
    role: 'Contable en una asesoría',
    brief: 'Una academia de idiomas te pide su cuenta de pérdidas y ganancias del año. Usa la PyG, el balance y lo anterior.',
    tasks: [
      N('Ingresos por clases 90.000 €; sueldos y Seguridad Social 55.000 €; alquiler 12.000 €; otros gastos 8.000 €. ¿Resultado de explotación, en €?', 15000, 0.5, '90.000 − 75.000 = 15.000 €.'),
      N('Pagó 1.000 € de intereses del préstamo. ¿Resultado antes de impuestos, en €?', 14000, 0.5, '15.000 − 1.000 = 14.000 €.'),
      N('Es una SL pequeña que tributa al 23 %. ¿Resultado del ejercicio, en €?', 10780, 0.5, '14.000 × 0,77 = 10.780 €.'),
      Q('Una alumna pagó en diciembre el curso de enero a marzo. ¿Cuándo cuenta el ingreso?', ['En los meses del curso (devengo)', 'Todo en diciembre', 'En marzo'], 0, 'Se reconoce cuando se presta el servicio.'),
      Q('El beneficio, ¿significa que la academia tiene ese dinero en el banco?', ['No necesariamente: beneficio no es caja', 'Sí, siempre', 'Solo en diciembre'], 0, 'Puede haber cobros pendientes o pagos de deuda.')
    ],
    adult: 'En las asesorías se hacen las cuentas y los impuestos de muchas empresas pequeñas. Ves negocios muy distintos y aprendes rápido cómo funcionan por dentro.'
  },
  {
    id: 'sa14', after: 'b08',
    title: 'Diagnóstico de una tienda online',
    role: 'Analista financiera en una consultora',
    brief: 'Una tienda de cosmética online quiere saber si va bien. Te pasa sus números del año. Usa todo el módulo de contabilidad.',
    tasks: [
      N('Ventas 120.000 €, coste de lo vendido 66.000 €. ¿Margen bruto, en %?', 45, 0.05, '54.000 ÷ 120.000 = 45 %.'),
      N('Resultado del ejercicio 9.600 €. ¿Margen neto, en %?', 8, 0.05, '9.600 ÷ 120.000 = 8 %.'),
      N('Activo corriente 30.000 €, pasivo corriente 25.000 €. ¿Liquidez?', 1.2, 0.01, '30.000 ÷ 25.000 = 1,2.'),
      Q('Hace dos años la liquidez era de 1,8 y ahora es de 1,2. ¿Qué le dices?', ['Que va a peor y conviene vigilar la tesorería', 'Que va mejor', 'Que no importa'], 0, 'La tendencia importa tanto como el número.'),
      N('Compró un ordenador de 1.200 € a amortizar en 4 años. ¿Gasto de amortización anual, en €?', 300, 0.5, '1.200 ÷ 4 = 300 €.')
    ],
    adult: 'Las analistas financieras leen las cuentas de las empresas para decidir si invertir, prestar o mejorar. Trabajan en consultoras, bancos y departamentos financieros, con Excel como herramienta principal.'
  },
  {
    id: 'sa15', after: 'l01',
    title: 'Revisar la web de una tienda',
    role: 'Asesora legal junior para comercio electrónico',
    brief: 'Una tienda online de zapatillas te pide revisar su web antes de lanzar. Usa contratos de compraventa y lo aprendido antes.',
    tasks: [
      Q('La web no dice quién es el vendedor ni su NIF. ¿Qué falla?', ['El deber de informar antes de la compra', 'Nada', 'El IVA'], 0, 'Hay que identificarse antes de que compren.'),
      Q('La política dice: «No se admiten devoluciones». ¿Es válido para productos normales?', ['No: hay 14 días naturales de desistimiento', 'Sí', 'Solo en rebajas'], 0, 'El desistimiento es un derecho del consumidor.'),
      Q('¿Qué garantía legal tienen unas zapatillas nuevas?', ['3 años', '6 meses', '1 año'], 0, 'Productos nuevos: 3 años.'),
      Q('Venden zapatillas personalizadas con el nombre del cliente. ¿Se pueden devolver por desistimiento?', ['No', 'Sí, siempre', 'Solo si son caras'], 0, 'Los personalizados quedan fuera.'),
      Q('El precio aparece sin el envío hasta el último paso. ¿Qué cambias?', ['Mostrar el precio final con impuestos y envío antes de pagar', 'Nada', 'Quitar el IVA'], 0, 'El precio total debe estar claro.')
    ],
    adult: 'Las abogadas y asesoras de comercio electrónico revisan webs, contratos y condiciones para que las tiendas cumplan la ley de consumo y de datos. Hace falta el grado en Derecho y conocer bien el mundo digital.'
  },
  {
    id: 'sa16', after: 'l02',
    title: 'Contratar para la campaña de Navidad',
    role: 'Técnica de recursos humanos',
    brief: 'Una tienda necesita gente para diciembre y alguien fijo para todo el año. Elige los contratos. Usa contratos de trabajo y lo anterior.',
    tasks: [
      Q('Dos personas solo para la campaña de Navidad. ¿Qué contrato?', ['Temporal por circunstancias de la producción', 'Indefinido', 'De prácticas'], 0, 'Hay un pico de trabajo concreto.'),
      Q('Una persona para todo el año. ¿Qué contrato es la regla?', ['Indefinido', 'Temporal', 'Verbal'], 0, 'El indefinido es el contrato general.'),
      Q('La tienda repite la campaña cada año con la misma gente. ¿Qué encaja mejor?', ['Fijo discontinuo', 'Temporal cada año para siempre', 'Autónomos'], 0, 'Trabajos que se repiten por temporadas.'),
      Q('La tienda tiene 12 empleados. Periodo de prueba máximo para un puesto no técnico, salvo convenio:', ['3 meses', '6 meses', '1 año'], 0, 'Menos de 25 personas: hasta 3 meses.'),
      Q('El dueño propone pagar «en negro» las dos semanas de Navidad. ¿Qué respondes?', ['No: hay que darlas de alta antes de empezar', 'Vale, es poco tiempo', 'Solo si están de acuerdo'], 0, 'Trabajar sin alta es ilegal.')
    ],
    adult: 'Las técnicas de recursos humanos seleccionan personal, eligen contratos, gestionan altas y conflictos. Se llega desde Relaciones Laborales, Psicología o ADE.'
  },
  {
    id: 'sa17', after: 'l03',
    title: 'Revisar la nómina de una compañera',
    role: 'Administrativa de nóminas',
    brief: 'Sara no entiende su nómina y te pide ayuda. Usa salario bruto, deducciones y lo anterior.',
    tasks: [
      N('Sara cobra 1.600 € brutos al mes (pagas prorrateadas). ¿Cuánto le descuentan de Seguridad Social con un 6,5 %, en €?', 104, 0.5, '1.600 × 0,065 = 104 €.'),
      N('Su retención de IRPF es del 10 %. ¿Cuánto le retienen, en €?', 160, 0.5, '1.600 × 0,10 = 160 €.'),
      N('¿Cuál es su salario neto, en €?', 1336, 0.5, '1.600 − 104 − 160 = 1.336 €.'),
      Q('Sara pregunta por qué le retienen IRPF cada mes. ¿Qué le explicas?', ['La empresa adelanta a Hacienda parte de su impuesto', 'Es un error', 'Es para la empresa'], 0, 'Es un pago a cuenta de su IRPF anual.'),
      Q('Si sus pagas extra no están prorrateadas, ¿qué cambia?', ['Cobra dos pagas aparte (verano y Navidad) y cada nómina mensual es menor', 'No cobra pagas extra', 'Cobra más cada mes'], 0, 'El total del año es el mismo.')
    ],
    adult: 'Las administrativas de nóminas calculan sueldos, retenciones y cotizaciones cada mes. Es un trabajo de precisión con programas específicos y muy buscado en gestorías y empresas.'
  },
  {
    id: 'sa18', after: 'l06',
    title: 'Preparar el IVA del trimestre',
    role: 'Asesora fiscal junior',
    brief: 'Una diseñadora gráfica autónoma te pasa sus facturas del trimestre. Calcula su modelo 303.',
    tasks: [
      N('Facturó 6.000 € sin IVA, todo al 21 %. ¿IVA repercutido, en €?', 1260, 0.5, '6.000 × 0,21 = 1.260 €.'),
      N('Compró un ordenador de 1.000 € y software por 400 €, todo al 21 %. ¿IVA soportado, en €?', 294, 0.5, '1.400 × 0,21 = 294 €.'),
      N('¿Cuánto ingresa a Hacienda en el 303, en €?', 966, 0.5, '1.260 − 294 = 966 €.'),
      Q('Una factura de comida con amigos, ¿puede deducirse el IVA?', ['No: no es un gasto del negocio', 'Sí, siempre', 'Solo los viernes'], 0, 'Solo los gastos afectos a la actividad.'),
      Q('¿Hasta cuándo presenta el 303 del tercer trimestre?', ['Hasta el 20 de octubre', 'Hasta el 31 de diciembre', 'Hasta el 1 de agosto'], 0, 'Abril, julio, octubre (día 20) y enero (día 30).')
    ],
    adult: 'Las asesoras fiscales calculan y presentan impuestos y buscan cómo pagar lo justo dentro de la ley. Se llega desde ADE, Derecho o Economía, y cada trimestre es temporada alta.'
  },
  {
    id: 'sa19', after: 'l07',
    title: 'La renta de una autónoma',
    role: 'Asesora fiscal',
    brief: 'Paula es autónoma y quiere entender cuánto IRPF paga y si le compensaría una SL. Usa IRPF, sociedades y lo anterior.',
    tasks: [
      N('Paula ingresó 30.000 € y tuvo 8.000 € de gastos deducibles. ¿Rendimiento neto, en €?', 22000, 0.5, '30.000 − 8.000 = 22.000 €.'),
      N('Cada trimestre adelanta el 20 % del beneficio con el modelo 130. Si un trimestre gana 5.000 €, ¿cuánto paga, en €?', 1000, 0.5, '5.000 × 0,20 = 1.000 €.'),
      Q('Paula pasa a un tramo de IRPF más alto. ¿Paga ese tipo por todo lo que gana?', ['No: solo por la parte que supera el límite del tramo', 'Sí, por todo', 'No paga nada más'], 0, 'El IRPF es progresivo por tramos.'),
      Q('¿Qué tipo general paga una SL por su beneficio?', ['25 %', '45 %', '10 %'], 0, '25 % general; 23 % las más pequeñas.'),
      Q('Un gasto sin factura, ¿se puede deducir normalmente?', ['No', 'Sí', 'Solo si es pequeño'], 0, 'Hace falta justificarlo con factura.')
    ],
    adult: 'Las asesoras fiscales planifican impuestos de personas y empresas: cuándo conviene una SL, qué gastos se deducen, cómo presentar la renta. Es un trabajo de confianza con mucha responsabilidad.'
  },
  {
    id: 'sa20', after: 'l08',
    title: 'Ordenar la facturación de un estudio',
    role: 'Administrativa en un estudio de fotografía',
    brief: 'El estudio tiene las facturas desordenadas y un cliente que no paga. Pon orden. Usa facturas, plazos e impuestos.',
    tasks: [
      Q('A una factura le falta el NIF del cliente, que es una empresa. ¿Es completa?', ['No: debe llevar los datos fiscales de los dos', 'Sí', 'Solo si es pequeña'], 0, 'Una factura completa lleva el NIF de ambos.'),
      Q('Faltan los números 14 y 15 de la serie. ¿Qué problema hay?', ['La numeración debe ser correlativa', 'Ninguno', 'Que hay demasiadas'], 0, 'Hacienda exige numeración seguida.'),
      Q('¿Cuántos años hay que guardar las facturas para Hacienda?', ['Al menos 4', '1', '20'], 0, 'Al menos 4 años; los libros contables, 6.'),
      Q('Una empresa cliente lleva 90 días sin pagar. ¿Qué dice la ley?', ['El plazo máximo entre empresas es de 60 días y hay derecho a intereses de demora', 'No hay límite', 'Hay que esperar un año'], 0, 'Ley de morosidad.'),
      N('Una sesión cuesta 500 € sin IVA. ¿Importe total de la factura con el 21 %, en €?', 605, 0.5, '500 × 1,21 = 605 €.')
    ],
    adult: 'Las administrativas llevan la facturación, los cobros, los pagos y el calendario fiscal de un negocio. Sin ellas muchas pequeñas empresas se ahogarían en papeles.'
  },
  {
    id: 'sa21', after: 'c01',
    title: 'Financiar una furgoneta de reparto',
    role: 'Gestora de empresas en una oficina bancaria',
    brief: 'Una floristería quiere una furgoneta de 24.000 € y te pregunta cómo pagarla. Usa fuentes de financiación y lo anterior.',
    tasks: [
      Q('¿Qué financiación encaja con una furgoneta que durará 8 años?', ['Un préstamo o un leasing a largo plazo', 'La tarjeta de crédito', 'Pagar a proveedores más tarde'], 0, 'Activos de largo plazo con fondos de largo plazo.'),
      Q('La floristería tiene ahorrados 6.000 € de beneficios no repartidos. ¿Qué tipo de financiación son?', ['Autofinanciación (propia)', 'Ajena', 'Subvención'], 0, 'Beneficios retenidos.'),
      N('Si pone esos 6.000 € de entrada, ¿cuánto necesita financiar, en €?', 18000, 0.5, '24.000 − 6.000 = 18.000 €.'),
      Q('¿Qué es un leasing?', ['Alquiler con opción de compra al final', 'Un regalo del banco', 'Una acción'], 0, 'Pagas cuotas y puedes quedártela.'),
      Q('La floristería cobra a 30 días a hoteles y quiere el dinero antes. ¿Qué producto le ofreces?', ['Factoring', 'Hipoteca', 'Plan de pensiones'], 0, 'Adelanta el cobro de facturas.')
    ],
    adult: 'Los gestores de empresas en un banco estudian qué financiación necesita cada negocio y analizan si puede devolverla. Se llega desde ADE o Economía, y el trato con clientes es diario.'
  },
  {
    id: 'sa22', after: 'c02',
    title: 'La tienda que ganaba pero no tenía dinero',
    role: 'Controller financiera',
    brief: 'Una tienda de muebles tiene beneficios pero no puede pagar las nóminas este mes. Averigua por qué. Usa flujo de caja y lo anterior.',
    tasks: [
      Q('Vende muebles a 90 días y paga a proveedores al contado. ¿Qué pasa?', ['La caja sufre aunque haya beneficios', 'No pasa nada', 'Gana más dinero'], 0, 'Cobra tarde y paga pronto.'),
      N('Empieza el mes con 4.000 €, cobra 15.000 € y paga 21.000 €. ¿Cuánto dinero le falta para cubrir los pagos, en €?', 2000, 0.5, '4.000 + 15.000 = 19.000 de dinero disponible; 21.000 − 19.000 = le faltan 2.000 €.'),
      Q('¿Qué herramienta le habría avisado antes?', ['Una previsión de tesorería mensual', 'El balance anual', 'El IVA'], 0, 'Cobros y pagos mes a mes.'),
      Q('Compra una nueva nave al contado. ¿Qué tipo de flujo es?', ['De inversión', 'De explotación', 'De financiación'], 0, 'Compra de activos.'),
      Q('¿Qué le propones para mejorar la caja?', ['Pedir señal al vender y negociar pagos a 30–60 días', 'Comprar más stock', 'Dar más plazo a clientes'], 0, 'Cobrar antes y pagar algo después.')
    ],
    adult: 'Las controllers vigilan los números de una empresa cada mes: caja, presupuestos y desviaciones, y avisan antes de que haya problemas. Es un puesto clave en cualquier empresa mediana.'
  },
  {
    id: 'sa23', after: 'c04',
    title: '¿Le damos el préstamo?',
    role: 'Analista de riesgos en un banco',
    brief: 'Un restaurante pide un préstamo para reformar el local. Analiza sus ratios y decide. Usa liquidez, endeudamiento, rentabilidad y lo anterior.',
    tasks: [
      N('Activo corriente 40.000 €, existencias 10.000 €, pasivo corriente 25.000 €. ¿Prueba ácida?', 1.2, 0.01, '(40.000 − 10.000) ÷ 25.000 = 1,2.'),
      N('Pasivo total 90.000 € y patrimonio neto 60.000 €. ¿Endeudamiento?', 0.6, 0.01, '90.000 ÷ 150.000 = 0,6.'),
      N('BAII 18.000 € y activo total 150.000 €. ¿ROA, en %?', 12, 0.05, '18.000 ÷ 150.000 = 12 %.'),
      Q('El préstamo costaría un 6 % y sus activos rinden un 12 %. ¿Qué pasa con su ROE si se endeuda?', ['Sube: el apalancamiento favorece', 'Baja', 'No cambia'], 0, 'La deuda cuesta menos de lo que rinde.'),
      Q('Con estos datos, ¿qué recomiendas?', ['Concederlo con vigilancia: liquidez correcta y deuda en el límite alto de lo razonable', 'Rechazarlo sin mirar más', 'Darle el doble'], 0, 'Endeudamiento 0,6: en el límite del equilibrio.')
    ],
    adult: 'Las analistas de riesgos deciden si un banco presta dinero y en qué condiciones, estudiando ratios y planes de negocio. Es un trabajo analítico con mucha responsabilidad.'
  },
  {
    id: 'sa24', after: 'c05',
    title: '¿Abrimos una segunda tienda?',
    role: 'Analista de inversiones en una cadena',
    brief: 'La dirección duda si abrir una segunda tienda. Calcula si compensa. Usa VAN, plazo de recuperación y lo anterior.',
    tasks: [
      N('Abrirla cuesta 60.000 € y generará 15.000 € de caja al año. ¿Plazo de recuperación, en años?', 4, 0.01, '60.000 ÷ 15.000 = 4 años.'),
      N('Con una tasa del 10 %, ¿cuánto valen hoy 15.000 € que llegan dentro de un año, en € (redondea)?', 13636, 2, '15.000 ÷ 1,1 ≈ 13.636 €.'),
      Q('El VAN del proyecto a 6 años sale positivo. ¿Qué significa?', ['Crea valor: interesa', 'Pierde dinero', 'Hay que esperar'], 0, 'Devuelve más de lo que cuesta, ya descontado.'),
      Q('La TIR es del 13 % y la empresa exige un 10 %. ¿Interesa?', ['Sí', 'No', 'Es imposible saberlo'], 0, 'TIR mayor que la tasa exigida.'),
      Q('¿Qué conviene hacer antes de decidir?', ['Probar escenarios pesimista, normal y optimista', 'Confiar en la previsión más alta', 'Decidir sin números'], 0, 'Las previsiones son estimaciones.')
    ],
    adult: 'Las analistas de inversiones estudian proyectos (abrir tiendas, comprar máquinas, adquirir empresas) y calculan si compensan. Trabajan en empresas grandes, consultoras y fondos.'
  },
  {
    id: 'sa25', after: 'd01',
    title: 'Primer día en una gestora',
    role: 'Analista junior en una gestora de fondos',
    brief: 'Te incorporas al equipo de un fondo de renta variable europea. Tu jefa te explica el trabajo. Usa lo aprendido de empresa, finanzas e inversión.',
    tasks: [
      Q('El folleto dice que el fondo solo puede comprar acciones europeas. Un compañero propone una acción de EE. UU. ¿Qué dices?', ['No se puede: hay que respetar el mandato', 'Adelante', 'Solo si sube'], 0, 'El gestor sigue el folleto.'),
      Q('El fondo ha ganado un 8 % y su índice de referencia, un 11 %. ¿Lo ha hecho bien?', ['No: ha quedado por detrás de su benchmark', 'Sí, ha ganado', 'No se puede saber'], 0, 'Se compara con el benchmark.'),
      Q('Para analizar una empresa, ¿qué miras primero?', ['Sus cuentas: márgenes, deuda y rentabilidad', 'Sus redes sociales', 'El color del logo'], 0, 'Lo que has aprendido en contabilidad sirve aquí.'),
      N('Una empresa tiene un beneficio neto de 20 millones y un patrimonio neto de 160 millones. ¿ROE, en %?', 12.5, 0.05, '20 ÷ 160 = 12,5 %.'),
      Q('¿Quién supervisa a la gestora en España?', ['La CNMV', 'El INE', 'El ayuntamiento'], 0, 'Comisión Nacional del Mercado de Valores.')
    ],
    adult: 'En las gestoras trabajan analistas que estudian empresas y gestores que deciden la cartera. Suele pedirse ADE o Economía, inglés y certificaciones como CFA. Es exigente y muy bien pagado.'
  },
  {
    id: 'sa26', after: 'd02',
    title: 'Investigar una oferta sospechosa',
    role: 'Técnica de protección al inversor',
    brief: 'Una persona te escribe porque le ofrecen invertir con un 3 % mensual garantizado. Investiga. Usa fuentes de información y lo anterior.',
    tasks: [
      Q('Un 3 % mensual garantizado, ¿cómo lo ves?', ['Señal de alarma: rentabilidad alta sin riesgo no existe', 'Una gran oportunidad', 'Normal'], 0, 'Es más de un 40 % al año «sin riesgo».'),
      Q('¿Dónde compruebas si la entidad está autorizada?', ['En los registros y advertencias de la CNMV', 'En sus reseñas', 'En Instagram'], 0, 'La CNMV publica las entidades no autorizadas.'),
      Q('Le presionan para decidir hoy. ¿Qué significa?', ['Otra señal de fraude', 'Que es una oferta buena', 'Nada'], 0, 'La prisa es una técnica de presión.'),
      Q('¿Qué documento debería poder darle una entidad seria para un fondo?', ['El DFI o KID con los datos clave', 'Un audio de WhatsApp', 'Nada'], 0, 'Es obligatorio.'),
      N('3 % mensual compuesto durante 12 meses: ¿cuánto sería en un año, en % (redondea a la unidad)?', 43, 0.6, '1,03¹² ≈ 1,426 → 43 %: imposible «sin riesgo».')
    ],
    adult: 'En la CNMV, en bancos y en asociaciones de consumidores hay equipos que protegen a los inversores: investigan fraudes, atienden reclamaciones y hacen educación financiera.'
  },
  {
    id: 'sa27', after: 'd03',
    title: 'Primera cita con una clienta',
    role: 'Asesora financiera en banca personal',
    brief: 'Elena, de 32 años, tiene 15.000 € ahorrados y quiere invertir. Sigue los pasos del trabajo. Usa todo el módulo de inversión hasta aquí.',
    tasks: [
      Q('¿Qué le preguntas primero?', ['Para qué es el dinero, cuándo lo necesitará y cuánta caída aguanta', 'Qué acción le gusta', 'Si quiere ganar mucho'], 0, 'Perfil: objetivo, horizonte y riesgo.'),
      Q('Elena no tiene colchón de emergencia. ¿Qué le recomiendas?', ['Apartar antes de 3 a 6 meses de gastos', 'Invertirlo todo', 'Pedir un préstamo'], 0, 'El colchón va antes que invertir.'),
      N('Sus gastos son de 1.500 € al mes. ¿Cuánto sería un colchón de 4 meses, en €?', 6000, 0.5, '1.500 × 4 = 6.000 €.'),
      Q('Quiere el resto para la entrada de un piso dentro de 2 años. ¿Qué reparto encaja?', ['Sobre todo renta fija a corto plazo y liquidez', '100 % bolsa', 'Una sola acción'], 0, 'Horizonte corto, poco riesgo.'),
      Q('¿Cada cuánto revisaréis la cartera?', ['Periódicamente, por ejemplo cada 6 meses', 'Cada día', 'Nunca'], 0, 'Seguimiento sin obsesionarse.')
    ],
    adult: 'Las asesoras financieras ayudan a personas a ordenar su dinero según sus metas. Para hacerlo en España hace falta una certificación (EFA, EFPA o similares) y mucha escucha.'
  },
  {
    id: 'sa28', after: 'd05',
    title: 'Explicar una caída de la bolsa',
    role: 'Asesora financiera',
    brief: 'La bolsa ha caído un 20 % y tus clientes llaman nerviosos. Explícales qué pasa. Usa riesgo, volatilidad, interés compuesto e inflación.',
    tasks: [
      N('Un cliente tenía 50.000 € en bolsa y cae un 20 %. ¿Cuánto vale ahora, en €?', 40000, 0.5, '50.000 × 0,8 = 40.000 €.'),
      N('¿Cuánto tiene que subir desde ahí para recuperar los 50.000 €, en %?', 25, 0.05, '10.000 ÷ 40.000 = 25 %.'),
      Q('Quiere vender todo por miedo. ¿Qué le explicas?', ['Vender ahora convierte la caída en pérdida real; su plan era a 15 años', 'Que venda ya', 'Que compre a crédito'], 0, 'El horizonte largo reduce el riesgo de la bolsa.'),
      Q('Otra clienta prefiere dejarlo todo en la cuenta corriente al 0 %. Con un 3 % de inflación, ¿qué pasa?', ['Pierde un 3 % de poder de compra al año', 'No pierde nada', 'Gana un 3 %'], 0, 'Rentabilidad real negativa.'),
      Q('¿Qué mide la volatilidad?', ['Cuánto sube y baja el precio', 'Las comisiones', 'Los dividendos'], 0, 'La variabilidad.')
    ],
    adult: 'Parte del trabajo de una asesora es acompañar en los malos momentos para que los clientes no tomen decisiones por miedo. Saber explicar con calma vale tanto como saber de números.'
  },
  {
    id: 'sa29', after: 'd08',
    title: 'Diversificar una cartera concentrada',
    role: 'Gestora de carteras',
    brief: 'Un cliente tiene todo su dinero en acciones de la empresa donde trabaja. Propón cómo diversificar. Usa todo el módulo hasta aquí.',
    tasks: [
      Q('¿Por qué es arriesgado tener todo en la empresa donde trabaja?', ['Si la empresa va mal, pierde a la vez el trabajo y los ahorros', 'No es arriesgado', 'Porque paga dividendos'], 0, 'Riesgo concentrado.'),
      Q('¿Qué producto barato le da miles de empresas de muchos países?', ['Un fondo indexado mundial', 'Un depósito', 'Una sola acción extranjera'], 0, 'Diversificación en un solo producto.'),
      N('Tiene 80.000 €. Quieres 70 % en renta variable diversificada y 30 % en renta fija. ¿Cuánto en renta fija, en €?', 24000, 0.5, '80.000 × 0,30 = 24.000 €.'),
      N('El fondo indexado tiene un TER del 0,2 %. ¿Cuánto cuesta al año sobre 56.000 €, en €?', 112, 0.5, '56.000 × 0,002 = 112 €.'),
      Q('¿Qué riesgo seguirá teniendo aunque diversifique?', ['El de mercado: una crisis global', 'Ninguno', 'Solo el de su empresa'], 0, 'Ese no se elimina diversificando.')
    ],
    adult: 'Las gestoras de carteras construyen y vigilan las inversiones de sus clientes: reparto, productos, costes y reequilibrio. Trabajan en banca privada, gestoras y family offices.'
  },
  {
    id: 'sa30', after: 'd09',
    title: 'Plan de inversión de una familia',
    role: 'Planificadora financiera',
    brief: 'Una pareja de 35 años quiere ahorrar para la universidad de su hija (en 15 años) y para su jubilación. Diseña el plan. Usa todo el módulo 7.',
    tasks: [
      Q('Para la universidad dentro de 15 años, ¿qué tipo de cartera al principio?', ['Equilibrada o dinámica, que se vuelve más conservadora al acercarse la fecha', '100 % liquidez siempre', 'Una sola acción'], 0, 'El riesgo se reduce al acercarse la meta.'),
      N('Si aportan 200 € al mes durante 15 años, ¿cuánto han puesto en total, en €?', 36000, 0.5, '200 × 12 × 15 = 36.000 €.'),
      N('Con la regla del 72 y un 6 % anual, ¿en cuántos años se duplica el dinero?', 12, 0.01, '72 ÷ 6 = 12.'),
      Q('Tras un año muy bueno, la cartera pasa de 60/40 a 70/30. ¿Qué haces?', ['Reequilibrar al 60/40', 'Nada', 'Venderlo todo'], 0, 'Volver al reparto objetivo.'),
      Q('¿Qué eligen para pagar poco en costes?', ['Fondos indexados con TER bajo', 'Fondos con comisiones del 2 %', 'No importa'], 0, 'Los costes se comen el interés compuesto.')
    ],
    adult: 'Las planificadoras financieras ayudan a familias a organizar metas de toda la vida: estudios, vivienda, jubilación. Combinan números con conversaciones muy personales.'
  },
  {
    id: 'sa31', after: 'e01',
    title: 'Elegir el público de una marca nueva',
    role: 'Técnica de marketing en una agencia',
    brief: 'Una marca de café en cápsulas compostables te pide a quién dirigirse. Usa segmentación y lo que sabes de empresa y economía.',
    tasks: [
      Q('¿Qué segmento encaja mejor con «cápsulas compostables»?', ['Personas a las que les importa la sostenibilidad y toman café en casa', 'Todo el mundo', 'Solo empresas de construcción'], 0, 'Segmento psicográfico y conductual.'),
      Q('«Mujeres y hombres de 25 a 45 años, urbanos» son criterios…', ['Demográficos y geográficos', 'Psicográficos', 'Conductuales'], 0, 'Edad y lugar.'),
      Q('La marca no puede competir en precio con las grandes. ¿Qué estrategia?', ['De nicho: atender muy bien a un segmento concreto', 'Indiferenciada', 'Bajar precios por debajo del coste'], 0, 'Concentrada.'),
      Q('¿Qué frase de posicionamiento es más clara?', ['«El café de cápsula que no deja basura»', '«Somos los mejores en todo»', '«Café»'], 0, 'Una idea concreta y diferente.'),
      N('Hay 2 millones de hogares con cafetera de cápsulas y el 15 % se preocupa mucho por la sostenibilidad. ¿Cuántos hogares tiene el segmento?', 300000, 0.5, '2.000.000 × 0,15 = 300.000.')
    ],
    adult: 'En las agencias de marketing se estudia a quién vender y cómo comunicarlo. Se llega desde Marketing, ADE o Publicidad, y gusta a quien combina creatividad con datos.'
  },
  {
    id: 'sa32', after: 'e02',
    title: 'Lanzar un producto con las 4P',
    role: 'Product manager en una marca de cosmética',
    brief: 'Vas a lanzar una crema solar para deportistas. Decide las 4P. Usa marketing, costes y lo que has aprendido de finanzas.',
    tasks: [
      Q('Producto: ¿qué atributo es más importante para deportistas?', ['Que resista el sudor y el agua', 'Que huela a vainilla', 'Que el envase sea grande'], 0, 'Resuelve su problema concreto.'),
      N('Fabricarla cuesta 6 € y quieres un margen del 60 % sobre el coste. ¿Precio sin IVA, en €?', 9.6, 0.05, '6 × 1,6 = 9,60 €.'),
      N('Con un IVA del 21 %, ¿precio final, en € (redondea a céntimos)?', 11.62, 0.02, '9,60 × 1,21 = 11,616 ≈ 11,62 €.'),
      Q('Distribución: ¿dónde la venderías primero?', ['Tiendas de deporte y tu web', 'Gasolineras', 'Ferreterías'], 0, 'Donde está tu público.'),
      Q('Promoción: ¿qué acción encaja mejor?', ['Colaborar con clubes de running y triatlón', 'Un anuncio en un periódico de economía', 'Folletos en un banco'], 0, 'Coherente con el público y el producto.')
    ],
    adult: 'Las product managers deciden cómo es un producto, a qué precio se vende, dónde y cómo se comunica, y coordinan a muchos equipos. Es un puesto muy completo que mezcla todo lo que has aprendido en ADE.'
  }
];
