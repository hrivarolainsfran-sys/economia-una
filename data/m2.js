window.M = window.M || [];
M.push({
id:"macro-2", nombre:"Macroeconomía II", sem:5,
resumen:"Economía abierta, microfundamentos del consumo y la inversión, crecimiento, expectativas y política macroeconómica moderna con metas de inflación.",
unidades:[
{t:"Economía abierta: balanza de pagos y tipo de cambio", temas:["Balanza de pagos: cuenta corriente, capital y financiera","Tipo de cambio nominal y real","Paridad del poder adquisitivo (PPA)","Paridad descubierta de intereses"],
x:"El tipo de cambio real e = E·P*/P mide cuántos bienes nacionales cuesta un bien extranjero; si sube (depreciación real) el país gana competitividad. La PPA dice que en el largo plazo el tipo de cambio tiende a igualar el poder adquisitivo. La paridad descubierta de intereses afirma que i = i* + depreciación esperada.",
k:["Tipo de cambio real","PPA","Paridad de intereses"]},
{t:"Modelo Mundell-Fleming", temas:["IS-LM-BP","Tipo de cambio fijo con movilidad de capital","Tipo de cambio flexible con movilidad de capital","Trilema de la economía abierta"],
x:"Con movilidad perfecta de capitales: bajo tipo de cambio fijo la política fiscal es eficaz y la monetaria no; bajo flexible ocurre lo contrario. El trilema dice que no se puede tener a la vez tipo de cambio fijo, libre movilidad de capitales y política monetaria independiente. Paraguay usa flotación administrada con metas de inflación, privilegiando la autonomía monetaria.",
k:["Mundell-Fleming","Trilema","Flotación administrada"]},
{t:"Consumo e inversión", temas:["Hipótesis del ingreso permanente (Friedman)","Ciclo de vida (Modigliani)","Equivalencia ricardiana","Inversión: q de Tobin y costo de uso del capital","Acelerador de la inversión"],
x:"Según el ingreso permanente, las familias suavizan consumo: un ingreso transitorio se ahorra en su mayor parte. Por eso un bono único tiene un efecto menor que una rebaja de impuestos permanente. La q de Tobin compara el valor de mercado del capital con su costo de reposición: si q > 1 conviene invertir.",
k:["Ingreso permanente","Ciclo de vida","q de Tobin"]},
{t:"Expectativas y política", temas:["Expectativas racionales y crítica de Lucas","Inconsistencia temporal y sesgo inflacionario","Reglas vs. discreción","Independencia del banco central","Regla de Taylor"],
x:"Si los agentes anticipan las políticas, solo las sorpresas afectan el producto. La inconsistencia temporal explica por qué un banco central con discreción genera inflación sin ganar producto; la solución es credibilidad: independencia, metas explícitas y transparencia. La regla de Taylor sugiere subir la tasa más que uno a uno cuando sube la inflación.",
k:["Crítica de Lucas","Inconsistencia temporal","Regla de Taylor"]},
{t:"Metas de inflación", temas:["Marco de metas de inflación","Canales de transmisión monetaria","La experiencia del BCP desde 2011","Nuevo keynesianismo: modelo de tres ecuaciones"],
x:"El BCP adoptó metas de inflación en 2011 y hoy apunta a 3,5% anual. Usa la tasa de política monetaria (TPM) como instrumento: en noviembre de 2026 la mantuvo en 5,50% con una inflación interanual de 1,7% en octubre, cerca del piso del rango. Los canales de transmisión son tasa de interés, crédito, tipo de cambio, precios de activos y expectativas.",
k:["TPM","Metas de inflación","Canales de transmisión"]},
{t:"Ciclos y deuda", temas:["Ciclos reales vs. nuevos keynesianos","Rigideces nominales y reales","Dinámica de la deuda pública","Restricción presupuestaria intertemporal del Estado"],
x:"La deuda como proporción del PIB evoluciona según Δb = (r − g)·b − superávit primario. Si la tasa real supera al crecimiento, se necesita superávit primario para estabilizar la deuda. Paraguay tiene una Ley de Responsabilidad Fiscal que limita el déficit del gobierno central.",
k:["Dinámica de deuda","Superávit primario","Responsabilidad fiscal"]}
],
formulas:[
{n:"Tipo de cambio real",f:"e = E · P* / P",d:""},
{n:"Paridad descubierta de intereses",f:"i = i* + (Eᵉ − E)/E",d:""},
{n:"Regla de Taylor",f:"i = r* + π + 0,5(π − π*) + 0,5(y − y*)",d:"Versión original de Taylor (1993)."},
{n:"Dinámica de la deuda",f:"bₜ − bₜ₋₁ = (r − g)·bₜ₋₁ − dpₜ",d:"b deuda/PIB, dp superávit primario/PIB."},
{n:"Ecuación de Fisher",f:"i ≈ r + πᵉ",d:""}
],
preguntas:[
{q:"Con tipo de cambio fijo y movilidad perfecta de capital, la política monetaria es:",o:["Muy eficaz","Ineficaz","Igual que la fiscal","Inflacionaria siempre"],a:1,e:"El banco central debe defender la paridad."},
{q:"El trilema impide tener simultáneamente:",o:["Inflación baja, empleo y crecimiento","Tipo fijo, libre capital y política monetaria autónoma","Superávit fiscal y externo","Metas de inflación y tipo flexible"],a:1,e:""},
{q:"Según el ingreso permanente, un bono único del gobierno:",o:["Se consume completo","Se ahorra en gran parte","Reduce el consumo","No afecta al ahorro"],a:1,e:""},
{q:"Si r = 5%, g = 3% y no hay superávit primario, la deuda/PIB:",o:["Baja","Sube","Se mantiene","Depende de la inflación"],a:1,e:"(r − g) > 0 hace crecer la deuda."},
{q:"La meta de inflación vigente del BCP es:",o:["2%","3,5%","4,5%","5%"],a:1,e:"Ver IPoM del BCP."},
{q:"Una depreciación real hace que:",o:["Las exportaciones sean menos competitivas","Las exportaciones sean más competitivas","Bajen las importaciones de capital","Nada cambie"],a:1,e:""},
{q:"La equivalencia ricardiana sostiene que financiar gasto con deuda en vez de impuestos:",o:["Aumenta el consumo","No cambia el consumo","Reduce la inversión siempre","Genera inflación"],a:1,e:"Las familias anticipan impuestos futuros."}
],
flash:[["Crítica de Lucas","Los parámetros de los modelos cambian cuando cambia la política."],["q de Tobin","Valor de mercado del capital / costo de reposición."],["TPM","Tasa de política monetaria, instrumento principal del BCP."],["Sesgo inflacionario","Inflación excesiva que surge de la discrecionalidad."],["Cuenta corriente","Balanza comercial + rentas + transferencias."],["Flotación administrada","Tipo flexible con intervenciones para moderar la volatilidad."]],
biblio:["Blanchard, O. Macroeconomía. Pearson.","De Gregorio, J. Macroeconomía: teoría y políticas.","Sachs, J. y Larraín, F. Macroeconomía en la economía global. Pearson.","Romer, D. Macroeconomía Avanzada. McGraw-Hill.","BCP. Informes de Política Monetaria (bcp.gov.py)."]
});

M.push({
id:"estadistica-1", nombre:"Estadística I", sem:3,
resumen:"Estadística descriptiva, probabilidad y distribuciones: la base para la inferencia y la econometría.",
unidades:[
{t:"Estadística descriptiva", temas:["Población, muestra, variable","Tablas de frecuencia e histogramas","Media, mediana, moda","Varianza, desvío estándar, coeficiente de variación","Asimetría y curtosis","Percentiles y diagrama de caja"],
x:"La media es sensible a valores extremos; la mediana no. Por eso para ingresos (distribución asimétrica a la derecha) se prefiere la mediana. El coeficiente de variación (desvío/media) permite comparar dispersión entre variables de distinta escala.",
k:["Media","Mediana","Varianza","CV"]},
{t:"Números índice y series", temas:["Índices simples y compuestos","Laspeyres, Paasche y Fisher","Cambio de base y empalme","Deflactar series"],
x:"Un índice de Laspeyres usa ponderaciones del período base (como el IPC); tiende a sobrestimar la inflación por no recoger la sustitución. Para pasar una serie a términos reales se divide por el índice de precios y se multiplica por 100.",
k:["Laspeyres","Paasche","Deflactar"]},
{t:"Probabilidad", temas:["Experimentos, espacio muestral, eventos","Axiomas de probabilidad","Probabilidad condicional e independencia","Teorema de Bayes","Técnicas de conteo"],
x:"P(A|B) = P(A∩B)/P(B). Dos eventos son independientes si P(A∩B) = P(A)·P(B). El teorema de Bayes permite actualizar probabilidades a partir de nueva información, por ejemplo la probabilidad de default de un cliente dado que tuvo un atraso.",
k:["Probabilidad condicional","Independencia","Bayes"]},
{t:"Variables aleatorias", temas:["Discretas y continuas","Función de probabilidad y de densidad","Esperanza y varianza","Propiedades de E y Var","Covarianza y correlación"],
x:"E(aX + b) = aE(X) + b y Var(aX + b) = a²Var(X). La correlación mide relación lineal entre −1 y 1; correlación no implica causalidad.",
k:["Esperanza","Varianza","Covarianza","Correlación"]},
{t:"Distribuciones de probabilidad", temas:["Bernoulli y binomial","Poisson","Uniforme","Normal y normal estándar","Aproximación normal a la binomial"],
x:"La normal es simétrica y queda definida por su media y desvío. Aproximadamente el 68% de los datos cae a ±1σ, el 95% a ±2σ (exactamente ±1,96σ) y el 99,7% a ±3σ. Para usar tablas se estandariza: Z = (X − μ)/σ.",
k:["Binomial","Poisson","Normal","Estandarizar"]}
],
formulas:[
{n:"Media",f:"x̄ = Σxᵢ / n",d:""},
{n:"Varianza muestral",f:"s² = Σ(xᵢ − x̄)² / (n − 1)",d:""},
{n:"Bayes",f:"P(A|B) = P(B|A)·P(A) / P(B)",d:""},
{n:"Binomial",f:"P(X=k) = C(n,k)·pᵏ·(1−p)ⁿ⁻ᵏ ;  E = np ;  Var = np(1−p)",d:""},
{n:"Poisson",f:"P(X=k) = e^(−λ)·λᵏ / k! ;  E = Var = λ",d:""},
{n:"Estandarización",f:"Z = (X − μ) / σ",d:""},
{n:"Laspeyres",f:"L = Σ p₁q₀ / Σ p₀q₀ × 100",d:""}
],
preguntas:[
{q:"Para resumir los ingresos de los hogares conviene usar:",o:["Media","Mediana","Moda","Rango"],a:1,e:"Resistente a valores extremos."},
{q:"Si Var(X) = 4, Var(3X + 2) es:",o:["12","14","36","38"],a:2,e:"3²·4 = 36; la constante no afecta."},
{q:"Si A y B son independientes, P(A)=0,3 y P(B)=0,5, P(A∩B) es:",o:["0,8","0,15","0,2","0,6"],a:1,e:""},
{q:"En una normal, ¿qué porcentaje cae a ±1,96σ de la media?",o:["68%","90%","95%","99%"],a:2,e:""},
{q:"El índice de Laspeyres usa ponderaciones de:",o:["El período actual","El período base","Un promedio","Ninguno"],a:1,e:""},
{q:"En una Poisson con λ = 4, la varianza es:",o:["2","4","16","0,25"],a:1,e:""},
{q:"Una correlación de −0,9 indica:",o:["Relación lineal débil","Relación lineal fuerte negativa","Causalidad","Independencia"],a:1,e:""}
],
flash:[["Coeficiente de variación","Desvío estándar dividido por la media."],["Eventos mutuamente excluyentes","No pueden ocurrir a la vez: P(A∩B)=0."],["Esperanza","Valor promedio ponderado por probabilidades."],["Asimetría positiva","Cola larga a la derecha; media > mediana."],["Índice de Fisher","Media geométrica de Laspeyres y Paasche."]],
biblio:["Newbold, P., Carlson, W. y Thorne, B. Estadística para Administración y Economía. Pearson.","Anderson, Sweeney y Williams. Estadística para Negocios y Economía. Cengage.","Lind, Marchal y Wathen. Estadística aplicada a los negocios y la economía. McGraw-Hill."]
});

M.push({
id:"estadistica-2", nombre:"Estadística II", sem:4,
resumen:"Inferencia estadística: muestreo, estimación, pruebas de hipótesis, regresión simple y análisis de varianza.",
unidades:[
{t:"Muestreo y distribuciones muestrales", temas:["Muestreo aleatorio simple, estratificado, por conglomerados","Distribución de la media muestral","Teorema central del límite","Distribuciones t, chi-cuadrado y F"],
x:"El teorema central del límite dice que, con n suficientemente grande (regla práctica n ≥ 30), la media muestral se distribuye aproximadamente normal con media μ y desvío σ/√n, sin importar la distribución de la población. El error estándar disminuye con la raíz de n: para reducirlo a la mitad hay que cuadruplicar la muestra.",
k:["TCL","Error estándar","Distribución t"]},
{t:"Estimación", temas:["Estimadores puntuales: insesgadez, eficiencia, consistencia","Intervalos de confianza para la media (σ conocida y desconocida)","Intervalos para proporciones","Tamaño de muestra"],
x:"Un intervalo de 95% significa que si repitiéramos el muestreo muchas veces, el 95% de los intervalos contendrían el parámetro verdadero; no que el parámetro tenga 95% de probabilidad de estar en un intervalo particular. Con σ desconocida y muestras chicas se usa la t de Student con n − 1 grados de libertad.",
k:["Insesgadez","Intervalo de confianza","Tamaño muestral"]},
{t:"Pruebas de hipótesis", temas:["Hipótesis nula y alternativa","Errores tipo I y tipo II, potencia","Nivel de significancia y valor p","Pruebas para medias, proporciones y diferencias","Pruebas de una y dos colas"],
x:"El error tipo I es rechazar H0 siendo verdadera (probabilidad α); el tipo II, no rechazarla siendo falsa. Si el valor p es menor que α se rechaza H0. Nunca se acepta H0: solo no se la rechaza.",
k:["Valor p","Error tipo I","Potencia"]},
{t:"Chi-cuadrado y ANOVA", temas:["Bondad de ajuste","Tablas de contingencia e independencia","ANOVA de un factor","Prueba F"],
x:"La prueba chi-cuadrado de independencia compara frecuencias observadas con las esperadas si las variables fueran independientes. El ANOVA compara medias de varios grupos analizando si la variación entre grupos es grande respecto a la variación dentro de los grupos.",
k:["Chi-cuadrado","ANOVA","Estadístico F"]},
{t:"Regresión lineal simple y correlación", temas:["Mínimos cuadrados ordinarios","Interpretación de coeficientes","R² y error estándar de la regresión","Inferencia sobre la pendiente","Predicción"],
x:"MCO elige la recta que minimiza la suma de residuos al cuadrado. La pendiente b1 indica el cambio esperado en Y por una unidad más de X. El R² mide la proporción de la variación de Y explicada por el modelo. Esta unidad es el puente directo a Econometría I.",
k:["MCO","Pendiente","R²"]}
],
formulas:[
{n:"Error estándar de la media",f:"σx̄ = σ / √n",d:""},
{n:"IC para la media (σ desconocida)",f:"x̄ ± t(α/2, n−1) · s/√n",d:""},
{n:"IC para proporción",f:"p̂ ± z(α/2) · √[p̂(1−p̂)/n]",d:""},
{n:"Tamaño de muestra (media)",f:"n = (z · σ / E)²",d:"E = margen de error."},
{n:"Estadístico t",f:"t = (x̄ − μ₀) / (s/√n)",d:""},
{n:"Pendiente MCO",f:"b₁ = Σ(x−x̄)(y−ȳ) / Σ(x−x̄)² ;  b₀ = ȳ − b₁x̄",d:""},
{n:"Chi-cuadrado",f:"χ² = Σ (O − E)² / E",d:""}
],
preguntas:[
{q:"Para reducir a la mitad el error estándar hay que:",o:["Duplicar n","Cuadruplicar n","Reducir n a la mitad","Usar la mediana"],a:1,e:"Depende de √n."},
{q:"El error tipo I consiste en:",o:["No rechazar H0 falsa","Rechazar H0 verdadera","Aceptar H1 falsa","Usar mal la tabla"],a:1,e:""},
{q:"Con valor p = 0,03 y α = 0,05:",o:["Se rechaza H0","No se rechaza H0","Se acepta H0","No se puede decidir"],a:0,e:""},
{q:"El teorema central del límite garantiza que:",o:["La población es normal","La media muestral es aproximadamente normal con n grande","La varianza es cero","El estimador es sesgado"],a:1,e:""},
{q:"Un R² de 0,85 significa que:",o:["El 85% de los datos están en la recta","El modelo explica el 85% de la variación de Y","X causa Y","La pendiente es 0,85"],a:1,e:""},
{q:"Si aumenta el nivel de confianza manteniendo n, el intervalo:",o:["Se achica","Se ensancha","No cambia","Desaparece"],a:1,e:""}
],
flash:[["Estimador consistente","Converge al parámetro verdadero cuando n crece."],["Potencia","1 − β: probabilidad de rechazar H0 cuando es falsa."],["Grados de libertad","Número de valores que pueden variar libremente."],["Muestreo estratificado","Se divide la población en estratos y se muestrea dentro de cada uno."],["Residuo","Diferencia entre el valor observado y el estimado."]],
biblio:["Newbold, P., Carlson, W. y Thorne, B. Estadística para Administración y Economía. Pearson.","Anderson, Sweeney y Williams. Estadística para Negocios y Economía. Cengage.","Wooldridge, J. Introducción a la Econometría (cap. de repaso estadístico). Cengage."]
});

M.push({
id:"mate-eco-1", nombre:"Matemática para Economistas I", sem:3,
resumen:"Herramientas de álgebra lineal y cálculo diferencial aplicadas a modelos económicos: estática comparativa y optimización sin restricciones.",
unidades:[
{t:"Modelos económicos y conjuntos", temas:["Variables endógenas, exógenas y parámetros","Modelo de equilibrio de mercado lineal","Modelo de renta nacional","Funciones y relaciones"],
x:"Un modelo económico especifica relaciones entre variables. Las endógenas se determinan dentro del modelo; las exógenas vienen dadas. En un mercado lineal Qd = a − bP y Qs = −c + dP, el equilibrio es P* = (a + c)/(b + d).",
k:["Endógena","Exógena","Parámetro"]},
{t:"Álgebra matricial", temas:["Operaciones con matrices","Determinantes","Matriz inversa","Regla de Cramer","Modelo insumo-producto de Leontief"],
x:"Un sistema lineal Ax = d tiene solución única si det(A) ≠ 0. La regla de Cramer resuelve cada variable como cociente de determinantes. En el modelo de Leontief, x = (I − A)⁻¹d: la producción total necesaria para satisfacer la demanda final considerando los requerimientos intersectoriales.",
k:["Determinante","Inversa","Cramer","Leontief"]},
{t:"Derivadas y estática comparativa", temas:["Límites y continuidad","Reglas de derivación","Derivadas parciales","Diferencial total","Derivadas de funciones implícitas","Elasticidades como derivadas"],
x:"La estática comparativa estudia cómo cambia el equilibrio ante un cambio en un parámetro: es una derivada. Por ejemplo ∂P*/∂a = 1/(b + d) > 0: si la demanda crece, el precio de equilibrio sube. La elasticidad puntual es (dQ/dP)·(P/Q).",
k:["Derivada parcial","Diferencial total","Función implícita"]},
{t:"Funciones exponenciales y logarítmicas", temas:["Crecimiento continuo y capitalización","Tasa de crecimiento instantánea","Derivada logarítmica","Uso de logaritmos en economía"],
x:"Si y = A·e^(rt), r es la tasa de crecimiento instantánea. La derivada de ln(y) respecto del tiempo da la tasa de crecimiento, y en un modelo log-log la pendiente es una elasticidad. Por eso los economistas trabajan tanto con logaritmos.",
k:["Crecimiento continuo","ln","Tasa de crecimiento"]},
{t:"Optimización sin restricciones", temas:["Máximos y mínimos de una variable","Condiciones de primer y segundo orden","Concavidad y convexidad","Optimización con varias variables: Hessiano","Aplicaciones: beneficio, costo, empresa multiproducto"],
x:"Condición de primer orden: derivada igual a cero. Condición de segundo orden: segunda derivada negativa para un máximo. Con varias variables se usa el Hessiano: es un máximo si los menores principales alternan signo empezando por negativo (matriz definida negativa).",
k:["CPO","CSO","Hessiano"]}
],
formulas:[
{n:"Equilibrio lineal",f:"P* = (a + c)/(b + d) ;  Q* = (ad − bc)/(b + d)",d:"Con Qd = a − bP, Qs = −c + dP."},
{n:"Regla de Cramer",f:"xⱼ = det(Aⱼ) / det(A)",d:""},
{n:"Leontief",f:"x = (I − A)⁻¹ · d",d:""},
{n:"Elasticidad puntual",f:"E = (dQ/dP) · (P/Q)",d:""},
{n:"Diferencial total",f:"dz = fₓdx + f_y dy",d:""},
{n:"Derivada implícita",f:"dy/dx = −Fₓ / F_y",d:""}
],
preguntas:[
{q:"Con Qd = 100 − 2P y Qs = −20 + 4P, el precio de equilibrio es:",o:["10","20","30","40"],a:1,e:"(100+20)/(2+4) = 20."},
{q:"Un sistema Ax = d tiene solución única si:",o:["det(A) = 0","det(A) ≠ 0","A es cuadrada siempre","d = 0"],a:1,e:""},
{q:"En un modelo ln(Q) = a + b·ln(P), b es:",o:["La pendiente en niveles","La elasticidad precio","El intercepto","La tasa de crecimiento"],a:1,e:""},
{q:"Para un máximo de f(x) se requiere:",o:["f'=0 y f''>0","f'=0 y f''<0","f''=0","f'>0"],a:1,e:""},
{q:"La derivada de ln(y(t)) respecto de t es:",o:["y","La tasa de crecimiento de y","1/t","Cero"],a:1,e:""}
],
flash:[["Estática comparativa","Comparación de equilibrios ante cambios en parámetros."],["Hessiano","Matriz de segundas derivadas parciales."],["Matriz de coeficientes técnicos","Insumos del sector i por unidad producida del sector j."],["Función homogénea de grado k","f(tx) = tᵏ f(x)."],["Teorema de Euler","Si f es homogénea de grado 1, Σxᵢfᵢ = f."]],
biblio:["Chiang, A. y Wainwright, K. Métodos fundamentales de economía matemática. McGraw-Hill.","Sydsæter, K. y Hammond, P. Matemáticas para el análisis económico. Pearson.","Simon, C. y Blume, L. Mathematics for Economists. Norton."]
});
