/** @typedef {'panel' | 'comunidad'} ResultCategory */

/**
 * @typedef {Object} EsposoBotResultItem
 * @property {string} id
 * @property {ResultCategory} category
 * @property {string} badge
 * @property {string} title
 * @property {string} caption
 * @property {string} webp
 * @property {string} jpg
 * @property {number} width
 * @property {number} height
 * @property {string} alt
 */

/** @type {EsposoBotResultItem[]} */
export const ESPOSOBOT_RESULTS = [
	{
		id: 'panel-real-01',
		category: 'panel',
		badge: 'Panel Cuenta Real',
		title: 'Jornada Real · 14 Operaciones en Nube',
		caption:
			'Interfaz oficial de EsposoBot en Telegram mostrando ejecución en cuenta Real, selector Práctica/Real e historial con operaciones positivas y negativas.',
		webp: '/assets/esposobot-results/esposobot-panel-01.webp',
		jpg: '/assets/esposobot-results/esposobot-panel-01.jpg',
		width: 720,
		height: 1557,
		alt: 'Captura de la interfaz de EsposoBot en Telegram en modo Cuenta Real con 14 operaciones del día e historial visible'
	},
	{
		id: 'panel-real-02',
		category: 'panel',
		badge: 'Panel Cuenta Real',
		title: 'Ejecución Automática · NZD/CHF, WTI y Cacao',
		caption:
			'Bot encendido en la nube operando de forma autónoma sobre activos OTC mientras Telegram permanece cerrado.',
		webp: '/assets/esposobot-results/esposobot-panel-02.webp',
		jpg: '/assets/esposobot-results/esposobot-panel-02.jpg',
		width: 720,
		height: 1557,
		alt: 'Captura de EsposoBot en modo Real mostrando operaciones recientes en NZD/CHF, Petróleo WTI y Cacao'
	},
	{
		id: 'panel-real-03',
		category: 'panel',
		badge: 'Panel Cuenta Real',
		title: 'Control de Importe y Límites Diarios',
		caption:
			'El usuario define su propio importe por operación y puede encender o pausar el sistema en un toque desde el teléfono.',
		webp: '/assets/esposobot-results/esposobot-panel-03.webp',
		jpg: '/assets/esposobot-results/esposobot-panel-03.jpg',
		width: 720,
		height: 1557,
		alt: 'Captura de EsposoBot en modo Cuenta Real mostrando selector de importe por operación y últimas ejecuciones en WTI, Cacao y NZD/CAD'
	},
	{
		id: 'panel-practica-04',
		category: 'panel',
		badge: 'Modo Práctica (Demo)',
		title: 'Validación Previa en Cuenta Demo',
		caption:
			'Antes de activar capital real, cada usuario puede probar EsposoBot libremente en cuenta Práctica sin arriesgar dinero.',
		webp: '/assets/esposobot-results/esposobot-panel-04-practica.webp',
		jpg: '/assets/esposobot-results/esposobot-panel-04-practica.jpg',
		width: 360,
		height: 508,
		alt: 'Captura de EsposoBot funcionando en cuenta de Práctica con 4 operaciones ejecutadas y control de importe configurable'
	},
	{
		id: 'panel-historial-05',
		category: 'panel',
		badge: 'Historial Completo',
		title: 'Registro Transparente Operación por Operación',
		caption:
			'Detalle cronológico en Plata, Café, GBP/JPY, GBP/NZD, WTI, Azúcar, Algodón y NZD/CHF con fecha, hora, importe y resultado exacto.',
		webp: '/assets/esposobot-results/esposobot-panel-05-historial.webp',
		jpg: '/assets/esposobot-results/esposobot-panel-05-historial.jpg',
		width: 720,
		height: 960,
		alt: 'Historial detallado de operaciones de EsposoBot mostrando activos, hora exacta, importe por operación y resultado transparente'
	},
	{
		id: 'comunidad-01',
		category: 'comunidad',
		badge: 'Comunidad · EsposoBot',
		title: 'Alumno #1 — Primeras Sesiones en Cuenta Real',
		caption:
			'Reporte directo en Telegram tras iniciar el bot en su propia cuenta con ejecución registrada en Petróleo WTI (identidad protegida).',
		webp: '/assets/esposobot-results/esposobot-comunidad-01.webp',
		jpg: '/assets/esposobot-results/esposobot-comunidad-01.jpg',
		width: 480,
		height: 812,
		alt: 'Mensaje real de un alumno de la comunidad en Telegram compartiendo captura de EsposoBot con nombre difuminado por privacidad'
	},
	{
		id: 'comunidad-02',
		category: 'comunidad',
		badge: 'Comunidad · EsposoBot',
		title: 'Alumno #2 — Operando en Cuenta Propia (0% Custodia)',
		caption:
			'Testimonio espontáneo destacando el funcionamiento directo sobre su propia cuenta en Exnova sin ceder custodia de fondos (identidad protegida).',
		webp: '/assets/esposobot-results/esposobot-comunidad-02.webp',
		jpg: '/assets/esposobot-results/esposobot-comunidad-02.jpg',
		width: 589,
		height: 1280,
		alt: 'Mensaje de comunidad en Telegram mostrando panel de EsposoBot en cuenta propia con nombre y foto de perfil difuminados'
	},
	{
		id: 'comunidad-03',
		category: 'comunidad',
		badge: 'Comunidad · Academia',
		title: 'Alumno #3 — Acompañamiento y Evolución en Plataforma',
		caption:
			'Seguimiento directo con soporte de la academia y verificación de progreso en su cuenta personal del bróker (identidad y datos protegidos).',
		webp: '/assets/esposobot-results/esposobot-comunidad-03.webp',
		jpg: '/assets/esposobot-results/esposobot-comunidad-03.jpg',
		width: 589,
		height: 1280,
		alt: 'Conversación real de seguimiento en Telegram con nombre, foto de perfil y datos del bróker difuminados por privacidad'
	},
	{
		id: 'comunidad-04',
		category: 'comunidad',
		badge: 'Comunidad · EsposoBot',
		title: 'Alumno #4 — Control de Importe y Pausa Manual',
		caption:
			'Usuario operando con control manual del interruptor de pausa y consulta de gestión de riesgo acorde a su capital propio (identidad protegida).',
		webp: '/assets/esposobot-results/esposobot-comunidad-04.webp',
		jpg: '/assets/esposobot-results/esposobot-comunidad-04.jpg',
		width: 589,
		height: 1280,
		alt: 'Mensaje de alumno mostrando EsposoBot en pausa tras 12 operaciones en su teléfono con identidad difuminada por privacidad'
	},
	{
		id: 'comunidad-05',
		category: 'comunidad',
		badge: 'Scripts & Academia',
		title: 'Alumno #5 — Uso del Script de la Academia',
		caption:
			'Feedback real aplicando los indicadores y scripts exclusivos de la academia con disciplina y gestión progresiva (identidad protegida).',
		webp: '/assets/esposobot-results/esposobot-comunidad-05.webp',
		jpg: '/assets/esposobot-results/esposobot-comunidad-05.jpg',
		width: 589,
		height: 1280,
		alt: 'Feedback real de alumno en Telegram compartiendo gráfica con el script de la academia y nombre difuminado por privacidad'
	}
];

export const ESPOSOBOT_PILLARS = [
	{
		icon: '🔐',
		title: '0% Custodia de Capital',
		text: 'Tu capital permanece siempre en tu cuenta personal de Exnova. Jamás nos envías fondos ni delegas retiros.'
	},
	{
		icon: '🎛️',
		title: 'Control Total en 1 Toque',
		text: 'Enciende o pausa el bot al instante, alterna entre Práctica (Demo) y Real, y fija tu propio importe y límites diarios.'
	},
	{
		icon: '🔒',
		title: 'Conexión Privada y Cifrada',
		text: 'Cada usuario conecta su propia cuenta bajo cifrado AES-256 sin compartir acceso ni credenciales con terceros.'
	},
	{
		icon: '☁️',
		title: 'Servidor Dedicado en Nube',
		text: 'Ejecución continua desde nuestra infraestructura en la nube. Sigue operando sin necesidad de dejar tu PC encendida ni Telegram abierto.'
	}
];
