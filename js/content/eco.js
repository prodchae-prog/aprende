// LECCIONES NUEVAS · Autónomo (módulo 1), Microeconomía (módulo 2) y Macroeconomía (módulo 3).
// Contenido informativo. Las cifras de autónomos son de 2026 y cambian cada año: antes de decidir, confirma en la Seguridad Social, la Agencia Tributaria o con una gestoría.
const Q = (q, o, a, why) => ({ q, o, a, why });
const K = (label, any) => ({ label, any });

export const autonomo = [
  {
    id: 'a13', mod: '1', star: true, mins: 9,
    title: 'Ser autónoma: qué es, qué hay que hacer y qué no',
    idea: 'Ser autónoma (trabajadora por cuenta propia) es tener una actividad económica propia y estar dada de alta en Hacienda y en la Seguridad Social. No importa que sea online o pequeño: importa si lo haces de forma habitual para ganar dinero.',
    points: [
      'Vender cosas tuyas que ya no usas (ropa vieja, un móvil) no es ser autónoma. Comprar para revender, o fabricar y vender de forma regular, sí es una actividad económica: ahí toca darse de alta.',
      'Alta: en Hacienda (el censo, para poder facturar y presentar impuestos) y en la Seguridad Social (el RETA). Desde ese momento pagas una cuota mensual a la Seguridad Social, aunque ese mes no vendas nada. En 2026 va de unos 206 € al mes si ganas poco hasta unos 607 € si ganas más de 6.000 € netos al mes, según tu rendimiento neto.',
      'Tarifa plana para empezar: 80 € al mes durante 12 meses (y otros 12 si tus ingresos netos no superan el salario mínimo, 1.221 € al mes en 2026).',
      'Cada trimestre presentas dos impuestos: el IVA (modelo 303), que es lo que cobras a tus clientes menos lo que pagaste por tus gastos, y un pago a cuenta del IRPF (modelo 130), el 20 % del beneficio acumulado. Plazos: del 1 al 20 de abril, julio y octubre, y del 1 al 30 de enero. Con facturas, justificantes de compra y un dinero apartado para impuestos.',
      'Qué NO hacer: vender de forma habitual sin alta, mezclar tu dinero personal con el del negocio, olvidar los trimestres porque "este mes no gané nada", tirar los justificantes, ignorar un requerimiento de Hacienda o pagar por pagar sin entender tu cuota.'
    ],
    ex: {
      est: 'Vendes en Vinted tres prendas que ya no te pones: eso es un particular, nada que declarar si no ganas. Pero si cada semana compras ropa en mercadillos para revenderla con margen, eso ya es una actividad económica: autónoma.',
      online: 'Si tu tienda en {plat} empieza a vender todas las semanas y tú compras o fabricas para vender, no es "un extra": toca alta de autónoma, factura y trimestres. Si superas 30 ventas o 2.000 € al año, la plataforma además comunica tus datos a Hacienda (eso solo avisa, no crea una deuda por sí mismo).',
      freelance: 'Editar vídeos y cobrar a clientes todos los meses es actividad habitual: alta, facturas con IVA y los dos impuestos trimestrales. Con la tarifa plana los primeros 12 meses cuestan 80 € al mes.'
    },
    anim: { type: 'funnel', labels: ['Vendes', 'Es habitual', 'Alta', 'Facturas y trimestres'] },
    quiz: [
      Q('Mara vende dos abrigos que ya no usa por menos de lo que le costaron. ¿Es autónoma?', ['Sí, por vender online', 'No: es una venta ocasional de cosas suyas', 'Sí, si usa Vinted', 'Depende de la edad'], 1, 'Vender objetos propios de forma ocasional no es una actividad económica.'),
      Q('Inés compra ropa en mercadillos cada semana para revenderla con margen. ¿Qué es lo correcto?', ['Nada, mientras sea pequeño', 'Darse de alta como autónoma', 'Solo declararlo al final del año', 'Cerrar el perfil'], 1, 'Comprar para revender de forma habitual es una actividad económica: alta en Hacienda y en la Seguridad Social.'),
      Q('Una autónoma no vende nada en octubre. ¿Qué pasa con su cuota de la Seguridad Social?', ['No paga ese mes', 'La paga igualmente', 'Se la devuelven', 'Solo paga si factura'], 1, 'La cuota es mensual y se paga aunque no haya ventas.'),
      Q('¿Cuánto cuesta la tarifa plana de autónomos y cuánto dura (en general)?', ['0 €, 12 meses', '80 € al mes, 12 meses', '300 € al mes, 6 meses', '80 € al mes, para siempre'], 1, 'Son 80 € al mes durante 12 meses, con posible prórroga de otros 12 si los ingresos netos no superan el salario mínimo.'),
      Q('¿Cuál de estas cosas NO deberías hacer?', ['Guardar las facturas y justificantes', 'Apartar dinero para los impuestos', 'No presentar el trimestre porque no has ganado nada', 'Preguntar a una gestoría si dudas'], 2, 'El trimestre se presenta aunque no hayas ganado nada; olvidarlo trae recargos.')
    ],
    keys: [
      K('qué es ser autónoma y cuándo hay que darse de alta (actividad habitual)', ['autonom', 'habitual', 'alta', 'revender', 'actividad']),
      K('que se paga una cuota a la Seguridad Social', ['cuota', 'seguridad social', 'reta']),
      K('impuestos o trimestres (IVA, IRPF) o facturas', ['iva', 'irpf', 'trimestr', 'factura', 'hacienda'])
    ]
  }
];

export const micro = [
  {
    id: 'mi01', mod: '2', star: true, mins: 7,
    title: 'Demanda, oferta y precio de equilibrio',
    idea: 'El precio de casi todo se forma por dos fuerzas: lo que la gente quiere comprar (demanda) y lo que los vendedores quieren vender (oferta). El precio de equilibrio es donde coinciden.',
    points: [
      'Ley de la demanda: si el precio sube, la gente compra menos; si baja, compra más.',
      'Ley de la oferta: si el precio sube, a los vendedores les compensa vender más; si baja, venden menos.',
      'Precio de equilibrio: donde la cantidad que se quiere comprar y la que se quiere vender son iguales. Si hay más demanda que oferta hay escasez y el precio sube; si hay más oferta que demanda hay excedente y el precio baja.',
      'Si cambia el precio, nos movemos por la misma curva. Si cambia otra cosa (gustos, rentas, costes, número de vendedores), la curva entera se desplaza.'
    ],
    ex: {
      est: 'Las entradas de un concierto agotado se revenden más caras: demanda enorme, oferta fija, el precio sube hasta que alguien deja de comprar.',
      online: 'Una prenda se vuelve viral y en {plat} todas piden lo mismo: la demanda sube y el precio sube. Si de repente hay cientos de vendedoras iguales, la oferta sube y el precio baja.',
      freelance: 'Si hay muchos editores de vídeo baratos, la oferta es alta y los precios bajan; si un tipo de edición está de moda y hay pocos, puedes cobrar más.'
    },
    anim: { type: 'breakeven', labels: ['Oferta', 'Demanda', 'Precio de equilibrio'] },
    quiz: [
      Q('Una camiseta sube de 10 € a 20 €. Según la ley de la demanda, ¿qué pasa con la cantidad que se compra?', ['Aumenta', 'Disminuye', 'Se queda igual', 'No se puede saber'], 1, 'Al subir el precio, la gente compra menos.'),
      Q('Hay 100 entradas y 500 personas las quieren al precio actual. ¿Qué ocurre?', ['Hay excedente y el precio baja', 'Hay escasez y el precio tiende a subir', 'Nada', 'Desaparece la demanda'], 1, 'Más demanda que oferta: escasez, y el precio sube.'),
      Q('Aparece una moda y todos quieren gorras de punto. ¿Qué cambia?', ['Se mueve a lo largo de la curva de oferta', 'Se desplaza la curva de demanda', 'Baja el coste de producir', 'Nada'], 1, 'Un cambio de gustos desplaza toda la curva de demanda.'),
      Q('¿Qué es el precio de equilibrio?', ['El más barato posible', 'El que marca el Estado', 'Aquel en que lo que se quiere comprar y vender coincide', 'El que quieren los vendedores'], 2, 'Es el punto donde se cruzan oferta y demanda.'),
      Q('Entran 50 vendedoras nuevas del mismo producto. ¿Qué es lo más probable?', ['Sube la demanda', 'Aumenta la oferta y baja el precio', 'Sube el precio', 'Se acaba el mercado'], 1, 'Más oferta con la misma demanda: el precio tiende a bajar.')
    ],
    keys: [
      K('qué son la oferta y la demanda', ['oferta', 'demanda']),
      K('el precio de equilibrio o cómo se forma el precio', ['equilibrio', 'precio', 'se cruzan', 'coinciden']),
      K('qué pasa cuando hay escasez o excedente', ['escasez', 'excedente', 'sube', 'baja'])
    ]
  },
  {
    id: 'mi02', mod: '2', star: false, mins: 6,
    title: 'Elasticidad: cuánto reacciona la gente al precio',
    idea: 'La elasticidad mide cuánto cambia lo que compra la gente cuando cambia el precio. Si cambia mucho, la demanda es elástica; si casi no cambia, es inelástica.',
    points: [
      'Elasticidad = % de cambio en la cantidad dividido entre % de cambio en el precio (en valor absoluto).',
      'Demanda elástica (mayor que 1): muy sensible al precio. Pasa con lujos y con cosas que tienen sustitutos fáciles.',
      'Demanda inelástica (menor que 1): casi no cambia aunque suba el precio. Pasa con necesidades básicas y cosas sin sustituto, como una medicina.',
      'Si la demanda es elástica, bajar el precio aumenta los ingresos. Si es inelástica, subir el precio aumenta los ingresos.'
    ],
    ex: {
      est: 'Si el pan sube un 10 %, sigues comprando casi lo mismo (inelástica). Si las entradas de un parque temático suben un 10 %, mucha gente se queda en casa (elástica).',
      online: 'Un adorno decorativo de {plat} tiene muchos sustitutos: si subes el precio, te quedas sin ventas (elástica). Un producto único hecho a mano a medida soporta mejor una subida.',
      freelance: 'Si tu edición es muy especial y tienes pocos competidores, tus clientes aceptan una pequeña subida de tarifa; si eres uno más, no.'
    },
    anim: { type: 'balance', labels: ['Precio', 'Cantidad', 'Reacción'] },
    quiz: [
      Q('Un paquete de arroz sube 10 % y casi nadie compra menos. ¿La demanda es…?', ['Elástica', 'Inelástica', 'Perfectamente elástica', 'Inexistente'], 1, 'Casi no reacciona al precio: inelástica.'),
      Q('Unas zapatillas de moda suben 10 % y las ventas caen 30 %. ¿Qué elasticidad tiene?', ['Menor que 1', 'Igual a 0', 'Mayor que 1 (elástica)', 'No se puede calcular'], 2, '30 % / 10 % = 3, mayor que 1: elástica.'),
      Q('Una tienda con demanda muy elástica quiere vender más ingresando más. ¿Qué le conviene?', ['Subir el precio', 'Bajar el precio', 'No tocar nada', 'Dejar de vender'], 1, 'Con demanda elástica, bajar el precio aumenta las ventas más de lo que se pierde por precio.'),
      Q('¿Cuál suele ser la demanda MENOS elástica?', ['Un helado de lujo', 'Una medicina necesaria', 'Un viaje opcional', 'Un accesorio de moda'], 1, 'Las necesidades básicas sin sustituto son inelásticas.'),
      Q('¿Qué hace que la demanda sea más elástica?', ['Que haya muchos sustitutos', 'Que sea una necesidad', 'Que no exista alternativa', 'Que sea cara pero imprescindible'], 0, 'Si hay alternativas fáciles, la gente cambia de producto.')
    ],
    keys: [
      K('qué es la elasticidad', ['elastic', 'sensible', 'reacciona', 'cambia']),
      K('la diferencia entre elástica e inelástica', ['inelastic', 'elastic']),
      K('un ejemplo (necesidades o lujos, sustitutos)', ['necesidad', 'lujo', 'sustituto', 'basic'])
    ]
  },
  {
    id: 'mi03', mod: '2', star: false, mins: 6,
    title: 'Estructuras de mercado: competencia, monopolio y oligopolio',
    idea: 'No todos los mercados funcionan igual. Según cuántos vendedores haya y cuánto se parezcan sus productos, cambia el poder que tienen para fijar el precio.',
    points: [
      'Competencia perfecta: muchísimos vendedores, productos iguales; nadie controla el precio, lo marca el mercado.',
      'Monopolio: un solo vendedor y sin sustitutos. Puede fijar el precio, por eso suele estar regulado.',
      'Oligopolio: pocas empresas grandes que se vigilan entre sí (aerolíneas, telefonía). Si una baja el precio, las otras tienden a copiarla.',
      'Competencia monopolística: muchos vendedores pero con productos diferenciados (cafeterías, ropa, tiendas de Etsy o Vinted). Compiten por marca y por detalles, no solo por precio.'
    ],
    ex: {
      est: 'Tu compañía de internet y las otras dos grandes: pocas empresas, precios muy parecidos y ofertas que se imitan. Eso es un oligopolio.',
      online: 'En {plat} hay miles de vendedoras con productos parecidos pero cada una con su estilo: competencia monopolística. Tu marca y tus fotos son lo que te diferencia.',
      freelance: 'Hay muchos editores, cada uno con su estilo: no eres idéntica a las demás, pero compites con muchas. Diferenciarte te da algo de poder sobre el precio.'
    },
    anim: { type: 'funnel', labels: ['Muchos vendedores', 'Pocos', 'Uno solo'] },
    quiz: [
      Q('El agua de una ciudad la suministra una única empresa y no hay alternativa. ¿Qué estructura es?', ['Competencia perfecta', 'Oligopolio', 'Monopolio', 'Competencia monopolística'], 2, 'Un único vendedor sin sustitutos es un monopolio.'),
      Q('Tres grandes aerolíneas copian los precios de las otras. ¿Qué mercado es?', ['Competencia perfecta', 'Oligopolio', 'Monopolio', 'Mercado libre sin empresas'], 1, 'Pocas empresas grandes que se vigilan: oligopolio.'),
      Q('Miles de agricultores venden el mismo tomate y ninguno puede fijar el precio. ¿Qué estructura se parece más?', ['Competencia perfecta', 'Monopolio', 'Oligopolio', 'Ninguna'], 0, 'Muchos vendedores, producto igual: el precio lo marca el mercado.'),
      Q('Una tienda de ropa con estilo propio compite con cientos de tiendas parecidas pero no iguales. ¿Qué es?', ['Monopolio', 'Oligopolio', 'Competencia monopolística', 'Competencia perfecta'], 2, 'Muchos vendedores con productos diferenciados.'),
      Q('¿Qué estructura tiene MÁS poder para fijar el precio?', ['Competencia perfecta', 'Competencia monopolística', 'Oligopolio con muchas empresas', 'Monopolio'], 3, 'Al ser el único vendedor, el monopolio controla el precio.')
    ],
    keys: [
      K('la diferencia entre monopolio y competencia', ['monopolio', 'competencia']),
      K('qué es un oligopolio', ['oligopolio', 'pocas']),
      K('que depende de cuántos vendedores hay y si el producto es igual o distinto', ['vendedores', 'empresas', 'diferenci', 'iguales', 'precio'])
    ]
  }
];

export const macro = [
  {
    id: 'ma01', mod: '3', star: true, mins: 7,
    title: 'PIB y crecimiento económico',
    idea: 'El PIB mide cuánto produce un país en un periodo. Si crece, la economía va mejor; si cae varios trimestres seguidos, hay recesión.',
    points: [
      'PIB (Producto Interior Bruto): valor de todos los bienes y servicios finales producidos dentro de un país en un periodo, normalmente un año o un trimestre.',
      'Se puede calcular sumando: consumo de las familias + inversión de las empresas + gasto público + (exportaciones menos importaciones).',
      'PIB per cápita: PIB dividido entre el número de habitantes. Sirve para comparar el nivel de vida entre países.',
      'Crecimiento económico: variación porcentual del PIB. Se habla de recesión cuando cae durante dos trimestres seguidos. El PIB real descuenta la inflación; el nominal, no.'
    ],
    ex: {
      est: 'Cuando la gente sale más, compra más y las tiendas contratan, el consumo sube y el PIB crece. Si todos recortan gastos a la vez, el PIB se frena.',
      online: 'Cada venta tuya en {plat} cuenta en el consumo del país donde se compra. Si se vende fuera, entra como exportación.',
      freelance: 'Los servicios que cobras a clientes (edición, diseño) son parte del PIB de servicios; en un país como España, los servicios son la mayor parte del PIB.'
    },
    anim: { type: 'factors', labels: ['Consumo', 'Inversión', 'Gasto público', 'PIB'] },
    quiz: [
      Q('¿Qué mide el PIB?', ['El dinero que ahorra el Estado', 'Lo que produce un país en un periodo', 'La deuda pública', 'Los precios'], 1, 'Mide el valor de los bienes y servicios finales producidos en el país en un periodo.'),
      Q('¿Cuál NO es un componente del PIB visto como suma?', ['Consumo', 'Inversión', 'Gasto público', 'Los ahorros personales sin gastar'], 3, 'El PIB suma consumo, inversión, gasto público y exportaciones netas.'),
      Q('Se habla de recesión cuando…', ['Sube la inflación', 'El PIB cae dos trimestres seguidos', 'Suben los impuestos', 'Baja el paro un mes'], 1, 'La regla habitual: dos trimestres seguidos de caída del PIB.'),
      Q('Dos países tienen el mismo PIB, pero uno tiene la mitad de habitantes. ¿Cuál tiene más PIB per cápita?', ['El más grande', 'El de menos habitantes', 'Igual', 'No se puede comparar'], 1, 'PIB per cápita = PIB entre habitantes: con menos habitantes sale más.'),
      Q('El PIB crece un 4 % y los precios suben un 3 %. ¿Qué significa mirar el PIB real?', ['Que ese 4 % ya incluye la inflación', 'Que se ha descontado la inflación', 'Que no importa', 'Que el PIB cayó'], 1, 'El PIB real quita el efecto de la subida de precios.')
    ],
    keys: [
      K('qué es el PIB', ['pib', 'producto interior', 'produce', 'produccion']),
      K('el crecimiento o la recesión', ['crecimiento', 'recesion', 'trimestre']),
      K('de qué se compone o PIB per cápita', ['consumo', 'inversion', 'gasto publico', 'per capita', 'exportaciones'])
    ]
  },
  {
    id: 'ma02', mod: '3', star: true, mins: 7,
    title: 'Inflación y desempleo',
    idea: 'La inflación es la subida general de los precios, que hace que tu dinero compre menos. El desempleo es la parte de quienes quieren trabajar y no encuentran. Son dos de los grandes problemas de cualquier economía.',
    points: [
      'Inflación: subida generalizada y continuada de los precios. Se mide con el IPC (índice de precios al consumo). Hace perder poder adquisitivo: con los mismos euros compras menos.',
      'El Banco Central Europeo busca una inflación del 2 % a medio plazo: no muy alta, y tampoco deflación (bajada de precios).',
      'Tasa de paro: parados entre población activa (los que trabajan o buscan trabajo). No se divide entre toda la población.',
      'Tipos de paro: friccional (estás entre un trabajo y otro), estructural (tus habilidades no encajan con lo que se pide) y cíclico (por la crisis económica).'
    ],
    ex: {
      est: 'Si el menú del día pasa de 12 a 12,50 € en un año y también suben el cine y los alquileres, hay inflación. Tus 100 € ahorrados compran menos que antes.',
      online: 'Si suben los costes de envío y del material, tus costes en {plat} suben: o subes precios (y quizá vendes menos) o ganas menos. La inflación afecta a vendedoras y a compradoras.',
      freelance: 'Si tu tarifa no sube y los precios sí, ganas menos poder adquisitivo con los mismos ingresos. Por eso conviene revisar tarifas cada cierto tiempo.'
    },
    anim: { type: 'grow', labels: ['Precios suben', 'Dinero compra menos', 'Poder adquisitivo'] },
    quiz: [
      Q('¿Qué es la inflación?', ['Que baje el paro', 'Subida general y continuada de los precios', 'Que suba un solo producto', 'Que baje el PIB'], 1, 'Es el aumento generalizado y continuado de los precios.'),
      Q('Con una inflación del 3 %, 100 € de hoy dentro de un año…', ['Compran lo mismo', 'Compran algo menos', 'Compran más', 'Valen 103 €'], 1, 'Los precios suben y el dinero pierde poder adquisitivo.'),
      Q('¿Cómo se calcula la tasa de paro?', ['Parados / población total', 'Parados / población activa', 'Ocupados / parados', 'Parados / número de empresas'], 1, 'La tasa de paro divide los parados entre la población activa.'),
      Q('Un editor deja su trabajo y tarda dos meses en encontrar otro. ¿Qué tipo de paro es?', ['Estructural', 'Cíclico', 'Friccional', 'Inflacionario'], 2, 'Es el paro temporal entre un empleo y otro: friccional.'),
      Q('¿Qué inflación persigue el Banco Central Europeo a medio plazo?', ['0 %', 'Alrededor del 2 %', '10 %', 'La más alta posible'], 1, 'Su objetivo es el 2 % a medio plazo.')
    ],
    keys: [
      K('qué es la inflación y el poder adquisitivo', ['inflacion', 'precios', 'poder adquisitivo', 'ipc']),
      K('qué es el paro o la tasa de paro', ['paro', 'desempleo', 'poblacion activa']),
      K('un ejemplo o un tipo de paro', ['friccional', 'estructural', 'ciclico', 'compra', 'ahorr'])
    ]
  },
  {
    id: 'ma03', mod: '3', star: false, mins: 7,
    title: 'Política fiscal y política monetaria',
    idea: 'Los gobiernos y los bancos centrales tienen herramientas para empujar o frenar la economía: la política fiscal (impuestos y gasto) y la monetaria (los tipos de interés).',
    points: [
      'Política fiscal: la hace el gobierno con los impuestos y el gasto público. Subir el gasto o bajar impuestos estimula la economía; lo contrario la enfría.',
      'Déficit público: cuando el Estado gasta más de lo que ingresa en un año. La deuda pública es la suma de esos déficits acumulados.',
      'Política monetaria: la hace el banco central (en la eurozona, el BCE) con los tipos de interés. Bajarlos abarata los créditos y anima a gastar e invertir; subirlos los encarece y frena la inflación.',
      'Si hay mucha inflación, se tiende a subir los tipos; si hay recesión, a bajarlos y a gastar más desde el gobierno.'
    ],
    ex: {
      est: 'Si te piden una hipoteca y el banco central sube los tipos, tu cuota mensual sube. Es política monetaria llegando a tu bolsillo.',
      online: 'Con tipos de interés bajos, a una vendedora de {plat} le resulta más barato pedir un préstamo para comprar material; con tipos altos, pide menos y la economía se enfría.',
      freelance: 'Cuando el gobierno baja impuestos, te quedas con más de cada factura; cuando los sube, menos. Es política fiscal.'
    },
    anim: { type: 'cycle', labels: ['Inflación alta', 'Suben los tipos', 'Se gasta menos', 'Bajan los precios'] },
    quiz: [
      Q('¿Quién hace la política monetaria en la zona euro?', ['El gobierno de cada país', 'El Banco Central Europeo', 'Las empresas', 'Los sindicatos'], 1, 'El BCE controla los tipos de interés.'),
      Q('Bajar los impuestos y subir el gasto público es política…', ['Monetaria restrictiva', 'Fiscal expansiva', 'Fiscal restrictiva', 'Monetaria expansiva'], 1, 'Los impuestos y el gasto son política fiscal, y esos cambios estimulan la economía.'),
      Q('Hay mucha inflación. ¿Qué suele hacer el banco central?', ['Bajar los tipos', 'Subir los tipos', 'Regalar dinero', 'Quitar los impuestos'], 1, 'Subir los tipos encarece el crédito y frena el gasto y los precios.'),
      Q('¿Qué es el déficit público?', ['Gastar el Estado más de lo que ingresa en un año', 'Que haya paro', 'Que suban los precios', 'Que el banco central suba tipos'], 0, 'Gasto mayor que ingresos del Estado en un año.'),
      Q('Si bajan los tipos de interés, ¿qué pasa con los créditos?', ['Se encarecen', 'Se abaratan', 'Desaparecen', 'Igual'], 1, 'Tipos más bajos: créditos más baratos.')
    ],
    keys: [
      K('qué es la política fiscal (impuestos y gasto)', ['fiscal', 'impuestos', 'gasto publico', 'gobierno']),
      K('qué es la política monetaria (tipos de interés, banco central)', ['monetaria', 'tipos', 'interes', 'banco central', 'bce']),
      K('qué hacen contra inflación o recesión', ['inflacion', 'recesion', 'sube', 'baja', 'estimul'])
    ]
  }
];

// Preguntas 6 y 7 de cada test
export const ecoExtra = {
  a13: [
    Q('Tienes una tienda de pulseras y has pagado a tu proveedor 3 € por pieza para revenderlas a 8 € todos los meses. ¿Qué es?', ['Una venta ocasional de cosas tuyas', 'Una actividad económica habitual', 'Un regalo', 'Nada'], 1, 'Comprar para revender con margen y de forma regular es una actividad económica.'),
    Q('Una plataforma avisa de que superaste 2.000 € de ventas en el año. ¿Qué significa?', ['Que ya debes una multa', 'Que la plataforma comunica tus datos a Hacienda', 'Que tienes que cerrar la cuenta', 'Que ya eres autónoma automáticamente'], 1, 'Superar 30 ventas o 2.000 € hace que la plataforma comunique tus datos; no crea por sí solo una deuda ni una obligación de alta.')
  ],
  mi01: [
    Q('Se cierra una fábrica y desaparecen la mitad de los vendedores de un producto. ¿Qué pasa con su precio?', ['Tiende a subir', 'Tiende a bajar', 'Se queda igual', 'Desaparece'], 0, 'Menos oferta con la misma demanda: escasez y el precio sube.'),
    Q('El precio de un producto baja y la gente compra más. ¿Es un desplazamiento de la curva de demanda?', ['Sí, siempre', 'No, es un movimiento a lo largo de la misma curva', 'Solo si hay oferta', 'Depende del color'], 1, 'Si cambia el precio, nos movemos por la curva; si cambia otra cosa, la curva se desplaza.')
  ],
  mi02: [
    Q('Una peluquería sube 5 % y pierde un 2 % de clientes. ¿Cuál es el efecto en sus ingresos?', ['Bajan', 'Suben', 'Quedan igual', 'No se sabe'], 1, 'La demanda es inelástica (menor que 1): subir el precio aumenta los ingresos.'),
    Q('¿Qué elasticidad tendría un producto muy fácil de sustituir?', ['Muy baja', 'Alta', 'Cero', 'Negativa'], 1, 'Con muchos sustitutos, la gente cambia fácilmente: elástica.')
  ],
  mi03: [
    Q('Una marca tiene un producto patentado y nadie más puede venderlo. ¿Qué estructura es?', ['Monopolio', 'Competencia perfecta', 'Competencia monopolística', 'Oligopolio'], 0, 'Un único vendedor protegido por patente: monopolio.'),
    Q('Tu tienda se diferencia por el estilo y las fotos. ¿Qué estructura de mercado sueles ver?', ['Competencia monopolística', 'Monopolio puro', 'Competencia perfecta', 'Oligopolio de dos'], 0, 'Muchos vendedores con productos diferenciados.')
  ],
  ma01: [
    Q('Un país produce 1.000 en un año y otro 1.000 con la mitad de gente. ¿Cuál tiene más PIB per cápita?', ['El de menos gente', 'El otro', 'Igual', 'No se puede'], 0, 'Mismo PIB entre menos habitantes: más per cápita.'),
    Q('Si las exportaciones suben y todo lo demás se mantiene, ¿qué pasa con el PIB?', ['Baja', 'Sube', 'Igual', 'Se duplica siempre'], 1, 'Las exportaciones son parte del PIB.')
  ],
  ma02: [
    Q('Los precios suben un 5 % y tu sueldo un 2 %. ¿Qué ocurre con tu poder adquisitivo?', ['Sube', 'Baja', 'Igual', 'Depende del mes'], 1, 'Tus ingresos suben menos que los precios: compras menos.'),
    Q('Una persona cuyo puesto desaparece porque ya no se usa su tecnología, ¿qué paro sufre?', ['Friccional', 'Estructural', 'Cíclico', 'Ninguno'], 1, 'Sus habilidades ya no encajan con lo que se demanda: estructural.')
  ],
  ma03: [
    Q('El gobierno decide invertir en carreteras para dar trabajo en plena recesión. ¿Qué política es?', ['Monetaria', 'Fiscal expansiva', 'Fiscal restrictiva', 'Comercial'], 1, 'Más gasto público para estimular la economía.'),
    Q('¿Qué hace el banco central si quiere animar la economía?', ['Sube tipos', 'Baja tipos', 'Sube impuestos', 'Cierra bancos'], 1, 'Tipos más bajos abaratan el crédito y animan a gastar.')
  ]
};

// Para analizar lo que escribes al reformular
export const ecoTerms = {
  a13: {
    terms: ['autonoma', 'autonomo', 'alta', 'seguridad social', 'reta', 'cuota', 'tarifa plana', 'iva', 'irpf', 'trimestre', 'factura', 'facturas', 'hacienda', 'habitual', 'revender', 'actividad economica', 'justificantes'],
    bad: [
      ['\\b(autonom\\w+)\\b[^.]{0,20}\\bno (?:paga|pagan|cotiza|cotizan)\\b', 'La autónoma paga cuota a la Seguridad Social y presenta IVA e IRPF.'],
      ['\\b(tarifa plana)\\b[^.]{0,20}\\b(?:gratis|gratuita|sin pagar|0 )', 'La tarifa plana son 80 € al mes durante 12 meses; no es gratis.'],
      ['\\b(vend\\w+)\\b[^.]{0,20}\\bsiempre (?:es )?(?:autonom\\w+)', 'Vender cosas tuyas de forma ocasional no te hace autónoma; hacerlo de forma habitual para ganar dinero, sí.']
    ],
    good: ['cuota[^.]{0,30}(aunque|incluso)[^.]{0,15}(no )?(venda|facture|gane|ingrese)', 'alta[^.]{0,30}(hacienda|seguridad social)', 'revender[^.]{0,30}(habitual|alta|autonom)', 'trimestr[^.]{0,30}(iva|irpf)']
  },
  mi01: {
    terms: ['oferta', 'demanda', 'precio de equilibrio', 'equilibrio', 'escasez', 'excedente', 'curva', 'ley de la demanda', 'ley de la oferta', 'cantidad'],
    bad: [
      ['\\b(precio (?:sube|aumenta))\\b[^.]{0,20}\\bdemanda (?:sube|aumenta|crece)', 'Si el precio sube, la gente compra menos: la cantidad demandada baja.'],
      ['\\b(oferta)\\b[^.]{0,20}\\b(?:baja|disminuye) (?:cuando|si) (?:el )?precio (?:sube|aumenta)', 'Cuando el precio sube, a los vendedores les compensa ofrecer más: la oferta sube.']
    ],
    good: ['precio de equilibrio[^.]{0,30}(coinciden|cruzan|iguales)', 'escasez[^.]{0,30}(sube|aumenta)[^.]{0,10}precio', 'excedente[^.]{0,30}(baja|disminuye)[^.]{0,10}precio']
  },
  mi02: {
    terms: ['elasticidad', 'elastica', 'inelastica', 'sustitutos', 'sustituto', 'necesidad', 'lujo', 'ingresos'],
    bad: [
      ['\\b(inelastic\\w+)\\b[^.]{0,25}\\b(?:lujo|muy sensible|cambia mucho)', 'Inelástica es lo contrario: poco sensible al precio, como las necesidades básicas.'],
      ['\\b(elastic\\w+)\\b[^.]{0,25}\\b(?:medicina|medicinas|pan|necesidad|necesidades|basic\\w+)', 'Las necesidades básicas son inelásticas: casi no cambian con el precio.']
    ],
    good: ['elastic\\w+[^.]{0,30}(sustituto|lujo)', 'inelastic\\w+[^.]{0,30}(necesidad|basic|medicina)']
  },
  mi03: {
    terms: ['monopolio', 'oligopolio', 'competencia perfecta', 'competencia monopolistica', 'diferenciados', 'vendedores', 'sustitutos', 'precio'],
    bad: [
      ['\\b(monopolio)\\b[^.]{0,25}\\b(?:muchos|cientos|miles)\\b', 'En un monopolio hay un solo vendedor.'],
      ['\\b(oligopolio)\\b[^.]{0,25}\\b(?:un solo|uno solo|una sola|muchisimos)', 'En un oligopolio hay pocas empresas grandes, no una sola.'],
      ['\\b(competencia perfecta)\\b[^.]{0,25}\\b(?:un solo|pocos|pocas|control\\w+)', 'En competencia perfecta hay muchísimos vendedores y ninguno controla el precio.']
    ],
    good: ['monopolio[^.]{0,30}(un solo|unico|uno solo)', 'oligopolio[^.]{0,30}(pocas|pocos)', 'competencia perfecta[^.]{0,30}(muchos|muchisimos)']
  },
  ma01: {
    terms: ['pib', 'producto interior bruto', 'crecimiento', 'recesion', 'consumo', 'inversion', 'gasto publico', 'exportaciones', 'importaciones', 'per capita', 'trimestre', 'inflacion'],
    bad: [
      ['\\b(pib)\\b[^.]{0,25}\\b(?:dinero que (?:tiene|ahorra)|la deuda|los precios)\\b', 'El PIB mide lo que produce un país en un periodo, no su dinero, su deuda ni sus precios.'],
      ['\\b(recesion)\\b[^.]{0,25}\\b(?:un mes|un ano|sube|crece)\\b', 'Recesión: el PIB cae dos trimestres seguidos.']
    ],
    good: ['pib[^.]{0,40}(produc|valor)', 'recesion[^.]{0,30}(dos trimestres|cae|caida)', 'pib per capita[^.]{0,30}(habitantes|poblacion)']
  },
  ma02: {
    terms: ['inflacion', 'deflacion', 'ipc', 'poder adquisitivo', 'paro', 'desempleo', 'tasa de paro', 'poblacion activa', 'friccional', 'estructural', 'ciclico', 'precios'],
    bad: [
      ['\\b(inflacion)\\b[^.]{0,25}\\b(?:bajan|baja|bajada|disminuyen)\\b', 'La inflación es una subida general de precios; la bajada general se llama deflación.'],
      ['\\b(tasa de paro)\\b[^.]{0,25}\\b(?:poblacion total|todos los habitantes)', 'La tasa de paro se calcula sobre la población activa, no sobre toda la población.']
    ],
    good: ['inflacion[^.]{0,30}(suben|sube|subida)[^.]{0,20}precios', 'paro[^.]{0,30}poblacion activa', 'poder adquisitivo[^.]{0,30}(pierde|baja|menos)']
  },
  ma03: {
    terms: ['politica fiscal', 'politica monetaria', 'impuestos', 'gasto publico', 'tipos de interes', 'banco central', 'bce', 'deficit', 'deuda publica', 'inflacion', 'recesion'],
    bad: [
      ['\\b(banco central|bce)\\b[^.]{0,25}\\b(?:impuestos|gasto publico)\\b', 'Impuestos y gasto público son política fiscal (el gobierno). El banco central maneja los tipos de interés.'],
      ['\\b(politica monetaria)\\b[^.]{0,25}\\b(?:impuestos|gobierno|gasto publico)\\b', 'La política monetaria la hace el banco central con los tipos de interés; los impuestos son política fiscal.']
    ],
    good: ['politica fiscal[^.]{0,30}(impuestos|gasto)', 'politica monetaria[^.]{0,30}(tipos|interes|banco central)', 'subir[^.]{0,10}tipos[^.]{0,30}(frena|inflacion)']
  }
};

// Tarjetas del juego Recordar
export const ecoCards = {
  a13: [['Autónoma', 'Persona con actividad económica propia, dada de alta en Hacienda y en la Seguridad Social'], ['Actividad habitual', 'Comprar para revender o vender con regularidad para ganar dinero: obliga a darse de alta'], ['Cuota de autónomos', 'Pago mensual a la Seguridad Social, aunque ese mes no vendas'], ['Tarifa plana', '80 € al mes durante 12 meses para empezar'], ['Modelo 303', 'IVA trimestral: lo cobrado a clientes menos lo pagado en tus gastos'], ['Modelo 130', 'Pago a cuenta del IRPF: el 20 % del beneficio acumulado, cada trimestre']],
  mi01: [['Demanda', 'Lo que la gente quiere y puede comprar a cada precio'], ['Oferta', 'Lo que los vendedores quieren vender a cada precio'], ['Precio de equilibrio', 'Donde lo que se quiere comprar y lo que se quiere vender coinciden'], ['Escasez', 'Hay más demanda que oferta: el precio tiende a subir'], ['Excedente', 'Hay más oferta que demanda: el precio tiende a bajar'], ['Desplazamiento de la curva', 'Cambio de gustos, rentas, costes o vendedores que mueve toda la curva']],
  mi02: [['Elasticidad', 'Cuánto cambia la cantidad comprada cuando cambia el precio'], ['Demanda elástica', 'Muy sensible al precio: mayor que 1'], ['Demanda inelástica', 'Casi no cambia con el precio: menor que 1'], ['Bien sustituto', 'Producto alternativo que hace la demanda más elástica'], ['Necesidad básica', 'Producto sin alternativa: demanda inelástica']],
  mi03: [['Competencia perfecta', 'Muchos vendedores con productos iguales; el precio lo marca el mercado'], ['Monopolio', 'Un solo vendedor sin sustitutos'], ['Oligopolio', 'Pocas empresas grandes que se vigilan entre sí'], ['Competencia monopolística', 'Muchos vendedores con productos diferenciados'], ['Producto diferenciado', 'Se distingue por marca, estilo o detalles']],
  ma01: [['PIB', 'Valor de los bienes y servicios finales producidos en un país en un periodo'], ['PIB per cápita', 'PIB dividido entre los habitantes'], ['Recesión', 'El PIB cae dos trimestres seguidos'], ['Crecimiento económico', 'Variación porcentual del PIB'], ['PIB real', 'PIB descontada la inflación'], ['Consumo, inversión, gasto público y exportaciones netas', 'Lo que se suma para calcular el PIB']],
  ma02: [['Inflación', 'Subida general y continuada de los precios'], ['IPC', 'Índice de precios al consumo: mide la inflación'], ['Poder adquisitivo', 'Lo que puedes comprar con tu dinero'], ['Deflación', 'Bajada general de los precios'], ['Tasa de paro', 'Parados entre población activa'], ['Paro friccional', 'Entre un empleo y otro, de forma temporal'], ['Paro estructural', 'Tus habilidades no encajan con lo que se pide'], ['Paro cíclico', 'Causado por la crisis económica']],
  ma03: [['Política fiscal', 'El gobierno usa impuestos y gasto público'], ['Política monetaria', 'El banco central usa los tipos de interés'], ['Tipos de interés', 'El precio del dinero prestado'], ['Déficit público', 'El Estado gasta más de lo que ingresa en un año'], ['Deuda pública', 'Suma de los déficits acumulados'], ['BCE', 'Banco Central Europeo: hace la política monetaria del euro']]
};

// Reparte la posición de la respuesta correcta (en las lecciones nuevas no queda casi siempre en la misma)
const TARGET = [2, 0, 3, 1, 2, 3, 0, 1, 3, 0, 2, 1];
let tn = 0;
[...autonomo, ...micro, ...macro].forEach((l) => {
  [...l.quiz, ...(ecoExtra[l.id] || [])].forEach((q) => {
    const t = Math.min(TARGET[tn++ % TARGET.length], q.o.length - 1);
    if (q.a !== t) { const o = q.o.slice(); [o[q.a], o[t]] = [o[t], o[q.a]]; q.o = o; q.a = t; }
  });
});
