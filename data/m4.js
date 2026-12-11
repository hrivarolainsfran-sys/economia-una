window.M = window.M || [];
M.push({
id:"economia-bancaria", nombre:"Economía Bancaria y Crediticia", sem:7, py:true,
resumen:"Teoría y práctica de la intermediación financiera: el banco como empresa, riesgo de crédito, regulación prudencial y el sistema financiero paraguayo.",
unidades:[
{t:"Intermediación financiera", temas:["Funciones del sistema financiero","Por qué existen los bancos: costos de transacción e información","Transformación de plazos, montos y riesgos","Bancos, financieras, cooperativas y mercado de valores"],
x:"Los bancos existen porque reducen costos de información y de transacción: evalúan y monitorean prestatarios mejor que cada ahorrista por separado. Transforman depósitos de corto plazo en préstamos de largo plazo, lo que los expone al riesgo de liquidez y a las corridas (modelo de Diamond-Dybvig).",
k:["Intermediación","Transformación de plazos","Diamond-Dybvig"]},
{t:"El banco como empresa", temas:["Balance bancario: activos, pasivos, patrimonio","Estado de resultados: margen financiero, comisiones, previsiones","Indicadores: ROA, ROE, morosidad, liquidez, eficiencia","Gestión de activos y pasivos (ALM)"],
x:"El margen financiero es la diferencia entre intereses cobrados y pagados. La morosidad mide la cartera vencida sobre la total; la cobertura, las previsiones sobre la cartera vencida. El ROE puede descomponerse como ROA × apalancamiento: más deuda eleva el ROE pero también el riesgo.",
k:["Margen financiero","Morosidad","ROE","Previsiones"]},
{t:"Creación de dinero y crédito", temas:["Multiplicador monetario","Encaje legal","Canal del crédito de la política monetaria","Ciclo crediticio y prociclicidad"],
x:"Los bancos crean dinero al prestar: cada préstamo genera un depósito. El BCP regula el encaje legal, con tasas distintas para moneda nacional y extranjera, lo que también sirve como herramienta macroprudencial frente a la dolarización.",
k:["Encaje legal","Creación de dinero","Canal del crédito"]},
{t:"Riesgo de crédito", temas:["Análisis de crédito: las 5 C","Scoring y calificación de clientes","Pérdida esperada: PD, LGD, EAD","Garantías","Clasificación de cartera y previsiones según normativa del BCP"],
x:"La pérdida esperada es PE = PD × LGD × EAD: probabilidad de default por pérdida dado el default por exposición. Se cubre con previsiones; la pérdida inesperada se cubre con capital. Las 5 C del crédito son carácter, capacidad, capital, colateral y condiciones.",
k:["PD","LGD","EAD","5 C"]},
{t:"Otros riesgos", temas:["Riesgo de liquidez","Riesgo de tasa de interés: brecha y duración","Riesgo cambiario por dolarización","Riesgo operacional y de lavado de activos (SEPRELAD)"],
x:"La brecha de repricing compara activos y pasivos sensibles a tasa en cada tramo de plazo. Con dolarización, aunque el banco calce monedas, si presta en dólares a quien gana en guaraníes el riesgo cambiario se convierte en riesgo de crédito.",
k:["Liquidez","Brecha","Riesgo cambiario","Lavado de activos"]},
{t:"Regulación y supervisión", temas:["Por qué se regula a los bancos","Acuerdos de Basilea I, II y III","Capital mínimo, solvencia y colchones","Ley 861/96 General de Bancos","Superintendencia de Bancos del BCP","Fondo de Garantía de Depósitos (Ley 2334/03)"],
x:"La regulación prudencial busca evitar crisis sistémicas. Basilea exige capital en proporción a los activos ponderados por riesgo. En Paraguay la Superintendencia de Bancos (parte del BCP) supervisa bancos y financieras. El Fondo de Garantía de Depósitos protege a los ahorristas hasta un tope equivalente a 75 salarios mínimos por depositante y entidad, lo que reduce el riesgo de corridas pero puede generar riesgo moral.",
k:["Basilea","Solvencia","FGD","Superintendencia"]},
{t:"Crisis bancarias", temas:["Corridas y contagio","Crisis paraguayas de 1995-1998 y 2002","Prestamista de última instancia","Resolución bancaria"],
x:"La crisis de 1995 reveló debilidades de supervisión y prácticas irregulares; costó al Estado varios puntos del PIB. Llevó a la nueva Ley Orgánica del BCP (489/95) y la Ley de Bancos (861/96). La crisis de 2002 reforzó la creación del FGD y de un régimen de resolución.",
k:["Corrida","Contagio","Prestamista de última instancia"]}
],
formulas:[
{n:"Pérdida esperada",f:"PE = PD × LGD × EAD",d:""},
{n:"ROE",f:"ROE = Utilidad neta / Patrimonio = ROA × (Activos / Patrimonio)",d:""},
{n:"Índice de morosidad",f:"Morosidad = Cartera vencida / Cartera total",d:""},
{n:"Ratio de solvencia",f:"Capital regulatorio / Activos ponderados por riesgo",d:"Basilea: mínimo 8% (más colchones en III)."},
{n:"Spread bancario",f:"Spread = Tasa activa − Tasa pasiva",d:""},
{n:"Multiplicador monetario",f:"m = (1 + e) / (e + r)",d:""}
],
preguntas:[
{q:"Si PD = 5%, LGD = 40% y EAD = 100 millones, la pérdida esperada es:",o:["5 millones","2 millones","40 millones","20 millones"],a:1,e:"0,05 × 0,4 × 100 = 2."},
{q:"La pérdida esperada se cubre con:",o:["Capital","Previsiones","Depósitos","Encaje"],a:1,e:"La inesperada se cubre con capital."},
{q:"¿Quién supervisa a los bancos en Paraguay?",o:["INCOOP","Superintendencia de Bancos del BCP","Ministerio de Industria","CNV"],a:1,e:""},
{q:"El Fondo de Garantía de Depósitos fue creado por la ley:",o:["861/96","2334/03","489/95","6380/19"],a:1,e:""},
{q:"Prestar en dólares a clientes con ingresos en guaraníes convierte el riesgo cambiario en:",o:["Riesgo operativo","Riesgo de crédito","Riesgo de tasa","Ningún riesgo"],a:1,e:""},
{q:"Un aumento del apalancamiento, con ROA constante:",o:["Baja el ROE","Sube el ROE","No afecta","Baja la solvencia y el ROE"],a:1,e:"Pero aumenta el riesgo."}
],
flash:[["Encaje legal","Porcentaje de depósitos que los bancos deben mantener en el BCP."],["Basilea III","Marco que exige más capital de calidad, colchones y ratios de liquidez (LCR, NSFR)."],["LGD","Pérdida dado incumplimiento: lo que no se recupera."],["Corrida bancaria","Retiro masivo de depósitos por pérdida de confianza."],["SEPRELAD","Unidad de inteligencia financiera contra el lavado de activos en Paraguay."]],
biblio:["Freixas, X. y Rochet, J. C. Economía Bancaria. Antoni Bosch.","Mishkin, F. Moneda, Banca y Mercados Financieros. Pearson.","BCP. Informe de Estabilidad Financiera y Boletín de Indicadores Financieros (bcp.gov.py).","Ley 861/96 General de Bancos, Financieras y otras Entidades de Crédito.","Comité de Basilea: documentos de Basilea III (bis.org)."]
});

M.push({
id:"politica-economica-1", nombre:"Política Económica I", sem:7,
resumen:"Fundamentos de la política económica: objetivos, instrumentos, y diseño de las políticas fiscal y monetaria en el corto plazo.",
unidades:[
{t:"Marco de la política económica", temas:["Objetivos: crecimiento, estabilidad de precios, empleo, equilibrio externo, distribución","Instrumentos y metas intermedias","Modelo de Tinbergen: un instrumento por objetivo","Principio de asignación de Mundell"],
x:"Tinbergen mostró que para alcanzar n objetivos independientes se necesitan al menos n instrumentos. Mundell agregó que cada instrumento debe asignarse al objetivo sobre el que tiene mayor efecto relativo: por ejemplo, la política monetaria a la inflación y la fiscal a la sostenibilidad de la deuda.",
k:["Tinbergen","Asignación de Mundell","Objetivos e instrumentos"]},
{t:"Fallas de gobierno y economía política", temas:["Elección pública","Ciclo político-económico","Rezagos de la política: interno y externo","Grupos de presión"],
x:"La política económica no la hace un planificador benevolente: políticos y burócratas responden a incentivos. El ciclo político-económico predice expansiones antes de elecciones. Los rezagos (en reconocer el problema, decidir y que la medida haga efecto) pueden hacer que una política bien intencionada sea procíclica.",
k:["Elección pública","Ciclo político","Rezagos"]},
{t:"Política fiscal", temas:["Presupuesto público y clasificaciones del gasto","Estabilizadores automáticos","Resultado fiscal estructural","Multiplicadores fiscales en la práctica","Reglas fiscales"],
x:"Los estabilizadores automáticos, como la recaudación que cae en recesión, suavizan el ciclo sin decisiones nuevas. El balance estructural corrige el resultado fiscal por el ciclo y por precios de commodities. Las reglas fiscales, como la ley paraguaya de 2013 que topa el déficit en 1,5% del PIB, buscan dar credibilidad y evitar sesgo deficitario.",
k:["Estabilizadores","Balance estructural","Regla fiscal"]},
{t:"Política monetaria", temas:["Objetivos e independencia del banco central","Instrumentos: tasa de política, operaciones de mercado abierto, encaje","Metas de inflación vs. metas de agregados","Mecanismos de transmisión y rezagos"],
x:"Un banco central con metas de inflación ajusta su tasa de política mirando la inflación proyectada a 18-24 meses, por los rezagos de transmisión. El BCP opera con Letras de Regulación Monetaria y facilidades de liquidez para que las tasas de corto plazo sigan la TPM.",
k:["Operaciones de mercado abierto","LRM","Rezago de transmisión"]},
{t:"Política cambiaria y externa", temas:["Regímenes cambiarios","Intervención esterilizada","Acumulación de reservas","Política comercial como herramienta macroeconómica"],
x:"Cuando el banco central compra dólares emite guaraníes; para que no aumente la oferta monetaria, esteriliza vendiendo títulos. Las reservas internacionales funcionan como seguro ante shocks externos.",
k:["Esterilización","Reservas","Régimen cambiario"]},
{t:"Coordinación de políticas", temas:["Dominancia fiscal vs. monetaria","Policy mix","Políticas ante shocks de demanda y de oferta","Aplicación: respuesta a la pandemia en Paraguay"],
x:"Si la deuda pública crece sin control, el banco central puede verse forzado a financiar al gobierno (dominancia fiscal), perdiendo el control de la inflación. Ante un shock de demanda conviene estimular; ante uno de oferta hay un dilema entre estabilizar precios o producto.",
k:["Dominancia fiscal","Policy mix","Shock de oferta"]}
],
formulas:[
{n:"Regla de Taylor",f:"i = r* + π + 0,5(π − π*) + 0,5·brecha",d:""},
{n:"Resultado fiscal",f:"Resultado = Ingresos − Gastos ;  Primario = Resultado + Intereses",d:""},
{n:"Balance estructural",f:"BE = B − ε·(Y − Y*)/Y*",d:"Simplificado; ε sensibilidad del balance al ciclo."},
{n:"Función de pérdida del banco central",f:"L = (π − π*)² + λ(y − y*)²",d:""}
],
preguntas:[
{q:"Según Tinbergen, para 3 objetivos independientes se necesitan:",o:["1 instrumento","Al menos 3 instrumentos","2 instrumentos","Ningún instrumento"],a:1,e:""},
{q:"Un ejemplo de estabilizador automático es:",o:["Un plan de obras decidido por el Congreso","La recaudación del IVA que cae en recesión","La suba de la TPM","Un decreto de emergencia"],a:1,e:""},
{q:"La intervención esterilizada busca:",o:["Aumentar la base monetaria","Comprar dólares sin alterar la base monetaria","Fijar el tipo de cambio","Bajar la tasa"],a:1,e:""},
{q:"La dominancia fiscal implica que:",o:["La política fiscal es muy eficaz","El banco central pierde control de la inflación por la deuda","No hay déficit","Las tasas son cero"],a:1,e:""},
{q:"Ante un shock de oferta negativo el banco central enfrenta:",o:["Ningún dilema","Un dilema entre estabilizar inflación y producto","Solo deflación","Solo desempleo"],a:1,e:""}
],
flash:[["Rezago interno","Tiempo entre que ocurre un shock y se decide la política."],["Rezago externo","Tiempo entre la medida y su efecto en la economía."],["Balance primario","Resultado fiscal sin contar intereses de la deuda."],["Ciclo político-económico","Expansiones fiscales y monetarias antes de elecciones."],["Esterilización","Operación que neutraliza el efecto monetario de la intervención cambiaria."]],
biblio:["Cuadrado Roura, J. R. (dir.). Política Económica: elaboración, objetivos e instrumentos. McGraw-Hill.","Fernández Díaz, A. et al. Política Económica. McGraw-Hill.","Blanchard, O. Macroeconomía (capítulos de política). Pearson.","BCP y MEF: informes de política monetaria y de finanzas públicas."]
});

M.push({
id:"politica-economica-2", nombre:"Política Económica II", sem:8,
resumen:"Políticas de mediano y largo plazo: estructurales, sectoriales, de desarrollo, sociales y ambientales, y la evaluación de políticas públicas.",
unidades:[
{t:"Políticas estructurales y de oferta", temas:["Productividad y reformas estructurales","Políticas de competencia y regulación","Privatización y empresas públicas","Reformas de mercados de trabajo y de productos"],
x:"Las políticas de oferta buscan elevar el producto potencial mejorando la productividad: competencia, infraestructura, capital humano e instituciones. Sus efectos son lentos pero duraderos, a diferencia de las políticas de demanda.",
k:["Producto potencial","Productividad","Competencia"]},
{t:"Política industrial y sectorial", temas:["Fallas de mercado que justifican la política industrial","Zonas francas y regímenes especiales (maquila)","Política agrícola","Política energética: uso de la energía de Itaipú"],
x:"La política industrial moderna se justifica cuando hay externalidades de aprendizaje o fallas de coordinación, pero corre el riesgo de captura por intereses particulares. En Paraguay el régimen de maquila y la Ley 60/90 de inversiones son ejemplos de incentivos sectoriales.",
k:["Política industrial","Ley 60/90","Maquila"]},
{t:"Política tributaria y reforma fiscal", temas:["Principios: eficiencia, equidad, simplicidad","Impuestos directos vs. indirectos","Progresividad","Gasto tributario"],
x:"Un buen sistema tributario recauda lo necesario con la menor distorsión posible y de forma equitativa. El IVA es eficiente y fácil de recaudar, pero regresivo respecto al ingreso. El gasto tributario son exenciones que equivalen a gasto público sin pasar por el presupuesto.",
k:["Progresividad","Gasto tributario","Equidad"]},
{t:"Política social y distributiva", temas:["Pobreza y desigualdad: medición (Gini)","Transferencias condicionadas: Tekoporã","Pensión alimentaria para adultos mayores","Seguridad social: IPS y sistema previsional","Hambre Cero en escuelas"],
x:"Las transferencias condicionadas (como Tekoporã) combinan alivio de la pobreza con incentivos a la educación y salud de los hijos. El desafío previsional paraguayo es la baja cobertura: la mayoría de los trabajadores informales no aporta.",
k:["Gini","Transferencias condicionadas","Tekoporã","Cobertura previsional"]},
{t:"Política ambiental", temas:["Externalidades ambientales","Instrumentos: impuestos, permisos transables, regulación","Deforestación en el Chaco","Pagos por servicios ambientales"],
x:"Los instrumentos de mercado (impuestos, permisos transables) logran la reducción de contaminación al menor costo, porque reducen más quienes pueden hacerlo más barato. En Paraguay la deforestación del Chaco es un tema central de política ambiental y comercial (exigencias de la UE).",
k:["Permisos transables","Deforestación","Servicios ambientales"]},
{t:"Evaluación de políticas públicas", temas:["Análisis costo-beneficio","Evaluación de impacto: contrafactual","Experimentos aleatorios","Diferencias en diferencias","Presupuesto por resultados"],
x:"Para saber si una política funcionó hay que compararla con lo que habría pasado sin ella (contrafactual). Las evaluaciones aleatorias son el estándar de oro; diferencias en diferencias compara la evolución de un grupo tratado con la de un grupo control.",
k:["Contrafactual","Dif-en-dif","Costo-beneficio"]}
],
formulas:[
{n:"Coeficiente de Gini",f:"G = A / (A + B)",d:"A: área entre la diagonal y la curva de Lorenz."},
{n:"Diferencias en diferencias",f:"DD = (Ȳtrat,después − Ȳtrat,antes) − (Ȳcontrol,después − Ȳcontrol,antes)",d:""},
{n:"Valor actual neto social",f:"VANS = Σ (Bₜ − Cₜ)/(1 + r)ᵗ",d:"Con precios sociales."}
],
preguntas:[
{q:"Un Gini de 0 indica:",o:["Desigualdad máxima","Igualdad perfecta","Pobreza cero","Nada"],a:1,e:""},
{q:"El IVA tiende a ser:",o:["Progresivo","Regresivo respecto al ingreso","Neutral siempre","Un impuesto directo"],a:1,e:""},
{q:"El método de diferencias en diferencias necesita el supuesto de:",o:["Tendencias paralelas","Aleatorización perfecta","Normalidad","Ausencia de grupo control"],a:0,e:""},
{q:"Los permisos transables de emisión logran reducir contaminación:",o:["Al mayor costo","Al menor costo total","Sin costo","Solo en monopolios"],a:1,e:""},
{q:"Tekoporã es un programa de:",o:["Crédito agrícola","Transferencias monetarias condicionadas","Pensiones contributivas","Vivienda"],a:1,e:""}
],
flash:[["Contrafactual","Lo que habría ocurrido sin la política."],["Gasto tributario","Recaudación que se deja de percibir por exenciones."],["Ley 60/90","Régimen de incentivos fiscales a la inversión en Paraguay."],["Curva de Lorenz","Muestra el porcentaje acumulado de ingreso por porcentaje acumulado de población."],["Captura regulatoria","El regulador termina sirviendo a los regulados."]],
biblio:["Cuadrado Roura, J. R. (dir.). Política Económica. McGraw-Hill.","Stiglitz, J. La economía del sector público. Antoni Bosch.","Gertler, P. et al. La evaluación de impacto en la práctica. Banco Mundial (gratis en línea).","STP y MEF Paraguay: Plan Nacional de Desarrollo y documentos de presupuesto."]
});

M.push({
id:"economia-laboral", nombre:"Economía Laboral", sem:9, py:true,
resumen:"Oferta y demanda de trabajo, capital humano, determinación de salarios, desempleo, instituciones laborales y el mercado de trabajo paraguayo.",
unidades:[
{t:"Oferta de trabajo", temas:["Modelo ocio-consumo","Efecto sustitución e ingreso del salario","Curva de oferta que se vuelve hacia atrás","Participación laboral femenina","Oferta de trabajo del hogar"],
x:"Un salario más alto encarece el ocio (efecto sustitución: trabajar más) pero también hace más rico al trabajador (efecto ingreso: trabajar menos si el ocio es normal). Con salarios altos puede dominar el efecto ingreso y la oferta se vuelve hacia atrás. La tasa de participación en Paraguay fue de 72,7% en el segundo trimestre de 2026.",
k:["Ocio-consumo","Salario de reserva","Tasa de participación"]},
{t:"Demanda de trabajo", temas:["Demanda de corto y largo plazo","Elasticidad de la demanda de trabajo (reglas de Marshall-Hicks)","Costos laborales no salariales","Ajuste del empleo"],
x:"La demanda de trabajo es más elástica cuando es fácil sustituir trabajo por capital, cuando la demanda del producto es elástica y cuando el trabajo pesa mucho en los costos. En Paraguay los aportes al IPS (9% el trabajador, 16,5% el empleador) son el principal costo no salarial.",
k:["Marshall-Hicks","Costo laboral","Demanda derivada"]},
{t:"Equilibrio y salarios", temas:["Equilibrio competitivo","Monopsonio","Salario mínimo: efectos teóricos y evidencia","Diferencias salariales compensatorias"],
x:"En competencia un salario mínimo por encima del equilibrio reduce el empleo; en monopsonio puede aumentarlo. La evidencia empírica (Card y Krueger) muestra efectos moderados. En Paraguay el salario mínimo se ajusta anualmente según la inflación; desde julio de 2026 es G. 3.044.000.",
k:["Salario mínimo","Monopsonio","Diferencias compensatorias"]},
{t:"Capital humano", temas:["Teoría de Becker","Retornos a la educación: ecuación de Mincer","Señalización (Spence)","Capacitación general y específica"],
x:"La educación es una inversión: se sacrifica ingreso hoy para ganar más mañana. En la ecuación de Mincer, ln(w) = β₀ + β₁·educ + β₂·exp − β₃·exp², β₁ es el retorno porcentual de un año más de educación. La teoría de señalización sostiene que parte del premio salarial refleja que el título revela productividad, no que la crea.",
k:["Mincer","Becker","Señalización"]},
{t:"Desempleo", temas:["Medición: EPHC del INE","Desempleo friccional, estructural y cíclico","Modelos de búsqueda","Salarios de eficiencia","Subocupación e informalidad"],
x:"En países como Paraguay el desempleo abierto es bajo (4,1% en el segundo trimestre de 2026), pero no refleja bien la calidad del empleo: la subocupación (4,8%) y sobre todo la informalidad (más de 1,7 millones de ocupados informales) son los problemas principales. La teoría de salarios de eficiencia explica por qué las empresas pagan por encima del equilibrio para motivar y retener.",
k:["Subocupación","Informalidad","Salario de eficiencia"]},
{t:"Instituciones laborales", temas:["Código del Trabajo (Ley 213/93)","Sindicatos y negociación colectiva","Seguridad social: IPS","Discriminación: Becker y estadística","Brecha salarial de género"],
x:"Los sindicatos pueden elevar salarios de sus afiliados (efecto monopolio) y también dar voz a los trabajadores (efecto voz). La discriminación estadística ocurre cuando los empleadores usan características de grupo como señal de productividad individual.",
k:["Sindicatos","Discriminación","Brecha de género","Código del Trabajo"]}
],
formulas:[
{n:"Ecuación de Mincer",f:"ln(w) = β₀ + β₁·educ + β₂·exp − β₃·exp² + u",d:""},
{n:"Tasa de desempleo",f:"u = Desocupados / PEA × 100",d:""},
{n:"Tasa de participación",f:"PEA / Población en edad de trabajar × 100",d:""},
{n:"Demanda de trabajo",f:"w = P · PMgL",d:""},
{n:"Valor presente de la educación",f:"VP = Σ (wₜ,educ − wₜ,sin educ)/(1 + r)ᵗ − costos",d:""}
],
preguntas:[
{q:"Si al subir el salario una persona trabaja menos, domina el:",o:["Efecto sustitución","Efecto ingreso","Efecto precio","Efecto escala"],a:1,e:""},
{q:"En la ecuación de Mincer, β₁ = 0,09 significa que:",o:["Un año más de educación sube el salario 9%","El salario es 0,09","La experiencia baja el salario","No hay retorno"],a:0,e:""},
{q:"Un salario mínimo puede aumentar el empleo si el mercado es:",o:["Competitivo","Monopsónico","Informal","Perfectamente elástico"],a:1,e:""},
{q:"¿Qué organismo publica la EPHC?",o:["BCP","INE","IPS","MTESS"],a:1,e:""},
{q:"El desempleo en Paraguay en el 2º trimestre de 2026 fue de:",o:["4,1%","7,5%","10%","1,5%"],a:0,e:""},
{q:"La teoría de señalización sostiene que la educación:",o:["Solo crea productividad","Revela productividad preexistente","No tiene retorno","Es un bien público"],a:1,e:""}
],
flash:[["Salario de reserva","Salario mínimo por el que alguien acepta trabajar."],["PEA","Población económicamente activa: ocupados más desocupados."],["Capital humano específico","Habilidades útiles solo en una empresa."],["Salario de eficiencia","Salario por encima del equilibrio para elevar productividad."],["Subocupación por insuficiencia de tiempo","Trabaja menos de 30 horas y quiere trabajar más."]],
biblio:["Borjas, G. Economía Laboral. McGraw-Hill.","McConnell, Brue y Macpherson. Economía Laboral. McGraw-Hill.","Ehrenberg, R. y Smith, R. Modern Labor Economics. Routledge.","INE Paraguay: boletines trimestrales de empleo (EPHC).","OIT: Panorama Laboral de América Latina y el Caribe."]
});
