// CONFIGURACIÓN GENERAL
const ACCESS_PASSWORD = "CENES2026";
const FEEDBACK_PASSWORD = "LUIS2026";
const TOTAL_QUESTIONS = 60;
const INITIAL_TIME_SECONDS = 70 * 60; // 70 minutos
const MAX_VIOLATIONS = 3;
const MAX_ATTEMPTS = 2; // 1 oficial + 1 adicional

// BANCO COMPLETO DE 60 PREGUNTAS DE FÍSICA (CON MRU/MRUV VECTORIAL Y DESPEJE DE FÓRMULAS)
const rawExamData = [
  // 1 - 12: Unidades SI, Conversiones, Despeje de Fórmulas, MRU y MRUV Vectorial
  { topic: "Unidades SI", text: "La unidad de medida de la fuerza en el Sistema Internacional (SI) expresada en unidades fundamentales es:", options: ["$\\text{kg}\\cdot\\text{m}/\\text{s}^2$", "$\\text{kg}\\cdot\\text{m}^2/\\text{s}^2$", "$\\text{kg}\\cdot\\text{m}/\\text{s}$", "$\\text{N}\\cdot\\text{m}$"], correct: 0 },
  { topic: "Conversión de Unidades", text: "Un vehículo viaja a una rapidez de $108\\text{ km/h}$. Su equivalencia en el Sistema Internacional ($\\text{m/s}$) es:", options: ["$30\\text{ m/s}$", "$25\\text{ m/s}$", "$36\\text{ m/s}$", "$15\\text{ m/s}$"], correct: 0 },
  { topic: "Despeje de Fórmulas", text: "De la fórmula de la Segunda Ley de Newton $F = m \\cdot a$, al despejar la masa $m$ se obtiene:", options: ["$m = \\frac{F}{a}$", "$m = F \\cdot a$", "$m = \\frac{a}{F}$", "$m = F - a$"], correct: 0 },
  { topic: "Unidades SI - Energía", text: "El Joule ($\\text{J}$) es la unidad SI de trabajo y energía. En unidades fundamentales equivale a:", options: ["$\\text{kg}\\cdot\\text{m}^2/\\text{s}^2$", "$\\text{kg}\\cdot\\text{m}/\\text{s}^2$", "$\\text{kg}\\cdot\\text{m}/\\text{s}$", "$\\text{N}/\\text{m}$"], correct: 0 },
  { topic: "MRU Vectorial", text: "Un dron se desplaza desde $\\vec{r}_0 = (4\\hat{\\imath} + 2\\hat{\\jmath})\\text{ m}$ hasta $\\vec{r}_f = (10\\hat{\\imath} - 6\\hat{\\jmath})\\text{ m}$ en $\\Delta t = 2\\text{ s}$. Calcular su velocidad constante $\\vec{v}$:", options: ["$\\vec{v} = (3\\hat{\\imath} - 4\\hat{\\jmath})\\text{ m/s}$", "$\\vec{v} = (6\\hat{\\imath} - 8\\hat{\\jmath})\\text{ m/s}$", "$\\vec{v} = (7\\hat{\\imath} - 2\\hat{\\jmath})\\text{ m/s}$", "$\\vec{v} = (14\\hat{\\imath} - 4\\hat{\\jmath})\\text{ m/s}$"], correct: 0 },
  { topic: "MRU Vectorial", text: "Un móvil tiene velocidad constante $\\vec{v} = (5\\hat{\\imath} - 12\\hat{\\jmath})\\text{ m/s}$. El módulo de su desplazamiento tras $3\\text{ s}$ es:", options: ["$39\\text{ m}$", "$51\\text{ m}$", "$15\\text{ m}$", "$36\\text{ m}$"], correct: 0 },
  { topic: "MRU Vectorial", text: "Un barco navega durante $4\\text{ h}$ con $\\vec{v} = (15\\hat{\\imath} + 20\\hat{\\jmath})\\text{ km/h}$. Su posición final partiendo del origen es:", options: ["$\\vec{r} = (60\\hat{\\imath} + 80\\hat{\\jmath})\\text{ km}$", "$\\vec{r} = (30\\hat{\\imath} + 40\\hat{\\jmath})\\text{ km}$", "$\\vec{r} = (100\\hat{\\imath})\\text{ km}$", "$\\vec{r} = (15\\hat{\\imath} + 20\\hat{\\jmath})\\text{ km}$"], correct: 0 },
  { topic: "MRU Vectorial", text: "Iniciando en $\\vec{r}_0 = (-2\\hat{\\imath} + 4\\hat{\\jmath})\\text{ m}$ con $\\vec{v} = (3\\hat{\\imath} + 5\\hat{\\jmath})\\text{ m/s}$, la posición a los $t = 4\\text{ s}$ es:", options: ["$\\vec{r} = (10\\hat{\\imath} + 24\\hat{\\jmath})\\text{ m}$", "$\\vec{r} = (12\\hat{\\imath} + 20\\hat{\\jmath})\\text{ m}$", "$\\vec{r} = (14\\hat{\\imath} + 16\\hat{\\jmath})\\text{ m}$", "$\\vec{r} = (8\\hat{\\imath} + 20\\hat{\\jmath})\\text{ m}$"], correct: 0 },
  { topic: "MRUV Vectorial", text: "Una partícula acelera desde el reposo con $\\vec{a} = (2\\hat{\\imath} + 4\\hat{\\jmath})\\text{ m/s}^2$. Su velocidad a los $t = 5\\text{ s}$ es:", options: ["$\\vec{v} = (10\\hat{\\imath} + 20\\hat{\\jmath})\\text{ m/s}$", "$\\vec{v} = (5\\hat{\\imath} + 10\\hat{\\jmath})\\text{ m/s}$", "$\\vec{v} = (20\\hat{\\imath} + 40\\hat{\\jmath})\\text{ m/s}$", "$\\vec{v} = (8\\hat{\\imath} + 16\\hat{\\jmath})\\text{ m/s}$"], correct: 0 },
  { topic: "MRUV Vectorial", text: "Con $\\vec{v}_0 = (3\\hat{\\imath} + 2\\hat{\\jmath})\\text{ m/s}$ y $\\vec{a} = (4\\hat{\\imath} - 2\\hat{\\jmath})\\text{ m/s}^2$, calcular el desplazamiento $\\Delta \\vec{r}$ tras $t = 2\\text{ s}$:", options: ["$\\Delta \\vec{r} = (14\\hat{\\imath} + 0\\hat{\\jmath})\\text{ m}$", "$\\Delta \\vec{r} = (10\\hat{\\imath} + 4\\hat{\\jmath})\\text{ m}$", "$\\Delta \\vec{r} = (12\\hat{\\imath} - 2\\hat{\\jmath})\\text{ m}$", "$\\Delta \\vec{r} = (8\\hat{\\imath} + 2\\hat{\\jmath})\\text{ m}$"], correct: 0 },
  { topic: "MRUV Vectorial", text: "La velocidad de un auto cambia de $\\vec{v}_1 = (2\\hat{\\imath} + 3\\hat{\\jmath})\\text{ m/s}$ a $\\vec{v}_2 = (8\\hat{\\imath} + 11\\hat{\\jmath})\\text{ m/s}$ en $\\Delta t = 2\\text{ s}$. Su aceleración media es:", options: ["$\\vec{a}_m = (3\\hat{\\imath} + 4\\hat{\\jmath})\\text{ m/s}^2$", "$\\vec{a}_m = (6\\hat{\\imath} + 8\\hat{\\jmath})\\text{ m/s}^2$", "$\\vec{a}_m = (5\\hat{\\imath} + 7\\hat{\\jmath})\\text{ m/s}^2$", "$\\vec{a}_m = (4\\hat{\\imath} + 3\\hat{\\jmath})\\text{ m/s}^2$"], correct: 0 },
  { topic: "MRUV Vectorial", text: "Un objeto reduce su velocidad de $\\vec{v}_0 = (20\\hat{\\imath})\\text{ m/s}$ al reposo en $t = 5\\text{ s}$. Su aceleración constante es:", options: ["$\\vec{a} = (-4\\hat{\\imath})\\text{ m/s}^2$", "$\\vec{a} = (4\\hat{\\imath})\\text{ m/s}^2$", "$\\vec{a} = (-100\\hat{\\imath})\\text{ m/s}^2$", "$\\vec{a} = (-5\\hat{\\imath})\\text{ m/s}^2$"], correct: 0 },

  // 13 - 20: Cinemática (MRUV, Caída Libre, MCU, MCUV)
  { topic: "MRUV Escalar", text: "Un vehículo frena uniformemente de $20\\text{ m/s}$ a $10\\text{ m/s}$ recorriendo $30\\text{ m}$. La aceleración del móvil es:", options: ["$-5\\text{ m/s}^2$", "$-2.5\\text{ m/s}^2$", "$-3\\text{ m/s}^2$", "$-1.5\\text{ m/s}^2$"], correct: 0 },
  { topic: "Caída Libre", text: "Se deja caer una piedra desde el reposo desde una altura de $20\\text{ m}$ ($g = 10\\text{ m/s}^2$). El tiempo de caída es:", options: ["$2\\text{ s}$", "$4\\text{ s}$", "$1\\text{ s}$", "$3\\text{ s}$"], correct: 0 },
  { topic: "Lanzamiento Vertical", text: "Se lanza un objeto hacia arriba con $v_0 = 30\\text{ m/s}$ ($g = 10\\text{ m/s}^2$). La altura máxima alcanzada es:", options: ["$45\\text{ m}$", "$90\\text{ m}$", "$30\\text{ m}$", "$60\\text{ m}$"], correct: 0 },
  { topic: "Caída Libre", text: "Un objeto lanzado hacia abajo con $v_0 = 5\\text{ m/s}$ alcanza una rapidez de $25\\text{ m/s}$ tras caer ($g = 10\\text{ m/s}^2$). El tiempo transcurrido es:", options: ["$2\\text{ s}$", "$3\\text{ s}$", "$2.5\\text{ s}$", "$1.5\\text{ s}$"], correct: 0 },
  { topic: "MCU - Cinemática", text: "Una partícula en MCU gira a $\\omega = 10\\text{ rad/s}$ en una trayectoria de radio $R = 2\\text{ m}$. Su rapidez tangencial $v$ es:", options: ["$20\\text{ m/s}$", "$5\\text{ m/s}$", "$40\\text{ m/s}$", "$10\\text{ m/s}$"], correct: 0 },
  { topic: "MCU - Aceleración", text: "Un punto en el borde de un disco de radio $R = 0.5\\text{ m}$ gira con $v = 4\\text{ m/s}$. La aceleración centrípeta es:", options: ["$32\\text{ m/s}^2$", "$16\\text{ m/s}^2$", "$8\\text{ m/s}^2$", "$4\\text{ m/s}^2$"], correct: 0 },
  { topic: "MCU - Período y Frecuencia", text: "Si un motor realiza $120\\text{ RPM}$ (revoluciones por minuto), su frecuencia $f$ en Hertz ($\\text{Hz}$) es:", options: ["$2\\text{ Hz}$", "$120\\text{ Hz}$", "$60\\text{ Hz}$", "$4\\text{ Hz}$"], correct: 0 },
  { topic: "MCUV", text: "Una rueda incrementa su velocidad angular de $\\omega_0 = 5\\text{ rad/s}$ a $\\omega_f = 25\\text{ rad/s}$ en $4\\text{ s}$. Su aceleración angular $\\alpha$ es:", options: ["$5\\text{ rad/s}^2$", "$10\\text{ rad/s}^2$", "$2.5\\text{ rad/s}^2$", "$20\\text{ rad/s}^2$"], correct: 0 },

  // 21 - 40: Dinámica, Estática, Trabajo, Potencia y Energía
  { topic: "Leyes de Newton", text: "Sobre una masa de $m = 4\\text{ kg}$ actúa una fuerza neta de $12\\text{ N}$. La aceleración producida es:", options: ["$3\\text{ m/s}^2$", "$48\\text{ m/s}^2$", "$0.33\\text{ m/s}^2$", "$8\\text{ m/s}^2$"], correct: 0 },
  { topic: "Dinámica con Fricción", text: "Un bloque de $10\\text{ kg}$ es empujado con $50\\text{ N}$. Si la fuerza de fricción es $10\\text{ N}$, la aceleración es:", options: ["$4\\text{ m/s}^2$", "$5\\text{ m/s}^2$", "$6\\text{ m/s}^2$", "$3\\text{ m/s}^2$"], correct: 0 },
  { topic: "Dinámica - Plano Inclinado", text: "Un bloque de $m = 2\\text{ kg}$ se desliza sin fricción por un plano inclinado a $30^\\circ$ ($g = 10\\text{ m/s}^2$). La aceleración paralela al plano es:", options: ["$5\\text{ m/s}^2$", "$10\\text{ m/s}^2$", "$8.66\\text{ m/s}^2$", "$2.5\\text{ m/s}^2$"], correct: 0 },
  { topic: "Fuerza Centrípeta", text: "Una masa de $2\\text{ kg}$ gira atada a una cuerda de $1.5\\text{ m}$ con rapidez constante de $3\\text{ m/s}$. La tensión (fuerza centrípeta) es:", options: ["$12\\text{ N}$", "$18\\text{ N}$", "$6\\text{ N}$", "$9\\text{ N}$"], correct: 0 },
  { topic: "Tercera Ley de Newton", text: "Si un libro de $2\\text{ kg}$ descansa sobre una mesa ($g = 9.8\\text{ m/s}^2$), la magnitud de la fuerza normal ejercida por la mesa es:", options: ["$19.6\\text{ N}$", "$9.8\\text{ N}$", "$0\\text{ N}$", "$39.2\\text{ N}$"], correct: 0 },
  { topic: "Estática - 1ra Condición", text: "Un cuerpo se encuentra en equilibrio traslacional bajo la acción de tres fuerzas. Si dos fuerzas son $F_1 = 10\\text{ N}$ a la derecha y $F_2 = 4\\text{ N}$ a la izquierda, la tercera fuerza $F_3$ debe ser:", options: ["$6\\text{ N}$ a la izquierda", "$6\\text{ N}$ a la derecha", "$14\\text{ N}$ a la izquierda", "$10\\text{ N}$ a la izquierda"], correct: 0 },
  { topic: "Energía Cinética", text: "Un vehículo de $1200\\text{ kg}$ circula con una rapidez de $20\\text{ m/s}$. Determinar su energía cinética:", options: ["$240\\,000\\text{ J}$", "$120\\,000\\text{ J}$", "$480\\,000\\text{ J}$", "$60\\,000\\text{ J}$"], correct: 0 },
  { topic: "Estática - Torque", text: "Se aplica una fuerza perpendicular de $20\\text{ N}$ en el extremo de una llave de $0.3\\text{ m}$ de largo. El torque generado es:", options: ["$6\\text{ N}\\cdot\\text{m}$", "$66.6\\text{ N}\\cdot\\text{m}$", "$1.5\\text{ N}\\cdot\\text{m}$", "$60\\text{ N}\\cdot\\text{m}$"], correct: 0 },
  { topic: "Trabajo Mecánico", text: "Una fuerza de $30\\text{ N}$ paralela al desplazamiento mueve un cuerpo una distancia de $4\\text{ m}$. El trabajo realizado es:", options: ["$120\\text{ J}$", "$7.5\\text{ J}$", "$34\\text{ J}$", "$26\\text{ J}$"], correct: 0 },
  { topic: "Trabajo con Ángulo", text: "Una fuerza de $50\\text{ N}$ aplicada a $60^\\circ$ respecto a la horizontal desplaza un carrito $10\\text{ m}$. El trabajo mecánico es ($\\cos 60^\\circ = 0.5$):", options: ["$250\\text{ J}$", "$500\\text{ J}$", "$433\\text{ J}$", "$100\\text{ J}$"], correct: 0 },
  { topic: "Potencia Mecánica", text: "Un motor efectúa un trabajo de $2400\\text{ J}$ en un tiempo de $8\\text{ s}$. La potencia desarrollada es:", options: ["$300\\text{ W}$", "$19200\\text{ W}$", "$600\\text{ W}$", "$150\\text{ W}$"], correct: 0 },
  { topic: "Trabajo por Fricción", text: "Una fuerza de rozamiento constante de $15\\text{ N}$ actúa sobre un objeto a lo largo de un desplazamiento de $6\\text{ m}$. El trabajo de la fricción es:", options: ["$-90\\text{ J}$", "$90\\text{ J}$", "$0\\text{ J}$", "$-2.5\\text{ J}$"], correct: 0 },
  { topic: "Energía Cinética", text: "Un auto de masa $m = 1000\\text{ kg}$ avanza a una rapidez de $v = 10\\text{ m/s}$. Su energía cinética es:", options: ["$50000\\text{ J}$", "$100000\\text{ J}$", "$10000\\text{ J}$", "$5000\\text{ J}$"], correct: 0 },
  { topic: "Energía Potencial Gravitatoria", text: "Un objeto de $m = 3\\text{ kg}$ se eleva a una altura $h = 5\\text{ m}$ ($g = 10\\text{ m/s}^2$). Su energía potencial ganada es:", options: ["$150\\text{ J}$", "$15\\text{ J}$", "$30\\text{ J}$", "$75\\text{ J}$"], correct: 0 },
  { topic: "Energía Potencial Gravitatoria", text: "Una pelota de $2\\text{ kg}$ se coloca en un estante a $4\\text{ m}$ de altura sobre el piso ($g = 9.8\\text{ m/s}^2$). Su energía potencial es:", options: ["$78.4\\text{ J}$", "$39.2\\text{ J}$", "$19.6\\text{ J}$", "$156.8\\text{ J}$"], correct: 0 },
  { topic: "Energía Elástica", text: "Un resorte de constante $k = 200\\text{ N/m}$ se comprime $x = 0.2\\text{ m}$. La energía potencial elástica almacenada es:", options: ["$4\\text{ J}$", "$40\\text{ J}$", "$8\\text{ J}$", "$2\\text{ J}$"], correct: 0 },
  { topic: "Energía Cinética", text: "Si la velocidad de un cuerpo de masa $m$ se duplica, su energía cinética se multiplica por un factor de:", options: ["$4$", "$2$", "$8$", "$16$"], correct: 0 },
  { topic: "Energía Potencial Gravitatoria", text: "Un dron de $1.5\\text{ kg}$ vuela a una altura fija de $20\\text{ m}$ ($g = 10\\text{ m/s}^2$). Su energía potencial gravitatoria respecto al suelo es:", options: ["$300\\text{ J}$", "$150\\text{ J}$", "$600\\text{ J}$", "$30\\text{ J}$"], correct: 0 },
  { topic: "Trabajo Mecánico", text: "Para elevar un cuerpo de $10\\text{ kg}$ verticalmente a velocidad constante a una altura de $3\\text{ m}$ ($g = 10\\text{ m/s}^2$), el trabajo realizado es:", options: ["$300\\text{ J}$", "$30\\text{ J}$", "$100\\text{ J}$", "$600\\text{ J}$"], correct: 0 },
  { topic: "Energía Potencial Gravitatoria", text: "Un bloque de $5\\text{ kg}$ se encuentra a una altura de $12\\text{ m}$ sobre el suelo ($g = 10\\text{ m/s}^2$). Su energía potencial gravitatoria es:", options: ["$600\\text{ J}$", "$300\\text{ J}$", "$1200\\text{ J}$", "$60\\text{ J}$"], correct: 0 },

  // 41 - 45: Conversiones y Despeje de Fórmulas (en lugar de Vectores / Producto Escalar)
  { topic: "Conversión de Unidades", text: "Una velocidad de $72\\text{ km/h}$ equivale en el Sistema Internacional a:", options: ["$20\\text{ m/s}$", "$15\\text{ m/s}$", "$25\\text{ m/s}$", "$18\\text{ m/s}$"], correct: 0 },
  { topic: "Conversión de Unidades", text: "La densidad del agua es $1\\text{ g/cm}^3$. Expresada en $\\text{kg/m}^3$ corresponde a:", options: ["$1000\\text{ kg/m}^3$", "$100\\text{ kg/m}^3$", "$10\\text{ kg/m}^3$", "$10000\\text{ kg/m}^3$"], correct: 0 },
  { topic: "Despeje de Fórmulas", text: "De la ecuación de energía elástica $E_e = \\frac{1}{2}kx^2$, al despejar la constante elástica $k$ se obtiene:", options: ["$k = \\frac{2E_e}{x^2}$", "$k = \\frac{E_e}{2x^2}$", "$k = \\sqrt{\\frac{2E_e}{x}}$", "$k = 2E_e \\cdot x^2$"], correct: 0 },
  { topic: "Despeje de Fórmulas", text: "De la fórmula de aceleración centrípeta $a_c = \\frac{v^2}{R}$, al despejar el radio $R$ resulta:", options: ["$R = \\frac{v^2}{a_c}$", "$R = v^2 \\cdot a_c$", "$R = \\frac{a_c}{v^2}$", "$R = \\sqrt{\\frac{a_c}{v}}$"], correct: 0 },
  { topic: "Despeje de Fórmulas", text: "En la ecuación de energía cinética $E_c = \\frac{1}{2}mv^2$, al despejar la rapidez $v$ se obtiene:", options: ["$v = \\sqrt{\\frac{2E_c}{m}}$", "$v = \\frac{2E_c}{m}$", "$v = \\sqrt{\\frac{E_c}{2m}}$", "$v = \\sqrt{2E_c m}$"], correct: 0 },

  // 46 - 60: Cinemática, Dinámica, Estática, Trabajo, Potencia y Energía
  { topic: "MRU Escalar", text: "Un ciclista recorre $450\\text{ m}$ en $30\\text{ s}$ a velocidad constante. Su rapidez es:", options: ["$15\\text{ m/s}$", "$12\\text{ m/s}$", "$18\\text{ m/s}$", "$20\\text{ m/s}$"], correct: 0 },
  { topic: "MRU - Tiempo", text: "Si un automóvil avanza a $25\\text{ m/s}$ con velocidad constante, el tiempo que tarda en recorrer $1\\text{ km}$ es:", options: ["$40\\text{ s}$", "$25\\text{ s}$", "$50\\text{ s}$", "$20\\text{ s}$"], correct: 0 },
  { topic: "MRUV Escalar", text: "Un móvil parte del reposo con aceleración constante de $4\\text{ m/s}^2$. ¿Qué distancia recorre en los primeros $5\\text{ s}$?", options: ["$50\\text{ m}$", "$20\\text{ m}$", "$100\\text{ m}$", "$25\\text{ m}$"], correct: 0 },
  { topic: "MRUV Escalar", text: "Un tren que viaja a $15\\text{ m/s}$ acelera a razón de $2\\text{ m/s}^2$ durante $6\\text{ s}$. Su velocidad final es:", options: ["$27\\text{ m/s}$", "$21\\text{ m/s}$", "$30\\text{ m/s}$", "$18\\text{ m/s}$"], correct: 0 },
  { topic: "Caída Libre", text: "Un objeto se deja caer desde el reposo ($g = 9.8\\text{ m/s}^2$). Su rapidez al cabo de $3\\text{ s}$ es:", options: ["$29.4\\text{ m/s}$", "$19.6\\text{ m/s}$", "$9.8\\text{ m/s}$", "$44.1\\text{ m/s}$"], correct: 0 },
  { topic: "Lanzamiento Vertical", text: "Una pelota es lanzada verticalmente hacia arriba con $v_0 = 20\\text{ m/s}$ ($g = 10\\text{ m/s}^2$). El tiempo total de vuelo hasta regresar al punto de lanzamiento es:", options: ["$4\\text{ s}$", "$2\\text{ s}$", "$6\\text{ s}$", "$8\\text{ s}$"], correct: 0 },
  { topic: "MCU - Período", text: "Si una rueda tiene una frecuencia de $5\\text{ Hz}$, su período $T$ es:", options: ["$0.2\\text{ s}$", "$5\\text{ s}$", "$0.5\\text{ s}$", "$2\\text{ s}$"], correct: 0 },
  { topic: "MCU - Desplazamiento Angular", text: "Una partícula gira con velocidad angular constante $\\omega = 3\\text{ rad/s}$ durante $8\\text{ s}$. El ángulo barrido es:", options: ["$24\\text{ rad}$", "$11\\text{ rad}$", "$2.67\\text{ rad}$", "$16\\text{ rad}$"], correct: 0 },
  { topic: "Leyes de Newton - Peso", text: "El peso de una caja de $15\\text{ kg}$ en la Tierra ($g = 9.8\\text{ m/s}^2$) es:", options: ["$147\\text{ N}$", "$150\\text{ N}$", "$14.7\\text{ N}$", "$1.53\\text{ N}$"], correct: 0 },
  { topic: "Dinámica con Fricción", text: "Un bloque de $5\\text{ kg}$ se desliza sobre una superficie horizontal con coeficiente de fricción cinética $\\mu_k = 0.2$ ($g = 10\\text{ m/s}^2$). La fuerza de fricción es:", options: ["$10\\text{ N}$", "$50\\text{ N}$", "$25\\text{ N}$", "$5\\text{ N}$"], correct: 0 },
  { topic: "Estática - Torque", text: "Una fuerza de $40\\text{ N}$ perpendicular a una barra produce un torque de $20\\text{ N}\\cdot\\text{m}$. La distancia del punto de aplicación al eje es:", options: ["$0.5\\text{ m}$", "$2\\text{ m}$", "$8\\text{ m}$", "$0.2\\text{ m}$"], correct: 0 },
  { topic: "Potencia Mecánica", text: "Un motor realiza un trabajo de $6000\\text{ J}$ en $1\\text{ minuto}$. Su potencia media en Watts es:", options: ["$100\\text{ W}$", "$6000\\text{ W}$", "$1000\\text{ W}$", "$360\\text{ W}$"], correct: 0 },
  { topic: "Potencia y Velocidad", text: "Un vehículo avanza a velocidad constante de $20\\text{ m/s}$ impulsado por una fuerza neta de motor de $500\\text{ N}$. La potencia desarrollada es:", options: ["$10\\,000\\text{ W}$", "$25\\text{ W}$", "$1000\\text{ W}$", "$5000\\text{ W}$"], correct: 0 },
  { topic: "Energía Elástica", text: "Si un resorte de constante $k = 500\\text{ N/m}$ almacena $10\\text{ J}$ de energía potencial elástica, su deformación $x$ es:", options: ["$0.2\\text{ m}$", "$0.04\\text{ m}$", "$0.4\\text{ m}$", "$0.1\\text{ m}$"], correct: 0 },
  { topic: "Conservación de la Energía", text: "Un objeto de $2\\text{ kg}$ se deja caer desde el reposo desde $10\\text{ m}$ de altura sin fricción ($g = 10\\text{ m/s}^2$). Su energía cinética al llegar al suelo es:", options: ["$200\\text{ J}$", "$100\\text{ J}$", "$20\\text{ J}$", "$400\\text{ J}$"], correct: 0 }
];

// ESTADO DE LA EVALUACIÓN
let examData = [];
let currentIdx = 0;
let userAnswers = new Array(TOTAL_QUESTIONS).fill(null);
let violations = 0;
let violationLog = [];
let examActive = false;
let timerInterval = null;
let remainingSeconds = INITIAL_TIME_SECONDS;
let studentData = { name: '', id: '' };
let clientIP = 'No detectada';
let lastViolationTimestamp = 0;
let securityInitialized = false;

// REFERENCIAS DOM
const accessOverlay = document.getElementById('access-overlay');
const startOverlay = document.getElementById('start-overlay');
const blockOverlay = document.getElementById('block-overlay');
const attemptBlockedOverlay = document.getElementById('attempt-blocked-overlay');
const alertBanner = document.getElementById('alert-banner');
const btnUnlock = document.getElementById('btn-unlock');

const panelExam = document.getElementById('panel-exam');
const panelSide = document.getElementById('panel-side');
const panelResults = document.getElementById('panel-results');

const qTopic = document.getElementById('q-topic');
const qNumber = document.getElementById('q-number');
const qText = document.getElementById('q-text');
const optionsBox = document.getElementById('options-box');

const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');
const btnFinish = document.getElementById('btn-finish');

const questionsGrid = document.getElementById('questions-grid');
const progressBar = document.getElementById('progress-bar');
const progVal = document.getElementById('prog-val');
const timerDisplay = document.getElementById('timer');

// INICIALIZACIÓN
document.addEventListener('DOMContentLoaded', async () => {
    await fetchClientIP();
    buildGrid();

    btnUnlock.addEventListener('click', unlockExam);
    btnPrev.addEventListener('click', () => navigate(-1));
    btnNext.addEventListener('click', () => navigate(1));
    btnFinish.addEventListener('click', () => {
        if (confirm('¿Desea dar por finalizada la evaluación? Esto cerrará la prueba.')) {
            finishExam('Finalizado por el estudiante.');
        }
    });

    document.getElementById('btn-unlock-feedback').addEventListener('click', unlockFeedback);
    document.getElementById('btn-retry-exam').addEventListener('click', startAdditionalAttempt);

    // 1. Verificar si hay una sesión activa sin terminar (autoguardado tras recargar F5)
    if (localStorage.getItem('eval_inProgress') === 'true') {
        restoreExamSession();
        return;
    }

    // 2. Verificar si ya se agotaron los 2 intentos (por IP o dispositivo)
    if (isIpOrDeviceBlocked()) {
        showBlockedScreen('Límite de intentos alcanzado para esta dirección IP / dispositivo.');
        return;
    }

    renderMath(document.body);
});

async function fetchClientIP() {
    try {
        const res = await fetch('https://api.ipify.org?format=json');
        const data = await res.json();
        clientIP = data.ip || 'No detectada';
    } catch {
        clientIP = localStorage.getItem('eval_cachedIP') || 'No detectada';
    }
    localStorage.setItem('eval_cachedIP', clientIP);
}

function getAttemptRecords() {
    return JSON.parse(localStorage.getItem('eval_attempt_records') || '{"byId":{},"byIP":{}}');
}

function saveAttemptRecords(records) {
    localStorage.setItem('eval_attempt_records', JSON.stringify(records));
}

function getAttemptsUsed(idValue) {
    const records = getAttemptRecords();
    const idCount = idValue ? (records.byId[idValue] || 0) : 0;
    const ipCount = clientIP !== 'No detectada' ? (records.byIP[clientIP] || 0) : 0;
    return Math.max(idCount, ipCount);
}

function isIpOrDeviceBlocked() {
    const records = getAttemptRecords();
    const ipCount = clientIP !== 'No detectada' ? (records.byIP[clientIP] || 0) : 0;
    return ipCount >= MAX_ATTEMPTS;
}

function showBlockedScreen(msg) {
    accessOverlay.classList.add('hidden');
    startOverlay.classList.add('hidden');
    attemptBlockedOverlay.classList.remove('hidden');
    document.getElementById('blocked-student-info').innerText = `${msg} (IP: ${clientIP})`;
}

/* CLAVE DE ACCESO INICIAL (CENES2026) */
function verifyAccessPassword() {
    const input = document.getElementById('access-password').value.trim();
    const err = document.getElementById('access-error');
    if (input === ACCESS_PASSWORD) {
        err.classList.add('hidden');
        accessOverlay.classList.add('hidden');
        startOverlay.classList.remove('hidden');

        const used = getAttemptsUsed('');
        document.getElementById('attempt-indicator').innerText =
            used === 0 ? 'Intento 1 de 2 (Oficial)' : 'Intento 2 de 2 (Adicional)';
    } else {
        err.classList.remove('hidden');
    }
}

/* ALEATORIZACIÓN */
function shuffleArray(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

function prepareRandomExam() {
    const shuffledQuestions = shuffleArray(rawExamData);
    examData = shuffledQuestions.map(q => {
        const correctText = q.options[q.correct];
        const shuffledOptions = shuffleArray(q.options);
        const newCorrectIdx = shuffledOptions.indexOf(correctText);
        return {
            topic: q.topic,
            text: q.text,
            options: shuffledOptions,
            correct: newCorrectIdx
        };
    });
}

function handleStartExam() {
    const nameInput = document.getElementById('student-name').value.trim();
    const idInput = document.getElementById('student-id').value.trim();

    if (!nameInput || !idInput) {
        alert("Por favor complete los campos de Nombre y Cédula.");
        return;
    }

    if (getAttemptsUsed(idInput) >= MAX_ATTEMPTS) {
        showBlockedScreen(`Cédula ${idInput} sin intentos disponibles.`);
        return;
    }

    studentData = { name: nameInput, id: idInput };
    document.getElementById('student-info-display').innerText = `Estudiante: ${studentData.name} (${studentData.id})`;

    userAnswers = new Array(TOTAL_QUESTIONS).fill(null);
    violations = 0;
    violationLog = [];
    currentIdx = 0;
    remainingSeconds = INITIAL_TIME_SECONDS;

    prepareRandomExam();
    enterFullscreen();
    startOverlay.classList.add('hidden');
    examActive = true;

    // Guardar marca de tiempo exacta de fin para que el tiempo NO se reinicie al recargar
    const endTime = Date.now() + (INITIAL_TIME_SECONDS * 1000);
    localStorage.setItem('eval_endTime', endTime.toString());
    localStorage.setItem('eval_inProgress', 'true');

    saveStateToStorage();
    startTimer();
    setupSecurity();
    updateProgressUI();
    renderQuestion();
}

/* RESTAURACIÓN DE SESIÓN SI RECARGA LA PÁGINA */
function restoreExamSession() {
    studentData = JSON.parse(localStorage.getItem('eval_studentData') || '{"name":"","id":""}');
    examData = JSON.parse(localStorage.getItem('eval_examData') || '[]');
    userAnswers = JSON.parse(localStorage.getItem('eval_userAnswers') || JSON.stringify(new Array(TOTAL_QUESTIONS).fill(null)));
    currentIdx = parseInt(localStorage.getItem('eval_currentIdx') || '0', 10);
    violations = parseInt(localStorage.getItem('eval_violations') || '0', 10);
    violationLog = JSON.parse(localStorage.getItem('eval_violationLog') || '[]');

    const savedEndTime = parseInt(localStorage.getItem('eval_endTime') || '0', 10);
    remainingSeconds = Math.max(0, Math.floor((savedEndTime - Date.now()) / 1000));

    accessOverlay.classList.add('hidden');
    startOverlay.classList.add('hidden');
    document.getElementById('student-info-display').innerText = `Estudiante: ${studentData.name} (${studentData.id})`;

    if (remainingSeconds <= 0) {
        finishExam('Tiempo finalizado mientras la página estaba cerrada.');
        return;
    }

    if (violations >= MAX_VIOLATIONS) {
        finishExam('Examen cancelado por acumular 3 infracciones.');
        return;
    }

    examActive = true;
    setupSecurity();
    updateTimerDisplay();
    updateProgressUI();
    renderQuestion();
    startTimer();

    // Al recargar, exigir volver a pantalla completa
    blockOverlay.classList.remove('hidden');
}

function saveStateToStorage() {
    localStorage.setItem('eval_userAnswers', JSON.stringify(userAnswers));
    localStorage.setItem('eval_currentIdx', currentIdx.toString());
    localStorage.setItem('eval_violations', violations.toString());
    localStorage.setItem('eval_violationLog', JSON.stringify(violationLog));
    localStorage.setItem('eval_studentData', JSON.stringify(studentData));
    localStorage.setItem('eval_examData', JSON.stringify(examData));
}

/* RENDERIZADO SEGURO DE ECUACIONES (KATEX) */
function renderMath(targetElement) {
    if (!targetElement) return;
    const executeRender = () => {
        if (window.renderMathInElement) {
            renderMathInElement(targetElement, {
                delimiters: [
                    { left: '$$', right: '$$', display: true },
                    { left: '$', right: '$', display: false }
                ],
                throwOnError: false
            });
        }
    };

    if (window.renderMathInElement) {
        executeRender();
    } else {
        setTimeout(executeRender, 300);
    }
}

function unlockExam() {
    blockOverlay.classList.add('hidden');
    enterFullscreen();
}

function renderQuestion() {
    const q = examData[currentIdx];
    qTopic.innerText = q.topic;
    qNumber.innerText = `Pregunta ${currentIdx + 1} de ${TOTAL_QUESTIONS}`;
    qText.innerHTML = q.text;

    optionsBox.innerHTML = '';
    q.options.forEach((optText, i) => {
        const btn = document.createElement('button');
        btn.className = `option-btn ${userAnswers[currentIdx] === i ? 'selected' : ''}`;
        btn.innerHTML = `<span class="opt-index">${String.fromCharCode(65 + i)}</span><span>${optText}</span>`;
        btn.onclick = () => selectOption(i);
        optionsBox.appendChild(btn);
    });

    renderMath(qText);
    renderMath(optionsBox);

    btnPrev.disabled = currentIdx === 0;
    btnNext.innerText = currentIdx === TOTAL_QUESTIONS - 1 ? 'Finalizar ►' : 'Siguiente ►';
    updateGridUI();
    saveStateToStorage();
}

function selectOption(index) {
    userAnswers[currentIdx] = index;
    renderQuestion();
    updateProgressUI();
    saveStateToStorage();
}

function navigate(dir) {
    if (currentIdx + dir >= 0 && currentIdx + dir < TOTAL_QUESTIONS) {
        currentIdx += dir;
        renderQuestion();
    } else if (currentIdx + dir === TOTAL_QUESTIONS) {
        if (confirm('¿Desea dar por finalizada la evaluación?')) {
            finishExam('Finalizado por el estudiante.');
        }
    }
}

function buildGrid() {
    questionsGrid.innerHTML = '';
    for (let i = 0; i < TOTAL_QUESTIONS; i++) {
        const btn = document.createElement('button');
        btn.className = 'grid-btn';
        btn.innerText = i + 1;
        btn.onclick = () => {
            currentIdx = i;
            renderQuestion();
        };
        questionsGrid.appendChild(btn);
    }
}

function updateGridUI() {
    const btns = questionsGrid.children;
    for (let i = 0; i < TOTAL_QUESTIONS; i++) {
        btns[i].className = 'grid-btn';
        if (userAnswers[i] !== null) btns[i].classList.add('answered');
        if (i === currentIdx) btns[i].classList.add('active');
    }
}

function updateProgressUI() {
    const count = userAnswers.filter(a => a !== null).length;
    progVal.innerText = `${count} / ${TOTAL_QUESTIONS}`;
    progressBar.style.width = `${(count / TOTAL_QUESTIONS) * 100}%`;
}

function updateTimerDisplay() {
    const m = Math.floor(remainingSeconds / 60);
    const s = remainingSeconds % 60;
    timerDisplay.innerText = `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

function startTimer() {
    if (timerInterval) clearInterval(timerInterval);
    const endTime = parseInt(localStorage.getItem('eval_endTime') || (Date.now() + remainingSeconds * 1000).toString(), 10);

    timerInterval = setInterval(() => {
        remainingSeconds = Math.max(0, Math.floor((endTime - Date.now()) / 1000));
        updateTimerDisplay();

        if (remainingSeconds <= 0) {
            clearInterval(timerInterval);
            finishExam('¡Tiempo finalizado! El examen fue enviado automáticamente.');
        }
    }, 1000);
}

function finishExam(reasonMessage = '') {
    if (!examActive && localStorage.getItem('eval_inProgress') !== 'true') return;
    examActive = false;
    clearInterval(timerInterval);
    exitFullscreen();

    localStorage.setItem('eval_inProgress', 'false');

    // Registrar intento consumido por Cédula y por IP
    const records = getAttemptRecords();
    if (studentData.id) {
        records.byId[studentData.id] = (records.byId[studentData.id] || 0) + 1;
    }
    if (clientIP !== 'No detectada') {
        records.byIP[clientIP] = (records.byIP[clientIP] || 0) + 1;
    }
    saveAttemptRecords(records);

    panelExam.classList.add('hidden');
    panelSide.classList.add('hidden');
    blockOverlay.classList.add('hidden');
    panelResults.classList.remove('hidden');

    if (reasonMessage && reasonMessage !== 'Finalizado por el estudiante.') {
        const msgEl = document.getElementById('time-up-msg');
        msgEl.innerText = reasonMessage;
        msgEl.classList.remove('hidden');
    }

    let score = 0;
    userAnswers.forEach((ans, i) => {
        if (examData[i] && ans === examData[i].correct) score++;
    });

    const grade10 = ((score / TOTAL_QUESTIONS) * 10).toFixed(2);

    document.getElementById('student-results-badge').innerText =
        `Estudiante: ${studentData.name} | Cédula: ${studentData.id} | IP: ${clientIP}`;
    document.getElementById('res-score').innerText = `${score} / ${TOTAL_QUESTIONS}`;
    document.getElementById('res-grade10').innerText = `${grade10} / 10`;
    document.getElementById('res-violations').innerText = violations;

    // Mostrar registro de infracciones (hora y qué intentó hacer)
    const logBox = document.getElementById('violations-log-box');
    logBox.innerHTML = '';
    if (violationLog.length === 0) {
        logBox.innerHTML = `<div class="violation-ok">✅ No se registraron intentos de copia ni infracciones durante la prueba.</div>`;
    } else {
        violationLog.forEach((v, idx) => {
            const div = document.createElement('div');
            div.className = 'violation-log-item';
            div.innerHTML = `<strong>Infracción ${idx + 1}</strong> — Hora: <strong>${v.time}</strong> | Motivo: ${v.reason}`;
            logBox.appendChild(div);
        });
    }

    // Mostrar botón para intento adicional si aún le queda 1
    const used = getAttemptsUsed(studentData.id);
    const retryContainer = document.getElementById('retry-container');
    if (used < MAX_ATTEMPTS) {
        retryContainer.classList.remove('hidden');
    } else {
        retryContainer.classList.add('hidden');
    }

    // Preparar contenido de retroalimentación (oculto hasta poner LUIS2026)
    const reviewBox = document.getElementById('review-box');
    reviewBox.innerHTML = '';
    examData.forEach((q, i) => {
        const isCorrect = userAnswers[i] === q.correct;
        const item = document.createElement('div');
        item.className = `review-item ${isCorrect ? 'correct' : 'incorrect'}`;
        item.innerHTML = `
            <strong style="color: var(--text-muted); font-size: 0.85rem;">PREGUNTA ${i + 1} (${q.topic})</strong>
            <p style="font-weight: 600; margin-top: 0.25rem;">${q.text}</p>
            <p style="margin-top: 0.5rem; font-size: 0.9rem;">Respuesta elegida: ${userAnswers[i] !== null ? q.options[userAnswers[i]] : '<em>Sin responder</em>'}</p>
            <p style="color: var(--success); font-weight: 600; font-size: 0.9rem;">Respuesta correcta: ${q.options[q.correct]}</p>
        `;
        reviewBox.appendChild(item);
    });
}

function unlockFeedback() {
    const pass = document.getElementById('feedback-password').value.trim();
    const err = document.getElementById('feedback-error');
    if (pass === FEEDBACK_PASSWORD) {
        err.classList.add('hidden');
        document.getElementById('feedback-gate').classList.add('hidden');
        const reviewBox = document.getElementById('review-box');
        reviewBox.classList.remove('hidden');
        renderMath(reviewBox);
    } else {
        err.classList.remove('hidden');
    }
}

function startAdditionalAttempt() {
    if (getAttemptsUsed(studentData.id) >= MAX_ATTEMPTS) {
        showBlockedScreen('Ya no quedan intentos adicionales disponibles.');
        return;
    }
    panelResults.classList.add('hidden');
    panelExam.classList.remove('hidden');
    panelSide.classList.remove('hidden');
    document.getElementById('time-up-msg').classList.add('hidden');
    document.getElementById('feedback-gate').classList.remove('hidden');
    document.getElementById('review-box').classList.add('hidden');
    document.getElementById('feedback-password').value = '';
    document.getElementById('attempt-indicator').innerText = 'Intento 2 de 2 (Adicional)';
    startOverlay.classList.remove('hidden');
}

/* PROTOCOLOS DE SEGURIDAD (SIN FALSOS POSITIVOS AL CAMBIAR DE PREGUNTA) */
function setupSecurity() {
    if (securityInitialized) return;
    securityInitialized = true;

    // Bloquear clic derecho sin penalizar si fue un toque accidental entre casilleros
    document.addEventListener('contextmenu', e => {
        if (!examActive) return;
        e.preventDefault();
        if (e.target.closest('#q-text') || e.target.closest('#options-box')) {
            registerViolation('Clic derecho sobre el contenido de la pregunta (intento de copiar)');
        }
    });

    document.addEventListener('copy', e => {
        if (!examActive) return;
        e.preventDefault();
        registerViolation('Intento de copiar texto (Copy)');
    });

    document.addEventListener('cut', e => {
        if (!examActive) return;
        e.preventDefault();
        registerViolation('Intento de cortar texto (Cut)');
    });

    document.addEventListener('paste', e => {
        if (!examActive) return;
        e.preventDefault();
        registerViolation('Intento de pegar texto (Paste)');
    });

    window.addEventListener('keydown', e => {
        if (!examActive) return;
        const k = e.key.toLowerCase();
        if (e.key === 'PrintScreen') {
            e.preventDefault();
            registerViolation('Intento de captura de pantalla (PrintScreen)');
        } else if (e.key === 'F12') {
            e.preventDefault();
            registerViolation('Intento de abrir herramientas de desarrollador (F12)');
        } else if (e.ctrlKey && ['c', 'u', 's', 'p', 'a'].includes(k)) {
            e.preventDefault();
            registerViolation(`Atajo de teclado bloqueado (Ctrl + ${k.toUpperCase()})`);
        }
    });

    // Solo contar como cambio de pestaña/ventana si REALMENTE se sale de la pestaña
    document.addEventListener('visibilitychange', () => {
        if (document.hidden && examActive) {
            registerViolation('Cambio de pestaña o minimización del navegador');
        }
    });

    window.addEventListener('blur', () => {
        setTimeout(() => {
            if (examActive && !document.hasFocus() && !document.hidden) {
                registerViolation('Cambio de ventana fuera del examen');
            }
        }, 150);
    });

    document.addEventListener('fullscreenchange', () => {
        if (!document.fullscreenElement && examActive && startOverlay.classList.contains('hidden')) {
            blockOverlay.classList.remove('hidden');
            registerViolation('Salida de pantalla completa (Escape u otra acción)');
        }
    });

    history.pushState(null, null, location.href);
    window.onpopstate = () => history.go(1);
}

function registerViolation(reason = 'Intento de copia o salida detectada') {
    if (!examActive) return;
    const now = Date.now();
    if (now - lastViolationTimestamp < 1200) return;
    lastViolationTimestamp = now;

    violations++;
    const timeStr = new Date().toLocaleTimeString('es-EC', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    violationLog.push({ time: timeStr, reason });
    saveStateToStorage();

    if (violations >= MAX_VIOLATIONS) {
        alertBanner.innerText = "❌ PRUEBA CERRADA: Se alcanzó el límite máximo de 3 intentos de copia/infracciones.";
        alertBanner.classList.remove('hidden');
        finishExam('Examen cerrado automáticamente por acumular 3 intentos de copia / infracciones de seguridad.');
        return;
    }

    alertBanner.innerText = `⚠️ INFRACCIÓN ${violations}/${MAX_VIOLATIONS}: Estás intentando copiar o salir (${reason}). Continúa con la prueba.`;
    alertBanner.classList.remove('hidden');
    setTimeout(() => alertBanner.classList.add('hidden'), 4500);
}

function enterFullscreen() {
    const el = document.documentElement;
    if (!document.fullscreenElement) {
        if (el.requestFullscreen) {
            el.requestFullscreen().catch(() => {});
        } else if (el.webkitRequestFullscreen) {
            el.webkitRequestFullscreen();
        }
    }
}

function exitFullscreen() {
    if (document.fullscreenElement) {
        if (document.exitFullscreen) {
            document.exitFullscreen().catch(() => {});
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        }
    }
}