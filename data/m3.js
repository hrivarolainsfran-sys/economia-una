window.M = window.M || [];
M.push({
id:"mate-eco-2", nombre:"Matemática para Economistas II", sem:4,
resumen:"Optimización con restricciones, programación lineal, integrales y dinámica (ecuaciones en diferencias y diferenciales) aplicadas a la economía.",
unidades:[
{t:"Optimización con restricciones de igualdad", temas:["Método de Lagrange","Interpretación del multiplicador","Hessiano orlado","Aplicaciones: consumidor y minimización de costos"],
x:"Para maximizar f(x,y) sujeto a g(x,y) = c se forma L = f + λ(c − g) y se igualan a cero sus derivadas. El multiplicador λ mide cuánto mejora el óptimo si la restricción se relaja en una unidad; en el problema del consumidor es la utilidad marginal del ingreso.",
k:["Lagrangiano","Multiplicador λ","Hessiano orlado"]},
{t:"Funciones homogéneas y teorema de la envolvente", temas:["Homogeneidad y rendimientos a escala","Funciones homotéticas","Teorema de la envolvente","Identidad de Roy y lema de Shephard"],
x:"El teorema de la envolvente dice que, para ver cómo cambia el valor óptimo ante un parámetro, basta derivar el lagrangiano respecto de ese parámetro, sin recalcular el óptimo. Así se obtienen la identidad de Roy y el lema de Shephard.",
k:["Envolvente","Roy","Shephard"]},
{t:"Desigualdades y programación lineal", temas:["Condiciones de Kuhn-Tucker","Programación lineal: método gráfico","Método símplex","Dualidad y precios sombra"],
x:"Kuhn-Tucker generaliza Lagrange a restricciones de desigualdad: si una restricción no se cumple con igualdad, su multiplicador es cero (holgura complementaria). En programación lineal, las variables del problema dual son precios sombra de los recursos.",
k:["Kuhn-Tucker","Símplex","Precio sombra"]},
{t:"Integración", temas:["Integral indefinida y definida","Excedente del consumidor y del productor","Valor presente de un flujo continuo","Integración por partes y sustitución"],
x:"El excedente del consumidor es la integral entre la curva de demanda y el precio de mercado, desde 0 hasta Q*. El valor presente de un flujo continuo R(t) descontado a tasa r es ∫R(t)e^(−rt)dt.",
k:["Integral definida","Excedente","Valor presente continuo"]},
{t:"Dinámica económica", temas:["Ecuaciones en diferencias de primer orden","Modelo de la telaraña","Ecuaciones diferenciales de primer orden","Estabilidad del equilibrio","Ajuste de precios de Walras"],
x:"En la telaraña, los productores deciden hoy según el precio de ayer: Qs(t) = f(P(t−1)). El equilibrio es estable si la oferta es menos pendiente (en valor absoluto) que la demanda; si no, las oscilaciones se amplifican. Es un buen modelo para pensar ciclos en productos agrícolas.",
k:["Ecuación en diferencias","Telaraña","Estabilidad"]}
],
formulas:[
{n:"Lagrangiano",f:"L = f(x,y) + λ[c − g(x,y)]",d:""},
{n:"Envolvente",f:"dV/dα = ∂L/∂α evaluado en el óptimo",d:""},
{n:"Excedente del consumidor",f:"EC = ∫₀^Q* D(Q)dQ − P*Q*",d:""},
{n:"Valor presente continuo",f:"VP = ∫₀^T R(t)·e^(−rt) dt",d:""},
{n:"Telaraña",f:"Pₜ = (a + c)/(b + d) + [P₀ − P*]·(−d/b)ᵗ",d:"Estable si |d/b| < 1."}
],
preguntas:[
{q:"En el problema del consumidor, λ representa:",o:["El precio de x","La utilidad marginal del ingreso","La TMS","El ingreso"],a:1,e:""},
{q:"Si en Kuhn-Tucker una restricción tiene holgura, su multiplicador es:",o:["Positivo","Cero","Negativo","Infinito"],a:1,e:"Holgura complementaria."},
{q:"En programación lineal, las variables duales se interpretan como:",o:["Cantidades","Precios sombra","Costos fijos","Elasticidades"],a:1,e:""},
{q:"La telaraña es estable cuando:",o:["La oferta es más pendiente que la demanda","|d/b| < 1","Siempre","Nunca"],a:1,e:""}
],
flash:[["Holgura complementaria","λᵢ·gᵢ = 0: o la restricción se cumple con igualdad o su multiplicador es cero."],["Lema de Shephard","∂C/∂wᵢ = demanda condicionada del factor i."],["Identidad de Roy","x = −(∂V/∂p)/(∂V/∂I)."],["Precio sombra","Valor marginal de una unidad extra de un recurso."]],
biblio:["Chiang, A. y Wainwright, K. Métodos fundamentales de economía matemática. McGraw-Hill.","Sydsæter, K., Hammond, P. et al. Matemáticas para el análisis económico. Pearson.","Hoy, M. et al. Mathematics for Economics. MIT Press."]
});

M.push({
id:"econometria-1", nombre:"Econometría I", sem:5,
resumen:"El modelo de regresión lineal: estimación por MCO, inferencia, especificación y violación de supuestos, con aplicaciones a datos económicos.",
unidades:[
{t:"Naturaleza de la econometría", temas:["Datos de corte transversal, series de tiempo y panel","Causalidad y ceteris paribus","El modelo de regresión simple","Supuestos de Gauss-Markov"],
x:"La econometría combina teoría económica, matemática y estadística para medir relaciones y probar hipótesis. El gran desafío es la causalidad: queremos el efecto de X sobre Y manteniendo todo lo demás constante. El supuesto clave es que el error no esté correlacionado con los regresores (exogeneidad).",
k:["Corte transversal","Serie de tiempo","Panel","Exogeneidad"]},
{t:"Regresión múltiple: estimación", temas:["MCO en forma matricial","Interpretación parcial de coeficientes","Teorema de Gauss-Markov (MELI)","Sesgo por omisión de variables","R² y R² ajustado"],
x:"Cada coeficiente mide el efecto de su variable manteniendo constantes las demás. Si se omite una variable relevante que está correlacionada con un regresor incluido, el estimador es sesgado. Bajo los supuestos de Gauss-Markov, MCO es el mejor estimador lineal insesgado (MELI). El R² nunca baja al agregar variables; por eso se usa el R² ajustado.",
k:["MELI","Sesgo por omisión","R² ajustado"]},
{t:"Inferencia", temas:["Distribución de los estimadores","Prueba t individual","Prueba F conjunta","Intervalos de confianza","Restricciones lineales"],
x:"Para probar si una variable es significativa: t = b̂ / ee(b̂). Con muestras grandes, |t| > 1,96 rechaza H0: β = 0 al 5%. La prueba F evalúa si un grupo de coeficientes es conjuntamente cero, comparando el modelo restringido con el no restringido.",
k:["Prueba t","Prueba F","Significancia"]},
{t:"Formas funcionales y variables cualitativas", temas:["Modelos log-log, log-lin y lin-log","Términos cuadráticos e interacciones","Variables dummy","Trampa de las variables dummy","Prueba de Chow"],
x:"En log-log el coeficiente es una elasticidad; en log-lin, 100·β es el cambio porcentual de Y por una unidad de X (semielasticidad). Una dummy capta diferencias de nivel entre grupos (por ejemplo, Asunción vs. interior); se incluyen k − 1 dummies para k categorías para evitar colinealidad perfecta.",
k:["Elasticidad","Dummy","Interacción"]},
{t:"Violación de supuestos", temas:["Multicolinealidad: síntomas y FIV","Heterocedasticidad: pruebas de White y Breusch-Pagan","Errores robustos","Autocorrelación: Durbin-Watson y Breusch-Godfrey","Mínimos cuadrados generalizados"],
x:"La heterocedasticidad no sesga MCO pero invalida los errores estándar usuales: se corrige con errores robustos de White. La autocorrelación, común en series de tiempo, tiene el mismo efecto; el Durbin-Watson cercano a 2 sugiere ausencia de autocorrelación de primer orden. La multicolinealidad alta infla varianzas pero no sesga.",
k:["Heterocedasticidad","Autocorrelación","FIV","Errores robustos"]},
{t:"Especificación y endogeneidad", temas:["Error de medición","Prueba RESET de Ramsey","Endogeneidad y simultaneidad","Introducción a variables instrumentales"],
x:"Si un regresor está correlacionado con el error (por omisión, error de medición o simultaneidad), MCO es sesgado e inconsistente. La solución clásica son las variables instrumentales: un instrumento debe estar correlacionado con el regresor endógeno y no con el error. Este tema se profundiza en Econometría II.",
k:["Endogeneidad","Instrumento","RESET"]}
],
formulas:[
{n:"MCO matricial",f:"β̂ = (X'X)⁻¹ X'y",d:""},
{n:"Varianza de β̂",f:"Var(β̂) = σ²(X'X)⁻¹",d:"Bajo homocedasticidad."},
{n:"R²",f:"R² = SCE/SCT = 1 − SCR/SCT",d:""},
{n:"R² ajustado",f:"R̄² = 1 − (1 − R²)(n − 1)/(n − k − 1)",d:""},
{n:"Estadístico F",f:"F = [(SCRr − SCRnr)/q] / [SCRnr/(n − k − 1)]",d:""},
{n:"Factor de inflación de varianza",f:"FIVⱼ = 1 / (1 − Rⱼ²)",d:"Mayor a 10 indica colinealidad grave."},
{n:"Durbin-Watson",f:"DW ≈ 2(1 − ρ̂)",d:""}
],
preguntas:[
{q:"Bajo heterocedasticidad, los estimadores MCO son:",o:["Sesgados","Insesgados pero con errores estándar incorrectos","Inconsistentes","Imposibles de calcular"],a:1,e:""},
{q:"En ln(salario) = β₀ + 0,08·educ, un año más de educación:",o:["Sube el salario 0,08 guaraníes","Sube el salario aproximadamente 8%","Sube el salario 80%","No tiene efecto"],a:1,e:"Modelo log-lin."},
{q:"Con 4 regiones, cuántas dummies se incluyen junto con intercepto:",o:["4","3","2","5"],a:1,e:"k − 1 para evitar la trampa."},
{q:"Omitir una variable relevante correlacionada con un regresor:",o:["No causa problemas","Sesga los coeficientes","Solo baja el R²","Genera heterocedasticidad"],a:1,e:""},
{q:"Un DW cercano a 0 sugiere:",o:["No autocorrelación","Autocorrelación positiva","Autocorrelación negativa","Multicolinealidad"],a:1,e:""},
{q:"El R² ajustado puede bajar al agregar una variable porque:",o:["Penaliza los grados de libertad","Es siempre menor a cero","Ignora la SCR","Mide causalidad"],a:0,e:""},
{q:"Un buen instrumento debe:",o:["Estar correlacionado con el error","Estar correlacionado con el regresor endógeno y no con el error","Ser una dummy","Tener R² alto"],a:1,e:""}
],
flash:[["MELI","Mejor estimador lineal insesgado (teorema de Gauss-Markov)."],["Multicolinealidad perfecta","Un regresor es combinación lineal exacta de otros."],["Errores robustos de White","Errores estándar válidos con heterocedasticidad."],["Semielasticidad","Cambio porcentual en Y por una unidad de X."],["Prueba de Chow","Evalúa cambio estructural entre dos submuestras."]],
biblio:["Wooldridge, J. Introducción a la Econometría: un enfoque moderno. Cengage.","Gujarati, D. y Porter, D. Econometría. McGraw-Hill.","Stock, J. y Watson, M. Introducción a la Econometría. Pearson.","Software sugerido: R, Stata o Gretl (gratuito)."]
});

M.push({
id:"economia-paraguay", nombre:"Economía del Paraguay", sem:5, py:true,
resumen:"Historia económica, estructura productiva, sector externo, energía, finanzas públicas, sistema financiero y desafíos del desarrollo paraguayo, con datos recientes.",
unidades:[
{t:"Historia económica del Paraguay", temas:["Modelo autárquico del siglo XIX (Francia y los López)","Guerra de la Triple Alianza (1864-1870) y sus efectos","Venta de tierras públicas y economía extractiva (yerba, tanino, madera)","Guerra del Chaco (1932-1935)","Estabilización de los años 50 y creación del BCP (1952)","Boom de Itaipú y expansión de la frontera agrícola (1970s)","Transición democrática desde 1989 y crisis bancarias de 1995-1998 y 2002"],
x:"La guerra de 1864-1870 destruyó gran parte de la población y la base productiva. Tras ella, la venta masiva de tierras públicas configuró una estructura de tenencia muy concentrada que persiste. La construcción de Itaipú en los años 70 generó un período de crecimiento muy alto. Las crisis bancarias de los 90 y la de 2002 llevaron a reformas de supervisión y a la Ley 489/95 Orgánica del BCP.",
k:["Triple Alianza","Itaipú","Crisis bancaria 1995","Ley 489/95"]},
{t:"Estructura productiva", temas:["Peso del sector primario: soja, maíz, trigo, arroz, ganadería","Agroindustria y cadena de la carne","Industria maquiladora (Ley 1064/97)","Servicios y comercio de frontera","Informalidad"],
x:"Paraguay es uno de los mayores exportadores mundiales de soja y de carne bovina, lo que hace su ciclo muy dependiente del clima y de los precios internacionales: las sequías de 2012 y 2022 generaron caídas fuertes de la producción agrícola. La maquila ganó peso en exportaciones a Brasil. Según el BCP, en 2025 el PIB creció 7,1% (el mayor en más de una década), con aportes de agricultura (+13,3%), manufactura (+6,2%), electricidad y agua (+10,1%) y servicios (+6,7%).",
k:["Soja","Carne","Maquila","Clima"]},
{t:"Energía: Itaipú y Yacyretá", temas:["Tratado de Itaipú (1973) con Brasil","Yacyretá con Argentina","Compensación por cesión de energía","Revisión del Anexo C (2023)","Matriz energética: hidroelectricidad vs. biomasa y combustibles"],
x:"Paraguay produce mucha más electricidad de la que consume y cede el excedente a sus socios. Aunque la generación es casi 100% hidroeléctrica, la matriz energética total depende mucho de biomasa (leña, carbón) y de derivados del petróleo importados. El Tratado de Itaipú preveía la revisión de su Anexo C (bases financieras y tarifa) a los 50 años, en 2023: es un tema central para las finanzas y la política industrial.",
k:["Itaipú","Yacyretá","Anexo C","Cesión de energía"]},
{t:"Sector externo", temas:["Exportaciones: soja y derivados, carne, energía, maquila","Reexportación y comercio de triangulación","Mercosur (Tratado de Asunción, 1991)","Hidrovía Paraguay-Paraná y mediterraneidad","Tipo de cambio y reservas internacionales"],
x:"Paraguay es un país sin litoral marítimo; la hidrovía Paraguay-Paraná es clave para sacar granos y cuenta con una de las mayores flotas de barcazas del mundo. El guaraní flota de forma administrada: el BCP interviene para moderar volatilidad. En 2025 la inversión creció 17,6% y las importaciones (8%) superaron a las exportaciones (5,7%), dejando un déficit de cuenta corriente.",
k:["Mercosur","Hidrovía","Reexportación","Guaraní"]},
{t:"Política monetaria y sistema financiero", temas:["El BCP y su Ley Orgánica","Metas de inflación desde 2011 (meta actual 3,5%)","Tasa de política monetaria","Dolarización de depósitos y créditos","Bancos, financieras y cooperativas (INCOOP)"],
x:"El régimen de metas de inflación consolidó una inflación baja y estable. En noviembre de 2026 el BCP mantuvo la TPM en 5,50% con inflación interanual de 1,7% en octubre, cerca del piso del rango de tolerancia. El sistema financiero tiene una dolarización parcial importante, y las cooperativas son muy relevantes en el crédito de consumo, supervisadas por el INCOOP y no por la Superintendencia de Bancos.",
k:["BCP","TPM","Dolarización","Cooperativas"]},
{t:"Finanzas públicas", temas:["Sistema tributario: IVA (10% y 5%), IRE, IRP, ISC","Reforma tributaria Ley 6380/2019","Baja presión tributaria","Ley de Responsabilidad Fiscal (déficit tope 1,5% del PIB)","Deuda pública y bonos soberanos","Royalties y compensaciones de las binacionales"],
x:"Paraguay tiene una de las presiones tributarias más bajas de la región y un sistema con fuerte peso de impuestos indirectos (IVA). La Ley de Responsabilidad Fiscal (2013) fija un tope de déficit del gobierno central de 1,5% del PIB; se suspendió durante la pandemia y se planteó un sendero de convergencia. Las tasas bajas de impuesto a la renta (10%) son parte de la estrategia de atracción de inversiones.",
k:["IVA","Ley 6380","Responsabilidad fiscal","Presión tributaria"]},
{t:"Mercado laboral y desarrollo social", temas:["Encuesta Permanente de Hogares Continua (INE)","Desempleo, subocupación e informalidad","Salario mínimo","Pobreza y desigualdad","Bono demográfico"],
x:"En el segundo trimestre de 2026 el INE reportó desempleo de 4,1% y subocupación de 4,8%, con tasa de participación de 72,7%. La informalidad laboral es muy alta: más de 1,7 millones de personas ocupadas en condiciones informales. El salario mínimo pasó a G. 3.044.000 desde julio de 2026 (+5%).",
k:["EPHC","Informalidad","Salario mínimo","Bono demográfico"]},
{t:"Desafíos del desarrollo", temas:["Diversificación productiva","Infraestructura y logística","Capital humano y educación","Institucionalidad y corrupción","Grado de inversión y atracción de IED"],
x:"El crecimiento paraguayo ha sido alto pero volátil y concentrado en recursos naturales. Los desafíos son diversificar, formalizar el empleo, mejorar la recaudación para financiar educación, salud e infraestructura, y aprovechar la energía limpia excedente para industrializarse.",
k:["Diversificación","IED","Calificación crediticia"]}
],
formulas:[
{n:"Presión tributaria",f:"PT = Recaudación tributaria / PIB × 100",d:""},
{n:"Contribución al crecimiento",f:"Aporte sector = tasa del sector × participación en el PIB",d:"Así se calcula el aporte en puntos porcentuales."},
{n:"Tasa de informalidad",f:"Ocupados informales / Total ocupados × 100",d:""}
],
preguntas:[
{q:"¿Cuánto creció el PIB paraguayo en 2025 según las cuentas anuales del BCP?",o:["4,2%","5,3%","7,1%","3,2%"],a:2,e:"Dato publicado en diciembre de 2026."},
{q:"La meta de inflación del BCP es:",o:["4%","3,5%","2%","5%"],a:1,e:""},
{q:"El Anexo C del Tratado de Itaipú se refiere a:",o:["La seguridad de la represa","Las bases financieras y la tarifa","La navegación","Los límites"],a:1,e:""},
{q:"¿Qué organismo supervisa a las cooperativas?",o:["Superintendencia de Bancos","INCOOP","MEF","CNV"],a:1,e:""},
{q:"El tope de déficit de la Ley de Responsabilidad Fiscal es:",o:["3% del PIB","1,5% del PIB","0%","5% del PIB"],a:1,e:""},
{q:"El Tratado de Asunción (1991) creó:",o:["La ALADI","El Mercosur","La Hidrovía","El BCP"],a:1,e:""},
{q:"Una característica de la matriz energética paraguaya es:",o:["Generación eléctrica basada en carbón","Alto peso de biomasa en el consumo final pese a la abundante hidroelectricidad","Energía nuclear","Autosuficiencia en petróleo"],a:1,e:""}
],
flash:[["Ley 1064/97","Régimen de maquila de exportación."],["Ley 6380/2019","Reforma tributaria que creó el IRE y modernizó el IRP."],["IMAEP","Indicador mensual de actividad económica del BCP."],["Hidrovía","Sistema fluvial Paraguay-Paraná, principal salida de exportaciones."],["EPHC","Encuesta Permanente de Hogares Continua del INE."],["Binacionales","Itaipú (con Brasil) y Yacyretá (con Argentina)."]],
biblio:["Banco Central del Paraguay: Cuentas Nacionales, Informes de Política Monetaria, Informe Económico (bcp.gov.py).","Ministerio de Economía y Finanzas: Informe de las Finanzas Públicas (economia.gov.py).","INE: Encuesta Permanente de Hogares Continua (ine.gov.py).","Masi, F. y Borda, D. (eds.). Estado y economía en Paraguay 1870-2010. CADEP.","Banco Mundial y FMI: informes del Artículo IV sobre Paraguay.","CEPAL: Estudio Económico de América Latina y el Caribe, capítulo Paraguay."]
});

M.push({
id:"economia-internacional", nombre:"Economía Internacional", sem:7,
resumen:"Teorías del comercio internacional, política comercial, integración económica y finanzas internacionales.",
unidades:[
{t:"Ventaja comparativa: Ricardo", temas:["Ventaja absoluta vs. comparativa","Modelo de un factor","Ganancias del comercio","Salarios relativos y productividad"],
x:"Un país tiene ventaja comparativa en un bien si su costo de oportunidad de producirlo es menor que el de otro país. Aun si un país es más productivo en todo (ventaja absoluta), ambos ganan especializándose según su ventaja comparativa.",
k:["Ventaja comparativa","Costo de oportunidad","Términos de intercambio"]},
{t:"Dotación de factores: Heckscher-Ohlin", temas:["Modelo de dos factores","Teorema de Heckscher-Ohlin","Teorema de Stolper-Samuelson","Igualación de precios de factores","Paradoja de Leontief"],
x:"Los países exportan bienes que usan intensivamente su factor abundante. Paraguay, abundante en tierra y agua, exporta soja, carne y energía. Stolper-Samuelson indica que el comercio beneficia al factor abundante y perjudica al escaso, lo que explica la resistencia política al libre comercio.",
k:["H-O","Stolper-Samuelson","Factor abundante"]},
{t:"Nuevas teorías del comercio", temas:["Economías de escala y competencia imperfecta (Krugman)","Comercio intraindustrial","Empresas heterogéneas (Melitz)","Cadenas globales de valor"],
x:"Mucho comercio se da entre países similares en bienes similares (autos por autos). Las economías de escala y la preferencia por la variedad lo explican. Solo las empresas más productivas logran exportar.",
k:["Comercio intraindustrial","Economías de escala","Cadenas de valor"]},
{t:"Política comercial", temas:["Arancel: efectos en país pequeño y grande","Cuotas y barreras no arancelarias","Subsidios a la exportación","Argumentos a favor de la protección","OMC"],
x:"En un país pequeño un arancel eleva el precio interno, aumenta la producción local y reduce el consumo, generando pérdidas de eficiencia. Un país grande puede mejorar sus términos de intercambio con un arancel óptimo. El argumento de industria naciente justifica protección temporal, aunque en la práctica es difícil de aplicar.",
k:["Arancel","Cuota","Industria naciente","OMC"]},
{t:"Integración económica", temas:["Zona de libre comercio, unión aduanera, mercado común, unión económica","Creación y desviación de comercio (Viner)","Mercosur: arancel externo común","Acuerdo Mercosur-Unión Europea"],
x:"Una unión aduanera crea comercio cuando sustituye producción local cara por importaciones más baratas de un socio, y lo desvía cuando sustituye importaciones baratas de terceros por otras más caras de un socio. El Mercosur es una unión aduanera imperfecta con arancel externo común y numerosas excepciones.",
k:["Creación de comercio","Desviación","Unión aduanera","AEC"]},
{t:"Finanzas internacionales", temas:["Balanza de pagos","Mercado cambiario y regímenes","Determinación del tipo de cambio: PPA y paridad de intereses","Crisis de balanza de pagos","Sistema monetario internacional: Bretton Woods, FMI"],
x:"El tipo de cambio puede ser fijo, flotante o intermedio. Las crisis de balanza de pagos suelen originarse en déficits persistentes financiados con reservas o deuda de corto plazo. El FMI provee financiamiento y supervisión a los países miembros.",
k:["Balanza de pagos","Régimen cambiario","FMI"]}
],
formulas:[
{n:"Costo de oportunidad (Ricardo)",f:"CO del bien X = aLX / aLY",d:"aL = horas de trabajo por unidad."},
{n:"Términos de intercambio",f:"TI = Px / Pm × 100",d:"Índice de precios de exportación / importación."},
{n:"Tasa efectiva de protección",f:"TEP = (VA interno − VA mundial) / VA mundial",d:""},
{n:"Índice de Grubel-Lloyd",f:"GL = 1 − |X − M| / (X + M)",d:"Mide comercio intraindustrial."}
],
preguntas:[
{q:"Un país con ventaja absoluta en ambos bienes:",o:["No gana con el comercio","Igual gana especializándose según ventaja comparativa","Debe producir todo","Pierde"],a:1,e:""},
{q:"Según Heckscher-Ohlin, Paraguay exporta bienes intensivos en:",o:["Capital","Tierra y recursos naturales","Trabajo calificado","Tecnología"],a:1,e:""},
{q:"Stolper-Samuelson predice que el comercio:",o:["Beneficia a todos los factores","Beneficia al factor abundante y perjudica al escaso","Perjudica al abundante","No afecta a los factores"],a:1,e:""},
{q:"Si con una unión aduanera se compra a un socio más caro en vez de a un tercero más barato hay:",o:["Creación de comercio","Desviación de comercio","Dumping","Comercio intraindustrial"],a:1,e:""},
{q:"Un índice de Grubel-Lloyd cercano a 1 indica:",o:["Comercio interindustrial","Alto comercio intraindustrial","Autarquía","Déficit"],a:1,e:""},
{q:"En un país pequeño, un arancel:",o:["Mejora los términos de intercambio","Genera pérdidas de eficiencia netas","No afecta precios internos","Baja el precio interno"],a:1,e:""}
],
flash:[["Dumping","Vender en el exterior por debajo del precio interno o del costo."],["Arancel externo común","Arancel uniforme de una unión aduanera frente a terceros."],["Paradoja de Leontief","EE.UU. exportaba bienes intensivos en trabajo, contra lo esperado."],["Bretton Woods","Sistema de tipos fijos al dólar (1944-1971)."],["Términos de intercambio","Precio relativo de exportaciones respecto de importaciones."]],
biblio:["Krugman, P., Obstfeld, M. y Melitz, M. Economía Internacional: teoría y política. Pearson.","Salvatore, D. Economía Internacional. Pearson.","Feenstra, R. y Taylor, A. International Economics. Worth."]
});
