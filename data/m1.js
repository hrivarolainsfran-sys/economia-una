window.M = window.M || [];
M.push({
id:"teoria-economica", nombre:"Teoría Económica", sem:1,
resumen:"Puerta de entrada a la carrera: qué estudia la economía, cómo piensan los economistas y las herramientas básicas de oferta, demanda y medición agregada.",
unidades:[
{t:"El objeto de la economía", temas:["Escasez, elección y costo de oportunidad","Economía positiva y normativa","Micro y macroeconomía","Modelos y el supuesto ceteris paribus","Frontera de posibilidades de producción (FPP)"],
x:"La economía estudia cómo las sociedades asignan recursos escasos entre usos alternativos. Toda elección tiene un costo de oportunidad: el valor de la mejor alternativa a la que se renuncia. La FPP muestra las combinaciones máximas de dos bienes que pueden producirse con los recursos y la tecnología dados; su forma cóncava refleja costos de oportunidad crecientes, y su desplazamiento hacia afuera representa crecimiento económico.",
k:["Escasez","Costo de oportunidad","FPP","Ceteris paribus"]},
{t:"Sistemas económicos y flujo circular", temas:["Las preguntas básicas: qué, cómo y para quién producir","Economía de mercado, planificada y mixta","Flujo circular de la renta","Agentes: familias, empresas, Estado, sector externo"],
x:"El flujo circular muestra que el gasto de unos es el ingreso de otros: las familias ofrecen factores y reciben rentas; las empresas venden bienes y pagan factores. Al incorporar Estado (impuestos y gasto) y sector externo (exportaciones e importaciones) se obtienen las identidades de la contabilidad nacional.",
k:["Flujo circular","Economía mixta","Mercado de factores"]},
{t:"Oferta, demanda y equilibrio", temas:["Ley de la demanda y sus determinantes","Ley de la oferta y sus determinantes","Movimientos sobre la curva vs. desplazamientos","Equilibrio, exceso de oferta y de demanda","Controles de precios: precios máximos y mínimos"],
x:"La demanda depende del precio, el ingreso, los precios de bienes relacionados, los gustos y las expectativas. Un cambio en el propio precio mueve a lo largo de la curva; un cambio en cualquier otro determinante la desplaza. El equilibrio iguala cantidad ofrecida y demandada. Un precio máximo por debajo del equilibrio genera escasez; un precio mínimo por encima (por ejemplo, un salario mínimo alto) genera excedentes.",
k:["Demanda","Oferta","Equilibrio","Precio máximo","Precio mínimo"]},
{t:"Elasticidades", temas:["Elasticidad precio de la demanda","Elasticidad ingreso: bienes normales e inferiores","Elasticidad cruzada: sustitutos y complementos","Elasticidad de la oferta","Elasticidad e ingreso total"],
x:"La elasticidad mide la sensibilidad porcentual de la cantidad ante un cambio porcentual de otra variable. Si la demanda es elástica (|E|>1), bajar el precio aumenta el ingreso total; si es inelástica, lo reduce. Los bienes de primera necesidad, sin sustitutos cercanos o con poco peso en el presupuesto suelen ser inelásticos.",
k:["Elasticidad","Ingreso total","Bien inferior","Sustitutos"]},
{t:"Excedentes y eficiencia", temas:["Excedente del consumidor y del productor","Eficiencia del equilibrio competitivo","Impuestos: incidencia y pérdida irrecuperable","Fallas de mercado: externalidades y bienes públicos"],
x:"El excedente del consumidor es la diferencia entre lo que está dispuesto a pagar y lo que paga; el del productor, entre el precio recibido y su costo marginal. En competencia el equilibrio maximiza el excedente total. Un impuesto abre una brecha entre el precio que paga el comprador y el que recibe el vendedor, y la carga recae más sobre el lado más inelástico.",
k:["Excedente","Incidencia","Pérdida de eficiencia","Externalidad"]},
{t:"Introducción a la macroeconomía", temas:["PIB: enfoques del gasto, del ingreso y de la producción","PIB nominal y real, deflactor","Inflación e IPC","Desempleo: tipos y medición","Ciclo económico"],
x:"El PIB mide el valor de mercado de los bienes y servicios finales producidos en un país en un período. El PIB real se calcula a precios constantes y aísla los cambios de cantidad. La inflación es el aumento sostenido del nivel general de precios; en Paraguay se mide con el IPC que publica el BCP. El desempleo puede ser friccional, estructural o cíclico.",
k:["PIB","Deflactor","IPC","Desempleo cíclico"]}
],
formulas:[
{n:"Elasticidad precio (arco)",f:"E = (ΔQ / Qprom) ÷ (ΔP / Pprom)",d:"Método del punto medio, da el mismo valor subiendo o bajando el precio."},
{n:"Ingreso total",f:"IT = P × Q",d:"Sube al bajar P solo si la demanda es elástica."},
{n:"Identidad del gasto",f:"PIB = C + I + G + (X − M)",d:"Consumo, inversión, gasto público y exportaciones netas."},
{n:"Deflactor del PIB",f:"Deflactor = (PIB nominal / PIB real) × 100",d:""},
{n:"Tasa de inflación",f:"π = (IPCt − IPCt−1) / IPCt−1 × 100",d:""},
{n:"Tasa de desempleo",f:"u = Desocupados / Fuerza de trabajo × 100",d:""}
],
preguntas:[
{q:"El costo de oportunidad de estudiar una tarde es:",o:["El precio del libro","El valor de la mejor alternativa a la que se renuncia","La suma de todas las alternativas","Cero si no se paga matrícula"],a:1,e:"Es solo la mejor alternativa sacrificada, no la suma de todas."},
{q:"Si sube el ingreso y baja la demanda de un bien, ese bien es:",o:["Normal","De lujo","Inferior","Complementario"],a:2,e:"Elasticidad ingreso negativa = bien inferior."},
{q:"Un precio máximo fijado por debajo del equilibrio provoca:",o:["Excedente","Escasez","Ningún efecto","Aumento de la oferta"],a:1,e:"La cantidad demandada supera a la ofrecida."},
{q:"Si la demanda es inelástica y la empresa sube el precio, el ingreso total:",o:["Baja","Sube","No cambia","Se vuelve cero"],a:1,e:"La cantidad cae proporcionalmente menos que lo que sube el precio."},
{q:"¿Cuál de estos NO forma parte del PIB?",o:["Un auto nuevo fabricado en el país","Un corte de pelo","La compra de un auto usado","Una exportación de soja"],a:2,e:"Los bienes usados se produjeron en períodos anteriores."},
{q:"La carga de un impuesto recae más sobre:",o:["El lado más elástico","El lado más inelástico","Siempre sobre el vendedor","Siempre sobre el comprador"],a:1,e:"Quien tiene menos posibilidad de ajustar cantidades soporta más carga."},
{q:"Un aumento del precio del café (sustituto del té) provoca en el mercado del té:",o:["Movimiento a lo largo de la demanda","Desplazamiento de la demanda a la derecha","Desplazamiento de la oferta a la izquierda","Nada"],a:1,e:"Cambia un determinante distinto del propio precio."},
{q:"La FPP se desplaza hacia afuera cuando:",o:["Hay desempleo","Mejora la tecnología","Se produce más de un bien","Sube un precio"],a:1,e:"Más recursos o mejor tecnología amplían la capacidad productiva."}
],
flash:[["Economía normativa","Afirmaciones sobre lo que debería ser; implican juicios de valor."],["Bien Giffen","Bien inferior cuya demanda sube al subir su precio (efecto ingreso domina)."],["Pérdida irrecuperable","Excedente total que se pierde y nadie gana, por ejemplo por un impuesto."],["PIB real","PIB valorado a precios de un año base."],["Desempleo friccional","El asociado a la búsqueda normal de empleo."],["Bien público","No rival y no excluible: defensa, alumbrado público."]],
biblio:["Mankiw, N. G. Principios de Economía. Cengage.","Krugman, P. y Wells, R. Introducción a la Economía. Reverté.","Samuelson, P. y Nordhaus, W. Economía. McGraw-Hill.","Parkin, M. Economía. Pearson."]
});

M.push({
id:"micro-1", nombre:"Microeconomía I", sem:3,
resumen:"Teoría del consumidor y del productor: cómo deciden familias y empresas, y cómo de esas decisiones surgen las curvas de demanda y de oferta.",
unidades:[
{t:"Preferencias y utilidad", temas:["Axiomas: completitud, transitividad, monotonicidad, convexidad","Curvas de indiferencia","Tasa marginal de sustitución (TMS)","Funciones de utilidad: Cobb-Douglas, sustitutos perfectos, complementos perfectos"],
x:"Las preferencias se representan con curvas de indiferencia, que reúnen canastas igualmente preferidas. Su pendiente es la TMS: cuánto de y está dispuesto a ceder el consumidor por una unidad más de x, y es igual al cociente de utilidades marginales. La convexidad refleja que preferimos canastas equilibradas a extremas. Una función de utilidad es ordinal: solo importa el orden, no el número.",
k:["Curva de indiferencia","TMS","Utilidad ordinal","Cobb-Douglas"]},
{t:"Restricción presupuestaria y elección óptima", temas:["Recta presupuestaria y su pendiente","Efecto de cambios en ingreso y precios","Óptimo interior: TMS = Px/Py","Soluciones de esquina","Método de Lagrange"],
x:"El consumidor elige la canasta más preferida dentro de lo que puede pagar. En un óptimo interior la curva de indiferencia es tangente a la recta presupuestaria: la valoración marginal relativa (TMS) iguala el precio relativo. Con Cobb-Douglas U = x^a y^(1−a), el consumidor gasta siempre la fracción a de su ingreso en x.",
k:["Recta presupuestaria","Tangencia","Lagrangiano","Solución de esquina"]},
{t:"Demanda individual y de mercado", temas:["Curva precio-consumo y curva de demanda","Curva ingreso-consumo y curva de Engel","Efecto sustitución y efecto ingreso (Hicks y Slutsky)","Bienes normales, inferiores y Giffen","Demanda de mercado como suma horizontal"],
x:"Al bajar un precio actúan dos efectos. El efecto sustitución, siempre opuesto al cambio de precio, refleja que el bien se volvió relativamente más barato. El efecto ingreso refleja que el poder de compra aumentó; es positivo para bienes normales y negativo para inferiores. Solo si el bien es inferior y el efecto ingreso supera al sustitución aparece un bien Giffen.",
k:["Efecto sustitución","Efecto ingreso","Curva de Engel","Ecuación de Slutsky"]},
{t:"Excedente del consumidor y bienestar", temas:["Excedente del consumidor","Variación compensatoria y equivalente","Índices de precios: Laspeyres y Paasche","Elección intertemporal: ahorro y tasa de interés"],
x:"La variación compensatoria es el ingreso que habría que dar al consumidor tras un cambio de precio para que vuelva a su utilidad inicial. En la elección intertemporal el consumidor reparte su consumo entre hoy y mañana; la tasa de interés es el precio relativo del consumo presente.",
k:["Variación compensatoria","Laspeyres","Elección intertemporal"]},
{t:"Tecnología y producción", temas:["Función de producción","Producto total, medio y marginal","Ley de rendimientos marginales decrecientes","Isocuantas y tasa marginal de sustitución técnica (TMST)","Rendimientos a escala"],
x:"La función de producción relaciona insumos con producto máximo. En el corto plazo al menos un factor es fijo y aparece la ley de rendimientos decrecientes. En el largo plazo todos los factores son variables; las isocuantas muestran combinaciones de capital y trabajo con igual producción. Si duplicar todos los insumos más que duplica el producto, hay rendimientos crecientes a escala.",
k:["Producto marginal","Isocuanta","TMST","Rendimientos a escala"]},
{t:"Costos", temas:["Costos fijos, variables y totales","Costo medio y marginal","Minimización de costos: isocostos","Costos de corto y largo plazo, curva envolvente","Economías y deseconomías de escala"],
x:"La empresa minimiza costos donde la isocuanta es tangente a la isocosto: PMgL/PMgK = w/r. El costo marginal corta al costo medio en su mínimo. La curva de costo medio de largo plazo envuelve a las de corto plazo; su tramo decreciente refleja economías de escala.",
k:["Costo marginal","Costo medio","Isocosto","Curva envolvente"]},
{t:"Competencia perfecta", temas:["Supuestos","Maximización de beneficio: P = CMg","Cierre de corto plazo: P < CVMe mínimo","Oferta de la empresa y de la industria","Equilibrio de largo plazo: beneficio económico cero"],
x:"En competencia perfecta la empresa es tomadora de precios y produce donde P = CMg. En el corto plazo sigue operando mientras el precio cubra el costo variable medio. En el largo plazo la libre entrada elimina el beneficio económico y cada empresa produce en el mínimo del costo medio.",
k:["Tomador de precios","Punto de cierre","Beneficio económico"]}
],
formulas:[
{n:"TMS",f:"TMS = UMgx / UMgy",d:"Pendiente (en valor absoluto) de la curva de indiferencia."},
{n:"Condición de óptimo",f:"UMgx / Px = UMgy / Py",d:"Igual utilidad marginal por guaraní gastado."},
{n:"Demanda Cobb-Douglas",f:"x* = a·I / Px ;  y* = (1−a)·I / Py",d:"Con U = x^a · y^(1−a)."},
{n:"Ecuación de Slutsky",f:"∂x/∂Px = ∂xᶜ/∂Px − x · ∂x/∂I",d:"Efecto sustitución + efecto ingreso."},
{n:"Minimización de costos",f:"PMgL / PMgK = w / r",d:"Tangencia isocuanta-isocosto."},
{n:"Maximización de beneficio",f:"IMg = CMg ;  en competencia P = CMg",d:""}
],
preguntas:[
{q:"La TMS de una curva de indiferencia convexa a lo largo de ella:",o:["Es constante","Aumenta","Disminuye en valor absoluto al moverse a la derecha","Es siempre cero"],a:2,e:"Al tener más x, se valora menos cada unidad adicional."},
{q:"Con utilidad U = x^0,3 · y^0,7 e ingreso 1.000, ¿cuánto se gasta en x?",o:["700","300","500","Depende de Px"],a:1,e:"Con Cobb-Douglas se gasta la fracción a = 0,3 del ingreso."},
{q:"El efecto sustitución de una baja en el precio de x:",o:["Siempre aumenta la demanda de x","Puede reducirla","Depende de si x es normal","Es nulo para inferiores"],a:0,e:"El efecto sustitución tiene siempre signo opuesto al cambio de precio."},
{q:"Un bien Giffen requiere:",o:["Bien normal","Bien inferior con efecto ingreso mayor que el sustitución","Bien de lujo","Elasticidad cruzada positiva"],a:1,e:""},
{q:"Si al duplicar K y L la producción se triplica, hay:",o:["Rendimientos constantes","Rendimientos decrecientes","Rendimientos crecientes a escala","Rendimientos marginales decrecientes"],a:2,e:""},
{q:"En el corto plazo una empresa competitiva cierra si:",o:["P < CMe","P < CVMe mínimo","P < CMg","Tiene pérdidas"],a:1,e:"Mientras cubra el costo variable conviene producir: los fijos se pagan igual."},
{q:"El costo marginal corta al costo medio:",o:["En su máximo","En su mínimo","Nunca","Solo en el largo plazo"],a:1,e:""},
{q:"En el equilibrio de largo plazo en competencia perfecta:",o:["Beneficio económico positivo","Beneficio económico cero","P > CMe","Hay barreras a la entrada"],a:1,e:""}
],
flash:[["Utilidad marginal","Satisfacción extra por consumir una unidad más."],["Curva de Engel","Relación entre ingreso y cantidad demandada de un bien."],["Isocosto","Combinaciones de factores con igual costo total."],["Costo hundido","Costo ya incurrido e irrecuperable: no debe afectar decisiones."],["Producto medio","Producción total dividida por la cantidad del factor."],["Variación equivalente","Cambio de ingreso equivalente, en utilidad, a un cambio de precios."]],
biblio:["Varian, H. Microeconomía Intermedia. Antoni Bosch.","Pindyck, R. y Rubinfeld, D. Microeconomía. Pearson.","Nicholson, W. y Snyder, C. Teoría Microeconómica. Cengage.","Frank, R. Microeconomía y Conducta. McGraw-Hill."]
});

M.push({
id:"micro-2", nombre:"Microeconomía II", sem:4,
resumen:"Estructuras de mercado no competitivas, teoría de juegos, mercados de factores, equilibrio general, bienestar y fallas de mercado.",
unidades:[
{t:"Monopolio", temas:["Ingreso marginal y elasticidad","Maximización: IMg = CMg","Poder de mercado: índice de Lerner","Pérdida de eficiencia del monopolio","Monopolio natural y regulación"],
x:"El monopolista enfrenta toda la demanda del mercado, por lo que para vender más debe bajar el precio: su ingreso marginal es menor que el precio. Produce donde IMg = CMg y cobra lo que la demanda permite, generando una pérdida irrecuperable. Nunca opera en el tramo inelástico de la demanda. Un monopolio natural surge cuando una sola empresa abastece el mercado a menor costo, como en distribución de agua o electricidad.",
k:["Índice de Lerner","Margen","Monopolio natural"]},
{t:"Discriminación de precios", temas:["Primer grado (perfecta)","Segundo grado: por cantidad o versiones","Tercer grado: por grupos de consumidores","Tarifas en dos partes"],
x:"Discriminar precios permite capturar excedente del consumidor. En tercer grado se cobra más al grupo con demanda más inelástica (por ejemplo, tarifas distintas para estudiantes). En primer grado el monopolista se apropia de todo el excedente y la producción es eficiente.",
k:["Discriminación","Tarifa en dos partes"]},
{t:"Teoría de juegos", temas:["Juegos simultáneos y estrategias dominantes","Equilibrio de Nash","Dilema del prisionero","Juegos secuenciales e inducción hacia atrás","Juegos repetidos y cooperación"],
x:"Un equilibrio de Nash es un perfil de estrategias donde nadie gana desviándose unilateralmente. El dilema del prisionero muestra que la racionalidad individual puede llevar a un resultado peor para todos, lo que explica por qué los cárteles son inestables. En juegos secuenciales se resuelve hacia atrás y aparecen las amenazas no creíbles.",
k:["Equilibrio de Nash","Estrategia dominante","Inducción hacia atrás"]},
{t:"Oligopolio y competencia monopolística", temas:["Cournot (competencia en cantidades)","Bertrand (competencia en precios)","Stackelberg (líder-seguidor)","Colusión y cárteles","Competencia monopolística: modelo de Chamberlin"],
x:"En Cournot cada empresa elige su cantidad tomando como dada la del rival; el resultado está entre monopolio y competencia. En Bertrand con productos homogéneos y costos iguales, el precio cae al costo marginal aun con dos empresas. En competencia monopolística hay diferenciación de producto y libre entrada: en el largo plazo el beneficio es cero pero hay capacidad ociosa.",
k:["Cournot","Bertrand","Stackelberg","Diferenciación"]},
{t:"Mercados de factores", temas:["Demanda de trabajo: valor del producto marginal","Oferta de trabajo: ocio vs. consumo","Monopsonio","Mercado de capital y renta de la tierra"],
x:"Una empresa competitiva contrata trabajo hasta que el salario iguala el valor del producto marginal (P × PMgL). La oferta individual de trabajo puede volverse hacia atrás cuando el efecto ingreso de un salario más alto supera al efecto sustitución. Bajo monopsonio el empleador contrata menos y paga menos que en competencia, por eso un salario mínimo bien fijado puede aumentar el empleo.",
k:["VPMg","Monopsonio","Curva de oferta hacia atrás"]},
{t:"Equilibrio general y bienestar", temas:["Caja de Edgeworth","Eficiencia de Pareto y curva de contrato","Primer y segundo teorema del bienestar","Eficiencia en producción y en el intercambio"],
x:"Una asignación es Pareto eficiente si no es posible mejorar a alguien sin empeorar a otro. El primer teorema del bienestar dice que el equilibrio competitivo es Pareto eficiente; el segundo, que cualquier asignación eficiente puede alcanzarse como equilibrio competitivo con la redistribución inicial adecuada.",
k:["Pareto","Caja de Edgeworth","Teoremas del bienestar"]},
{t:"Fallas de mercado e información", temas:["Externalidades: impuesto pigouviano y Coase","Bienes públicos y el polizón","Información asimétrica: selección adversa","Riesgo moral y problema principal-agente","Señalización"],
x:"Con externalidades el costo privado difiere del social. Un impuesto pigouviano igual al daño marginal corrige la falla; Coase muestra que con derechos de propiedad bien definidos y bajos costos de transacción la negociación privada puede lograr eficiencia. La selección adversa (mercado de autos usados de Akerlof) ocurre antes del contrato; el riesgo moral, después.",
k:["Pigou","Coase","Selección adversa","Riesgo moral"]}
],
formulas:[
{n:"Ingreso marginal y elasticidad",f:"IMg = P · (1 + 1/E)",d:"Con E < 0."},
{n:"Índice de Lerner",f:"L = (P − CMg) / P = −1 / E",d:"Medida de poder de mercado."},
{n:"Demanda de trabajo",f:"w = P · PMgL",d:"Empresa competitiva en productos y factores."},
{n:"Cournot (duopolio, demanda P = a − bQ, costo c)",f:"qi = (a − c) / 3b",d:"Cada empresa; total 2(a−c)/3b."},
{n:"Eficiencia en el intercambio",f:"TMS_A = TMS_B",d:"Puntos de la curva de contrato."}
],
preguntas:[
{q:"Un monopolista maximizador nunca produce donde la demanda es:",o:["Elástica","Inelástica","Unitaria","Lineal"],a:1,e:"Allí el IMg es negativo."},
{q:"Si P = 100 y CMg = 60, el índice de Lerner es:",o:["0,6","0,4","1,67","40"],a:1,e:"(100−60)/100 = 0,4."},
{q:"En el dilema del prisionero el equilibrio de Nash es:",o:["Cooperar ambos","Confesar ambos","Uno coopera y otro confiesa","No existe"],a:1,e:"Confesar es estrategia dominante para cada uno."},
{q:"En Bertrand con bienes homogéneos y costos iguales:",o:["P = precio de monopolio","P = CMg","P entre ambos","No hay equilibrio"],a:1,e:"Paradoja de Bertrand."},
{q:"Según Coase, la negociación privada resuelve externalidades si:",o:["Hay impuestos","Los costos de transacción son bajos y hay derechos definidos","El Estado interviene","Hay monopolio"],a:1,e:""},
{q:"El seguro de auto que lleva a manejar con menos cuidado es un ejemplo de:",o:["Selección adversa","Riesgo moral","Señalización","Externalidad positiva"],a:1,e:"Cambia la conducta después del contrato."},
{q:"En competencia monopolística de largo plazo:",o:["Beneficio positivo","Beneficio cero y capacidad ociosa","P = CMg","Una sola empresa"],a:1,e:""},
{q:"El primer teorema del bienestar afirma que:",o:["Todo equilibrio competitivo es Pareto eficiente","Toda asignación eficiente es justa","El monopolio es eficiente","El Estado debe fijar precios"],a:0,e:""}
],
flash:[["Equilibrio de Nash","Nadie mejora cambiando su estrategia si los demás no cambian."],["Polizón (free rider)","Quien se beneficia de un bien público sin pagar."],["Monopsonio","Un solo comprador en un mercado, típicamente de trabajo."],["Curva de contrato","Lugar de asignaciones Pareto eficientes en la caja de Edgeworth."],["Señalización","Acción costosa que revela información privada, como un título."],["Impuesto pigouviano","Impuesto igual al costo marginal externo."]],
biblio:["Varian, H. Microeconomía Intermedia. Antoni Bosch.","Pindyck, R. y Rubinfeld, D. Microeconomía. Pearson.","Nicholson, W. y Snyder, C. Teoría Microeconómica. Cengage.","Gibbons, R. Un primer curso de teoría de juegos. Antoni Bosch."]
});

M.push({
id:"macro-1", nombre:"Macroeconomía I", sem:3,
resumen:"Contabilidad nacional, modelo keynesiano, mercado de dinero, IS-LM y oferta y demanda agregadas en economía cerrada.",
unidades:[
{t:"Contabilidad nacional", temas:["PIB, PNB, ingreso nacional e ingreso disponible","Identidades macroeconómicas","Ahorro, inversión y saldo externo","PIB real vs. nominal, deflactor e IPC"],
x:"La identidad fundamental es Y = C + I + G + (X − M). Reordenándola: (S − I) + (T − G) = X − M, es decir, el saldo de cuenta corriente iguala al ahorro neto privado más el público. Si un país invierte más de lo que ahorra, financia la diferencia con ahorro externo (déficit de cuenta corriente), como le ocurrió a Paraguay en 2025.",
k:["PIB","Identidad ahorro-inversión","Ingreso disponible"]},
{t:"Modelo keynesiano simple", temas:["Función consumo y propensiones marginales","Demanda agregada y equilibrio Y = DA","Multiplicador del gasto","Multiplicador de impuestos y presupuesto equilibrado","Paradoja del ahorro"],
x:"Con precios fijos la producción se ajusta a la demanda. Si C = C0 + c(Y − T), un aumento autónomo del gasto eleva el ingreso en un múltiplo 1/(1 − c). El multiplicador de impuestos es menor en valor absoluto (−c/(1−c)), por lo que aumentar G y T en el mismo monto eleva Y exactamente en ese monto (multiplicador de presupuesto equilibrado = 1).",
k:["PMgC","Multiplicador","Paradoja del ahorro"]},
{t:"Mercado de bienes: curva IS", temas:["Inversión y tasa de interés","Derivación de la IS","Pendiente y desplazamientos","Política fiscal en la IS"],
x:"La IS reúne combinaciones de tasa de interés e ingreso que equilibran el mercado de bienes. Una tasa más alta reduce la inversión y el ingreso, por eso la IS tiene pendiente negativa. Una política fiscal expansiva la desplaza a la derecha.",
k:["IS","Inversión","Política fiscal"]},
{t:"Dinero y curva LM", temas:["Funciones del dinero","Demanda de dinero: transacciones, precaución, especulación","Oferta monetaria y multiplicador bancario","Derivación de la LM","Trampa de liquidez"],
x:"La LM reúne combinaciones de i e Y que equilibran el mercado monetario. Más ingreso eleva la demanda de dinero y, con oferta fija, sube la tasa: pendiente positiva. Una expansión monetaria desplaza la LM hacia abajo. En la trampa de liquidez la LM es horizontal y la política monetaria pierde efecto.",
k:["LM","Demanda de dinero","Trampa de liquidez"]},
{t:"Modelo IS-LM", temas:["Equilibrio simultáneo","Política fiscal y efecto desplazamiento (crowding out)","Política monetaria","Combinación de políticas","Casos extremos: clásico y keynesiano"],
x:"Una expansión fiscal sube Y y también i; la tasa más alta desplaza parte de la inversión privada (crowding out). Una expansión monetaria baja i y sube Y. La eficacia de cada política depende de las pendientes: la fiscal es más potente con LM plana; la monetaria, con IS plana.",
k:["Crowding out","Policy mix","Equilibrio IS-LM"]},
{t:"Oferta y demanda agregadas", temas:["Derivación de la DA desde IS-LM","Oferta agregada de corto y largo plazo","Curva de Phillips","Shocks de oferta y demanda","Expectativas adaptativas y racionales"],
x:"La DA relaciona el nivel de precios con el producto demandado. La OA de corto plazo tiene pendiente positiva por rigideces de precios y salarios; la de largo plazo es vertical en el producto potencial. La curva de Phillips aumentada con expectativas: π = πe − β(u − un). Un shock de oferta negativo, como una sequía que afecte la cosecha de soja, produce estanflación.",
k:["DA","OA","Curva de Phillips","Producto potencial"]}
],
formulas:[
{n:"Identidad del producto",f:"Y = C + I + G + X − M",d:""},
{n:"Ahorro-inversión",f:"(S − I) + (T − G) = X − M",d:"Ahorro privado neto + público = cuenta corriente."},
{n:"Multiplicador del gasto",f:"k = 1 / (1 − c)",d:"c = propensión marginal a consumir."},
{n:"Multiplicador con impuesto proporcional y apertura",f:"k = 1 / [1 − c(1 − t) + m]",d:"t tasa impositiva, m PMg a importar."},
{n:"Multiplicador monetario",f:"m = (1 + e) / (e + r)",d:"e = efectivo/depósitos, r = encajes/depósitos."},
{n:"Teoría cuantitativa",f:"M · V = P · Y",d:""},
{n:"Curva de Phillips",f:"π = πe − β(u − un)",d:""}
],
preguntas:[
{q:"Si la PMgC es 0,8, el multiplicador del gasto en el modelo simple es:",o:["0,8","1,25","5","8"],a:2,e:"1/(1−0,8) = 5."},
{q:"El multiplicador de presupuesto equilibrado vale:",o:["0","1","c","1/(1−c)"],a:1,e:""},
{q:"Una expansión fiscal en IS-LM provoca:",o:["Sube Y y baja i","Sube Y y sube i","Baja Y y sube i","Solo sube i"],a:1,e:"Mayor demanda de dinero eleva la tasa."},
{q:"En la trampa de liquidez:",o:["La política monetaria es muy eficaz","La política monetaria pierde eficacia","La IS es vertical","No hay crowding out fiscal y la monetaria es potente"],a:1,e:""},
{q:"Si el encaje sube, el multiplicador monetario:",o:["Sube","Baja","No cambia","Se vuelve infinito"],a:1,e:""},
{q:"Un shock de oferta negativo provoca en el corto plazo:",o:["Más producto y precios","Menos producto y más precios","Menos producto y menos precios","Nada"],a:1,e:"Estanflación."},
{q:"La OA de largo plazo es vertical porque:",o:["Los precios son fijos","Los precios y salarios se ajustan plenamente","Hay desempleo","La demanda es inelástica"],a:1,e:""},
{q:"Si I > S y el sector público está en equilibrio, la cuenta corriente es:",o:["Superavitaria","Deficitaria","Cero","Indeterminada"],a:1,e:"El exceso de inversión se financia con ahorro externo."}
],
flash:[["Crowding out","Reducción de inversión privada por la suba de tasas tras una expansión fiscal."],["Paradoja del ahorro","Si todos intentan ahorrar más, el ingreso cae y el ahorro total no sube."],["Producto potencial","Producción con pleno empleo de los factores."],["Base monetaria","Efectivo en circulación más reservas bancarias en el banco central."],["Estanflación","Estancamiento con inflación."],["Tasa natural de desempleo","Desempleo friccional más estructural; sin desempleo cíclico."]],
biblio:["Blanchard, O. Macroeconomía. Pearson.","Mankiw, N. G. Macroeconomía. Antoni Bosch.","Dornbusch, R., Fischer, S. y Startz, R. Macroeconomía. McGraw-Hill.","De Gregorio, J. Macroeconomía: teoría y políticas (disponible gratis en línea)."]
});
