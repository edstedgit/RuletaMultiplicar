// \0vite/modulepreload-polyfill.js
(function polyfill() {
	const relList = document.createElement("link").relList;
	if (relList && relList.supports && relList.supports("modulepreload")) return;
	for (const link of document.querySelectorAll("link[rel=\"modulepreload\"]")) processPreload(link);
	new MutationObserver((mutations) => {
		for (const mutation of mutations) {
			if (mutation.type !== "childList") continue;
			for (const node of mutation.addedNodes) if (node.tagName === "LINK" && node.rel === "modulepreload") processPreload(node);
		}
	}).observe(document, {
		childList: true,
		subtree: true
	});
	function getFetchOpts(link) {
		const fetchOpts = {};
		if (link.integrity) fetchOpts.integrity = link.integrity;
		if (link.referrerPolicy) fetchOpts.referrerPolicy = link.referrerPolicy;
		if (link.crossOrigin === "use-credentials") fetchOpts.credentials = "include";
		else if (link.crossOrigin === "anonymous") fetchOpts.credentials = "omit";
		else fetchOpts.credentials = "same-origin";
		return fetchOpts;
	}
	function processPreload(link) {
		if (link.ep) return;
		link.ep = true;
		const fetchOpts = getFetchOpts(link);
		fetch(link.href, fetchOpts);
	}
})();
// index.html?html-proxy&index=1.js
var canvas = document.getElementById("ruleta");
var ctx = canvas ? canvas.getContext("2d") : null;
var botonGirar = document.getElementById("girar");
var botonSiguiente = document.getElementById("siguiente");
var selectorTabla = document.getElementById("tablaElegida");
var inputNombre = document.getElementById("nombreNino");
var inputNombreModal = document.getElementById("inputNombreModal");
var contenedorRespuestas = document.getElementById("respuestas");
var botonSonido = document.getElementById("toggleSonido");
var botonIdioma = document.getElementById("toggleIdioma");
var botonModo = document.getElementById("toggleModo");
var botonHistorial = document.getElementById("verHistorial");
var modalHistorial = document.getElementById("modalHistorial");
var cerrarHistorial = document.getElementById("cerrarHistorial");
var limpiarHistorialBtn = document.getElementById("limpiarHistorial");
var compartirHistorialBtn = document.getElementById("compartirHistorial");
var listaHistorialDiv = document.getElementById("listaHistorial");
var botonRevancha = document.getElementById("btnRevancha");
var ruletaContenedorDiv = document.getElementById("ruletaContenedorDiv");
var valBadgeTabla = document.getElementById("valBadgeTabla");
var lblBadgeTabla = document.getElementById("lblBadgeTabla");
var cardPuntos = document.getElementById("cardPuntos");
var cardAciertos = document.getElementById("cardAciertos");
var cardRacha = document.getElementById("cardRacha");
var cardInsignias = document.getElementById("cardInsignias");
var modalInsignias = document.getElementById("modalInsignias");
var cerrarInsignias = document.getElementById("cerrarInsignias");
var btnCerrarInsigniasModal = document.getElementById("btnCerrarInsigniasModal");
var gridInsignias = document.getElementById("gridInsignias");
var btnAbrirAvatares = document.getElementById("btnAbrirAvatares");
var modalAvatares = document.getElementById("modalAvatares");
var cerrarAvatares = document.getElementById("cerrarAvatares");
var modalMinijuego = document.getElementById("modalMinijuego");
var btnMinijuego = document.getElementById("btnMinijuego");
var cerrarMinijuego = document.getElementById("cerrarMinijuego");
var btnMiniVerdadero = document.getElementById("btnMiniVerdadero");
var btnMiniFalso = document.getElementById("btnMiniFalso");
var btnMiniSiguiente = document.getElementById("btnMiniSiguiente");
var miniOperacion = document.getElementById("miniOperacion");
var miniMensaje = document.getElementById("miniMensaje");
var modalDesafio = document.getElementById("modalDesafio");
var modalDesafioContenido = document.getElementById("modalDesafioContenido");
var btnModoDesafio = document.getElementById("btnModoDesafio");
var cerrarDesafio = document.getElementById("cerrarDesafio");
var btnIniciarDesafio = document.getElementById("btnIniciarDesafio");
var desafioOperacion = document.getElementById("desafioOperacion");
var desafioRespuestas = document.getElementById("desafioRespuestas");
var desafioMensaje = document.getElementById("desafioMensaje");
var timerBarDesafio = document.getElementById("timerBarDesafio");
var lblDesafioTiempo = document.getElementById("lblDesafioTiempo");
var lblDesafioScore = document.getElementById("lblDesafioScore");
var lblDesafioFrenesi = document.getElementById("lblDesafioFrenesi");
var btnCopiarCodigo = document.getElementById("btnCopiarCodigo");
var btnPegarCodigo = document.getElementById("btnPegarCodigo");
var btnAbrirActivacion = document.getElementById("btnAbrirActivacion");
var btnResetTestActivacion = document.getElementById("btnResetTestActivacion");
var timerContainer = document.getElementById("timerContainer");
var timerBar = document.getElementById("timerBar");
var modalActivacion = document.getElementById("modalActivacion");
var btnCerrarActivacionHeader = document.getElementById("btnCerrarActivacionHeader");
var bannerEstadoLicencia = document.getElementById("bannerEstadoLicencia");
var timerContainerActivacion = document.getElementById("timerContainerActivacion");
var timerBarActivacion = document.getElementById("timerBarActivacion");
var inputCodigoActivacion = document.getElementById("inputCodigoActivacion");
var lblMensajeActivacionModal = document.getElementById("lblMensajeActivacionModal");
var btnValidarActivacion = document.getElementById("btnValidarActivacion");
var btnCerrarActivacion = document.getElementById("btnCerrarActivacion");
var btnGenerarSolicitud = document.getElementById("btnGenerarSolicitud");
var inputSolicitudEncriptada = document.getElementById("inputSolicitudEncriptada");
var accionesSolicitudRow = document.getElementById("accionesSolicitudRow");
var btnCopiarSolicitud = document.getElementById("btnCopiarSolicitud");
var btnCompartirSolicitud = document.getElementById("btnCompartirSolicitud");
var modalLluvia = document.getElementById("modalLluvia");
var btnLluvia = document.getElementById("btnLluvia");
var cerrarLluvia = document.getElementById("cerrarLluvia");
var btnIniciarLluvia = document.getElementById("btnIniciarLluvia");
var lluviaAreaJuego = document.getElementById("lluviaAreaJuego");
var lluviaOperacion = document.getElementById("lluviaOperacion");
var lblLluviaVidas = document.getElementById("lblLluviaVidas");
var lblLluviaPuntos = document.getElementById("lblLluviaPuntos");
var btnCambiarTema = document.getElementById("btnCambiarTema");
var btnInstalarPWA = document.getElementById("btnInstalarPWA");
var modalPWAInstall = document.getElementById("modalPWAInstall");
var cerrarPWAInstall = document.getElementById("cerrarPWAInstall");
var btnPwaAccionInstalar = document.getElementById("btnPwaAccionInstalar");
var btnPwaCerrarEntendido = document.getElementById("btnPwaCerrarEntendido");
var selectDificultadBot = document.getElementById("selectDificultadBot");
var selectDueloMeta = document.getElementById("selectDueloMeta");
var offlineBanner = document.getElementById("offlineBanner");
var modalLaberinto = document.getElementById("modalLaberinto");
var btnLaberinto = document.getElementById("btnLaberinto");
var cerrarLaberinto = document.getElementById("cerrarLaberinto");
var btnReiniciarLaberinto = document.getElementById("btnReiniciarLaberinto");
var laberintoGrid = document.getElementById("laberintoGrid");
var lblLaberintoRegla = document.getElementById("lblLaberintoRegla");
var laberintoMensaje = document.getElementById("laberintoMensaje");
var temaGlobalActual = "google";
var colorTemaTableroActual = "google";
var modoLluviaEstilo = "clasica";
var appInicializada = false;
var musicaActiva = false;
var musicaIntervalId = null;
var deferredInstallPrompt = null;
var esDispositivoIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
var laberintoTablaActual = 4;
var secuenciaCorrecta = [];
var pasoActualIndex = 0;
var laberintoCasillas = [];
var lluviaActiva = false;
var lluviaVidas = 3;
var lluviaScore = 0;
var lluviaCombo = 0;
var lluviaRachaNinja = 0;
var lluviaUltimoAciertoTiempo = 0;
var lluviaRondaInicioTiempo = 0;
var activado = false;
var girosRealizados = 0;
var activacionTimerInterval = null;
var avatarActual = "🦖";
var avataresDesbloqueados = [
	"🦖",
	"🚀",
	"🦉",
	"🤖"
];
var catalogoTienda = [
	{
		avatar: "🐱",
		costo: 20
	},
	{
		avatar: "🐶",
		costo: 40
	},
	{
		avatar: "🦊",
		costo: 70
	},
	{
		avatar: "🦁",
		costo: 100
	},
	{
		avatar: "🐼",
		costo: 175
	},
	{
		avatar: "🧙‍♂️",
		costo: 250
	},
	{
		avatar: "🤖",
		costo: 320
	},
	{
		avatar: "🦄",
		costo: 400
	},
	{
		avatar: "🚀",
		costo: 500
	},
	{
		avatar: "🐉",
		costo: 600
	},
	{
		avatar: "👑",
		costo: 800
	},
	{
		avatar: "⚡",
		costo: 1e3
	},
	{
		avatar: "💎",
		costo: 2e3
	},
	{
		avatar: "🌟",
		costo: 3e3
	},
	{
		avatar: "🔥",
		costo: 4e3
	},
	{
		avatar: "🌌",
		costo: 5e3
	}
];
var insigniasDesbloqueadas = {
	primerAcierto: false,
	rachaCinco: false,
	rachaDiez: false,
	cincuentaPuntos: false,
	cienPuntos: false,
	maestroRevancha: false,
	tabla1: false,
	tabla5: false,
	tabla10: false,
	todasTablas: false,
	velocista: false,
	leyendaRuleta: false,
	relampagoBronce: false,
	relampagoPlata: false,
	relampagoOro: false,
	lluviaEstrellas: false,
	ajedrezVictoria: false,
	agenteTrampa: false,
	maestroLaberinto: false,
	campeonDuelo: false
};
var aciertosLluviaTotal = 0;
var victoriasAjedrez = 0;
var aciertosTrampaTotal = 0;
var laberintosCompletados = 0;
var duelosGanados = 0;
var dueloCantJugadores = 2;
var dueloModoEquipos = false;
var dueloRivalIA = false;
var dueloIATimeouts = [];
var dueloConteoInterval = null;
var dueloEnConteo = false;
var dueloPuntos = [
	0,
	0,
	0,
	0
];
var dueloPuntosEquipo = [0, 0];
var DUELO_META_PUNTOS = 5;
var dueloActivo = false;
var dueloOperacionActual = {
	t: 0,
	f: 0,
	res: 0
};
var dueloRondaBloqueada = false;
var aciertosPorTabla = {
	1: 0,
	2: 0,
	3: 0,
	4: 0,
	5: 0,
	6: 0,
	7: 0,
	8: 0,
	9: 0,
	10: 0,
	11: 0,
	12: 0
};
var conteoCombinacionesExactas = {};
var recordDesafioRelampago = 0;
aciertosLluviaTotal = 0;
victoriasAjedrez = 0;
aciertosTrampaTotal = 0;
laberintosCompletados = 0;
duelosGanados = 0;
var desafioActivo = false;
var desafioTimer = null;
var desafioScoreActual = 0;
var desafioRachaActual = 0;
var desafioTablaActual = 2;
var desafioFactorActual = 2;
var miniTabla = 2;
var miniFactor = 2;
var miniRespuestaMostrada = 0;
var miniEsRealmenteCorrecta = true;
var i18n = {
	es: {
		titulo: "🎡 Ruleta de Multiplicar",
		lblNombre: "Nombre:",
		placeholderNombre: "Tu nombre",
		lblTabla: "Tabla:",
		lblBadge: "Tabla",
		lluviaTitulo: "⭐ Lluvia de Estrellas",
		lluviaBtnComenzar: "🚀 ¡Comenzar Lluvia!",
		lluviaBtnComenzarClasica: "🚀 ¡Comenzar Cascada!",
		lluviaBtnComenzarNinja: "🥷 ¡Comenzar Salto Ninja!",
		lluviaModoClasica: "🌧️ Cascada",
		lluviaModoNinja: "🥷 Salto Ninja",
		lluviaDescClasica: "🌧️ Modo Cascada: Las estrellas caen del cielo. ¡Toca la correcta antes de que toquen el suelo!",
		lluviaDescNinja: "🥷 Modo Salto Ninja: ¡Rebana o toca las estrellas voladoras al estilo Ninja Fruit!",
		lluviaCorteNinja: "¡Corte Ninja!",
		lluviaPerdisteVida: "❌ ¡Estrella correcta perdida!",
		lluviaPrepTitulo: "🧠 ¡Calcula en tu mente!",
		lluviaPrepCuenta: (s) => `¡Estrellas listas en ${s}...`,
		lluviaPrepLanza: "🥷 ¡A rebanar!",
		lluviaPrepLanzaClasica: "🌧️ ¡Atrapa la correcta!",
		lluviaFin: (puntosFin) => `⏰ ¡Juego Terminado! Conseguiste ${puntosFin} puntos ⭐.`,
		vidasTexto: (v) => `${"❤️".repeat(v)}${"🤍".repeat(3 - v)} Vidas: ${v}`,
		btnGirar: "🎯 ¡Girar la ruleta!",
		btnGirando: "🎯 Girando...",
		btnRevanchaTexto: (t, f) => `⚡ ¡Revancha pendiente! (${t} × ${f})`,
		instruccionInicial: "Elige una tabla y gira para comenzar.",
		instruccionGirando: "¡La ruleta está girando!",
		instruccionRevancha: "🧠 ¡Momento de revancha espaciada! ¿Cuánto era esto?",
		instruccionGiro: (avatar, f, t) => `${avatar} ¡Salió el ${f}! Tabla del ${t}.`,
		mensajeElegir: "Elige la respuesta correcta.",
		btnSiguiente: "Siguiente pregunta →",
		lblPuntos: "⭐ Puntos",
		lblAciertos: "✅ Aciertos",
		lblRacha: "🔥 Racha",
		lblInsignias: "🏆 Logros",
		lblRachaBase: "🔥 Racha",
		catVeloz: "Veloz 🚀",
		catDominador: "Dominador 👑",
		catNormal: "Activa",
		btnReiniciar: "🗑️ Reiniciar puntajes y nombre",
		pie: "Tablas del 1 al 12 · ¡Sigue practicando!",
		opcionMixto: "✨ Mixto (Todas)",
		historialTituloPuntos: "⭐ Desglose de Puntos por Actividad",
		historialTituloAciertos: "✅ Dominio de Tablas de Multiplicar",
		historialTituloRacha: "🔥 Resumen de Racha y Récords",
		historialVacio: "Aún no hay registros de juego.",
		btnLimpiarHistorial: "🗑️ Limpiar historial",
		btnCompartirHistorial: "📤 Compartir resumen general",
		btnCopiarCodigo: "📤 Enviar / Copiar código de respaldo",
		btnPegarCodigo: "📥 Restaurar desde código de texto",
		avatarTitulo: "👤 Elige tu Personaje",
		avatarSub: "¡Selecciona con quién quieres jugar hoy!",
		tiendaTitulo: "🛒 Tienda de Avatares",
		comprado: "✅ ¡Adquirido!",
		btnComprar: "🔓 Comprar",
		faltaPuntos: "❌ ¡Te faltan puntos ⭐!",
		msjTiendaExito: "🎉 ¡Nuevo avatar desbloqueado con éxito!",
		logrosTitulo: "🏆 Tus Medallas y Logros (20)",
		logrosBtn: "¡A seguir coleccionando!",
		msjNuevaInsignia: "🏆 ¡Nueva Insignia Desbloqueada!",
		miniTitulo: "🕵️‍♂️ ¿Correcto o Trampa?",
		miniInstruccion: "Observa la operación. ¿El resultado es verdadero o falso?",
		btnMiniVerdadero: "✅ ¡Correcto!",
		btnMiniFalso: "❌ ¡Es Trampa!",
		btnMiniSiguiente: "Siguiente reto →",
		miniAcierto: "🎉 ¡Excelente! ¡Descubriste la verdad!",
		miniError: (real) => `❌ ¡Caíste en la trampa! El resultado real era ${real}.`,
		desafioTitulo: "⚡ ¡DESAFÍO RELÁMPAGO 60s! ⚡",
		desafioBtnComenzar: "🚀 ¡COMENZAR FRENESÍ!",
		desafioBtnJugarOtra: "⚡ ¡Jugar otra vez!",
		desafioFin: (score, pts, nuevoRec) => `⏰ ¡TIEMPO! Acertaste ${score} operaciones. ${nuevoRec ? "🏆 ¡NUEVO RÉCORD!" : ""} +${pts} ⭐!`,
		activacionTitulo: "🔑 Registro y Activación",
		activacionSub: "Para desbloquear todas las tablas y minijuegos sin pausas, activa tu licencia por solo $20.000 COP (¡la Tabla 1 y la Tabla 2 son gratis!). WhatsApp @EdS_P",
		activacionPlaceholder: "Pega aquí tu llave de activación (ej. KEY-...)...",
		activacionSolicitudPlaceholder: "Aparecerá aquí tu código de solicitud...",
		btnGenerarSolicitud: "🔑 Generar mi código de solicitud",
		btnCopiarSolicitud: "📋 Copiar código",
		btnCompartirSolicitud: "📤 Compartir código",
		btnValidar: "✨ Validar y Activar",
		btnAbrirActivacionPendiente: "🔑 Registrar / Activar Licencia",
		btnAbrirActivacionActiva: "✅ Licencia Activada",
		activacionEstadoActiva: "✅ ¡Licencia Activa! Todas las tablas y minijuegos están desbloqueados.",
		activacionEstadoPrueba: "🔓 Modo prueba: Tablas 1 y 2 gratis (aviso cada 2 giros en otras tablas).",
		msjSolicitudCopiada: "📋 ¡Código de solicitud copiado!",
		msjClaveVacia: "⚠️ Primero pega o escribe tu llave de activación.",
		msjExitoActivacion: "✨ ¡Licencia activada con éxito! Ya puedes jugar sin límites.",
		msjErrorActivacion: "❌ Llave de activación incorrecta o no válida para este dispositivo.",
		msjCompartirSolicitud: "Mi código de activación para la Ruleta de Multiplicar es: ",
		insigniasLista: [
			{
				id: "primerAcierto",
				icono: "🎯",
				titulo: "Primer Paso",
				desc: "Consigue tu primer acierto."
			},
			{
				id: "rachaCinco",
				icono: "🚀",
				titulo: "Velocidad Luz (Nv.1)",
				desc: "Alcanza racha de 5."
			},
			{
				id: "rachaDiez",
				icono: "👑",
				titulo: "Dominador (Nv.2)",
				desc: "Alcanza racha de 10."
			},
			{
				id: "cincuentaPuntos",
				icono: "⭐",
				titulo: "Coleccionista (Nv.1)",
				desc: "Acumula 50 puntos."
			},
			{
				id: "cienPuntos",
				icono: "💎",
				titulo: "Super Estrella (Nv.2)",
				desc: "Acumula 200 puntos."
			},
			{
				id: "maestroRevancha",
				icono: "🧠",
				titulo: "Revancha Pro",
				desc: "Supera una revancha de error."
			},
			{
				id: "tabla1",
				icono: "1️⃣",
				titulo: "Iniciado del 1",
				desc: "Acierta 5 veces en la tabla 1."
			},
			{
				id: "tabla5",
				icono: "🖐️",
				titulo: "Experto del 5",
				desc: "Acierta 10 veces en la tabla 5."
			},
			{
				id: "tabla10",
				icono: "🔟",
				titulo: "Maestro del 10",
				desc: "Acierta 15 veces en la tabla 10."
			},
			{
				id: "todasTablas",
				icono: "🌐",
				titulo: "Polifacético",
				desc: "Acierta en modo Mixto."
			},
			{
				id: "velocista",
				icono: "⚡",
				titulo: "Velocista Relámpago",
				desc: "Responde rápido seguidas."
			},
			{
				id: "leyendaRuleta",
				icono: "🏆",
				titulo: "Leyenda Total",
				desc: "Logra 100 aciertos generales."
			},
			{
				id: "relampagoBronce",
				icono: "🥉",
				titulo: "Relámpago Bronce",
				desc: "10 aciertos en Desafío 60s."
			},
			{
				id: "relampagoPlata",
				icono: "🥈",
				titulo: "Relámpago Plata",
				desc: "20 aciertos en Desafío 60s."
			},
			{
				id: "relampagoOro",
				icono: "🥇",
				titulo: "Relámpago Oro",
				desc: "30 aciertos en Desafío 60s."
			},
			{
				id: "lluviaEstrellas",
				icono: "⭐",
				titulo: "Cazador Estelar",
				desc: "Consigue 5 aciertos en Lluvia de Estrellas."
			},
			{
				id: "ajedrezVictoria",
				icono: "♟️",
				titulo: "Jaque Mate Real",
				desc: "Gana una partida de Ajedrez Táctico."
			},
			{
				id: "agenteTrampa",
				icono: "🕵️‍♂️",
				titulo: "Misión Imposible",
				desc: "Descubre 5 aciertos en ¿Correcto o Trampa?."
			},
			{
				id: "maestroLaberinto",
				icono: "🗺️",
				titulo: "Guía del Laberinto",
				desc: "Completa un Laberinto Numérico."
			},
			{
				id: "campeonDuelo",
				icono: "⚔️",
				titulo: "Gladiador Cara a Cara",
				desc: "Gana un Duelo Cara a Cara a 5 puntos."
			}
		],
		frasesAcierto: [
			"¡Increíble! 🎉",
			"¡Eres un genio! 🌟",
			"¡Súper bien! 🚀",
			"¡Qué crack! 🔥",
			"¡Lo lograste! 🏆",
			"¡Imparable como un T-Rex con patineta! 🦖",
			"¡Más listo que un búho con gafas de sol! 🦉",
			"¡Tómala, matemáticas, te ganamos! 🍕",
			"¡Einstein estaría celoso de ti! 🧠",
			"¡Cerebro en modo super saiyajin! ⚡",
			"¡Esa respuesta salió más veloz que rayo láser! 💫",
			"¡Alguien denle un trofeo a esta eminencia! 👑",
			"¡Sube el volumen que la rompiste! 🎸",
			"¡Hasta la calculadora se quedó con la boca abierta! 🤖",
			"¡Qué nivel, papá! ¡Pareces hacker de películas! 💻",
			"¡Puntería perfecta, le diste al blanco cósmico! 🎯",
			"¡Ese cálculo estuvo más afilado que espada de samurái! ⚔️",
			"¡Premio Nobel de Matemáticas asegurado para ti! 🏅",
			"¡Atención torre de control, tenemos un genio volando alto! ✈️",
			"¡Boom! Acabas de destruir este problema con estilo. 😎",
			"¡Sácale chispas a ese cerebro, campeón! ⚡",
			"¡Racha imparable, nadie te detiene hoy! 🚀",
			"¡Directo al libro de los récords mundiales! 📖",
			"¡Brillando más que una estrella fugaz! ✨",
			"¡Esa mente brilla más que un diamante pulido! 💎",
			"¡Golazo matemático al ángulo! ⚽",
			"¡Súbete a la nave, nos vamos a la galaxia del saber! 🌌",
			"¡Impresionante! Tienes superpoderes numéricos. 🦸‍♂️",
			"¡Eso no lo calculaba ni una supercomputadora! 💻",
			"¡Pura dinamita pura y dura en ese cerebro! 🧨",
			"¡Felicidades, domaste a la bestia de los números! 🦁",
			"¡Legendario! Tu nombre debería estar en luces de neón. 🌟",
			"¡Baila festeja que la respuesta fue perfecta! 💃",
			"¡Chócala con los alienígenas, eres un maestro intergaláctico! 👽",
			"¡Cada vez más cerca de ser el rey del universo! 👑",
			"¡Veloz como el viento y preciso como un francotirador! 🎯",
			"¡Esa respuesta voló tan alto que tocó las nubes! ☁️",
			"¡Mente brillante detectada, activando protocolo de victoria! 🤖",
			"¡Exhibición magistral de talento puro! 🎨",
			"¡Sabor a victoria y triunfo absoluto! 🍫"
		],
		frasesError: [
			(c, t, f) => `❌ ¡Ay no! El número ${c} se escondió debajo de la cama y no quiere salir. 🛏️`,
			(c, t, f) => `❌ ¡Casi! Pero esa respuesta se fue a desayunar pizza con los extraterrestres. 🍕`,
			(c, t, f) => `❌ Ups... Era ${c}. ¡El ratón de las matemáticas se lo comió por error! 🐭`,
			(c, t, f) => `❌ ¡Cuidado! El número ${c} se disfrazó de fantasma y te engañó. 👻`,
			(c, t, f) => `❌ Cerca, cerca... Pero la respuesta correcta (${c}) andaba en monopatín. 🛹`,
			(c, t, f) => `❌ ¡Ay, carambas! El alienígena del espacio exterior se robó el ${c}. 👽`,
			(c, t, f) => `❌ Fallaste por poquito, ¡el ${c} se cayó en un charco de lodo! 🌧️`,
			(c, t, f) => `❌ Tranquilo, hasta al mejor chef se le quema la sopa. Era ${c}. 🍲`,
			(c, t, f) => `❌ ¡Rayos y centellas! El duende de los números movió el ${c} de lugar. 🧚‍♂️`,
			(c, t, f) => `❌ Casi leatintas, pero el número ${c} se metió a nadar en la piscina. 🏊‍♂️`,
			(c, t, f) => `❌ ¡ouch! El ${c} se subió a un árbol y se quedó atrapado con un gatito. 🐱`,
			(c, t, f) => `❌ ¡Trampa! El número ${c} se puso lentes oscuros para que no lo vieras. 🕶️`,
			(c, t, f) => `❌ ¡Esa estuvo cerca! El ${c} salió corriendo a comprar un helado. 🍦`,
			(c, t, f) => `❌ Vaya, vaya... El número ${c} decidió tomarse un descanso en la playa. 🏖️`
		],
		hablarPregunta: (t, f) => `¿Cuánto es ${t} por ${f}?`,
		hablarPreguntaIncognita: (t, prod) => `¿${t} por qué número da ${prod}?`,
		hablarAcierto: (n, frase, t, f, c) => `¡Muy bien ${n}! ${frase}. ${t} por ${f} es ${c}`,
		hablarError: (t, f, c) => `Casi. ${t} por ${f} es ${c}`,
		modosTiempoCortos: [
			"∞ Libre",
			"⏱️ 6s Normal",
			"⚡ 4s Rápido",
			"🚀 2s Bala"
		],
		btnTurboTexto: "⚡ Giro Rápido",
		btnIncognitaTexto: "❓ A×?=C",
		progresoTablaTexto: (t, n, dom) => dom ? `👑 Tabla ${t} dominada (${n}/12)` : `Tabla ${t}: ${n}/12 ⭐`,
		progresoMixtoTexto: (dom) => `✨ Mixto: ${dom}/12 tablas 👑`,
		alertaNombreFaltante: "👋 ¡Escribe tu nombre primero para girar!",
		tooltipHubDock: "Centro de Minijuegos (17 juegos)",
		confirmarReiniciar: "¿Quieres borrar los puntos, los aciertos, la racha y cambiar el nombre?",
		promptPegarCodigo: "Pega aquí tu código de texto de respaldo:",
		msjReiniciado: "Puntajes y historial reiniciados.",
		msjRestaurado: "¡Historial y puntajes restaurados con éxito! 🎉",
		msjCopiadoCodigo: "📤 ¡Código de respaldo copiado!",
		msjResumenCopiado: "📊 ¡Resumen general copiado para compartir!",
		textoCompartir: (n, pts, aci, racha, maxRacha, insigniasConseguidas, totalInsignias, recordDes, tablasDominadas, detalles = {}) => {
			const av = detalles.avatar ? `${detalles.avatar} ` : "";
			const lineaFecha = detalles.fecha ? `📅 ${detalles.fecha}\n` : "";
			const rangoTxt = detalles.rangoRacha ? ` (${detalles.rangoRacha})` : "";
			const partesDominio = [`${tablasDominadas}/12 dominadas`];
			if ((detalles.avanzadas || 0) > 0) partesDominio.push(`${detalles.avanzadas} avanzadas`);
			if ((detalles.iniciadas || 0) > 0) partesDominio.push(`${detalles.iniciadas} iniciadas`);
			let lineaTablas = `👑 Estado de tablas: ${partesDominio.join(" · ")}\n`;
			if (Array.isArray(detalles.dominadasLista) && detalles.dominadasLista.length > 0) lineaTablas += `   ↳ Dominadas: ${detalles.dominadasLista.map((num) => `Tabla ${num}`).join(", ")}\n`;
			const extras = [];
			if (typeof detalles.precision === "number") {
				const partidasTxt = detalles.totalPartidas ? ` (${detalles.totalPartidas} jugadas)` : "";
				extras.push(`🎯 Precisión reciente: ${detalles.precision}%${partidasTxt}`);
			}
			if (typeof detalles.exploradas === "number" && detalles.exploradas > 0) extras.push(`📊 Tabla Pitagórica: ${detalles.exploradas}/144 casillas`);
			if (Array.isArray(detalles.minijuegos) && detalles.minijuegos.length > 0) extras.push(`🎮 Minijuegos: ${detalles.minijuegos.join(" · ")}`);
			if (detalles.misionesHoy) extras.push(`🎯 Misiones de hoy: ${detalles.misionesHoy}`);
			if (Array.isArray(detalles.repasarLista) && detalles.repasarLista.length > 0) extras.push(`⚠️ Por repasar: ${detalles.repasarLista.map((num) => `Tabla ${num}`).join(", ")}`);
			else if (detalles.tablaReforzar) extras.push(`📌 Por reforzar: Tabla del ${detalles.tablaReforzar}`);
			const bloqueExtra = extras.length > 0 ? extras.join("\n") + "\n" : "";
			return `🌟 ¡Reporte de Progreso de ${av}${n || "campeón/a"} en la Ruleta! 🎡\n` + lineaFecha + `----------------------------------\n⭐ Puntos acumulados: ${pts}\n✅ Aciertos totales: ${aci}\n🔥 Racha activa: ${racha}${rangoTxt} · Récord: ${maxRacha}\n` + lineaTablas + `⚡ Récord Relámpago 60s: ${recordDes} aciertos\n🏆 Logros desbloqueados: ${insigniasConseguidas}/${totalInsignias}\n` + bloqueExtra + "----------------------------------\n💪 ¡Cada vez más experto en las matemáticas! ¿Te atreves a superarnos? 😎";
		},
		hubTitulo: "🎮 Centro de Minijuegos",
		hubSubtitulo: "¡Elige tu desafío matemático favorito y demuestra tu poder táctico! 🚀",
		hubAjedrezTitulo: "Ajedrez Matemágico (8x8)",
		hubAjedrezDesc: "Tablas 1-12, Bot o 2P, Enroque, Jaque y más.",
		hubDesafioTitulo: "Desafío Relámpago (60s)",
		hubDesafioDesc: "Velocidad y cálculo contra el reloj.",
		hubLaberintoTitulo: "Laberinto Numérico",
		hubLaberintoDesc: "Navega siguiendo la secuencia de múltiplos.",
		hubLluviaTitulo: "Lluvia de Estrellas",
		hubLluviaDesc: "Atrapa o rebana los resultados al vuelo (Cascada o Salto Ninja).",
		hubTrampaTitulo: "¿Correcto o Trampa?",
		hubTrampaDesc: "Descubre al impostor matemático con rapidez.",
		hubCaraACaraTitulo: "Duelo Cara a Cara (2 o 4 Jugadores)",
		hubCaraACaraDesc: "Pantalla dividida con vista invertida para 2 o 4 jugadores en la misma mesa.",
		hubGlobosTitulo: "Rompe-Globos a Toda Presión",
		hubGlobosDesc: "Revienta el globo correcto antes de que vuele al cielo.",
		hubToposTitulo: "Martillazo al Topo Travieso",
		hubToposDesc: "¡PUM! Martilla al topo con el resultado correcto.",
		hubNitroTitulo: "Carrera de Nitro (Nitro Rush)",
		hubNitroDesc: "Cambia de carril y acelera hacia el resultado correcto.",
		hubGalacticaTitulo: "Defensa Galáctica (Space Defender)",
		hubGalacticaDesc: "Dispara rayos láser para pulverizar a los invasores.",
		hubFeriaTitulo: "Feria Matemática & Garra Arcade",
		hubFeriaDesc: "Tiro al blanco móvil o atrapa cápsulas premio con la garra.",
		hubDinoTitulo: "Dino Runner Matemático",
		hubDinoDesc: "Salta entre alturas, activa escudos y supera biomas épicos.",
		hubCocodriloTitulo: "Cruza el Río Cocodrilo",
		hubCocodriloDesc: "Salta entre piedras flotantes antes de que el cocodrilo te alcance.",
		hubJefeTitulo: "Batalla contra el Jefe Final",
		hubJefeDesc: "Lanza ataques críticos multiplicando rápido para derrotar jefes épicos.",
		hubEnduro51Titulo: "Enduro Tablas 5.1 (Circuito F1)",
		hubEnduro51Desc: "16 circuitos reales, 2 jugadores, clima dinámico y panel docente.",
		enduro51ModalTitulo: "🏁 Enduro Tablas 5.1 · Circuito F1",
		hubBtnJugar: "Jugar",
		hubBtnDuelo: "Duelo",
		globosTitulo: "🎈 Rompe-Globos a Toda Presión",
		globosBtnIniciar: "🚀 ¡Comenzar Rompe-Globos!",
		globosBtnReintentar: "🔄 ¡Jugar de Nuevo!",
		globosVidasTexto: (v) => `${"❤️".repeat(v)}${"💔".repeat(Math.max(0, 3 - v))} Vidas: ${v}`,
		globosComboTexto: (c) => `🔥 Combo: x${c}`,
		globosPuntosTexto: (p) => `⭐ Puntos: ${p}`,
		globosMsjEscape: "💨 ¡Se escapó el globo correcto!",
		globosMsjEquivocado: "❌ ¡Globo equivocado!",
		globosFinPartida: "🏁 ¡FIN DE PARTIDA!",
		toposTitulo: "🔨 Martillazo al Topo Travieso",
		toposBtnIniciar: "🔨 ¡Comenzar Martillazos!",
		toposBtnReintentar: "🔄 ¡Jugar de Nuevo!",
		toposVidasTexto: (v) => `${"❤️".repeat(v)}${"💔".repeat(Math.max(0, 3 - v))} Vidas: ${v}`,
		toposRachaTexto: (r) => `🔨 Racha: ${r}`,
		toposPuntosTexto: (p) => `⭐ Puntos: ${p}`,
		toposMsjEscondidos: "🕳️ ¡Se escondieron a tiempo!",
		toposMsjEquivocado: "❌ ¡Topo equivocado!",
		toposFinPartida: "🏁 ¡FIN DE PARTIDA!",
		nitroTitulo: "🏎️ Carrera de Nitro & Enduro Atari",
		nitroTabSprint: "⚡ Sprint Nitro",
		nitroTabEnduro: "🕹️ Enduro Atari 1983",
		nitroConsejo: "¡Usa flechas ⬅️ ➡️ o A/D en PC, o desliza tu dedo en la pista!",
		nitroBtnIniciar: "🏁 ¡Arrancar Carrera de Nitro!",
		nitroBtnReintentar: "🔄 ¡Correr de Nuevo!",
		nitroVidasTexto: (v) => `${"❤️".repeat(v)}${"💔".repeat(Math.max(0, 3 - v))} Vidas: ${v}`,
		nitroVelocidadTexto: (km) => `⚡ ${km} km/h`,
		nitroPuntosTexto: (p) => `⭐ Puntos: ${p}`,
		nitroMsjPasaste: "💨 ¡Pasaste de largo la meta correcta!",
		nitroMsjEquivocado: "💥 ¡Choque! Respuesta incorrecta",
		nitroFinPartida: "🏁 ¡CARRERA TERMINADA!",
		nitroPcGuia: "⌨️ PC: Flechas ⬅️ ➡️ o teclas [A] [D] • [Espacio] Arrancar",
		nitroBtnIzqTexto: "Izq",
		nitroBtnCentroTexto: "Centro",
		nitroBtnDerTexto: "Der",
		enduroDiaTexto: (d, icono) => `📅 Día ${d} ${icono}`,
		enduroRestanTexto: (r) => `🎯 Restan: ${r} 🚗`,
		enduroTiempoTexto: (s) => `⏳ ${s}s`,
		enduroConsejo: "¡Usa flechas ⬅️ ➡️ o A/D para adelantar los autos antes de la noche!",
		enduroBtnIniciar: "🕹️ ¡Arrancar Enduro Atari!",
		enduroBtnReintentar: "🔄 ¡Reintentar Enduro!",
		enduroMsjEtapa: (d) => `🏁 ¡DÍA ${d} COMPLETADO! Avanzando al siguiente clima...`,
		enduroMsjChoque: "💥 ¡Choque! Auto frenado (-3s)",
		enduroMsjTiempoAgotado: "⏱️ ¡Tiempo agotado! Fin de la carrera Enduro",
		enduroFinVictoria: (d, c, p) => `🏆 ¡Piloto Legendario! ${d} Días, ${c} Autos, ${p} Pts ⭐`,
		galacticaTitulo: "🚀 Defensa Galáctica (Space Defender)",
		galacticaBtnIniciar: "🚀 ¡Iniciar Defensa Planetaria!",
		galacticaBtnReintentar: "🔄 ¡Defender de Nuevo!",
		galacticaEscudosTexto: (v) => `${"🛡️".repeat(v)}${"💥".repeat(Math.max(0, 3 - v))} Escudos: ${v}`,
		galacticaOleadaTexto: (o) => `👾 Oleada: ${o}`,
		galacticaPuntosTexto: (p) => `⭐ Puntos: ${p}`,
		galacticaMsjInvasion: "🛸 ¡Los invasores penetraron la atmósfera!",
		galacticaMsjEquivocado: "❌ ¡Blanco incorrecto!",
		galacticaFinPartida: "🏁 ¡DEFENSA FINALIZADA!",
		feriaTitulo: "🎯 Feria Matemática & Garra Arcade",
		feriaTabTiro: "🎯 Tiro de Feria",
		feriaTabGarra: "🕹️ Garra Arcade",
		feriaBtnIniciarTiro: "🎯 ¡Abrir Caseta de Feria!",
		feriaBtnIniciarGarra: "🕹️ ¡Encender Garra Arcade!",
		feriaBtnReintentar: "🔄 ¡Jugar en la Feria otra vez!",
		feriaVidasTexto: (v) => `${"❤️".repeat(v)}${"💔".repeat(Math.max(0, 3 - v))} Vidas: ${v}`,
		feriaRachaTexto: (r, dorada) => dorada ? `✨ ¡DORADA x2! (${r})` : `🔥 Racha: ${r}`,
		feriaPuntosTexto: (p) => `⭐ Puntos: ${p}`,
		feriaBtnIzqTexto: "⬅️ Izq",
		feriaBtnSoltarTexto: "🕹️ ¡Soltar Garra!",
		feriaBtnDerTexto: "Der ➡️",
		feriaPcGuiaTiro: "🎯 Toca un blanco en movimiento o usa flechas + [Espacio]",
		feriaPcGuiaGarra: "🕹️ Mueve la garra (⬅️➡️ o arrastra) y pulsa [Espacio] para atrapar",
		feriaMsjFalloTiro: "🎯 ¡Blanco equivocado!",
		feriaMsjFalloGarra: "🧸 ¡Cápsula incorrecta! Sigue intentando",
		feriaMsjVacio: "💨 ¡Casi! La garra subió vacía",
		feriaMsjDorada: "✨ ¡RONDA DORADA x2 ACTIVADA!",
		feriaFinPartida: "🎪 ¡FERIA FINALIZADA!",
		dinoTitulo: "🦖 Dino Runner Matemático",
		dinoBtnIniciar: "🦖 ¡Correr con Dino!",
		dinoBtnReintentar: "🔄 ¡Correr de Nuevo!",
		dinoVidasTexto: (v) => `${"❤️".repeat(v)}${"💔".repeat(Math.max(0, 3 - v))} Vidas: ${v}`,
		dinoBiomaTexto: (bIdx, nv) => `${bIdx === 0 ? "🌿 Jungla" : bIdx === 1 ? "🌋 Volcán" : "🌆 Neón"} Nv.${nv}`,
		dinoPuntosTexto: (p) => `⭐ Puntos: ${p}`,
		dinoBtnAlto: "⬆️ Alto",
		dinoBtnMedio: "➡️ Medio",
		dinoBtnSuelo: "⬇️ Suelo",
		dinoPcGuia: "⌨️ PC: Flechas ⬆️ ⬇️ o [W]/[S] o [1][2][3] • Toca un carril en pantalla",
		dinoMsjEscudo: "🛡️ ¡ESCUDO TURBO ACTIVADO!",
		dinoMsjEscudoSalva: "🛡️ ¡El Escudo Turbo bloqueó el meteorito!",
		dinoMsjChoque: "☄️ ¡Meteorito! Respuesta incorrecta",
		dinoMsjNuevoBioma: (bIdx) => bIdx === 1 ? "🌋 ¡Entraste al Valle Volcánico!" : "🌆 ¡Entraste a Ciudad Cyber-Neón!",
		dinoFinPartida: "🦖 ¡CARRERA DE DINO FINALIZADA!",
		cocodriloTitulo: "🐊 Cruza el Río Cocodrilo",
		cocodriloBtnIniciar: "🐊 ¡Cruzar el Río!",
		cocodriloBtnReintentar: "🔄 ¡Cruzar de Nuevo!",
		cocodriloVidasTexto: (v) => `${"❤️".repeat(v)}${"💔".repeat(Math.max(0, 3 - v))} Vidas: ${v}`,
		cocodriloNivelTexto: (rio, paso, total) => `🐊 Río ${rio} · ${paso}/${total}`,
		cocodriloPuntosTexto: (p) => `⭐ Puntos: ${p}`,
		cocodriloPeligroLabel: "🐊 Cocodrilo:",
		cocodriloOrillaMeta: "🏝️ ¡Orilla del Tesoro! 🏁",
		cocodriloOrillaInicio: "Orilla Sur",
		cocodriloListo: "🐊 ¡Salta hacia el tesoro!",
		cocodriloPcGuia: "⌨️ PC: Teclas [1] [2] [3] o ⬅️ ⬇️ ➡️ • [Espacio] Iniciar",
		cocodriloMsjSalto: (pts) => `🪵 ¡Salto seguro! +${pts} ⭐`,
		cocodriloMsjRioSuperado: (rio) => `🏝️ ¡RÍO ${rio} CRUZADO! +35 ⭐`,
		cocodriloMsjMordida: "🐊 ¡Chomp! Piedra incorrecta",
		cocodriloMsjTiempo: "🐊 ¡Te alcanzó el cocodrilo!",
		cocodriloFinPartida: "🐊 ¡FIN DE LA TRAVESÍA!",
		jefeTitulo: "🐉 Batalla contra el Jefe Final",
		jefeBtnIniciar: "⚔️ ¡Desafiar al Jefe Final!",
		jefeBtnReintentar: "🔄 ¡Batallar de Nuevo!",
		jefeVidasTexto: (v) => `${"❤️".repeat(v)}${"💔".repeat(Math.max(0, 3 - v))} Vidas: ${v}`,
		jefeEtapaTexto: (n) => `⚔️ Jefe ${n}`,
		jefePuntosTexto: (p) => `⭐ Puntos: ${p}`,
		jefeCargaLabel: "⚡ Ataque Jefe:",
		jefeListo: "⚔️ ¡Prepárate para la batalla!",
		jefePcGuia: "⌨️ PC: Teclas [1] [2] [3] [4] para atacar • [Espacio] Iniciar",
		jefeNombres: [
			"🐉 Dragón Numérico",
			"🗿 Gólem de Hierro",
			"👾 Titán Galáctico"
		],
		jefeEstadoNormal: "🛡️ NORMAL",
		jefeEstadoFuria: "🔥 ¡FURIA!",
		jefeSuperListo: "⚡ ¡SUPER x2!",
		jefeMsjSuper: (dmg) => `⚡ ¡GOLPE CRÍTICO! -${dmg} HP`,
		jefeMsjFuria: "🔥 ¡El Jefe entró en FURIA!",
		jefeMsjEscudoRoto: "💥 ¡El Jefe te atacó! -1 ❤️",
		jefeMsjFallo: "❌ ¡Ataque bloqueado! -1 ❤️",
		jefeMsjDerrotado: (nom) => `🏆 ¡${nom} DERROTADO! +50 ⭐`,
		jefeFinPartida: "🏁 ¡BATALLA FINALIZADA!",
		pitagorasTitulo: "📊 Tabla Pitagórica Interactiva",
		pitagorasAyuda: "Tablas del 1 al 12 · Desliza tu dedo o mouse",
		pitagorasToca: "Desliza o toca una casilla",
		pitagorasBtnNormal: "🔄 Normal",
		pitagorasBtnMitad: "🪞 Mitad",
		pitagorasBtnIguales: "🔍 Iguales",
		pitagorasBtnCalor: "🔥 Difíciles",
		pitagorasBtnTapar: "🙈 Tapar",
		pitagorasBtnReto: "🎯 Reto",
		pitagorasPie: "👆 Desliza tu dedo o mouse para explorar con música · Toca un borde (1-12) para oír su serie",
		pitagorasPracticar: (n) => `🎡 Practicar ×${n}`,
		pitagorasCuadradoPerfecto: (p) => `⭐ ¡Cuadrado perfecto! · Área: ${p}`,
		pitagorasConmutativa: (c, f, p) => `🪞 Espejo: ${c}×${f} = ${p} · Área ${p}`,
		pitagorasHablar: (f, c, p) => `${f} por ${c} es ${p}`,
		dueloTitulo: "⚔️ Duelo Cara a Cara (2 o 4 Jugadores)",
		dueloP1: "Jugador 1",
		dueloP2: "Jugador 2",
		dueloP3: "Jugador 3",
		dueloP4: "Jugador 4",
		dueloOpt2P: "👥 2 Jug.",
		dueloOpt4P: "👨‍👩‍👦‍👦 4 Jug.",
		dueloOpt4PIndiv: "⚔️ 4 Indiv.",
		dueloOpt4PEquipos: "🤝 2 vs 2",
		dueloOptRivalHumano: "👥 Humano",
		dueloOptRivalIA: "🤖 vs. IA",
		dueloBotNombre: "Bot IA",
		dueloBot2Nombre: "Bot Alfa",
		dueloBot4Nombre: "Bot Beta",
		dueloConteoTag1v1: "🤖 DUELO 1 VS 1 CONTRA IA",
		dueloConteoTag4p: "🤖 4 JUGADORES VS IA",
		dueloConteoTagEquipos: "🤝 EQUIPO HUMANO VS IA",
		dueloConteoTagHumano1v1: "👥 DUELO 1 VS 1 · ¡PREPÁRENSE!",
		dueloConteoTagHumano4p: "👨‍👩‍👦‍👦 4 JUGADORES · ¡PREPÁRENSE!",
		dueloConteoTagHumanoEq: "🤝 2 VS 2 EQUIPOS · ¡PREPÁRENSE!",
		dueloConteoSub: "¡Pon tus dedos listos para multiplicar!",
		dueloConteoSubHumano: "¡Pongan sus dedos listos para multiplicar!",
		dueloConteoTip: "⚡ El más rápido en acertar gana el punto",
		dueloConteoPrep: "⏳ ¡PREPÁRATE!",
		dueloConteoConectandoIA: "🤖 Conectando IA...",
		dueloConteoGo: "⚔️ ¡A MULTIPLICAR!",
		btnDueloStart: "▶️ ¡Iniciar!",
		btnDueloStartTitle: "Iniciar duelo con cuenta regresiva",
		dueloEstadoEsperando: "⚔️ ¡Presiona Iniciar para comenzar!",
		dueloBotonListo: "▶️ ¡Listo para Iniciar!",
		dueloBotEsperando: "🤖 Bot esperando inicio...",
		dueloFeedbackAcierto: "¡CORRECTO! +1 ⭐",
		dueloFeedbackAciertoEquipo: "¡PUNTO PARA EL EQUIPO! +1 ⭐",
		dueloFeedbackRivalAcierto: (nom) => `⚡ ¡${nom} acertó primero!`,
		dueloFeedbackError: "❌ ¡INCORRECTO! ⏳ Bloqueado 1.2s",
		dueloFeedbackToastAcierto: "⭐ +1 PUNTO",
		dueloFeedbackToastError: "❌ ¡PENALIZADO 1.2s!",
		dueloOptMixto: "✨ Mixto (1-12)",
		dueloOptFacil: "🌱 Fáciles (1-5)",
		dueloOptReto: "🔥 Reto (6-12)",
		dueloBtnReiniciar: "Reiniciar partida",
		dueloGanaP1: "🏆 ¡GANA JUGADOR 1!",
		dueloGanaP2: "🏆 ¡GANA JUGADOR 2!",
		dueloGanaP3: "🏆 ¡GANA JUGADOR 3!",
		dueloGanaP4: "🏆 ¡GANA JUGADOR 4!",
		dueloGanaIA: "🤖 ¡GANA LA IA!",
		dueloGanaEq1: "🏆 ¡GANA EQUIPO 1!",
		dueloGanaEq2: "🏆 ¡GANA EQUIPO 2!",
		dueloGanaEqIA: "🤖 ¡GANA EQUIPO IA!",
		dueloGanaEqHumano: "🏆 ¡GANA EQUIPO HUMANO!",
		dueloEq1: "Equipo 1",
		dueloEq2: "Equipo 2",
		dueloVictoriaMsg: (nom, scoreTxt) => `🏆 ¡VICTORIA! ${nom} ha ganado el Duelo (${scoreTxt})`,
		dueloVictoriaEqMsg: (eqNom, scoreTxt) => `🏆 ¡VICTORIA! El ${eqNom} ha ganado el Duelo (${scoreTxt})`,
		btnHistorialDiploma: "🎓 Ver Diploma de Campeón",
		btnAbrirDiploma: "🎓 Ver Diploma de Honor",
		diplomaTitulo: "DIPLOMA DE HONOR",
		diplomaSub: "Se certifica con orgullo que",
		diplomaCuerpo: "Ha demostrado gran maestría, dedicación y agilidad en las <strong>Tablas de Multiplicar del 1 al 12</strong>.",
		diplomaPuntos: "Puntos",
		diplomaAciertos: "Aciertos",
		diplomaRacha: "Racha Máx",
		diplomaLogros: "Logros",
		diplomaFecha: "Fecha: ",
		diplomaAcademia: "Academia de Matemáticas",
		diplomaSelloGran: "GRAN",
		diplomaSelloMaestro: "MAESTRO",
		diplomaBtnCompartir: "📤 Compartir",
		diplomaBtnImprimir: "🖨️ Imprimir / PDF",
		diplomaTextoCompartir: (n, pts, racha) => `🎓 ¡CERTIFICADO DE HONOR! 🌟\n${n} ha superado con éxito las Tablas de Multiplicar en la Ruleta con ${pts} puntos ⭐ y racha récord de ${racha} 🔥. ¡Todo un genio de las matemáticas! 🏆`,
		backupModalTitulo: "💾 Respaldo y Restauración",
		backupTabHacer: "📤 Hacer Copia",
		backupTabRestaurar: "📥 Restaurar Datos",
		backupBtnCopiar: "📋 Copiar Código al Portapapeles",
		backupBtnDescargar: "💾 Descargar Archivo (.json)",
		backupBtnCompartir: "📤 Compartir por WhatsApp / Correo",
		backupInstrucciones: "Pega tu código de respaldo (empieza con <code>RULETA_BK:</code> o formato JSON) o sube tu archivo <code>.json</code> guardado:",
		backupPlaceholderRestaurar: "Pega aquí tu código de respaldo...",
		backupBtnSubir: "📂 Subir Archivo .json",
		backupBtnPegar: "📋 Pegar",
		backupBtnEjecutar: "✅ Restaurar y Cargar mis Datos",
		tooltipHub: "Centro de Minijuegos",
		tooltipHubDock: "Centro de Minijuegos (17 juegos)",
		btnAbrirHubModal: "🎮 Centro de Minijuegos (17 juegos)",
		tooltipNitro: "Minijuego: Carrera de Nitro",
		tooltipGalactica: "Minijuego: Defensa Galáctica",
		tooltipFeria: "Minijuego: Tiro al Blanco y Garra Arcade",
		tooltipDino: "Minijuego: Dino Runner Matemático",
		tooltipPitagoras: "Tabla Pitagórica",
		tooltipDuelo: "Minijuego: Duelo Cara a Cara",
		tooltipHistorial: "Ver historial",
		tooltipSonido: "Control de sonido (Efectos)",
		audioSonidoOn: "🔊 Sonido activado",
		audioSonidoOff: "🔇 Sonido desactivado",
		audioTituloOn: "Sonido: Activado",
		audioTituloOff: "Sonido: Silenciado",
		audioEstados: [{
			icono: "🔊",
			titulo: "Audio: Activado",
			toast: "🔊 Sonido activado"
		}, {
			icono: "🔇",
			titulo: "Audio: Silenciado",
			toast: "🔇 Sonido desactivado"
		}],
		tooltipAvatar: "Cambiar avatar"
	},
	en: {
		titulo: "🎡 Multiplication Wheel",
		lblNombre: "Name:",
		placeholderNombre: "Your name",
		lblTabla: "Table:",
		lblBadge: "Table",
		lluviaTitulo: "⭐ Star Rain",
		lluviaBtnComenzar: "🚀 START STAR RAIN!",
		lluviaBtnComenzarClasica: "🚀 Start Classic Rain!",
		lluviaBtnComenzarNinja: "🥷 Start Ninja Jump!",
		lluviaModoClasica: "🌧️ Classic Rain",
		lluviaModoNinja: "🥷 Ninja Jump",
		lluviaDescClasica: "🌧️ Classic Rain: Stars fall from above. Tap the right one before they land!",
		lluviaDescNinja: "🥷 Ninja Jump Mode: Slice or tap flying stars Ninja Fruit-style!",
		lluviaCorteNinja: "Ninja Slash!",
		lluviaPerdisteVida: "❌ Missed the correct star!",
		lluviaPrepTitulo: "🧠 Think the answer!",
		lluviaPrepCuenta: (s) => `Stars launch in ${s}...`,
		lluviaPrepLanza: "🥷 Slice now!",
		lluviaPrepLanzaClasica: "🌧️ Catch the star!",
		lluviaFin: (puntosFin) => `⏰ Game Over! You scored ${puntosFin} points ⭐.`,
		vidasTexto: (v) => `${"❤️".repeat(v)}${"🤍".repeat(3 - v)} Lives: ${v}`,
		btnGirar: "🎯 Spin the wheel!",
		btnGirando: "🎯 Spinning...",
		btnRevanchaTexto: (t, f) => `⚡ Pending rematch! (${t} × ${f})`,
		instruccionInicial: "Choose a table and spin to start.",
		instruccionGirando: "The wheel is spinning!",
		instruccionRevancha: "🧠 Spaced rematch time! What was this?",
		instruccionGiro: (avatar, f, t) => `${avatar} Number ${f} came up! Table of ${t}.`,
		mensajeElegir: "Choose the correct answer.",
		btnSiguiente: "Next question →",
		lblPuntos: "⭐ Points",
		lblAciertos: "✅ Correct",
		lblRacha: "🔥 Streak",
		lblInsignias: "🏆 Badges",
		lblRachaBase: "🔥 Streak",
		catVeloz: "Fast 🚀",
		catDominador: "Dominator 👑",
		catNormal: "Active",
		btnReiniciar: "🗑️ Reset scores and name",
		pie: "Tables 1 to 12 · Keep practicing!",
		opcionMixto: "✨ Mixed (All)",
		historialTituloPuntos: "⭐ Points Breakdown by Activity",
		historialTituloAciertos: "✅ Multiplication Table Mastery",
		historialTituloRacha: "🔥 Streak Summary & Records",
		historialVacio: "No game records yet.",
		btnLimpiarHistorial: "🗑️ Clear history",
		btnCompartirHistorial: "📤 Share general summary",
		btnCopiarCodigo: "📤 Send / Copy backup code",
		btnPegarCodigo: "📥 Restore from text code",
		avatarTitulo: "👤 Choose Your Character",
		avatarSub: "Select who you want to play with today!",
		tiendaTitulo: "🛒 Avatar Shop",
		comprado: "✅ Unlocked!",
		btnComprar: "🔓 Unlock",
		faltaPuntos: "❌ Not enough points ⭐!",
		msjTiendaExito: "🎉 New avatar successfully unlocked!",
		logrosTitulo: "🏆 Your Badges and Achievements (20)",
		logrosBtn: "Keep collecting!",
		msjNuevaInsignia: "🏆 New Badge Unlocked!",
		miniTitulo: "🕵️‍♂️ Correct or Trap?",
		miniInstruccion: "Look at the operation. Is the result true or false?",
		btnMiniVerdadero: "✅ Correct!",
		btnMiniFalso: "❌ It's a Trap!",
		btnMiniSiguiente: "Next challenge →",
		miniAcierto: "🎉 Awesome! You found the truth!",
		miniError: (real) => `❌ Caught in the trap! The real answer was ${real}.`,
		desafioTitulo: "⚡ 60s LIGHTNING CHALLENGE! ⚡",
		desafioBtnComenzar: "🚀 START FRENZY!",
		desafioBtnJugarOtra: "⚡ Play Again!",
		desafioFin: (score, pts, nuevoRec) => `⏰ TIME'S UP! Got ${score} correct. ${nuevoRec ? "🏆 NEW RECORD!" : ""} +${pts} ⭐!`,
		activacionTitulo: "🔑 License Registration",
		activacionSub: "To unlock all tables and minigames without pauses, activate your lifetime license for only $20,000 COP (Table 1 and Table 2 are free!). WhatsApp @EdS_P",
		activacionPlaceholder: "Paste your activation key here (e.g. KEY-...)...",
		activacionSolicitudPlaceholder: "Your device request code will appear here...",
		btnGenerarSolicitud: "🔑 Generate my request code",
		btnCopiarSolicitud: "📋 Copy code",
		btnCompartirSolicitud: "📤 Share code",
		btnValidar: "✨ Validate & Activate",
		btnAbrirActivacionPendiente: "🔑 Register / Activate License",
		btnAbrirActivacionActiva: "✅ License Activated",
		activacionEstadoActiva: "✅ License Active! All tables and minigames are unlocked.",
		activacionEstadoPrueba: "🔓 Trial mode: Tables 1 & 2 free (reminder every 2 spins on other tables).",
		msjSolicitudCopiada: "📋 Request code copied!",
		msjClaveVacia: "⚠️ Please paste or enter your activation key first.",
		msjExitoActivacion: "✨ License successfully activated! Enjoy unlimited play.",
		msjErrorActivacion: "❌ Incorrect activation key or invalid for this device.",
		msjCompartirSolicitud: "My activation code for the Multiplication Wheel is: ",
		insigniasLista: [
			{
				id: "primerAcierto",
				icono: "🎯",
				titulo: "First Step",
				desc: "Get your first correct answer."
			},
			{
				id: "rachaCinco",
				icono: "🚀",
				titulo: "Speed of Light (Lvl.1)",
				desc: "Reach a 5 streak."
			},
			{
				id: "rachaDiez",
				icono: "👑",
				titulo: "Supreme Master (Lvl.2)",
				desc: "Reach a 10 streak."
			},
			{
				id: "cincuentaPuntos",
				icono: "⭐",
				titulo: "Collector (Lvl.1)",
				desc: "Accumulate 50 points."
			},
			{
				id: "cienPuntos",
				icono: "💎",
				titulo: "Super Star (Lvl.2)",
				desc: "Accumulate 200 points."
			},
			{
				id: "maestroRevancha",
				icono: "🧠",
				titulo: "Rematch Pro",
				desc: "Conquer an error rematch."
			},
			{
				id: "tabla1",
				icono: "1️⃣",
				titulo: "Table 1 Rookie",
				desc: "Correct 5 times in table 1."
			},
			{
				id: "tabla5",
				icono: "🖐️",
				titulo: "Table 5 Expert",
				desc: "Correct 10 times in table 5."
			},
			{
				id: "tabla10",
				icono: "🔟",
				titulo: "Table 10 Master",
				desc: "Correct 15 times in table 10."
			},
			{
				id: "todasTablas",
				icono: "🌐",
				titulo: "All-Rounder",
				desc: "Correct in Mixed mode."
			},
			{
				id: "velocista",
				icono: "⚡",
				titulo: "Lightning Sprinter",
				desc: "Answer fast in a row."
			},
			{
				id: "leyendaRuleta",
				icono: "🏆",
				titulo: "Total Legend",
				desc: "Reach 100 total correct answers."
			},
			{
				id: "relampagoBronce",
				icono: "🥉",
				titulo: "Lightning Bronze",
				desc: "10 correct in 60s Challenge."
			},
			{
				id: "relampagoPlata",
				icono: "🥈",
				titulo: "Lightning Silver",
				desc: "20 correct in 60s Challenge."
			},
			{
				id: "relampagoOro",
				icono: "🥇",
				titulo: "Lightning Gold",
				desc: "30 correct in 60s Challenge."
			},
			{
				id: "lluviaEstrellas",
				icono: "⭐",
				titulo: "Star Hunter",
				desc: "Get 5 correct hits in Star Rain."
			},
			{
				id: "ajedrezVictoria",
				icono: "♟️",
				titulo: "Royal Checkmate",
				desc: "Win a Tactical Chess match."
			},
			{
				id: "agenteTrampa",
				icono: "🕵️‍♂️",
				titulo: "Mission Impossible",
				desc: "Spot 5 truths/traps in Correct or Trap."
			},
			{
				id: "maestroLaberinto",
				icono: "🗺️",
				titulo: "Maze Navigator",
				desc: "Complete a Number Maze."
			},
			{
				id: "campeonDuelo",
				icono: "⚔️",
				titulo: "Face-to-Face Champ",
				desc: "Win a Face-to-Face Duel to 5 points."
			}
		],
		frasesAcierto: [
			"Awesome! 🎉",
			"You're a genius! 🌟",
			"Great job! 🚀",
			"Super star! 🔥",
			"You did it! 🏆",
			"Unstoppable like a T-Rex on a skateboard! 🦖",
			"Smarter than an owl with sunglasses! 🦉",
			"Take that, math, we won! 🍕",
			"Einstein would be so jealous right now! 🧠",
			"Brain operating in hyper-drive mode! ⚡",
			"That answer was faster than a laser beam! 💫",
			"Somebody give this kid a trophy already! 👑",
			"Turn up the music, you totally crushed it! 🎸",
			"Even the calculator's jaw just dropped! 🤖",
			"Next-level moves! You look like a movie hacker! 💻",
			"Bullseye! You hit the cosmic target! 🎯",
			"That calculation was sharper than a samurai sword! ⚔️",
			"Math Nobel Prize guaranteed for you! 🏅",
			"Control tower, we have a genius flying high! ✈️",
			"Boom! You just destroyed this problem in style. 😎",
			"Sparks are flying from that brain, champ! ⚡",
			"Unstoppable streak, nobody can stop you today! 🚀",
			"Straight into the world records book! 📖",
			"Shining brighter than a shooting star! ✨",
			"That mind shines brighter than a polished diamond! 💎",
			"Top-corner mathematical goal! ⚽",
			"Hop on the spaceship, we're heading to knowledge galaxy! 🌌",
			"Awesome! You've got numerical superpowers. 🦸‍♂️",
			"Not even a supercomputer could calculate that fast! 💻",
			"Pure dynamite in that brain of yours! 🧨",
			"Congrats, you tamed the math beast! 🦁",
			"Legendary! Your name belongs in neon lights. 🌟",
			"Dance and celebrate, that answer was flawless! 💃",
			"High-five the aliens, you're an intergalactic master! 👽",
			"One step closer to ruling the universe! 👑",
			"Fast as the wind and sharp as a sniper! 🎯",
			"That answer flew so high it touched the clouds! ☁️",
			"Bright mind detected, activating victory protocol! 🤖",
			"A masterclass display of pure talent! 🎨",
			"The sweet taste of absolute victory! 🍫"
		],
		frasesError: [
			(c, t, f) => `❌ Oh no! Number ${c} hid under the bed and refuses to come out. 🛏️`,
			(c, t, f) => `❌ Almost! But that answer went out for pizza with aliens. 🍕`,
			(c, t, f) => `❌ Oops... It was ${c}. The math mouse ate it by mistake! 🐭`,
			(c, t, f) => `❌ Watch out! Number ${c} dressed up like a ghost and tricked you. 👻`,
			(c, t, f) => `❌ Close, so close... But the right answer (${c}) was riding a skateboard. 🛹`,
			(c, t, f) => `❌ Oh boy! An alien from outer space just stole the number ${c}. 👽`,
			(c, t, f) => `❌ Missed by a hair, number ${c} fell right into a mud puddle! 🌧️`,
			(c, t, f) => `❌ No worries, even the best chefs burn the soup sometimes. It was ${c}. 🍲`,
			(c, t, f) => `❌ Holy moly! The number goblin moved number ${c} somewhere else. 🧚‍♂️`,
			(c, t, f) => `❌ So close, but number ${c} jumped into the swimming pool for a dip. 🏊‍♂️`,
			(c, t, f) => `❌ Ouch! Number ${c} climbed up a tree and got stuck with a kitty. 🐱`,
			(c, t, f) => `❌ Tricky! Number ${c} put on sunglasses so you couldn't spot it. 🕶️`,
			(c, t, f) => `❌ That was close! Number ${c} ran out to grab an ice cream cone. 🍦`,
			(c, t, f) => `❌ Well, well... Number ${c} decided to take a little nap at the beach. 🏖️`
		],
		hablarPregunta: (t, f) => `What is ${t} times ${f}?`,
		hablarPreguntaIncognita: (t, prod) => `${t} times what equals ${prod}?`,
		hablarAcierto: (n, frase, t, f, c) => `Very good ${n}! ${frase}. ${t} times ${f} is ${c}`,
		hablarError: (t, f, c) => `Almost. ${t} times ${f} is ${c}`,
		modosTiempoCortos: [
			"∞ No limit",
			"⏱️ 6s Normal",
			"⚡ 4s Fast",
			"🚀 2s Bullet"
		],
		btnTurboTexto: "⚡ Turbo Spin",
		btnIncognitaTexto: "❓ A×?=C",
		progresoTablaTexto: (t, n, dom) => dom ? `👑 Table ${t} mastered (${n}/12)` : `Table ${t}: ${n}/12 ⭐`,
		progresoMixtoTexto: (dom) => `✨ Mixed: ${dom}/12 tables 👑`,
		alertaNombreFaltante: "👋 Please type your name before spinning!",
		tooltipHubDock: "Minigames Hub (17 games)",
		confirmarReiniciar: "Do you want to clear scores, correct answers, streak and change name?",
		promptPegarCodigo: "Paste your text backup code here:",
		msjReiniciado: "Scores reset.",
		msjRestaurado: "Scores and history successfully restored! 🎉",
		msjCopiadoCodigo: "📤 Backup code copied!",
		msjResumenCopiado: "📊 General summary copied to share!",
		textoCompartir: (n, pts, aci, racha, maxRacha, insigniasConseguidas, totalInsignias, recordDes, tablasDominadas, detalles = {}) => {
			const av = detalles.avatar ? `${detalles.avatar} ` : "";
			const lineaFecha = detalles.fecha ? `📅 ${detalles.fecha}\n` : "";
			const rangoTxt = detalles.rangoRacha ? ` (${detalles.rangoRacha})` : "";
			const partsMastery = [`${tablasDominadas}/12 mastered`];
			if ((detalles.avanzadas || 0) > 0) partsMastery.push(`${detalles.avanzadas} advanced`);
			if ((detalles.iniciadas || 0) > 0) partsMastery.push(`${detalles.iniciadas} started`);
			let lineTables = `👑 Table status: ${partsMastery.join(" · ")}\n`;
			if (Array.isArray(detalles.dominadasLista) && detalles.dominadasLista.length > 0) lineTables += `   ↳ Mastered: ${detalles.dominadasLista.map((num) => `Table ${num}`).join(", ")}\n`;
			const extras = [];
			if (typeof detalles.precision === "number") {
				const gamesTxt = detalles.totalPartidas ? ` (${detalles.totalPartidas} played)` : "";
				extras.push(`🎯 Recent accuracy: ${detalles.precision}%${gamesTxt}`);
			}
			if (typeof detalles.exploradas === "number" && detalles.exploradas > 0) extras.push(`📊 Pythagorean Table: ${detalles.exploradas}/144 cells`);
			if (Array.isArray(detalles.minijuegos) && detalles.minijuegos.length > 0) extras.push(`🎮 Minigames: ${detalles.minijuegos.join(" · ")}`);
			if (detalles.misionesHoy) extras.push(`🎯 Today's quests: ${detalles.misionesHoy}`);
			if (Array.isArray(detalles.repasarLista) && detalles.repasarLista.length > 0) extras.push(`⚠️ To review: ${detalles.repasarLista.map((num) => `Table ${num}`).join(", ")}`);
			else if (detalles.tablaReforzar) extras.push(`📌 To practice: Table of ${detalles.tablaReforzar}`);
			const bloqueExtra = extras.length > 0 ? extras.join("\n") + "\n" : "";
			return `🌟 ${av}${n || "Champion"}'s Progress Report on the Wheel! 🎡\n` + lineaFecha + `----------------------------------\n⭐ Total points: ${pts}\n✅ Correct answers: ${aci}\n🔥 Active streak: ${racha}${rangoTxt} · Best: ${maxRacha}\n` + lineTables + `⚡ 60s Lightning Record: ${recordDes} correct\n🏆 Badges unlocked: ${insigniasConseguidas}/${totalInsignias}\n` + bloqueExtra + "----------------------------------\n💪 Getting better at math every day! Can you beat this score? 😎";
		},
		hubTitulo: "🎮 Minigames Hub",
		hubSubtitulo: "Choose your favorite math challenge and test your tactical skills! 🚀",
		hubAjedrezTitulo: "Mathemagic Chess (8x8)",
		hubAjedrezDesc: "Tables 1-12, Bot or 2P, Castling, Check & more.",
		hubDesafioTitulo: "Lightning Challenge (60s)",
		hubDesafioDesc: "Speed and calculation against the clock.",
		hubLaberintoTitulo: "Number Maze",
		hubLaberintoDesc: "Navigate following the sequence of multiples.",
		hubLluviaTitulo: "Star Rain",
		hubLluviaDesc: "Catch or slice results on the fly (Classic or Ninja mode).",
		hubTrampaTitulo: "Correct or Trap?",
		hubTrampaDesc: "Spot the math imposter quickly.",
		hubCaraACaraTitulo: "Face-to-Face Duel (2 or 4 Players)",
		hubCaraACaraDesc: "Split screen with inverted view for 2 or 4 players on the same table.",
		hubGlobosTitulo: "Balloon Pop Frenzy",
		hubGlobosDesc: "Pop the right balloon before it flies up to the sky.",
		hubToposTitulo: "Whack-a-Mole Arcade",
		hubToposDesc: "WHACK! Hit the mole holding the correct result.",
		hubNitroTitulo: "Nitro Racing Rush",
		hubNitroDesc: "Switch lanes and accelerate into the correct goal.",
		hubGalacticaTitulo: "Galactic Math Defender",
		hubGalacticaDesc: "Blast lasers to vaporize falling alien invaders.",
		hubFeriaTitulo: "Math Carnival & Arcade Claw",
		hubFeriaDesc: "Pop moving booth targets or grab prize capsules with the claw.",
		hubDinoTitulo: "Math Dino Runner",
		hubDinoDesc: "Leap across 3 height lanes, activate shields, and conquer biomes.",
		hubCocodriloTitulo: "Crocodile River Crossing",
		hubCocodriloDesc: "Hop across floating stones before the crocodile catches up.",
		hubJefeTitulo: "Final Boss Battle",
		hubJefeDesc: "Unleash critical math strikes fast to defeat epic bosses.",
		hubEnduro51Titulo: "Enduro Tables 5.1 (F1 Circuit)",
		hubEnduro51Desc: "16 real circuits, 2 players, dynamic weather & teacher dashboard.",
		enduro51ModalTitulo: "🏁 Enduro Tables 5.1 · F1 Circuit",
		hubBtnJugar: "Play",
		hubBtnDuelo: "Duel",
		globosTitulo: "🎈 Balloon Pop Frenzy",
		globosBtnIniciar: "🚀 Start Balloon Pop!",
		globosBtnReintentar: "🔄 Play Again!",
		globosVidasTexto: (v) => `${"❤️".repeat(v)}${"💔".repeat(Math.max(0, 3 - v))} Lives: ${v}`,
		globosComboTexto: (c) => `🔥 Combo: x${c}`,
		globosPuntosTexto: (p) => `⭐ Points: ${p}`,
		globosMsjEscape: "💨 The correct balloon flew away!",
		globosMsjEquivocado: "❌ Wrong balloon popped!",
		globosFinPartida: "🏁 GAME OVER!",
		toposTitulo: "🔨 Whack-a-Mole Arcade",
		toposBtnIniciar: "🔨 Start Whacking!",
		toposBtnReintentar: "🔄 Play Again!",
		toposVidasTexto: (v) => `${"❤️".repeat(v)}${"💔".repeat(Math.max(0, 3 - v))} Lives: ${v}`,
		toposRachaTexto: (r) => `🔨 Streak: ${r}`,
		toposPuntosTexto: (p) => `⭐ Points: ${p}`,
		toposMsjEscondidos: "🕳️ They hid in time!",
		toposMsjEquivocado: "❌ Wrong mole hit!",
		toposFinPartida: "🏁 GAME OVER!",
		nitroTitulo: "🏎️ Nitro Racing Rush & Atari Enduro",
		nitroTabSprint: "⚡ Sprint Nitro",
		nitroTabEnduro: "🕹️ Atari Enduro 1983",
		nitroConsejo: "Use ⬅️ ➡️ Arrow keys or A/D on PC, or swipe on the track!",
		nitroBtnIniciar: "🏁 Start Nitro Race!",
		nitroBtnReintentar: "🔄 Race Again!",
		nitroVidasTexto: (v) => `${"❤️".repeat(v)}${"💔".repeat(Math.max(0, 3 - v))} Lives: ${v}`,
		nitroVelocidadTexto: (km) => `⚡ ${km} km/h`,
		nitroPuntosTexto: (p) => `⭐ Points: ${p}`,
		nitroMsjPasaste: "💨 You missed the correct finish line!",
		nitroMsjEquivocado: "💥 Crash! Wrong answer",
		nitroFinPartida: "🏁 RACE FINISHED!",
		nitroPcGuia: "⌨️ PC: Arrow keys ⬅️ ➡️ or [A] [D] keys • [Space] Start",
		nitroBtnIzqTexto: "Left",
		nitroBtnCentroTexto: "Center",
		nitroBtnDerTexto: "Right",
		enduroDiaTexto: (d, icono) => `📅 Day ${d} ${icono}`,
		enduroRestanTexto: (r) => `🎯 Goal: ${r} 🚗`,
		enduroTiempoTexto: (s) => `⏳ ${s}s`,
		enduroConsejo: "Use ⬅️ ➡️ Arrow keys or A/D to overtake targets before nightfall!",
		enduroBtnIniciar: "🕹️ Start Atari Enduro!",
		enduroBtnReintentar: "🔄 Try Enduro Again!",
		enduroMsjEtapa: (d) => `🏁 DAY ${d} COMPLETED! Advancing to next weather...`,
		enduroMsjChoque: "💥 Crash! Car stalled (-3s)",
		enduroMsjTiempoAgotado: "⏱️ Time's up! End of the endurance race",
		enduroFinVictoria: (d, c, p) => `🏆 Legendary Driver! ${d} Days, ${c} Cars, ${p} Pts ⭐`,
		galacticaTitulo: "🚀 Galactic Math Defender",
		galacticaBtnIniciar: "🚀 Launch Planetary Defense!",
		galacticaBtnReintentar: "🔄 Defend Again!",
		galacticaEscudosTexto: (v) => `${"🛡️".repeat(v)}${"💥".repeat(Math.max(0, 3 - v))} Shields: ${v}`,
		galacticaOleadaTexto: (o) => `👾 Wave: ${o}`,
		galacticaPuntosTexto: (p) => `⭐ Points: ${p}`,
		galacticaMsjInvasion: "🛸 Invaders breached the shields!",
		galacticaMsjEquivocado: "❌ Incorrect target!",
		galacticaFinPartida: "🏁 DEFENSE COMPLETED!",
		feriaTitulo: "🎯 Math Carnival & Arcade Claw",
		feriaTabTiro: "🎯 Carnival Booth",
		feriaTabGarra: "🕹️ Arcade Claw",
		feriaBtnIniciarTiro: "🎯 Open Carnival Booth!",
		feriaBtnIniciarGarra: "🕹️ Power Up Arcade Claw!",
		feriaBtnReintentar: "🔄 Play Carnival Again!",
		feriaVidasTexto: (v) => `${"❤️".repeat(v)}${"💔".repeat(Math.max(0, 3 - v))} Lives: ${v}`,
		feriaRachaTexto: (r, dorada) => dorada ? `✨ GOLDEN x2! (${r})` : `🔥 Streak: ${r}`,
		feriaPuntosTexto: (p) => `⭐ Points: ${p}`,
		feriaBtnIzqTexto: "⬅️ Left",
		feriaBtnSoltarTexto: "🕹️ Drop Claw!",
		feriaBtnDerTexto: "Right ➡️",
		feriaPcGuiaTiro: "🎯 Tap a moving target or use Arrow keys + [Space]",
		feriaPcGuiaGarra: "🕹️ Move the claw (⬅️➡️ or drag) and press [Space] to grab",
		feriaMsjFalloTiro: "🎯 Wrong target!",
		feriaMsjFalloGarra: "🧸 Wrong capsule! Try again",
		feriaMsjVacio: "💨 Close! Claw came up empty",
		feriaMsjDorada: "✨ GOLDEN ROUND x2 ACTIVATED!",
		feriaFinPartida: "🎪 CARNIVAL ROUND FINISHED!",
		dinoTitulo: "🦖 Math Dino Runner",
		dinoBtnIniciar: "🦖 Run with Dino!",
		dinoBtnReintentar: "🔄 Run Again!",
		dinoVidasTexto: (v) => `${"❤️".repeat(v)}${"💔".repeat(Math.max(0, 3 - v))} Lives: ${v}`,
		dinoBiomaTexto: (bIdx, nv) => `${bIdx === 0 ? "🌿 Jungle" : bIdx === 1 ? "🌋 Volcano" : "🌆 Neon"} Lv.${nv}`,
		dinoPuntosTexto: (p) => `⭐ Points: ${p}`,
		dinoBtnAlto: "⬆️ High",
		dinoBtnMedio: "➡️ Mid",
		dinoBtnSuelo: "⬇️ Ground",
		dinoPcGuia: "⌨️ PC: Arrow keys ⬆️ ⬇️ or [W]/[S] or [1][2][3] • Tap any height lane",
		dinoMsjEscudo: "🛡️ TURBO SHIELD ACTIVATED!",
		dinoMsjEscudoSalva: "🛡️ Turbo Shield blocked the meteor!",
		dinoMsjChoque: "☄️ Meteor hit! Wrong gate",
		dinoMsjNuevoBioma: (bIdx) => bIdx === 1 ? "🌋 Entered Volcanic Valley!" : "🌆 Entered Cyber Neon City!",
		dinoFinPartida: "🦖 DINO RUN FINISHED!",
		cocodriloTitulo: "🐊 Crocodile River Crossing",
		cocodriloBtnIniciar: "🐊 Cross the River!",
		cocodriloBtnReintentar: "🔄 Cross Again!",
		cocodriloVidasTexto: (v) => `${"❤️".repeat(v)}${"💔".repeat(Math.max(0, 3 - v))} Lives: ${v}`,
		cocodriloNivelTexto: (rio, paso, total) => `🐊 River ${rio} · ${paso}/${total}`,
		cocodriloPuntosTexto: (p) => `⭐ Points: ${p}`,
		cocodriloPeligroLabel: "🐊 Crocodile:",
		cocodriloOrillaMeta: "🏝️ Treasure Shore! 🏁",
		cocodriloOrillaInicio: "South Bank",
		cocodriloListo: "🐊 Leap toward the treasure!",
		cocodriloPcGuia: "⌨️ PC: Keys [1] [2] [3] or ⬅️ ⬇️ ➡️ • [Space] Start",
		cocodriloMsjSalto: (pts) => `🪵 Safe hop! +${pts} ⭐`,
		cocodriloMsjRioSuperado: (rio) => `🏝️ RIVER ${rio} CLEARED! +35 ⭐`,
		cocodriloMsjMordida: "🐊 Chomp! Wrong stone",
		cocodriloMsjTiempo: "🐊 Caught by the crocodile!",
		cocodriloFinPartida: "🐊 CROSSING FINISHED!",
		jefeTitulo: "🐉 Final Boss Battle",
		jefeBtnIniciar: "⚔️ Challenge Final Boss!",
		jefeBtnReintentar: "🔄 Fight Again!",
		jefeVidasTexto: (v) => `${"❤️".repeat(v)}${"💔".repeat(Math.max(0, 3 - v))} Lives: ${v}`,
		jefeEtapaTexto: (n) => `⚔️ Boss ${n}`,
		jefePuntosTexto: (p) => `⭐ Points: ${p}`,
		jefeCargaLabel: "⚡ Boss Charge:",
		jefeListo: "⚔️ Prepare for boss battle!",
		jefePcGuia: "⌨️ PC: Keys [1] [2] [3] [4] to strike • [Space] Start",
		jefeNombres: [
			"🐉 Number Dragon",
			"🗿 Iron Golem",
			"👾 Galactic Titan"
		],
		jefeEstadoNormal: "🛡️ NORMAL",
		jefeEstadoFuria: "🔥 RAGE!",
		jefeSuperListo: "⚡ SUPER x2!",
		jefeMsjSuper: (dmg) => `⚡ CRITICAL HIT! -${dmg} HP`,
		jefeMsjFuria: "🔥 The Boss entered RAGE mode!",
		jefeMsjEscudoRoto: "💥 Boss struck you! -1 ❤️",
		jefeMsjFallo: "❌ Attack blocked! -1 ❤️",
		jefeMsjDerrotado: (nom) => `🏆 ${nom} DEFEATED! +50 ⭐`,
		jefeFinPartida: "🏁 BATTLE FINISHED!",
		pitagorasTitulo: "📊 Interactive Pythagorean Table",
		pitagorasAyuda: "Tables 1 to 12 · Slide finger or mouse",
		pitagorasToca: "Slide or tap any cell",
		pitagorasBtnNormal: "🔄 Normal",
		pitagorasBtnMitad: "🪞 Half",
		pitagorasBtnIguales: "🔍 Matches",
		pitagorasBtnCalor: "🔥 Heatmap",
		pitagorasBtnTapar: "🙈 Hide",
		pitagorasBtnReto: "🎯 Quiz",
		pitagorasPie: "👆 Slide your finger or mouse for musical discovery · Tap a border (1-12) for its sequence",
		pitagorasPracticar: (n) => `🎡 Practice ×${n}`,
		pitagorasCuadradoPerfecto: (p) => `⭐ Perfect square! · Area: ${p}`,
		pitagorasConmutativa: (c, f, p) => `🪞 Mirror: ${c} × ${f} = ${p} · Area: ${p}`,
		pitagorasHablar: (f, c, p) => `${f} times ${c} is ${p}`,
		dueloTitulo: "⚔️ Face-to-Face Duel (2 or 4 Players)",
		dueloP1: "Player 1",
		dueloP2: "Player 2",
		dueloP3: "Player 3",
		dueloP4: "Player 4",
		dueloOpt2P: "👥 2 Players",
		dueloOpt4P: "👨‍👩‍👦‍👦 4 Players",
		dueloOpt4PIndiv: "⚔️ 4 Indiv.",
		dueloOpt4PEquipos: "🤝 2 vs 2",
		dueloOptRivalHumano: "👥 Human",
		dueloOptRivalIA: "🤖 vs. AI",
		dueloBotNombre: "AI Bot",
		dueloBot2Nombre: "Bot Alpha",
		dueloBot4Nombre: "Bot Beta",
		dueloConteoTag1v1: "🤖 1 VS 1 DUEL AGAINST AI",
		dueloConteoTag4p: "🤖 4 PLAYERS VS AI",
		dueloConteoTagEquipos: "🤝 HUMAN TEAM VS AI",
		dueloConteoTagHumano1v1: "👥 1 VS 1 DUEL · GET READY!",
		dueloConteoTagHumano4p: "👨‍👩‍👦‍👦 4 PLAYERS · GET READY!",
		dueloConteoTagHumanoEq: "🤝 2 VS 2 TEAMS · GET READY!",
		dueloConteoSub: "Get your fingers ready to multiply!",
		dueloConteoSubHumano: "Get your fingers ready to multiply!",
		dueloConteoTip: "⚡ Fastest to tap the right answer wins",
		dueloConteoPrep: "⏳ GET READY!",
		dueloConteoConectandoIA: "🤖 Connecting AI...",
		dueloConteoGo: "⚔️ MULTIPLY!",
		btnDueloStart: "▶️ Start!",
		btnDueloStartTitle: "Start duel with countdown",
		dueloEstadoEsperando: "⚔️ Press Start to begin!",
		dueloBotonListo: "▶️ Ready to Start!",
		dueloBotEsperando: "🤖 Bot waiting to start...",
		dueloFeedbackAcierto: "CORRECT! +1 ⭐",
		dueloFeedbackAciertoEquipo: "TEAM POINT! +1 ⭐",
		dueloFeedbackRivalAcierto: (nom) => `⚡ ${nom} scored first!`,
		dueloFeedbackError: "❌ WRONG! ⏳ Locked 1.2s",
		dueloFeedbackToastAcierto: "⭐ +1 POINT",
		dueloFeedbackToastError: "❌ LOCKED 1.2s!",
		dueloOptMixto: "✨ Mixed (1-12)",
		dueloOptFacil: "🌱 Easy (1-5)",
		dueloOptReto: "🔥 Challenge (6-12)",
		dueloBtnReiniciar: "Restart game",
		dueloGanaP1: "🏆 PLAYER 1 WINS!",
		dueloGanaP2: "🏆 PLAYER 2 WINS!",
		dueloGanaP3: "🏆 PLAYER 3 WINS!",
		dueloGanaP4: "🏆 PLAYER 4 WINS!",
		dueloGanaIA: "🤖 AI WINS!",
		dueloGanaEq1: "🏆 TEAM 1 WINS!",
		dueloGanaEq2: "🏆 TEAM 2 WINS!",
		dueloGanaEqIA: "🤖 AI TEAM WINS!",
		dueloGanaEqHumano: "🏆 HUMAN TEAM WINS!",
		dueloEq1: "Team 1",
		dueloEq2: "Team 2",
		dueloVictoriaMsg: (nom, scoreTxt) => `🏆 VICTORY! ${nom} won the Duel (${scoreTxt})`,
		dueloVictoriaEqMsg: (eqNom, scoreTxt) => `🏆 VICTORY! ${eqNom} won the Duel (${scoreTxt})`,
		btnHistorialDiploma: "🎓 View Champion Diploma",
		btnAbrirDiploma: "🎓 View Honor Diploma",
		diplomaTitulo: "DIPLOMA OF HONOR",
		diplomaSub: "Proudly certified to",
		diplomaCuerpo: "Has demonstrated great mastery, dedication and agility in the <strong>Multiplication Tables 1 to 12</strong>.",
		diplomaPuntos: "Points",
		diplomaAciertos: "Correct",
		diplomaRacha: "Max Streak",
		diplomaLogros: "Badges",
		diplomaFecha: "Date: ",
		diplomaAcademia: "Mathematics Academy",
		diplomaSelloGran: "GRAND",
		diplomaSelloMaestro: "MASTER",
		diplomaBtnCompartir: "📤 Share",
		diplomaBtnImprimir: "🖨️ Print / PDF",
		diplomaTextoCompartir: (n, pts, racha) => `🎓 CERTIFICATE OF HONOR! 🌟\n${n} successfully mastered the Multiplication Tables on the Wheel with ${pts} points ⭐ and record streak of ${racha} 🔥! A true math champion! 🏆`,
		backupModalTitulo: "💾 Backup & Restore",
		backupTabHacer: "📤 Create Backup",
		backupTabRestaurar: "📥 Restore Data",
		backupBtnCopiar: "📋 Copy Code to Clipboard",
		backupBtnDescargar: "💾 Download File (.json)",
		backupBtnCompartir: "📤 Share via WhatsApp / Email",
		backupInstrucciones: "Paste your backup code (starts with <code>RULETA_BK:</code> or JSON format) or upload your saved <code>.json</code> file:",
		backupPlaceholderRestaurar: "Paste your backup code here...",
		backupBtnSubir: "📂 Upload .json File",
		backupBtnPegar: "📋 Paste",
		backupBtnEjecutar: "✅ Restore and Load My Data",
		tooltipHub: "Minigames Hub",
		tooltipHubDock: "Minigames Hub (17 games)",
		btnAbrirHubModal: "🎮 Minigames Hub (17 games)",
		tooltipNitro: "Minigame: Nitro Racing Rush",
		tooltipGalactica: "Minigame: Galactic Math Defender",
		tooltipFeria: "Minigame: Math Carnival & Arcade Claw",
		tooltipDino: "Minigame: Math Dino Runner",
		tooltipPitagoras: "Pythagorean Table",
		tooltipDuelo: "Minigame: Face-to-Face Duel",
		tooltipHistorial: "View history",
		tooltipSonido: "Sound control (Effects)",
		audioSonidoOn: "🔊 Sound ON",
		audioSonidoOff: "🔇 Sound OFF",
		audioTituloOn: "Sound: ON",
		audioTituloOff: "Sound: Muted",
		audioEstados: [{
			icono: "🔊",
			titulo: "Audio: ON",
			toast: "🔊 Sound ON"
		}, {
			icono: "🔇",
			titulo: "Audio: Muted",
			toast: "🔇 Sound OFF"
		}],
		tooltipAvatar: "Change avatar"
	}
};
var colores = [
	"#fb7185",
	"#fbbf24",
	"#34d399",
	"#60a5fa",
	"#a78bfa",
	"#f472b6",
	"#fb923c",
	"#2dd4bf",
	"#818cf8",
	"#a3e635",
	"#38bdf8",
	"#e879f9"
];
var TOTAL = 12;
var sector = Math.PI * 2 / TOTAL;
var CLAVE_PUNTAJES = "ruletaMultiplicarPuntajesV47";
var tokenSolicitudActual = "";
var angulo = 0;
var girando = false;
var tabla = 3;
var factor = 1;
var historialFactoresRecientes = [];
var puntos = 0;
var aciertos = 0;
var racha = 0;
var maxRacha = 0;
var nombre = "";
var sonidoActivo = true;
var idiomaActual = "es";
var modoTiempo = 0;
var erroresConsecutivosRuleta = 0;
function obtenerFechaLocalISO() {
	const d = /* @__PURE__ */ new Date();
	return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function crearMisionesDiariasPorDefecto(fecha = obtenerFechaLocalISO()) {
	return {
		fecha,
		aciertos: 0,
		pitagoras: 0,
		arcade: 0,
		recompensa: {
			aciertos: false,
			pitagoras: false,
			arcade: false,
			bonus: false
		}
	};
}
var misionesDiariasEstado = crearMisionesDiariasPorDefecto();
var giroTurboActivo = false;
var modoIncognitaActivo = false;
var factorOcultoRonda = false;
var timerInterval = null;
var contestada = false;
var preguntaActiva = false;
var historialPartidas = [];
var revanchaPendiente = null;
var modoRepasoErrores = false;
var listaErroresPendientes = [];
var modoPitagoras = "normal";
var ultimaSeleccionPitagoras = null;
var tablaSugeridaPitagoras = null;
var productoBuscadoPitagoras = 24;
var celdasReveladasTapar = /* @__PURE__ */ new Set();
var celdasResueltasReto = /* @__PURE__ */ new Set();
var retoPitagorasActual = null;
var aciertosRetoPitagoras = 0;
var pitagorasSerieTimer = null;
var pitagorasRetoTimer = null;
var ultimaCeldaDeslizKey = "";
var toquePitagorasActivo = false;
var celdaInicioToqueKey = "";
var huboDeslizEnToque = false;
var ultimoSonidoDeslizMs = 0;
var celdasExploradasPitagoras = /* @__PURE__ */ new Set();
var hitosExploracionPitagoras = /* @__PURE__ */ new Set();
var modalPitagoras = document.getElementById("modalPitagoras");
var btnAbrirPitagoras = document.getElementById("btnAbrirPitagoras");
var cerrarPitagoras = document.getElementById("cerrarPitagoras");
var gridPitagoras = document.getElementById("gridPitagoras");
var lblPitagorasOperacion = document.getElementById("lblPitagorasOperacion");
var lblPitagorasAyuda = document.getElementById("lblPitagorasAyuda");
var lblPitagorasExplorador = document.getElementById("lblPitagorasExplorador");
var barPitagorasExplorador = document.getElementById("barPitagorasExplorador");
var btnPitagorasPracticar = document.getElementById("btnPitagorasPracticar");
var botonesModoPitagoras = document.querySelectorAll("[data-pitagoras-modo]");
if (inputNombreModal) inputNombreModal.addEventListener("input", (e) => {
	const val = e.target.value;
	if (inputNombre) inputNombre.value = val;
	nombre = val.trim();
	if (typeof guardarPuntajes === "function") guardarPuntajes();
});
function vibrar(patron) {
	if ("vibrate" in navigator) try {
		navigator.vibrate(patron);
	} catch (e) {}
}
function mostrarTextoFlotante(texto, esAcierto = true, topPos = "52%") {
	const mainContainer = document.querySelector("main");
	if (!mainContainer) return;
	const el = document.createElement("div");
	el.className = "flotante-puntos-arcade";
	el.textContent = texto;
	el.style.color = esAcierto ? "#166534" : "#991b1b";
	el.style.top = topPos;
	mainContainer.appendChild(el);
	setTimeout(() => {
		el.remove();
	}, 1600);
}
function dispararConfetiVictoria() {
	const host = document.body || document.querySelector("main");
	if (!host) return;
	for (let i = 0; i < 42; i++) {
		const confeti = document.createElement("div");
		confeti.className = "confeti-pieza";
		confeti.style.left = `${Math.random() * 100}%`;
		confeti.style.backgroundColor = colores[Math.floor(Math.random() * colores.length)];
		confeti.style.animationDuration = `${1 + Math.random() * 1.5}s`;
		confeti.style.animationDelay = `${Math.random() * .4}s`;
		host.appendChild(confeti);
		setTimeout(() => {
			confeti.remove();
		}, 3e3);
	}
}
var ACIERTOS_PARA_DOMINAR_FACTOR = 3;
function obtenerFactoresAcertadosTabla(numTabla, minAciertos = ACIERTOS_PARA_DOMINAR_FACTOR) {
	const t = Number(numTabla);
	const factores = /* @__PURE__ */ new Set();
	const conteoLocal = {};
	if (conteoCombinacionesExactas && typeof conteoCombinacionesExactas === "object") for (let f = 1; f <= TOTAL; f++) {
		const k = `${t}-${f}`;
		const hits = Number(conteoCombinacionesExactas[k] || 0);
		conteoLocal[f] = hits;
	}
	if (Array.isArray(historialPartidas)) historialPartidas.forEach((item) => {
		if (item && item.acertado && Number(item.tabla) === t && Number(item.factor) >= 1 && Number(item.factor) <= TOTAL) {
			const f = Number(item.factor);
			if (!conteoLocal[f] || conteoLocal[f] === 0) conteoLocal[f] = (conteoLocal[f] || 0) + 1;
		}
	});
	for (let f = 1; f <= TOTAL; f++) if ((conteoLocal[f] || 0) >= minAciertos) factores.add(f);
	return factores;
}
function obtenerEstrellasTabla(numTabla) {
	const t = Number(numTabla);
	const cantAciertos = Number(aciertosPorTabla[t] ?? aciertosPorTabla[String(t)] ?? 0);
	const cantFactores = obtenerFactoresAcertadosTabla(t, ACIERTOS_PARA_DOMINAR_FACTOR).size;
	if (cantFactores >= 12 && cantAciertos >= 36) return "⭐⭐⭐";
	if (cantFactores >= 6 || cantAciertos >= 18) return "⭐⭐⚪";
	const factoresIniciados = obtenerFactoresAcertadosTabla(t, 1);
	if (cantFactores >= 2 || factoresIniciados.size >= 3 || cantAciertos >= 6) return "⭐⚪⚪";
	return "⚪⚪⚪";
}
function obtenerEstadoTabla(numTabla) {
	const t = Number(numTabla);
	const cantAciertos = Number(aciertosPorTabla[t] ?? aciertosPorTabla[String(t)] ?? 0);
	const esEs = idiomaActual === "es";
	const fallos = (Array.isArray(historialPartidas) ? historialPartidas.filter((item) => item && item.tabla === t) : []).filter((item) => !item.acertado).length;
	const factoresAfianzados = obtenerFactoresAcertadosTabla(t, ACIERTOS_PARA_DOMINAR_FACTOR);
	const cantFactores = factoresAfianzados.size;
	const factoresFaltantes = [];
	for (let f = 1; f <= TOTAL; f++) if (!factoresAfianzados.has(f)) factoresFaltantes.push(f);
	if (cantFactores >= 12 && cantAciertos >= 36) return {
		icono: "👑",
		texto: esEs ? "Dominada" : "Mastered",
		clave: "dominada",
		aciertos: cantAciertos,
		factoresCubiertos: 12,
		factoresFaltantes: []
	};
	if (cantFactores >= 6 || cantAciertos >= 18) return {
		icono: "🚀",
		texto: esEs ? "Avanzada" : "Advanced",
		clave: "avanzada",
		aciertos: cantAciertos,
		factoresCubiertos: cantFactores,
		factoresFaltantes
	};
	const factoresIniciados = obtenerFactoresAcertadosTabla(t, 1);
	if (cantFactores >= 2 || factoresIniciados.size >= 3 || cantAciertos >= 6) return {
		icono: "🌱",
		texto: esEs ? "Iniciada" : "Started",
		clave: "iniciada",
		aciertos: cantAciertos,
		factoresCubiertos: cantFactores,
		factoresFaltantes
	};
	if (fallos > 0) return {
		icono: "⚠️",
		texto: esEs ? "Repasar" : "Review",
		clave: "repasar",
		aciertos: cantAciertos,
		factoresCubiertos: cantFactores,
		factoresFaltantes
	};
	return {
		icono: "🎯",
		texto: esEs ? "Por practicar" : "To practice",
		clave: "pendiente",
		aciertos: cantAciertos,
		factoresCubiertos: cantFactores,
		factoresFaltantes
	};
}
function sincronizarAciertosPorTabla() {
	const origen = aciertosPorTabla && typeof aciertosPorTabla === "object" ? aciertosPorTabla : {};
	const normalizado = {};
	for (let i = 1; i <= TOTAL; i++) {
		const val = Number(origen[i] ?? origen[String(i)] ?? 0);
		normalizado[i] = isNaN(val) ? 0 : Math.max(0, Math.floor(val));
	}
	aciertosPorTabla = normalizado;
	let aciertosEnHistorial = 0;
	if (Array.isArray(historialPartidas) && historialPartidas.length > 0) {
		const conteoHistorial = {};
		for (let i = 1; i <= TOTAL; i++) conteoHistorial[i] = 0;
		historialPartidas.forEach((item) => {
			if (item && item.acertado) {
				aciertosEnHistorial++;
				if (item.tabla >= 1 && item.tabla <= TOTAL) conteoHistorial[item.tabla] = (conteoHistorial[item.tabla] || 0) + 1;
			}
		});
		for (let i = 1; i <= TOTAL; i++) if (conteoHistorial[i] > aciertosPorTabla[i]) aciertosPorTabla[i] = conteoHistorial[i];
	}
	const sumaTablas = Object.values(aciertosPorTabla).reduce((a, b) => a + Number(b || 0), 0);
	const aciertosActual = isNaN(Number(aciertos)) ? 0 : Math.max(0, Math.floor(Number(aciertos)));
	aciertos = Math.max(aciertosActual, sumaTablas, aciertosEnHistorial);
	racha = isNaN(Number(racha)) ? 0 : Math.max(0, Math.floor(Number(racha)));
	maxRacha = Math.max(isNaN(Number(maxRacha)) ? 0 : Math.max(0, Math.floor(Number(maxRacha))), racha);
	if (!conteoCombinacionesExactas || typeof conteoCombinacionesExactas !== "object") conteoCombinacionesExactas = {};
	if (Array.isArray(historialPartidas)) historialPartidas.forEach((item) => {
		if (item && item.acertado && item.tabla && item.factor) {
			const k = `${item.tabla}-${item.factor}`;
			conteoCombinacionesExactas[k] = Math.max(conteoCombinacionesExactas[k] || 0, 1);
		}
	});
}
function actualizarSelectorTablas() {
	const valorActual = selectorTabla.value || "mixto";
	selectorTabla.replaceChildren();
	const optMixto = document.createElement("option");
	optMixto.value = "mixto";
	optMixto.textContent = i18n[idiomaActual].opcionMixto;
	selectorTabla.appendChild(optMixto);
	for (let i = 1; i <= TOTAL; i++) {
		const opt = document.createElement("option");
		opt.value = i;
		const etiquetaTabla = idiomaActual === "es" ? `Tabla ${i}` : `Table ${i}`;
		const sufijoGratis = i === 1 || i === 2 ? " 🆓" : "";
		const est = obtenerEstadoTabla(i);
		const detalleAvance = est.clave === "dominada" ? " (12/12)" : est.factoresCubiertos > 0 ? ` (${est.factoresCubiertos}/12)` : "";
		opt.textContent = `${etiquetaTabla}${sufijoGratis} · ${est.icono} ${est.texto}${detalleAvance}`;
		selectorTabla.appendChild(opt);
	}
	selectorTabla.value = valorActual;
}
function actualizarBadgeTablaActiva() {
	lblBadgeTabla.textContent = i18n[idiomaActual].lblBadge;
	valBadgeTabla.textContent = selectorTabla.value === "mixto" ? tabla : selectorTabla.value;
	actualizarBarraProgresoTablaUI();
}
function actualizarBarraProgresoTablaUI() {
	const lbl = document.getElementById("lblProgresoTabla");
	const relleno = document.getElementById("barraProgresoTablaRelleno");
	if (!lbl || !relleno) return;
	const t = i18n[idiomaActual];
	const valSel = selectorTabla ? selectorTabla.value : "mixto";
	if (valSel === "mixto") {
		let dom = 0;
		for (let i = 1; i <= TOTAL; i++) if (obtenerFactoresAcertadosTabla(i, ACIERTOS_PARA_DOMINAR_FACTOR).size >= 12) dom++;
		const pct = Math.round(dom / TOTAL * 100);
		lbl.textContent = t.progresoMixtoTexto ? t.progresoMixtoTexto(dom) : `✨ Mixto: ${dom}/12 👑`;
		relleno.style.width = `${pct}%`;
		relleno.classList.toggle("dominada", dom >= TOTAL);
	} else {
		const tNum = Math.max(1, Math.min(TOTAL, parseInt(valSel, 10) || tabla || 2));
		const cubiertos = obtenerFactoresAcertadosTabla(tNum, ACIERTOS_PARA_DOMINAR_FACTOR).size;
		const dom = cubiertos >= 12;
		const pct = Math.round(cubiertos / 12 * 100);
		lbl.textContent = t.progresoTablaTexto ? t.progresoTablaTexto(tNum, cubiertos, dom) : `Tabla ${tNum}: ${cubiertos}/12`;
		relleno.style.width = `${pct}%`;
		relleno.classList.toggle("dominada", dom);
	}
}
function actualizarMultiplicadorRuletaUI() {
	const badge = document.getElementById("badgeMultiplicadorRuleta");
	if (!badge) return;
	const multRacha = racha >= 10 ? 2 : racha >= 5 ? 1.5 : 1;
	const bonoVel = modoTiempo === 3 ? "🚀 +15" : modoTiempo === 2 ? "⚡ +5" : "";
	if (multRacha > 1 || bonoVel) {
		const partes = [];
		if (multRacha > 1) partes.push(`🔥 x${multRacha}`);
		if (bonoVel) partes.push(bonoVel);
		badge.textContent = partes.join(" · ");
		badge.hidden = false;
	} else badge.hidden = true;
}
function actualizarBotonRevanchaUI() {
	if (revanchaPendiente) {
		botonRevancha.textContent = i18n[idiomaActual].btnRevanchaTexto(revanchaPendiente.tabla, revanchaPendiente.factor);
		botonRevancha.style.display = "block";
	} else botonRevancha.style.display = "none";
}
var ICONO_RELOJ_TACHADO_SVG = `<svg class="icono-reloj-tachado" viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="2" width="6" height="2.2" rx="1" fill="#64748b"/><circle cx="12" cy="13.5" r="7.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 9.5v4.2l2.6 1.6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><line x1="4" y1="20" x2="20" y2="4" stroke="#ffffff" stroke-width="4.2" stroke-linecap="round"/><line x1="4" y1="20" x2="20" y2="4" stroke="#ef4444" stroke-width="2.5" stroke-linecap="round"/></svg>`;
var ICONO_TURBO_SPIN_SVG = `<svg class="icono-dock-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M19.5 11.5a7.5 7.5 0 1 1-2.2-5.3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><polyline points="17.8 3.2 18.2 6.8 14.5 6.8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><polygon points="12.6 7.5 8.8 12.6 11.6 12.6 10.6 16.8 15.2 11.2 12.2 11.2" fill="currentColor"/></svg>`;
var ICONO_MODO_INCOGNITA_SVG = `<svg class="icono-dock-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 5.5h11m-2-2 2 2-2 2M17.5 9.2h-11m2-2-2 2 2 2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M4.5 14l4 4m0-4l-4 4" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/><rect x="11" y="11.5" width="9.5" height="9.5" rx="2.6" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="15.75" y="18.8" text-anchor="middle" font-size="8.5" font-weight="900" font-family="system-ui, sans-serif" fill="currentColor">?</text></svg>`;
function actualizarBotonModoUI() {
	const t = i18n[idiomaActual] || i18n.es;
	if (botonModo) {
		if (modoTiempo === 0) {
			botonModo.innerHTML = ICONO_RELOJ_TACHADO_SVG;
			botonModo.setAttribute("title", idiomaActual === "es" ? "Tiempo: Sin límite" : "Time: No limit");
			botonModo.setAttribute("aria-label", idiomaActual === "es" ? "Tiempo: Sin límite" : "Time: No limit");
		} else if (modoTiempo === 1) {
			botonModo.textContent = "⏱️";
			botonModo.setAttribute("title", idiomaActual === "es" ? "Tiempo: Normal (6s)" : "Time: Normal (6s)");
			botonModo.setAttribute("aria-label", idiomaActual === "es" ? "Tiempo: Normal (6s)" : "Time: Normal (6s)");
		} else if (modoTiempo === 2) {
			botonModo.textContent = "⚡";
			botonModo.setAttribute("title", idiomaActual === "es" ? "Tiempo: Rápido (4s)" : "Time: Fast (4s)");
			botonModo.setAttribute("aria-label", idiomaActual === "es" ? "Tiempo: Rápido (4s)" : "Time: Fast (4s)");
		} else if (modoTiempo === 3) {
			botonModo.textContent = "🚀";
			botonModo.setAttribute("title", idiomaActual === "es" ? "Tiempo: Bala (2s)" : "Time: Bullet (2s)");
			botonModo.setAttribute("aria-label", idiomaActual === "es" ? "Tiempo: Bala (2s)" : "Time: Bullet (2s)");
		}
		botonModo.classList.toggle("activo", modoTiempo > 0);
	}
	const chipModo = document.getElementById("chipModoTiempo");
	if (chipModo) {
		const cortos = t.modosTiempoCortos || [
			"∞ Libre",
			"⏱️ 6s Normal",
			"⚡ 4s Rápido",
			"🚀 2s Bala"
		];
		chipModo.textContent = cortos[modoTiempo] || cortos[1];
		chipModo.classList.toggle("activo", modoTiempo > 0);
	}
	actualizarMultiplicadorRuletaUI();
}
function actualizarControlesRapidosRuletaUI() {
	const t = i18n[idiomaActual] || i18n.es;
	const btnTurbo = document.getElementById("btnGiroTurbo");
	if (btnTurbo) {
		btnTurbo.innerHTML = ICONO_TURBO_SPIN_SVG;
		const turboLabel = t.btnTurboTexto || (idiomaActual === "es" ? "Giro Turbo" : "Turbo Spin");
		const estadoTurbo = giroTurboActivo ? idiomaActual === "es" ? "Activado" : "ON" : idiomaActual === "es" ? "Desactivado" : "OFF";
		btnTurbo.setAttribute("title", `${turboLabel}: ${estadoTurbo}`);
		btnTurbo.setAttribute("aria-label", `${turboLabel}: ${estadoTurbo}`);
		btnTurbo.classList.toggle("activo-turbo", !!giroTurboActivo);
	}
	const btnIncog = document.getElementById("btnModoIncognita");
	if (btnIncog) {
		btnIncog.innerHTML = ICONO_MODO_INCOGNITA_SVG;
		const incogLabel = t.btnIncognitaTexto || "A×?=C";
		const estadoIncog = modoIncognitaActivo ? idiomaActual === "es" ? "Activado" : "ON" : idiomaActual === "es" ? "Desactivado" : "OFF";
		btnIncog.setAttribute("title", `${incogLabel}: ${estadoIncog}`);
		btnIncog.setAttribute("aria-label", `${incogLabel}: ${estadoIncog}`);
		btnIncog.classList.toggle("activo-incognita", !!modoIncognitaActivo);
	}
	const btnHubDock = document.getElementById("btnAbrirHubDock");
	if (btnHubDock) {
		btnHubDock.setAttribute("title", t.tooltipHubDock || (idiomaActual === "es" ? "Centro Arcade (17 juegos)" : "Minigames Hub (17 games)"));
		btnHubDock.setAttribute("aria-label", t.tooltipHubDock || (idiomaActual === "es" ? "Centro Arcade (17 juegos)" : "Minigames Hub (17 games)"));
	}
	const btnDueloDock = document.getElementById("btnCaraACara");
	if (btnDueloDock) {
		const labelDuelo = t.tooltipDuelo || (idiomaActual === "es" ? "Minijuego: Duelo Cara a Cara" : "Minigame: Face-to-Face Duel");
		btnDueloDock.setAttribute("title", labelDuelo);
		btnDueloDock.setAttribute("aria-label", labelDuelo);
	}
}
function actualizarTextosUI() {
	const t = i18n[idiomaActual];
	document.getElementById("txtTitulo").textContent = t.titulo;
	document.getElementById("lblNombre").textContent = t.lblNombre;
	inputNombre.placeholder = t.placeholderNombre;
	document.getElementById("lblTabla").textContent = t.lblTabla;
	actualizarSelectorTablas();
	actualizarBadgeTablaActiva();
	actualizarBotonModoUI();
	actualizarControlesRapidosRuletaUI();
	if (!girando && !preguntaActiva) {
		botonGirar.textContent = t.btnGirar;
		document.getElementById("instruccion").textContent = t.instruccionInicial;
	} else if (girando) botonGirar.textContent = t.btnGirando;
	document.getElementById("lblPuntos").textContent = t.lblPuntos;
	document.getElementById("lblAciertos").textContent = t.lblAciertos;
	document.getElementById("lblInsignias").textContent = t.lblInsignias;
	document.getElementById("reiniciar").textContent = t.btnReiniciar;
	document.getElementById("txtPie").textContent = t.pie;
	botonSiguiente.textContent = t.btnSiguiente;
	limpiarHistorialBtn.textContent = t.btnLimpiarHistorial;
	compartirHistorialBtn.textContent = t.btnCompartirHistorial;
	btnCopiarCodigo.textContent = t.btnCopiarCodigo;
	btnPegarCodigo.textContent = t.btnPegarCodigo;
	const btnHistorialDiplomaEl = document.getElementById("btnHistorialDiploma");
	if (btnHistorialDiplomaEl) btnHistorialDiplomaEl.textContent = t.btnHistorialDiploma || (idiomaActual === "es" ? "🎓 Ver Diploma de Campeón" : "🎓 View Champion Diploma");
	const btnAbrirDiplomaEl = document.getElementById("btnAbrirDiploma");
	if (btnAbrirDiplomaEl) btnAbrirDiplomaEl.textContent = t.btnAbrirDiploma || (idiomaActual === "es" ? "🎓 Ver Diploma de Honor" : "🎓 View Honor Diploma");
	const btnAbrirHubEl = document.getElementById("btnAbrirHub");
	if (btnAbrirHubEl) {
		btnAbrirHubEl.textContent = t.btnAbrirHubModal || (idiomaActual === "es" ? "🎮 Centro de Minijuegos (17 juegos)" : "🎮 Minigames Hub (17 games)");
		btnAbrirHubEl.setAttribute("title", t.tooltipHub || (idiomaActual === "es" ? "Centro de Minijuegos" : "Minigames Hub"));
	}
	const btnAbrirPitagorasEl = document.getElementById("btnAbrirPitagoras");
	if (btnAbrirPitagorasEl) btnAbrirPitagorasEl.setAttribute("title", t.tooltipPitagoras || (idiomaActual === "es" ? "Tabla Pitagórica" : "Pythagorean Table"));
	if (botonHistorial) botonHistorial.setAttribute("title", t.tooltipHistorial || (idiomaActual === "es" ? "Ver historial" : "View history"));
	if (typeof actualizarBotonSonido === "function") actualizarBotonSonido();
	if (btnAbrirAvatares) {
		const labelAvatar = idiomaActual === "es" ? "Tienda y cambiar avatar" : "Avatar shop & change avatar";
		btnAbrirAvatares.setAttribute("title", labelAvatar);
		btnAbrirAvatares.setAttribute("aria-label", labelAvatar);
	}
	const lblHubTitulo = document.getElementById("lblHubTitulo");
	if (lblHubTitulo) lblHubTitulo.textContent = t.hubTitulo;
	const lblHubSubtitulo = document.getElementById("lblHubSubtitulo");
	if (lblHubSubtitulo) lblHubSubtitulo.textContent = t.hubSubtitulo;
	const lblAjedrezTitulo = document.getElementById("lblAjedrezTitulo");
	if (lblAjedrezTitulo) lblAjedrezTitulo.textContent = t.hubAjedrezTitulo;
	const lblAjedrezDesc = document.getElementById("lblAjedrezDesc");
	if (lblAjedrezDesc) lblAjedrezDesc.textContent = t.hubAjedrezDesc;
	const lblDesafioTituloHub = document.getElementById("lblDesafioTituloHub");
	if (lblDesafioTituloHub) lblDesafioTituloHub.textContent = t.hubDesafioTitulo;
	const lblDesafioDesc = document.getElementById("lblDesafioDesc");
	if (lblDesafioDesc) lblDesafioDesc.textContent = t.hubDesafioDesc;
	const lblLaberintoTituloHub = document.getElementById("lblLaberintoTituloHub");
	if (lblLaberintoTituloHub) lblLaberintoTituloHub.textContent = t.hubLaberintoTitulo;
	const lblLaberintoDesc = document.getElementById("lblLaberintoDesc");
	if (lblLaberintoDesc) lblLaberintoDesc.textContent = t.hubLaberintoDesc;
	const lblLluviaTituloHub = document.getElementById("lblLluviaTituloHub");
	if (lblLluviaTituloHub) lblLluviaTituloHub.textContent = t.hubLluviaTitulo;
	const lblLluviaDesc = document.getElementById("lblLluviaDesc");
	if (lblLluviaDesc) lblLluviaDesc.textContent = t.hubLluviaDesc;
	const lblTrampaTitulo = document.getElementById("lblTrampaTitulo");
	if (lblTrampaTitulo) lblTrampaTitulo.textContent = t.hubTrampaTitulo;
	const lblTrampaDesc = document.getElementById("lblTrampaDesc");
	if (lblTrampaDesc) lblTrampaDesc.textContent = t.hubTrampaDesc;
	const lblCaraACaraTitulo = document.getElementById("lblCaraACaraTitulo");
	if (lblCaraACaraTitulo) lblCaraACaraTitulo.textContent = t.hubCaraACaraTitulo;
	const lblCaraACaraDesc = document.getElementById("lblCaraACaraDesc");
	if (lblCaraACaraDesc) lblCaraACaraDesc.textContent = t.hubCaraACaraDesc;
	const lblGlobosTituloHub = document.getElementById("lblGlobosTituloHub");
	if (lblGlobosTituloHub) lblGlobosTituloHub.textContent = t.hubGlobosTitulo;
	const lblGlobosDesc = document.getElementById("lblGlobosDesc");
	if (lblGlobosDesc) lblGlobosDesc.textContent = t.hubGlobosDesc;
	const lblToposTituloHub = document.getElementById("lblToposTituloHub");
	if (lblToposTituloHub) lblToposTituloHub.textContent = t.hubToposTitulo;
	const lblToposDesc = document.getElementById("lblToposDesc");
	if (lblToposDesc) lblToposDesc.textContent = t.hubToposDesc;
	const lblNitroTituloHub = document.getElementById("lblNitroTituloHub");
	if (lblNitroTituloHub) lblNitroTituloHub.textContent = t.hubNitroTitulo;
	const lblNitroDesc = document.getElementById("lblNitroDesc");
	if (lblNitroDesc) lblNitroDesc.textContent = t.hubNitroDesc;
	const lblGalacticaTituloHub = document.getElementById("lblGalacticaTituloHub");
	if (lblGalacticaTituloHub) lblGalacticaTituloHub.textContent = t.hubGalacticaTitulo;
	const lblGalacticaDesc = document.getElementById("lblGalacticaDesc");
	if (lblGalacticaDesc) lblGalacticaDesc.textContent = t.hubGalacticaDesc;
	const lblFeriaTituloHub = document.getElementById("lblFeriaTituloHub");
	if (lblFeriaTituloHub) lblFeriaTituloHub.textContent = t.hubFeriaTitulo;
	const lblFeriaDesc = document.getElementById("lblFeriaDesc");
	if (lblFeriaDesc) lblFeriaDesc.textContent = t.hubFeriaDesc;
	const lblDinoTituloHub = document.getElementById("lblDinoTituloHub");
	if (lblDinoTituloHub) lblDinoTituloHub.textContent = t.hubDinoTitulo;
	const lblDinoDesc = document.getElementById("lblDinoDesc");
	if (lblDinoDesc) lblDinoDesc.textContent = t.hubDinoDesc;
	const lblCocodriloTituloHub = document.getElementById("lblCocodriloTituloHub");
	if (lblCocodriloTituloHub && t.hubCocodriloTitulo) lblCocodriloTituloHub.textContent = t.hubCocodriloTitulo;
	const lblCocodriloDesc = document.getElementById("lblCocodriloDesc");
	if (lblCocodriloDesc && t.hubCocodriloDesc) lblCocodriloDesc.textContent = t.hubCocodriloDesc;
	const lblJefeTituloHub = document.getElementById("lblJefeTituloHub");
	if (lblJefeTituloHub && t.hubJefeTitulo) lblJefeTituloHub.textContent = t.hubJefeTitulo;
	const lblJefeDesc = document.getElementById("lblJefeDesc");
	if (lblJefeDesc && t.hubJefeDesc) lblJefeDesc.textContent = t.hubJefeDesc;
	const lblEnduro51TituloHub = document.getElementById("lblEnduro51TituloHub");
	if (lblEnduro51TituloHub && t.hubEnduro51Titulo) lblEnduro51TituloHub.textContent = t.hubEnduro51Titulo;
	const lblEnduro51Desc = document.getElementById("lblEnduro51Desc");
	if (lblEnduro51Desc && t.hubEnduro51Desc) lblEnduro51Desc.textContent = t.hubEnduro51Desc;
	const lblEnduro51ModalTitulo = document.getElementById("lblEnduro51ModalTitulo");
	if (lblEnduro51ModalTitulo && t.enduro51ModalTitulo) lblEnduro51ModalTitulo.textContent = t.enduro51ModalTitulo;
	const lblGlobosTitulo = document.getElementById("lblGlobosTitulo");
	if (lblGlobosTitulo) lblGlobosTitulo.textContent = t.globosTitulo;
	const btnIniciarGlobosEl = document.getElementById("btnIniciarGlobos");
	if (btnIniciarGlobosEl && !globosActivo) btnIniciarGlobosEl.textContent = t.globosBtnIniciar;
	const lblToposTitulo = document.getElementById("lblToposTitulo");
	if (lblToposTitulo) lblToposTitulo.textContent = t.toposTitulo;
	const btnIniciarToposEl = document.getElementById("btnIniciarTopos");
	if (btnIniciarToposEl && !toposActivo) btnIniciarToposEl.textContent = t.toposBtnIniciar;
	const lblNitroTitulo = document.getElementById("lblNitroTitulo");
	if (lblNitroTitulo) lblNitroTitulo.textContent = t.nitroTitulo;
	const tabModoNitro = document.getElementById("tabModoNitro");
	if (tabModoNitro && t.nitroTabSprint) tabModoNitro.textContent = t.nitroTabSprint;
	const tabModoEnduro = document.getElementById("tabModoEnduro");
	if (tabModoEnduro && t.nitroTabEnduro) tabModoEnduro.textContent = t.nitroTabEnduro;
	const txtNitroConsejo = document.getElementById("txtNitroConsejo");
	if (txtNitroConsejo) txtNitroConsejo.textContent = typeof carreraModoActual !== "undefined" && carreraModoActual === "enduro" ? t.enduroConsejo || t.nitroConsejo : t.nitroConsejo;
	const btnIniciarNitroEl = document.getElementById("btnIniciarNitro");
	if (btnIniciarNitroEl && (typeof nitroActivo === "undefined" || !nitroActivo)) btnIniciarNitroEl.textContent = typeof carreraModoActual !== "undefined" && carreraModoActual === "enduro" ? t.enduroBtnIniciar || t.nitroBtnIniciar : t.nitroBtnIniciar;
	const txtBtnNitro0 = document.getElementById("txtBtnNitro0");
	if (txtBtnNitro0 && t.nitroBtnIzqTexto) txtBtnNitro0.textContent = t.nitroBtnIzqTexto;
	const txtBtnNitro1 = document.getElementById("txtBtnNitro1");
	if (txtBtnNitro1 && t.nitroBtnCentroTexto) txtBtnNitro1.textContent = t.nitroBtnCentroTexto;
	const txtBtnNitro2 = document.getElementById("txtBtnNitro2");
	if (txtBtnNitro2 && t.nitroBtnDerTexto) txtBtnNitro2.textContent = t.nitroBtnDerTexto;
	const lblNitroPcGuia = document.getElementById("lblNitroPcGuia");
	if (lblNitroPcGuia && t.nitroPcGuia) lblNitroPcGuia.innerHTML = `<span>${t.nitroPcGuia}</span>`;
	const lblGalacticaTitulo = document.getElementById("lblGalacticaTitulo");
	if (lblGalacticaTitulo) lblGalacticaTitulo.textContent = t.galacticaTitulo;
	const btnIniciarGalacticaEl = document.getElementById("btnIniciarGalactica");
	if (btnIniciarGalacticaEl && (typeof galacticaActivo === "undefined" || !galacticaActivo)) btnIniciarGalacticaEl.textContent = t.galacticaBtnIniciar;
	const lblFeriaTitulo = document.getElementById("lblFeriaTitulo");
	if (lblFeriaTitulo) lblFeriaTitulo.textContent = t.feriaTitulo;
	const tabFeriaTiroEl = document.getElementById("tabFeriaTiro");
	if (tabFeriaTiroEl && t.feriaTabTiro) tabFeriaTiroEl.textContent = t.feriaTabTiro;
	const tabFeriaGarraEl = document.getElementById("tabFeriaGarra");
	if (tabFeriaGarraEl && t.feriaTabGarra) tabFeriaGarraEl.textContent = t.feriaTabGarra;
	const btnFeriaIzqEl = document.getElementById("btnFeriaIzq");
	if (btnFeriaIzqEl && t.feriaBtnIzqTexto) btnFeriaIzqEl.textContent = t.feriaBtnIzqTexto;
	const btnFeriaSoltarEl = document.getElementById("btnFeriaSoltar");
	if (btnFeriaSoltarEl && t.feriaBtnSoltarTexto) btnFeriaSoltarEl.textContent = t.feriaBtnSoltarTexto;
	const btnFeriaDerEl = document.getElementById("btnFeriaDer");
	if (btnFeriaDerEl && t.feriaBtnDerTexto) btnFeriaDerEl.textContent = t.feriaBtnDerTexto;
	const lblFeriaPcGuiaEl = document.getElementById("lblFeriaPcGuia");
	if (lblFeriaPcGuiaEl) lblFeriaPcGuiaEl.textContent = typeof feriaModoActual !== "undefined" && feriaModoActual === "garra" ? t.feriaPcGuiaGarra : t.feriaPcGuiaTiro;
	const btnIniciarFeriaEl = document.getElementById("btnIniciarFeria");
	if (btnIniciarFeriaEl && (typeof feriaActivo === "undefined" || !feriaActivo)) btnIniciarFeriaEl.textContent = typeof feriaModoActual !== "undefined" && feriaModoActual === "garra" ? t.feriaBtnIniciarGarra : t.feriaBtnIniciarTiro;
	const lblDinoTitulo = document.getElementById("lblDinoTitulo");
	if (lblDinoTitulo) lblDinoTitulo.textContent = t.dinoTitulo;
	const btnDinoCarril0El = document.getElementById("btnDinoCarril0");
	if (btnDinoCarril0El && t.dinoBtnAlto) btnDinoCarril0El.textContent = t.dinoBtnAlto;
	const btnDinoCarril1El = document.getElementById("btnDinoCarril1");
	if (btnDinoCarril1El && t.dinoBtnMedio) btnDinoCarril1El.textContent = t.dinoBtnMedio;
	const btnDinoCarril2El = document.getElementById("btnDinoCarril2");
	if (btnDinoCarril2El && t.dinoBtnSuelo) btnDinoCarril2El.textContent = t.dinoBtnSuelo;
	const lblDinoPcGuiaEl = document.getElementById("lblDinoPcGuia");
	if (lblDinoPcGuiaEl && t.dinoPcGuia) lblDinoPcGuiaEl.textContent = t.dinoPcGuia;
	const btnIniciarDinoEl = document.getElementById("btnIniciarDino");
	if (btnIniciarDinoEl && (typeof dinoActivo === "undefined" || !dinoActivo)) btnIniciarDinoEl.textContent = t.dinoBtnIniciar;
	const lblCocodriloTitulo = document.getElementById("lblCocodriloTitulo");
	if (lblCocodriloTitulo && t.cocodriloTitulo) lblCocodriloTitulo.textContent = t.cocodriloTitulo;
	const cocoPeligroTextoEl = document.getElementById("cocoPeligroTexto");
	if (cocoPeligroTextoEl && t.cocodriloPeligroLabel) cocoPeligroTextoEl.textContent = t.cocodriloPeligroLabel;
	const cocoOrillaMetaEl = document.getElementById("cocoOrillaMeta");
	if (cocoOrillaMetaEl && t.cocodriloOrillaMeta) cocoOrillaMetaEl.textContent = t.cocodriloOrillaMeta;
	const lblCocoOrillaInicioTxtEl = document.getElementById("lblCocoOrillaInicioTxt");
	if (lblCocoOrillaInicioTxtEl && t.cocodriloOrillaInicio) lblCocoOrillaInicioTxtEl.textContent = t.cocodriloOrillaInicio;
	const lblCocoPcGuiaEl = document.getElementById("lblCocoPcGuia");
	if (lblCocoPcGuiaEl && t.cocodriloPcGuia) lblCocoPcGuiaEl.textContent = t.cocodriloPcGuia;
	const btnIniciarCocodriloEl = document.getElementById("btnIniciarCocodrilo");
	if (btnIniciarCocodriloEl && (typeof cocoActivo === "undefined" || !cocoActivo)) btnIniciarCocodriloEl.textContent = t.cocodriloBtnIniciar;
	if (typeof actualizarHudCocodrilo === "function") actualizarHudCocodrilo();
	const lblJefeTitulo = document.getElementById("lblJefeTitulo");
	if (lblJefeTitulo && t.jefeTitulo) lblJefeTitulo.textContent = t.jefeTitulo;
	const jefeCargaTextoEl = document.getElementById("jefeCargaTexto");
	if (jefeCargaTextoEl && t.jefeCargaLabel) jefeCargaTextoEl.textContent = t.jefeCargaLabel;
	const lblJefePcGuiaEl = document.getElementById("lblJefePcGuia");
	if (lblJefePcGuiaEl && t.jefePcGuia) lblJefePcGuiaEl.textContent = t.jefePcGuia;
	const btnIniciarJefeFinalEl = document.getElementById("btnIniciarJefeFinal");
	if (btnIniciarJefeFinalEl && (typeof jefeActivo === "undefined" || !jefeActivo)) btnIniciarJefeFinalEl.textContent = t.jefeBtnIniciar;
	if (typeof actualizarHudJefeFinal === "function") actualizarHudJefeFinal();
	document.querySelectorAll("#modalHubMinijuegos .card-hub-juego button").forEach((btn) => {
		const parentCard = btn.closest(".card-hub-juego");
		if (parentCard && parentCard.id === "cardHubCaraACara") btn.textContent = t.hubBtnDuelo;
		else btn.textContent = t.hubBtnJugar;
	});
	const lblPitagorasTitulo = document.getElementById("lblPitagorasTitulo");
	if (lblPitagorasTitulo) lblPitagorasTitulo.textContent = t.pitagorasTitulo;
	const lblPitagorasAyuda = document.getElementById("lblPitagorasAyuda");
	if (lblPitagorasAyuda && modoPitagoras === "normal" && !ultimaSeleccionPitagoras) lblPitagorasAyuda.textContent = t.pitagorasAyuda;
	const lblPitagorasOperacion = document.getElementById("lblPitagorasOperacion");
	if (lblPitagorasOperacion && modoPitagoras === "normal" && !ultimaSeleccionPitagoras) lblPitagorasOperacion.textContent = t.pitagorasToca;
	const btnPitagorasNormalEl = document.getElementById("btnPitagorasNormal");
	if (btnPitagorasNormalEl) btnPitagorasNormalEl.textContent = t.pitagorasBtnNormal;
	const btnPitagorasMitadEl = document.getElementById("btnPitagorasMitad");
	if (btnPitagorasMitadEl) btnPitagorasMitadEl.textContent = t.pitagorasBtnMitad;
	const btnPitagorasIgualesEl = document.getElementById("btnPitagorasIguales");
	if (btnPitagorasIgualesEl) btnPitagorasIgualesEl.textContent = t.pitagorasBtnIguales;
	const btnPitagorasCalorEl = document.getElementById("btnPitagorasCalor");
	if (btnPitagorasCalorEl) btnPitagorasCalorEl.textContent = t.pitagorasBtnCalor;
	const btnPitagorasTaparEl = document.getElementById("btnPitagorasTapar");
	if (btnPitagorasTaparEl) btnPitagorasTaparEl.textContent = t.pitagorasBtnTapar;
	const btnPitagorasRetoEl = document.getElementById("btnPitagorasReto");
	if (btnPitagorasRetoEl) btnPitagorasRetoEl.textContent = t.pitagorasBtnReto;
	const lblPitagorasPieEl = document.getElementById("lblPitagorasPie");
	if (lblPitagorasPieEl) lblPitagorasPieEl.textContent = t.pitagorasPie;
	if (typeof actualizarProgresoExploradorPitagoras === "function") actualizarProgresoExploradorPitagoras();
	if (typeof actualizarBotonPracticarPitagoras === "function") actualizarBotonPracticarPitagoras();
	const selectDueloJugadoresEl = document.getElementById("selectDueloJugadores");
	if (selectDueloJugadoresEl && selectDueloJugadoresEl.options.length >= 2) {
		const valPrevioJug = selectDueloJugadoresEl.value;
		selectDueloJugadoresEl.options[0].textContent = t.dueloOpt2P || "👥 2 Jug.";
		selectDueloJugadoresEl.options[1].textContent = t.dueloOpt4P || "👨‍👩‍👦‍👦 4 Jug.";
		selectDueloJugadoresEl.value = valPrevioJug;
	}
	const selectDueloModo4PEl = document.getElementById("selectDueloModo4P");
	if (selectDueloModo4PEl && selectDueloModo4PEl.options.length >= 2) {
		const valPrevioModo = selectDueloModo4PEl.value;
		selectDueloModo4PEl.options[0].textContent = t.dueloOpt4PIndiv || "⚔️ 4 Indiv.";
		selectDueloModo4PEl.options[1].textContent = t.dueloOpt4PEquipos || "🤝 2 vs 2";
		selectDueloModo4PEl.value = valPrevioModo;
	}
	const selectDueloRivalEl = document.getElementById("selectDueloRival");
	if (selectDueloRivalEl && selectDueloRivalEl.options.length >= 2) {
		const valPrevioRival = selectDueloRivalEl.value;
		selectDueloRivalEl.options[0].textContent = t.dueloOptRivalHumano || "👥 Humano";
		selectDueloRivalEl.options[1].textContent = t.dueloOptRivalIA || "🤖 vs. IA";
		selectDueloRivalEl.value = valPrevioRival;
	}
	const selectDueloTablaEl = document.getElementById("selectDueloTabla");
	if (selectDueloTablaEl && selectDueloTablaEl.options.length >= 3) {
		const valPrevio = selectDueloTablaEl.value;
		selectDueloTablaEl.options[0].textContent = t.dueloOptMixto;
		selectDueloTablaEl.options[1].textContent = t.dueloOptFacil;
		selectDueloTablaEl.options[2].textContent = t.dueloOptReto;
		selectDueloTablaEl.value = valPrevio;
	}
	const btnDueloStartEl = document.getElementById("btnDueloStart");
	if (btnDueloStartEl) {
		btnDueloStartEl.textContent = t.btnDueloStart || (idiomaActual === "es" ? "▶️ ¡Iniciar!" : "▶️ Start!");
		btnDueloStartEl.setAttribute("title", t.btnDueloStartTitle || (idiomaActual === "es" ? "Iniciar duelo con cuenta regresiva" : "Start duel with countdown"));
	}
	const btnDueloReiniciarEl = document.getElementById("btnDueloReiniciar");
	if (btnDueloReiniciarEl) btnDueloReiniciarEl.setAttribute("title", t.dueloBtnReiniciar);
	const lblDueloP1NombreEl = document.getElementById("lblDueloP1Nombre");
	const nomJ1 = inputNombre.value.trim() || t.dueloP1;
	const esModoEquipos = Boolean(document.getElementById("modalCaraACara")?.classList.contains("modo-equipos") || dueloModoEquipos);
	const esRivalIA = Boolean(dueloRivalIA || document.getElementById("selectDueloRival")?.value === "ia");
	if (esModoEquipos) {
		const eq1Tag = t.dueloEq1 || "🔴 Eq. 1";
		const eq2Tag = t.dueloEq2 || "🟢 Eq. 2";
		if (lblDueloP1NombreEl) lblDueloP1NombreEl.textContent = `${avatarActual} ${nomJ1} · ${eq1Tag}`;
		const lblDueloP2NombreEl = document.getElementById("lblDueloP2Nombre");
		if (lblDueloP2NombreEl) lblDueloP2NombreEl.textContent = esRivalIA ? `🤖 ${t.dueloBot2Nombre || "Bot Alfa"} · ${eq2Tag}` : `🤖 ${t.dueloP2} · ${eq2Tag}`;
		const lblDueloP3NombreEl = document.getElementById("lblDueloP3Nombre");
		if (lblDueloP3NombreEl) lblDueloP3NombreEl.textContent = `🦊 ${t.dueloP3 || "Jugador 3"} · ${eq1Tag}`;
		const lblDueloP4NombreEl = document.getElementById("lblDueloP4Nombre");
		if (lblDueloP4NombreEl) lblDueloP4NombreEl.textContent = esRivalIA ? `🤖 ${t.dueloBot4Nombre || "Bot Beta"} · ${eq2Tag}` : `🐼 ${t.dueloP4 || "Jugador 4"} · ${eq2Tag}`;
	} else {
		if (lblDueloP1NombreEl && (!lblDueloP1NombreEl.textContent || lblDueloP1NombreEl.textContent.includes("Jugador 1") || lblDueloP1NombreEl.textContent.includes("Player 1"))) lblDueloP1NombreEl.textContent = `${avatarActual} ${nomJ1}`;
		const lblDueloP2NombreEl = document.getElementById("lblDueloP2Nombre");
		if (lblDueloP2NombreEl) lblDueloP2NombreEl.textContent = esRivalIA ? `🤖 ${t.dueloBotNombre || "Bot IA"}` : `🤖 ${t.dueloP2}`;
		const lblDueloP3NombreEl = document.getElementById("lblDueloP3Nombre");
		if (lblDueloP3NombreEl) lblDueloP3NombreEl.textContent = esRivalIA ? `🤖 Bot 3` : `🦊 ${t.dueloP3 || "Jugador 3"}`;
		const lblDueloP4NombreEl = document.getElementById("lblDueloP4Nombre");
		if (lblDueloP4NombreEl) lblDueloP4NombreEl.textContent = esRivalIA ? `🤖 Bot 4` : `🐼 ${t.dueloP4 || "Jugador 4"}`;
	}
	const lblDiplomaTitulo = document.getElementById("lblDiplomaTitulo");
	if (lblDiplomaTitulo) lblDiplomaTitulo.textContent = t.diplomaTitulo;
	const lblDiplomaSub = document.getElementById("lblDiplomaSub");
	if (lblDiplomaSub) lblDiplomaSub.textContent = t.diplomaSub;
	const lblDiplomaCuerpo = document.getElementById("lblDiplomaCuerpo");
	if (lblDiplomaCuerpo) lblDiplomaCuerpo.innerHTML = t.diplomaCuerpo;
	const lblDiplomaPuntos = document.getElementById("lblDiplomaPuntos");
	if (lblDiplomaPuntos) lblDiplomaPuntos.textContent = t.diplomaPuntos;
	const lblDiplomaAciertos = document.getElementById("lblDiplomaAciertos");
	if (lblDiplomaAciertos) lblDiplomaAciertos.textContent = t.diplomaAciertos;
	const lblDiplomaRacha = document.getElementById("lblDiplomaRacha");
	if (lblDiplomaRacha) lblDiplomaRacha.textContent = t.diplomaRacha;
	const lblDiplomaLogros = document.getElementById("lblDiplomaLogros");
	if (lblDiplomaLogros) lblDiplomaLogros.textContent = t.diplomaLogros;
	const lblDiplomaAcademia = document.getElementById("lblDiplomaAcademia");
	if (lblDiplomaAcademia) lblDiplomaAcademia.textContent = t.diplomaAcademia;
	const lblDiplomaSello1 = document.getElementById("lblDiplomaSello1");
	if (lblDiplomaSello1) lblDiplomaSello1.textContent = t.diplomaSelloGran;
	const lblDiplomaSello2 = document.getElementById("lblDiplomaSello2");
	if (lblDiplomaSello2) lblDiplomaSello2.textContent = t.diplomaSelloMaestro;
	const btnCompartirDiplomaEl = document.getElementById("btnCompartirDiploma");
	if (btnCompartirDiplomaEl) btnCompartirDiplomaEl.textContent = t.diplomaBtnCompartir;
	const btnDescargarDiplomaPNGEl = document.getElementById("btnDescargarDiplomaPNG");
	if (btnDescargarDiplomaPNGEl) btnDescargarDiplomaPNGEl.textContent = idiomaActual === "es" ? "🖼️ Guardar PNG" : "🖼️ Save PNG";
	const btnImprimirDiplomaEl = document.getElementById("btnImprimirDiploma");
	if (btnImprimirDiplomaEl) btnImprimirDiplomaEl.textContent = t.diplomaBtnImprimir;
	const esEsUI = idiomaActual === "es";
	const tabPro = document.getElementById("tabHistorialProgreso");
	if (tabPro) tabPro.textContent = esEsUI ? "📊 Progreso" : "📊 Progress";
	const tabResp = document.getElementById("tabHistorialRespaldo");
	if (tabResp) tabResp.textContent = esEsUI ? "💾 Respaldo" : "💾 Backup";
	const tabCfg = document.getElementById("tabHistorialConfig");
	if (tabCfg) tabCfg.textContent = esEsUI ? "🔑 Licencia" : "🔑 License";
	const lblSugPed = document.getElementById("lblSugerenciaPedagogica");
	if (lblSugPed) lblSugPed.textContent = esEsUI ? "💡 ¿Prefieres pensar sin prisas? Prueba \"Sin reloj\" o consulta la Tabla Pitagórica." : "💡 Prefer thinking without rush? Try \"No timer\" or check the Pythagorean Table.";
	const btnTipSR = document.getElementById("btnTipSinReloj");
	if (btnTipSR) btnTipSR.textContent = esEsUI ? "⏱️ Cambiar a Sin Reloj" : "⏱️ Switch to No Timer";
	const btnTipPit = document.getElementById("btnTipAbrirPitagoras");
	if (btnTipPit) btnTipPit.textContent = esEsUI ? "📊 Ver Tabla Pitagórica" : "📊 Open Pythagorean Table";
	const lblBienTit = document.getElementById("lblBienvenidaTitulo");
	if (lblBienTit) lblBienTit.textContent = esEsUI ? "👋 ¡Bienvenido a la Ruleta!" : "👋 Welcome to the Wheel!";
	const lblBienSub = document.getElementById("lblBienvenidaSub");
	if (lblBienSub) lblBienSub.textContent = esEsUI ? "Escribe tu nombre y elige tu compañero para girar:" : "Write your name and pick your buddy to spin:";
	const inpBien = document.getElementById("inputNombreBienvenida");
	if (inpBien) inpBien.placeholder = esEsUI ? "Tu nombre..." : "Your name...";
	const btnBien = document.getElementById("btnConfirmarBienvenida");
	if (btnBien) btnBien.textContent = esEsUI ? "🎯 ¡Guardar y Girar!" : "🎯 Save & Spin!";
	const lblConfTit = document.getElementById("lblConfirmarTitulo");
	if (lblConfTit) lblConfTit.textContent = esEsUI ? "⚠️ Confirmar acción" : "⚠️ Confirm action";
	const btnCancelConf = document.getElementById("btnCancelarConfirmar");
	if (btnCancelConf) btnCancelConf.textContent = esEsUI ? "Cancelar" : "Cancel";
	const btnOkConf = document.getElementById("btnAceptarConfirmar");
	if (btnOkConf) btnOkConf.textContent = esEsUI ? "Confirmar" : "Confirm";
	const lblCompTit = document.getElementById("lblCompartirModalTitulo");
	if (lblCompTit) lblCompTit.textContent = esEsUI ? "📤 Compartir resumen" : "📤 Share summary";
	const lblCompAyu = document.getElementById("lblCompartirModalAyuda");
	if (lblCompAyu) lblCompAyu.textContent = esEsUI ? "Copia este resumen para enviarlo por WhatsApp, correo o mensajes:" : "Copy this summary to send via WhatsApp, email, or messages:";
	const btnCompCop = document.getElementById("btnCopiarTextoCompartirModal");
	if (btnCompCop) btnCompCop.textContent = esEsUI ? "📋 Copiar texto" : "📋 Copy text";
	const btnCompCer = document.getElementById("btnCerrarTextoCompartirModal");
	if (btnCompCer) btnCompCer.textContent = esEsUI ? "Cerrar" : "Close";
	if (typeof renderizarMisionesDiariasUI === "function") renderizarMisionesDiariasUI();
	if (typeof renderizarAlbumCoronasUI === "function") renderizarAlbumCoronasUI();
	const esEsBackup = idiomaActual === "es";
	const lblTituloBackupModal = document.getElementById("lblTituloBackupModal");
	if (lblTituloBackupModal) lblTituloBackupModal.textContent = t.backupModalTitulo;
	const tabBtnHacerBackupEl = document.getElementById("tabBtnHacerBackup");
	if (tabBtnHacerBackupEl) tabBtnHacerBackupEl.textContent = t.backupTabHacer;
	const tabBtnRestaurarBackupEl = document.getElementById("tabBtnRestaurarBackup");
	if (tabBtnRestaurarBackupEl) tabBtnRestaurarBackupEl.textContent = t.backupTabRestaurar;
	const lblCodigoEncriptadoTitulo = document.getElementById("lblCodigoEncriptadoTitulo");
	if (lblCodigoEncriptadoTitulo) lblCodigoEncriptadoTitulo.textContent = esEsBackup ? "Código único de tu progreso:" : "Unique progress backup code:";
	const lblGuardadoSeguro = document.getElementById("lblGuardadoSeguro");
	if (lblGuardadoSeguro) lblGuardadoSeguro.textContent = esEsBackup ? "(Guardado seguro)" : "(Safe backup)";
	const btnCopiarCodigoModalEl = document.getElementById("btnCopiarCodigoModal");
	if (btnCopiarCodigoModalEl) btnCopiarCodigoModalEl.textContent = t.backupBtnCopiar;
	const btnDescargarJsonModalEl = document.getElementById("btnDescargarJsonModal");
	if (btnDescargarJsonModalEl) btnDescargarJsonModalEl.textContent = t.backupBtnDescargar;
	const btnCompartirCodigoModalEl = document.getElementById("btnCompartirCodigoModal");
	if (btnCompartirCodigoModalEl) btnCompartirCodigoModalEl.textContent = t.backupBtnCompartir;
	const lblInstruccionesRestaurar = document.getElementById("lblInstruccionesRestaurar");
	if (lblInstruccionesRestaurar) lblInstruccionesRestaurar.innerHTML = t.backupInstrucciones;
	const txtCodigoRestaurarEntradaEl = document.getElementById("txtCodigoRestaurarEntrada");
	if (txtCodigoRestaurarEntradaEl) txtCodigoRestaurarEntradaEl.placeholder = t.backupPlaceholderRestaurar;
	const btnSubirArchivoBackupEl = document.getElementById("btnSubirArchivoBackup");
	if (btnSubirArchivoBackupEl) btnSubirArchivoBackupEl.textContent = t.backupBtnSubir;
	const btnPegarPortapapelesModalEl = document.getElementById("btnPegarPortapapelesModal");
	if (btnPegarPortapapelesModalEl) btnPegarPortapapelesModalEl.textContent = t.backupBtnPegar;
	const lblErrorRestauracionEl = document.getElementById("lblErrorRestauracion");
	if (lblErrorRestauracionEl) lblErrorRestauracionEl.textContent = esEsBackup ? "⚠️ El texto o archivo no contiene un código de respaldo válido." : "⚠️ The text or file does not contain a valid backup code.";
	const btnEjecutarRestauracionEl = document.getElementById("btnEjecutarRestauracion");
	if (btnEjecutarRestauracionEl) btnEjecutarRestauracionEl.textContent = t.backupBtnEjecutar;
	const btnDeshacerRestauracionEl = document.getElementById("btnDeshacerRestauracion");
	if (btnDeshacerRestauracionEl) btnDeshacerRestauracionEl.textContent = esEsBackup ? "↩️ Deshacer última restauración" : "↩️ Undo last restore";
	if (typeof actualizarVistaHacerBackup === "function" && typeof modalBackupRestaurar !== "undefined" && modalBackupRestaurar && !modalBackupRestaurar.hidden) {
		actualizarVistaHacerBackup();
		actualizarVistaPreviaRestauracion();
	}
	const lblActivacionTituloEl = document.getElementById("lblActivacionTitulo");
	if (lblActivacionTituloEl) lblActivacionTituloEl.textContent = t.activacionTitulo;
	const lblActivacionSubEl = document.getElementById("lblActivacionSub");
	if (lblActivacionSubEl) lblActivacionSubEl.textContent = t.activacionSub;
	if (btnGenerarSolicitud) btnGenerarSolicitud.textContent = t.btnGenerarSolicitud;
	if (inputSolicitudEncriptada) inputSolicitudEncriptada.placeholder = t.activacionSolicitudPlaceholder;
	if (btnCopiarSolicitud) btnCopiarSolicitud.textContent = t.btnCopiarSolicitud;
	if (btnCompartirSolicitud) btnCompartirSolicitud.textContent = t.btnCompartirSolicitud;
	if (inputCodigoActivacion) inputCodigoActivacion.placeholder = t.activacionPlaceholder;
	if (btnValidarActivacion) btnValidarActivacion.textContent = t.btnValidar;
	if (typeof actualizarEstadoBotonActivacionUI === "function") actualizarEstadoBotonActivacionUI();
	if (typeof actualizarVistaModalActivacion === "function") actualizarVistaModalActivacion();
	if (btnResetTestActivacion) btnResetTestActivacion.textContent = idiomaActual === "es" ? "🛠️ [TEST] Resetear Activación" : "🛠️ [TEST] Reset Activation";
	document.getElementById("lblAvatarTitulo").textContent = t.avatarTitulo;
	document.getElementById("lblAvatarSub").textContent = t.avatarSub;
	document.getElementById("lblTiendaTitulo").textContent = t.tiendaTitulo;
	document.getElementById("lblInsigniasTitulo").textContent = t.logrosTitulo;
	document.getElementById("btnCerrarInsigniasModal").textContent = t.logrosBtn;
	document.getElementById("lblMiniTitulo").textContent = t.miniTitulo;
	const lblMiniDossierKicker = document.getElementById("lblMiniDossierKicker");
	if (lblMiniDossierKicker) lblMiniDossierKicker.textContent = idiomaActual === "es" ? "Inspección de Cálculo" : "Math Inspection";
	document.getElementById("lblMiniInstruccion").textContent = t.miniInstruccion;
	btnMiniVerdadero.textContent = t.btnMiniVerdadero;
	btnMiniFalso.textContent = t.btnMiniFalso;
	btnMiniSiguiente.textContent = t.btnMiniSiguiente;
	document.getElementById("lblDesafioTitulo").textContent = t.desafioTitulo;
	if (!desafioActivo && typeof btnIniciarDesafio !== "undefined" && btnIniciarDesafio) btnIniciarDesafio.textContent = t.desafioBtnComenzar;
	const lblLaberintoTitulo = document.getElementById("lblLaberintoTitulo");
	if (lblLaberintoTitulo) lblLaberintoTitulo.textContent = idiomaActual === "es" ? "🗺️ Laberinto Numérico" : "🗺️ Number Maze";
	const btnReiniciarLaberinto = document.getElementById("btnReiniciarLaberinto");
	if (btnReiniciarLaberinto) btnReiniciarLaberinto.textContent = idiomaActual === "es" ? "🔄 Nuevo Laberinto" : "🔄 New Maze";
	const lblLaberintoRegla = document.getElementById("lblLaberintoRegla");
	if (lblLaberintoRegla && typeof laberintoTablaActual !== "undefined") lblLaberintoRegla.textContent = idiomaActual === "es" ? `🎯 Regla: Toca los múltiplos de la Tabla del ${laberintoTablaActual} en orden (1 al 6)` : `🎯 Rule: Tap multiples of Table ${laberintoTablaActual} in order (1 to 6)`;
	const lblLluviaTitulo = document.getElementById("lblLluviaTitulo");
	if (lblLluviaTitulo) lblLluviaTitulo.textContent = t.lluviaTitulo;
	const btnIniciarLluvia = document.getElementById("btnIniciarLluvia");
	if (btnIniciarLluvia && (!lluviaActiva || lluviaVidas <= 0)) btnIniciarLluvia.textContent = typeof modoLluviaEstilo !== "undefined" && modoLluviaEstilo === "ninja" ? t.lluviaBtnComenzarNinja : t.lluviaBtnComenzarClasica;
	const txtModoClasicaEl = document.getElementById("txtModoClasica");
	if (txtModoClasicaEl) txtModoClasicaEl.textContent = t.lluviaModoClasica ? t.lluviaModoClasica.replace("🌧️ ", "") : "Cascada";
	const txtModoNinjaEl = document.getElementById("txtModoNinja");
	if (txtModoNinjaEl) txtModoNinjaEl.textContent = t.lluviaModoNinja ? t.lluviaModoNinja.replace("🥷 ", "") : "Salto Ninja";
	const lblLluviaModoDescEl = document.getElementById("lblLluviaModoDesc");
	if (lblLluviaModoDescEl) lblLluviaModoDescEl.textContent = typeof modoLluviaEstilo !== "undefined" && modoLluviaEstilo === "ninja" ? t.lluviaDescNinja : t.lluviaDescClasica;
	const lblLluviaModoEtiquetaEl = document.getElementById("lblLluviaModoEtiqueta");
	if (lblLluviaModoEtiquetaEl) lblLluviaModoEtiquetaEl.textContent = typeof modoLluviaEstilo !== "undefined" && modoLluviaEstilo === "ninja" ? t.lluviaModoNinja : t.lluviaModoClasica;
	if (lblLluviaVidas && typeof lluviaVidas !== "undefined") lblLluviaVidas.textContent = t.vidasTexto ? t.vidasTexto(Math.max(0, lluviaVidas)) : `Vidas: ${lluviaVidas}`;
	actualizarBadgeTablaActiva();
	actualizarBotonRevanchaUI();
	actualizarBotonModoUI();
	actualizarEstadisticas();
	renderizarInsigniasUI();
	const btnReiniciarTableroEl = document.getElementById("btnReiniciarTablero");
	if (btnReiniciarTableroEl) btnReiniciarTableroEl.textContent = idiomaActual === "es" ? "🔄 Reiniciar Partida" : "🔄 Restart Match";
	const selectModoJuegoEl = document.getElementById("selectModoJuego");
	if (selectModoJuegoEl && selectModoJuegoEl.options.length >= 2) {
		selectModoJuegoEl.options[0].text = idiomaActual === "es" ? "🤖 vs. Bot" : "🤖 vs. Bot";
		selectModoJuegoEl.options[1].text = idiomaActual === "es" ? "👥 2 Jugadores" : "👥 2 Players";
	}
	const selectVarianteAjedrezEl = document.getElementById("selectVarianteAjedrez");
	if (selectVarianteAjedrezEl && selectVarianteAjedrezEl.options.length >= 2) {
		selectVarianteAjedrezEl.options[0].text = idiomaActual === "es" ? "♟️ Clásico" : "♟️ Classic";
		selectVarianteAjedrezEl.options[1].text = idiomaActual === "es" ? "⚡ Superpoderes" : "⚡ Superpowers";
	}
	const selectTematicaEl = document.getElementById("selectTematica");
	if (selectTematicaEl && selectTematicaEl.options.length >= 2) {
		selectTematicaEl.options[0].text = idiomaActual === "es" ? "♟️ Ajedrez" : "♟️ Chess";
		selectTematicaEl.options[1].text = idiomaActual === "es" ? "🦖 Dinos" : "🦖 Dinos";
	}
	if (selectDificultadBot && selectDificultadBot.options.length >= 3) {
		selectDificultadBot.options[0].text = idiomaActual === "es" ? "🥉 Aprendiz" : "🥉 Apprentice";
		selectDificultadBot.options[1].text = idiomaActual === "es" ? "🥈 Estratega" : "🥈 Strategist";
		selectDificultadBot.options[2].text = idiomaActual === "es" ? "🥇 Gran Maestro" : "🥇 Grandmaster";
	}
	if (selectDueloMeta) selectDueloMeta.setAttribute("title", idiomaActual === "es" ? "Meta de puntos" : "Points goal");
	if (offlineBanner) offlineBanner.textContent = idiomaActual === "es" ? "📡 Modo sin conexión · Progreso guardado localmente" : "📡 Offline Mode · Progress saved locally";
	if (typeof actualizarModalPWATextos === "function") actualizarModalPWATextos();
	if (typeof actualizarBotonSonido === "function") actualizarBotonSonido();
	if (btnCambiarTema && typeof INFO_TEMAS_GLOBAL !== "undefined" && INFO_TEMAS_GLOBAL[temaGlobalActual]) {
		const infoT = INFO_TEMAS_GLOBAL[temaGlobalActual];
		btnCambiarTema.setAttribute("title", idiomaActual === "es" ? infoT.es : infoT.en);
	}
	if (btnInstalarPWA) {
		const installTitle = idiomaActual === "es" ? "Instalar en tu dispositivo (Funciona sin internet)" : "Install on your device (Works offline)";
		btnInstalarPWA.setAttribute("title", installTitle);
		btnInstalarPWA.setAttribute("aria-label", installTitle);
	}
	if (typeof window !== "undefined" && window.TEMATICAS_TABLERO && typeof actualizarUITurno === "function") actualizarUITurno();
	botonIdioma.textContent = idiomaActual === "es" ? "🇪🇸" : "🇺🇸";
	actualizarIconoAvatarUI();
	if (typeof modalHistorial !== "undefined" && modalHistorial && !modalHistorial.hidden && typeof abrirModalHistorial === "function") abrirModalHistorial(typeof vistaHistorialActual !== "undefined" ? vistaHistorialActual : "todo");
	const btnEscucharEl = document.getElementById("btnEscucharPregunta");
	if (btnEscucharEl) {
		btnEscucharEl.setAttribute("title", idiomaActual === "es" ? "Escuchar pregunta en voz alta" : "Listen to question aloud");
		btnEscucharEl.setAttribute("aria-label", idiomaActual === "es" ? "Escuchar pregunta en voz alta" : "Listen to question aloud");
	}
	if (typeof verificarAvisoSilencioIOS === "function") verificarAvisoSilencioIOS();
}
var ORDEN_TEMAS_GLOBAL = [
	"google",
	"clasico",
	"galaxia",
	"esmeralda"
];
var INFO_TEMAS_GLOBAL = {
	clasico: {
		icono: "🌅",
		themeColor: "#172554",
		es: "Tema: Luminoso Clásico (Toca para cambiar)",
		en: "Theme: Classic Light (Tap to switch)"
	},
	google: {
		icono: "🔍",
		themeColor: "#ffffff",
		es: "Tema: Estilo Google Limpio (Toca para cambiar)",
		en: "Theme: Clean Google Look (Tap to switch)"
	},
	galaxia: {
		icono: "🌌",
		themeColor: "#090d16",
		es: "Tema: Galaxia Oscura (Toca para cambiar)",
		en: "Theme: Dark Galaxy (Tap to switch)"
	},
	esmeralda: {
		icono: "🌿",
		themeColor: "#064e3b",
		es: "Tema: Bosque Esmeralda (Toca para cambiar)",
		en: "Theme: Emerald Forest (Tap to switch)"
	}
};
function aplicarTemaGlobal(tema) {
	const temaValido = ORDEN_TEMAS_GLOBAL.includes(tema) ? tema : "google";
	temaGlobalActual = temaValido;
	document.body.setAttribute("data-tema", temaValido);
	const info = INFO_TEMAS_GLOBAL[temaValido];
	if (btnCambiarTema && info) {
		btnCambiarTema.textContent = info.icono;
		btnCambiarTema.setAttribute("title", idiomaActual === "es" ? info.es : info.en);
	}
	const metaTheme = document.querySelector("meta[name=\"theme-color\"]");
	if (metaTheme && info) metaTheme.setAttribute("content", info.themeColor);
	const selTablero = document.getElementById("selectColorTemaTablero");
	if (typeof colorTemaTableroActual !== "undefined") {
		if (temaValido === "google") {
			colorTemaTableroActual = "google";
			if (selTablero) selTablero.value = "google";
		} else if (colorTemaTableroActual === "google") {
			colorTemaTableroActual = "esmeralda";
			if (selTablero) selTablero.value = "esmeralda";
		}
		if (appInicializada) {
			if (typeof renderizarTablero8x8 === "function" && Array.isArray(tablero8x8) && tablero8x8.length === 8 && modalTableroMagico && !modalTableroMagico.hidden) renderizarTablero8x8();
		}
	}
	if (appInicializada) {
		if (typeof dibujar === "function") dibujar();
		if (typeof setModoLluvia === "function" && modalLluvia && !modalLluvia.hidden) setModoLluvia(modoLluviaEstilo);
	}
	try {
		localStorage.setItem("ruletaTemaGlobal", temaValido);
	} catch (e) {}
	actualizarMenuSelectorTema();
}
function actualizarMenuSelectorTema() {
	const menu = document.getElementById("menuSelectorTema");
	if (!menu) return;
	const esEs = idiomaActual === "es";
	const lblTitulo = document.getElementById("lblMenuTemaTitulo");
	if (lblTitulo) lblTitulo.textContent = esEs ? "🎨 Elige un tema" : "🎨 Choose a theme";
	const nombres = {
		clasico: esEs ? "Luminoso Clásico" : "Classic Light",
		google: esEs ? "Google Limpio" : "Clean Google",
		galaxia: esEs ? "Galaxia Oscura" : "Dark Galaxy",
		esmeralda: esEs ? "Bosque Esmeralda" : "Emerald Forest"
	};
	menu.querySelectorAll(".opcion-tema-item").forEach((btn) => {
		const key = btn.getAttribute("data-tema-opcion");
		const activo = key === temaGlobalActual;
		btn.classList.toggle("activo", activo);
		const spanNombre = btn.querySelector("[data-tema-nombre]");
		if (spanNombre && nombres[key]) spanNombre.textContent = nombres[key];
		const check = btn.querySelector(".tema-check");
		if (check) check.textContent = activo ? " ✓" : "";
	});
}
function seleccionarTemaGlobal(tema) {
	reproducirSonido("click");
	const temaValido = ORDEN_TEMAS_GLOBAL.includes(tema) ? tema : "google";
	aplicarTemaGlobal(temaValido);
	mostrarTextoFlotante({
		clasico: idiomaActual === "es" ? "🌅 Tema: Luminoso Clásico" : "🌅 Theme: Classic Light",
		google: idiomaActual === "es" ? "🔍 Tema: Estilo Google Limpio" : "🔍 Theme: Clean Google Look",
		galaxia: idiomaActual === "es" ? "🌌 Tema: Galaxia Oscura" : "🌌 Theme: Dark Galaxy",
		esmeralda: idiomaActual === "es" ? "🌿 Tema: Bosque Esmeralda" : "🌿 Theme: Emerald Forest"
	}[temaValido], true, "22%");
	guardarPuntajes();
	const menu = document.getElementById("menuSelectorTema");
	if (menu) menu.hidden = true;
}
function cambiarTemaGlobal() {
	seleccionarTemaGlobal(ORDEN_TEMAS_GLOBAL[(ORDEN_TEMAS_GLOBAL.indexOf(temaGlobalActual) + 1) % ORDEN_TEMAS_GLOBAL.length]);
}
var audioCtx = null;
var audioMediaIOSDesbloqueado = false;
function activarCanalMultimediaIOS() {
	if ("audioSession" in navigator && navigator.audioSession) try {
		navigator.audioSession.type = "playback";
	} catch (e) {}
}
function desbloquearCanalMediaIOS() {
	if (!esDispositivoIOS || audioMediaIOSDesbloqueado) return;
	try {
		const silAudio = document.createElement("audio");
		silAudio.setAttribute("playsinline", "");
		silAudio.setAttribute("webkit-playsinline", "");
		silAudio.preload = "auto";
		silAudio.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA";
		silAudio.volume = .01;
		const prom = silAudio.play();
		if (prom && typeof prom.then === "function") prom.then(() => {
			audioMediaIOSDesbloqueado = true;
		}).catch(() => {});
		else audioMediaIOSDesbloqueado = true;
	} catch (e) {}
}
function obtenerAudioContext() {
	if (!audioCtx) {
		const AudioContextClass = window.AudioContext || window.webkitAudioContext;
		if (AudioContextClass) audioCtx = new AudioContextClass();
		activarCanalMultimediaIOS();
	}
	if (audioCtx && audioCtx.state !== "running") try {
		const res = audioCtx.resume();
		if (res && typeof res.catch === "function") res.catch(() => {});
	} catch (e) {}
	return audioCtx;
}
function detenerMusicaFondo() {
	musicaActiva = false;
	if (musicaIntervalId) {
		clearInterval(musicaIntervalId);
		musicaIntervalId = null;
	}
}
function reproducirSonido(tipo, extra = 1) {
	if (!sonidoActivo) return;
	try {
		const ctxAudio = obtenerAudioContext();
		if (!ctxAudio) return;
		const ejecutarSintesis = () => {
			if (!sonidoActivo) return;
			const now = ctxAudio.currentTime;
			if (tipo === "popGlobo") {
				const osc = ctxAudio.createOscillator();
				const gain = ctxAudio.createGain();
				osc.type = "sine";
				osc.frequency.setValueAtTime(620, now);
				osc.frequency.exponentialRampToValueAtTime(80, now + .11);
				gain.gain.setValueAtTime(.55, now);
				gain.gain.exponentialRampToValueAtTime(.005, now + .11);
				osc.connect(gain);
				gain.connect(ctxAudio.destination);
				osc.start(now);
				osc.stop(now + .11);
				return;
			}
			if (tipo === "martillazo") {
				const osc1 = ctxAudio.createOscillator();
				const gain1 = ctxAudio.createGain();
				osc1.type = "triangle";
				osc1.frequency.setValueAtTime(220, now);
				osc1.frequency.exponentialRampToValueAtTime(45, now + .14);
				gain1.gain.setValueAtTime(.65, now);
				gain1.gain.exponentialRampToValueAtTime(.005, now + .14);
				osc1.connect(gain1);
				gain1.connect(ctxAudio.destination);
				osc1.start(now);
				osc1.stop(now + .14);
				const osc2 = ctxAudio.createOscillator();
				const gain2 = ctxAudio.createGain();
				osc2.type = "square";
				osc2.frequency.setValueAtTime(540, now);
				osc2.frequency.exponentialRampToValueAtTime(160, now + .06);
				gain2.gain.setValueAtTime(.25, now);
				gain2.gain.exponentialRampToValueAtTime(.005, now + .06);
				osc2.connect(gain2);
				gain2.connect(ctxAudio.destination);
				osc2.start(now);
				osc2.stop(now + .06);
				return;
			}
			if (tipo === "corte" || tipo === "corteKatana") {
				const bufferSize = Math.floor(ctxAudio.sampleRate * .16);
				const buffer = ctxAudio.createBuffer(1, bufferSize, ctxAudio.sampleRate);
				const data = buffer.getChannelData(0);
				for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * .22));
				const noise = ctxAudio.createBufferSource();
				noise.buffer = buffer;
				const filter = ctxAudio.createBiquadFilter();
				filter.type = "bandpass";
				filter.frequency.setValueAtTime(4200, now);
				filter.frequency.exponentialRampToValueAtTime(800, now + .15);
				filter.Q.value = 4.5;
				const gainNodeSlash = ctxAudio.createGain();
				gainNodeSlash.gain.setValueAtTime(.5, now);
				gainNodeSlash.gain.exponentialRampToValueAtTime(.005, now + .15);
				noise.connect(filter);
				filter.connect(gainNodeSlash);
				gainNodeSlash.connect(ctxAudio.destination);
				noise.start(now);
				noise.stop(now + .15);
				const bladeOsc = ctxAudio.createOscillator();
				const bladeGain = ctxAudio.createGain();
				bladeOsc.type = "sine";
				bladeOsc.frequency.setValueAtTime(1480, now);
				bladeOsc.frequency.exponentialRampToValueAtTime(880, now + .08);
				bladeGain.gain.setValueAtTime(.28, now);
				bladeGain.gain.exponentialRampToValueAtTime(.005, now + .08);
				bladeOsc.connect(bladeGain);
				bladeGain.connect(ctxAudio.destination);
				bladeOsc.start(now);
				bladeOsc.stop(now + .08);
				return;
			}
			if (tipo === "explosionNinja" || tipo === "bombaHumo") {
				const bufferSize = Math.floor(ctxAudio.sampleRate * .45);
				const buffer = ctxAudio.createBuffer(1, bufferSize, ctxAudio.sampleRate);
				const data = buffer.getChannelData(0);
				for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * .4));
				const noise = ctxAudio.createBufferSource();
				noise.buffer = buffer;
				const filter = ctxAudio.createBiquadFilter();
				filter.type = "lowpass";
				filter.frequency.setValueAtTime(850, now);
				filter.frequency.exponentialRampToValueAtTime(50, now + .45);
				const gainNode = ctxAudio.createGain();
				gainNode.gain.setValueAtTime(.65, now);
				gainNode.gain.exponentialRampToValueAtTime(.005, now + .45);
				noise.connect(filter);
				filter.connect(gainNode);
				gainNode.connect(ctxAudio.destination);
				noise.start(now);
				noise.stop(now + .45);
				const subOsc = ctxAudio.createOscillator();
				const subGain = ctxAudio.createGain();
				subOsc.type = "sine";
				subOsc.frequency.setValueAtTime(140, now);
				subOsc.frequency.exponentialRampToValueAtTime(35, now + .35);
				subGain.gain.setValueAtTime(.45, now);
				subGain.gain.exponentialRampToValueAtTime(.005, now + .35);
				subOsc.connect(subGain);
				subGain.connect(ctxAudio.destination);
				subOsc.start(now);
				subOsc.stop(now + .35);
				return;
			}
			if (tipo === "nitro" || tipo === "turboCar") {
				const oscN = ctxAudio.createOscillator();
				const gainN = ctxAudio.createGain();
				oscN.type = "sawtooth";
				oscN.frequency.setValueAtTime(110, now);
				oscN.frequency.exponentialRampToValueAtTime(480, now + .32);
				gainN.gain.setValueAtTime(.45, now);
				gainN.gain.exponentialRampToValueAtTime(.01, now + .32);
				oscN.connect(gainN);
				gainN.connect(ctxAudio.destination);
				oscN.start(now);
				oscN.stop(now + .32);
				const bSize = Math.floor(ctxAudio.sampleRate * .28);
				const bBuff = ctxAudio.createBuffer(1, bSize, ctxAudio.sampleRate);
				const bData = bBuff.getChannelData(0);
				for (let i = 0; i < bSize; i++) bData[i] = (Math.random() * 2 - 1) * .8;
				const bSource = ctxAudio.createBufferSource();
				bSource.buffer = bBuff;
				const bFilter = ctxAudio.createBiquadFilter();
				bFilter.type = "bandpass";
				bFilter.frequency.setValueAtTime(1800, now);
				bFilter.frequency.exponentialRampToValueAtTime(3600, now + .28);
				const bGain = ctxAudio.createGain();
				bGain.gain.setValueAtTime(.35, now);
				bGain.gain.exponentialRampToValueAtTime(.01, now + .28);
				bSource.connect(bFilter);
				bFilter.connect(bGain);
				bGain.connect(ctxAudio.destination);
				bSource.start(now);
				bSource.stop(now + .28);
				return;
			}
			if (tipo === "laser" || tipo === "disparoGalactico") {
				const oscL = ctxAudio.createOscillator();
				const gainL = ctxAudio.createGain();
				oscL.type = "sawtooth";
				oscL.frequency.setValueAtTime(1100, now);
				oscL.frequency.exponentialRampToValueAtTime(140, now + .16);
				gainL.gain.setValueAtTime(.42, now);
				gainL.gain.exponentialRampToValueAtTime(.005, now + .16);
				oscL.connect(gainL);
				gainL.connect(ctxAudio.destination);
				oscL.start(now);
				oscL.stop(now + .16);
				return;
			}
			if (tipo === "explosionLaser" || tipo === "impactoAlien") {
				const bSize = Math.floor(ctxAudio.sampleRate * .35);
				const bBuff = ctxAudio.createBuffer(1, bSize, ctxAudio.sampleRate);
				const bData = bBuff.getChannelData(0);
				for (let i = 0; i < bSize; i++) bData[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bSize * .3));
				const bSource = ctxAudio.createBufferSource();
				bSource.buffer = bBuff;
				const bFilter = ctxAudio.createBiquadFilter();
				bFilter.type = "lowpass";
				bFilter.frequency.setValueAtTime(1200, now);
				bFilter.frequency.exponentialRampToValueAtTime(80, now + .35);
				const bGain = ctxAudio.createGain();
				bGain.gain.setValueAtTime(.55, now);
				bGain.gain.exponentialRampToValueAtTime(.008, now + .35);
				bSource.connect(bFilter);
				bFilter.connect(bGain);
				bGain.connect(ctxAudio.destination);
				bSource.start(now);
				bSource.stop(now + .35);
				return;
			}
			if (tipo === "choqueEnduro" || tipo === "derrapeEnduro") {
				const oscS = ctxAudio.createOscillator();
				const gainS = ctxAudio.createGain();
				oscS.type = "sawtooth";
				oscS.frequency.setValueAtTime(860, now);
				oscS.frequency.exponentialRampToValueAtTime(140, now + .38);
				gainS.gain.setValueAtTime(.55, now);
				gainS.gain.exponentialRampToValueAtTime(.01, now + .38);
				oscS.connect(gainS);
				gainS.connect(ctxAudio.destination);
				oscS.start(now);
				oscS.stop(now + .38);
				const bSize = Math.floor(ctxAudio.sampleRate * .35);
				const bBuff = ctxAudio.createBuffer(1, bSize, ctxAudio.sampleRate);
				const bData = bBuff.getChannelData(0);
				for (let i = 0; i < bSize; i++) bData[i] = (Math.random() * 2 - 1) * Math.sin(i * .08);
				const bSource = ctxAudio.createBufferSource();
				bSource.buffer = bBuff;
				const bFilter = ctxAudio.createBiquadFilter();
				bFilter.type = "bandpass";
				bFilter.frequency.setValueAtTime(2400, now);
				bFilter.frequency.exponentialRampToValueAtTime(800, now + .35);
				const bGain = ctxAudio.createGain();
				bGain.gain.setValueAtTime(.4, now);
				bGain.gain.exponentialRampToValueAtTime(.01, now + .35);
				bSource.connect(bFilter);
				bFilter.connect(bGain);
				bGain.connect(ctxAudio.destination);
				bSource.start(now);
				bSource.stop(now + .35);
				return;
			}
			if (tipo === "etapaEnduro") {
				const notasEnduro = [
					329.63,
					440,
					554.37,
					659.25,
					880
				];
				notasEnduro.forEach((f, idx) => {
					const oscE = ctxAudio.createOscillator();
					const gainE = ctxAudio.createGain();
					oscE.type = "square";
					const tInicio = now + idx * .08;
					const dur = idx === notasEnduro.length - 1 ? .35 : .1;
					oscE.frequency.setValueAtTime(f, tInicio);
					gainE.gain.setValueAtTime(.3, tInicio);
					gainE.gain.exponentialRampToValueAtTime(.005, tInicio + dur);
					oscE.connect(gainE);
					gainE.connect(ctxAudio.destination);
					oscE.start(tInicio);
					oscE.stop(tInicio + dur);
				});
				return;
			}
			if (tipo === "dardoFeria") {
				const oscD = ctxAudio.createOscillator();
				const gainD = ctxAudio.createGain();
				oscD.type = "triangle";
				oscD.frequency.setValueAtTime(520, now);
				oscD.frequency.exponentialRampToValueAtTime(140, now + .09);
				gainD.gain.setValueAtTime(.3, now);
				gainD.gain.exponentialRampToValueAtTime(.006, now + .1);
				oscD.connect(gainD);
				gainD.connect(ctxAudio.destination);
				oscD.start(now);
				oscD.stop(now + .1);
				return;
			}
			if (tipo === "campanaFeria") {
				[
					783.99,
					1046.5,
					1318.51
				].forEach((f, idx) => {
					const oscC = ctxAudio.createOscillator();
					const gainC = ctxAudio.createGain();
					oscC.type = "sine";
					const tInicio = now + idx * .055;
					oscC.frequency.setValueAtTime(f, tInicio);
					gainC.gain.setValueAtTime(.32, tInicio);
					gainC.gain.exponentialRampToValueAtTime(.004, tInicio + .24);
					oscC.connect(gainC);
					gainC.connect(ctxAudio.destination);
					oscC.start(tInicio);
					oscC.stop(tInicio + .24);
				});
				return;
			}
			if (tipo === "garraFeria") {
				const oscG = ctxAudio.createOscillator();
				const gainG = ctxAudio.createGain();
				oscG.type = "sawtooth";
				oscG.frequency.setValueAtTime(190, now);
				oscG.frequency.linearRampToValueAtTime(260, now + .14);
				oscG.frequency.linearRampToValueAtTime(160, now + .28);
				gainG.gain.setValueAtTime(.26, now);
				gainG.gain.exponentialRampToValueAtTime(.005, now + .3);
				oscG.connect(gainG);
				gainG.connect(ctxAudio.destination);
				oscG.start(now);
				oscG.stop(now + .3);
				return;
			}
			if (tipo === "saltoDino") {
				const oscS = ctxAudio.createOscillator();
				const gainS = ctxAudio.createGain();
				oscS.type = "square";
				oscS.frequency.setValueAtTime(240, now);
				oscS.frequency.exponentialRampToValueAtTime(640, now + .11);
				gainS.gain.setValueAtTime(.24, now);
				gainS.gain.exponentialRampToValueAtTime(.005, now + .12);
				oscS.connect(gainS);
				gainS.connect(ctxAudio.destination);
				oscS.start(now);
				oscS.stop(now + .12);
				return;
			}
			if (tipo === "turboDino") {
				[
					440,
					587.33,
					880,
					1174.66
				].forEach((f, idx) => {
					const oscT = ctxAudio.createOscillator();
					const gainT = ctxAudio.createGain();
					oscT.type = "triangle";
					const tInicio = now + idx * .045;
					oscT.frequency.setValueAtTime(f, tInicio);
					gainT.gain.setValueAtTime(.28, tInicio);
					gainT.gain.exponentialRampToValueAtTime(.005, tInicio + .18);
					oscT.connect(gainT);
					gainT.connect(ctxAudio.destination);
					oscT.start(tInicio);
					oscT.stop(tInicio + .18);
				});
				return;
			}
			if (tipo === "meteoritoDino") {
				const oscM = ctxAudio.createOscillator();
				const gainM = ctxAudio.createGain();
				oscM.type = "sawtooth";
				oscM.frequency.setValueAtTime(160, now);
				oscM.frequency.exponentialRampToValueAtTime(42, now + .32);
				gainM.gain.setValueAtTime(.36, now);
				gainM.gain.exponentialRampToValueAtTime(.006, now + .34);
				oscM.connect(gainM);
				gainM.connect(ctxAudio.destination);
				oscM.start(now);
				oscM.stop(now + .34);
				return;
			}
			if (tipo === "saltoAgua") {
				const oscW = ctxAudio.createOscillator();
				const gainW = ctxAudio.createGain();
				oscW.type = "sine";
				oscW.frequency.setValueAtTime(320, now);
				oscW.frequency.exponentialRampToValueAtTime(760, now + .13);
				gainW.gain.setValueAtTime(.28, now);
				gainW.gain.exponentialRampToValueAtTime(.005, now + .14);
				oscW.connect(gainW);
				gainW.connect(ctxAudio.destination);
				oscW.start(now);
				oscW.stop(now + .14);
				const bSize = Math.floor(ctxAudio.sampleRate * .12);
				const bBuff = ctxAudio.createBuffer(1, bSize, ctxAudio.sampleRate);
				const bData = bBuff.getChannelData(0);
				for (let i = 0; i < bSize; i++) bData[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bSize * .3));
				const bSrc = ctxAudio.createBufferSource();
				bSrc.buffer = bBuff;
				const bFilt = ctxAudio.createBiquadFilter();
				bFilt.type = "bandpass";
				bFilt.frequency.setValueAtTime(1200, now + .04);
				bFilt.frequency.exponentialRampToValueAtTime(2400, now + .14);
				const bGain = ctxAudio.createGain();
				bGain.gain.setValueAtTime(.22, now + .04);
				bGain.gain.exponentialRampToValueAtTime(.005, now + .15);
				bSrc.connect(bFilt);
				bFilt.connect(bGain);
				bGain.connect(ctxAudio.destination);
				bSrc.start(now + .04);
				bSrc.stop(now + .15);
				return;
			}
			if (tipo === "mordidaCocodrilo") {
				const oscC = ctxAudio.createOscillator();
				const gainC = ctxAudio.createGain();
				oscC.type = "square";
				oscC.frequency.setValueAtTime(240, now);
				oscC.frequency.exponentialRampToValueAtTime(55, now + .18);
				gainC.gain.setValueAtTime(.36, now);
				gainC.gain.exponentialRampToValueAtTime(.006, now + .2);
				oscC.connect(gainC);
				gainC.connect(ctxAudio.destination);
				oscC.start(now);
				oscC.stop(now + .2);
				const bSize = Math.floor(ctxAudio.sampleRate * .24);
				const bBuff = ctxAudio.createBuffer(1, bSize, ctxAudio.sampleRate);
				const bData = bBuff.getChannelData(0);
				for (let i = 0; i < bSize; i++) bData[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bSize * .35));
				const bSrc = ctxAudio.createBufferSource();
				bSrc.buffer = bBuff;
				const bFilt = ctxAudio.createBiquadFilter();
				bFilt.type = "lowpass";
				bFilt.frequency.setValueAtTime(950, now);
				bFilt.frequency.exponentialRampToValueAtTime(180, now + .24);
				const bGain = ctxAudio.createGain();
				bGain.gain.setValueAtTime(.42, now);
				bGain.gain.exponentialRampToValueAtTime(.005, now + .24);
				bSrc.connect(bFilt);
				bFilt.connect(bGain);
				bGain.connect(ctxAudio.destination);
				bSrc.start(now);
				bSrc.stop(now + .24);
				return;
			}
			if (tipo === "orillaRio") {
				[
					523.25,
					659.25,
					783.99,
					1046.5
				].forEach((f, idx) => {
					const oscR = ctxAudio.createOscillator();
					const gainR = ctxAudio.createGain();
					oscR.type = "triangle";
					const tInicio = now + idx * .065;
					oscR.frequency.setValueAtTime(f, tInicio);
					gainR.gain.setValueAtTime(.3, tInicio);
					gainR.gain.exponentialRampToValueAtTime(.006, tInicio + .24);
					oscR.connect(gainR);
					gainR.connect(ctxAudio.destination);
					oscR.start(tInicio);
					oscR.stop(tInicio + .24);
				});
				return;
			}
			if (tipo === "golpeJefe") {
				const oscG = ctxAudio.createOscillator();
				const gainG = ctxAudio.createGain();
				oscG.type = "sawtooth";
				oscG.frequency.setValueAtTime(660, now);
				oscG.frequency.exponentialRampToValueAtTime(140, now + .14);
				gainG.gain.setValueAtTime(.36, now);
				gainG.gain.exponentialRampToValueAtTime(.006, now + .15);
				oscG.connect(gainG);
				gainG.connect(ctxAudio.destination);
				oscG.start(now);
				oscG.stop(now + .15);
				return;
			}
			if (tipo === "superGolpeJefe") {
				[
					440,
					659.25,
					880,
					1318.51
				].forEach((f, idx) => {
					const oscS = ctxAudio.createOscillator();
					const gainS = ctxAudio.createGain();
					oscS.type = idx % 2 === 0 ? "sawtooth" : "triangle";
					const tInicio = now + idx * .035;
					oscS.frequency.setValueAtTime(f, tInicio);
					gainS.gain.setValueAtTime(.34, tInicio);
					gainS.gain.exponentialRampToValueAtTime(.006, tInicio + .22);
					oscS.connect(gainS);
					gainS.connect(ctxAudio.destination);
					oscS.start(tInicio);
					oscS.stop(tInicio + .22);
				});
				return;
			}
			if (tipo === "rugidoJefe") {
				const oscJ = ctxAudio.createOscillator();
				const gainJ = ctxAudio.createGain();
				oscJ.type = "sawtooth";
				oscJ.frequency.setValueAtTime(145, now);
				oscJ.frequency.exponentialRampToValueAtTime(48, now + .36);
				gainJ.gain.setValueAtTime(.45, now);
				gainJ.gain.exponentialRampToValueAtTime(.008, now + .38);
				oscJ.connect(gainJ);
				gainJ.connect(ctxAudio.destination);
				oscJ.start(now);
				oscJ.stop(now + .38);
				return;
			}
			if (tipo === "jaqueMate" || tipo === "victoria") {
				const notas = [
					523.25,
					659.25,
					783.99,
					1046.5
				];
				notas.forEach((f, idx) => {
					const oscF = ctxAudio.createOscillator();
					const gainF = ctxAudio.createGain();
					oscF.type = "triangle";
					const tInicio = now + idx * .09;
					const dur = idx === notas.length - 1 ? .45 : .14;
					oscF.frequency.setValueAtTime(f, tInicio);
					gainF.gain.setValueAtTime(.34, tInicio);
					gainF.gain.exponentialRampToValueAtTime(.008, tInicio + dur);
					oscF.connect(gainF);
					gainF.connect(ctxAudio.destination);
					oscF.start(tInicio);
					oscF.stop(tInicio + dur);
				});
				return;
			}
			if (tipo === "coronacion") {
				[
					523.25,
					587.33,
					659.25,
					783.99,
					880,
					1046.5,
					1318.51
				].forEach((f, idx) => {
					const oscC = ctxAudio.createOscillator();
					const gainC = ctxAudio.createGain();
					oscC.type = "sine";
					const tInicio = now + idx * .045;
					oscC.frequency.setValueAtTime(f, tInicio);
					gainC.gain.setValueAtTime(.28, tInicio);
					gainC.gain.exponentialRampToValueAtTime(.005, tInicio + .18);
					oscC.connect(gainC);
					gainC.connect(ctxAudio.destination);
					oscC.start(tInicio);
					oscC.stop(tInicio + .18);
				});
				return;
			}
			if (tipo === "combo") {
				const nivel = Math.max(1, Math.min(5, Number(extra) || 1));
				const baseFreq = 523.25 * Math.pow(1.12, nivel - 1);
				[
					baseFreq,
					baseFreq * 1.25,
					baseFreq * 1.5
				].forEach((f, idx) => {
					const oscN = ctxAudio.createOscillator();
					const gainN = ctxAudio.createGain();
					oscN.type = "sine";
					const tInicio = now + idx * .04;
					oscN.frequency.setValueAtTime(f, tInicio);
					gainN.gain.setValueAtTime(.28, tInicio);
					gainN.gain.exponentialRampToValueAtTime(.006, tInicio + .16);
					oscN.connect(gainN);
					gainN.connect(ctxAudio.destination);
					oscN.start(tInicio);
					oscN.stop(tInicio + .16);
				});
				return;
			}
			if (tipo === "explosion") {
				const bufferSize = Math.max(1, Math.floor(ctxAudio.sampleRate * .4));
				const buffer = ctxAudio.createBuffer(1, bufferSize, ctxAudio.sampleRate);
				const data = buffer.getChannelData(0);
				for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
				const noise = ctxAudio.createBufferSource();
				noise.buffer = buffer;
				const filter = ctxAudio.createBiquadFilter();
				filter.type = "lowpass";
				filter.frequency.setValueAtTime(600, now);
				filter.frequency.exponentialRampToValueAtTime(40, now + .4);
				const gainNode = ctxAudio.createGain();
				gainNode.gain.setValueAtTime(.42, now);
				gainNode.gain.exponentialRampToValueAtTime(.01, now + .4);
				noise.connect(filter);
				filter.connect(gainNode);
				gainNode.connect(ctxAudio.destination);
				noise.start(now);
				noise.stop(now + .4);
				return;
			}
			if (tipo === "puntoDuelo") {
				[587.33, 880].forEach((f, idx) => {
					const oscP = ctxAudio.createOscillator();
					const gainP = ctxAudio.createGain();
					oscP.type = "sine";
					const tInicio = now + idx * .08;
					oscP.frequency.setValueAtTime(f, tInicio);
					gainP.gain.setValueAtTime(.34, tInicio);
					gainP.gain.exponentialRampToValueAtTime(.008, tInicio + .22);
					oscP.connect(gainP);
					gainP.connect(ctxAudio.destination);
					oscP.start(tInicio);
					oscP.stop(tInicio + .22);
				});
				return;
			}
			if (tipo === "errorDuelo") {
				[260, 160].forEach((f, idx) => {
					const oscE = ctxAudio.createOscillator();
					const gainE = ctxAudio.createGain();
					oscE.type = "sawtooth";
					const tInicio = now + idx * .09;
					oscE.frequency.setValueAtTime(f, tInicio);
					oscE.frequency.exponentialRampToValueAtTime(f * .65, tInicio + .14);
					gainE.gain.setValueAtTime(.34, tInicio);
					gainE.gain.exponentialRampToValueAtTime(.01, tInicio + .14);
					oscE.connect(gainE);
					gainE.connect(ctxAudio.destination);
					oscE.start(tInicio);
					oscE.stop(tInicio + .14);
				});
				return;
			}
			const osc = ctxAudio.createOscillator();
			const gainNode = ctxAudio.createGain();
			osc.connect(gainNode);
			gainNode.connect(ctxAudio.destination);
			if (tipo === "acierto" || tipo === "revancha") {
				osc.type = "sine";
				osc.frequency.setValueAtTime(440, now);
				osc.frequency.exponentialRampToValueAtTime(880, now + .15);
				gainNode.gain.setValueAtTime(.3, now);
				gainNode.gain.exponentialRampToValueAtTime(.01, now + .2);
				osc.start(now);
				osc.stop(now + .2);
			} else if (tipo === "error") {
				osc.type = "sawtooth";
				osc.frequency.setValueAtTime(200, now);
				osc.frequency.exponentialRampToValueAtTime(120, now + .2);
				gainNode.gain.setValueAtTime(.3, now);
				gainNode.gain.exponentialRampToValueAtTime(.01, now + .25);
				osc.start(now);
				osc.stop(now + .25);
			} else if (tipo === "click") {
				osc.type = "sine";
				osc.frequency.setValueAtTime(500, now);
				osc.frequency.exponentialRampToValueAtTime(150, now + .04);
				gainNode.gain.setValueAtTime(.18, now);
				gainNode.gain.linearRampToValueAtTime(.01, now + .04);
				osc.start(now);
				osc.stop(now + .04);
			} else if (tipo === "alerta") {
				osc.type = "square";
				osc.frequency.setValueAtTime(750, now);
				gainNode.gain.setValueAtTime(.24, now);
				gainNode.gain.exponentialRampToValueAtTime(.01, now + .08);
				osc.start(now);
				osc.stop(now + .08);
			} else if (tipo === "ruletaTick") {
				osc.type = "triangle";
				osc.frequency.setValueAtTime(850, now);
				osc.frequency.exponentialRampToValueAtTime(250, now + .018);
				gainNode.gain.setValueAtTime(.14, now);
				gainNode.gain.exponentialRampToValueAtTime(.001, now + .018);
				osc.start(now);
				osc.stop(now + .018);
			} else if (tipo === "racha") {
				osc.type = "triangle";
				osc.frequency.setValueAtTime(523.25, now);
				osc.frequency.setValueAtTime(659.25, now + .08);
				osc.frequency.setValueAtTime(783.99, now + .16);
				gainNode.gain.setValueAtTime(.32, now);
				gainNode.gain.exponentialRampToValueAtTime(.01, now + .3);
				osc.start(now);
				osc.stop(now + .3);
			}
		};
		let yaReproducido = false;
		const intentarReproducir = () => {
			if (yaReproducido || !sonidoActivo) return;
			yaReproducido = true;
			ejecutarSintesis();
		};
		if (ctxAudio.state === "running") intentarReproducir();
		else {
			let pResume = null;
			try {
				pResume = ctxAudio.resume();
			} catch (e) {}
			if (ctxAudio.state === "running") intentarReproducir();
			else if (esDispositivoIOS) intentarReproducir();
			else if (pResume && typeof pResume.then === "function") pResume.then(() => {
				if (ctxAudio.state === "running") intentarReproducir();
			}).catch(() => {});
			else intentarReproducir();
		}
	} catch (e) {}
}
function hablar(texto) {
	if (!sonidoActivo) return;
	if ("speechSynthesis" in window) try {
		window.speechSynthesis.cancel();
		const textoLimpio = texto ? texto.replace(/\p{Extended_Pictographic}/gu, "").trim() : "";
		if (!textoLimpio) return;
		setTimeout(() => {
			const utterance = new SpeechSynthesisUtterance(textoLimpio);
			const langCode = idiomaActual === "es" ? "es" : "en";
			utterance.lang = idiomaActual === "es" ? "es-ES" : "en-US";
			utterance.rate = 1.02;
			utterance.pitch = 1.06;
			utterance.volume = 1;
			const voices = window.speechSynthesis.getVoices();
			if (voices && voices.length > 0) {
				const vozPreferida = voices.find((v) => v.lang.startsWith(langCode) && (v.name.includes("Google") || v.name.includes("Paulina") || v.name.includes("Monica") || v.name.includes("Mónica") || v.name.includes("Natural") || v.name.includes("Samantha") || v.name.includes("Helena") || v.name.includes("Jorge"))) || voices.find((v) => v.lang.startsWith(langCode));
				if (vozPreferida) utterance.voice = vozPreferida;
			}
			if (window.speechSynthesis.paused) window.speechSynthesis.resume();
			window.speechSynthesis.speak(utterance);
		}, 40);
	} catch (e) {}
}
var btnEscucharPregunta = document.getElementById("btnEscucharPregunta");
var avisoSilencioIOS = document.getElementById("avisoSilencioIOS");
var btnDescartarSilencioIOS = document.getElementById("btnDescartarSilencioIOS");
function verificarAvisoSilencioIOS() {
	if (!esDispositivoIOS || !avisoSilencioIOS) return;
	let descartado = null;
	try {
		descartado = localStorage.getItem("avisoSilencioDescartado");
	} catch (_) {}
	if (!descartado && sonidoActivo) {
		const esEs = idiomaActual === "es";
		const txtSpan = avisoSilencioIOS.querySelector(".aviso-silencio-ios-txt");
		if (txtSpan) txtSpan.textContent = esEs ? "💡 En iPhone: Para escuchar la voz, desactiva el interruptor lateral de silencio." : "💡 On iPhone: To hear voice, turn off the side silent switch.";
		if (btnDescartarSilencioIOS) btnDescartarSilencioIOS.textContent = esEs ? "Entendido ✕" : "Got it ✕";
		avisoSilencioIOS.hidden = false;
	} else avisoSilencioIOS.hidden = true;
}
if (btnDescartarSilencioIOS) btnDescartarSilencioIOS.addEventListener("click", () => {
	try {
		localStorage.setItem("avisoSilencioDescartado", "true");
	} catch (e) {}
	if (avisoSilencioIOS) avisoSilencioIOS.hidden = true;
	reproducirSonido("click");
});
if (btnEscucharPregunta) btnEscucharPregunta.addEventListener("click", () => {
	reproducirSonido("click");
	const t = i18n[idiomaActual] || i18n.es;
	if (preguntaActiva && typeof tabla === "number" && typeof factor === "number") hablar(factorOcultoRonda && t.hablarPreguntaIncognita ? t.hablarPreguntaIncognita(tabla, tabla * factor) : t.hablarPregunta(tabla, factor));
	else {
		const opEl = document.getElementById("operacion");
		const textoOp = opEl ? opEl.textContent.trim() : "";
		if (textoOp && textoOp !== "? × ? = ?") {
			const limpia = textoOp.replace("=", "").replace("?", "").trim();
			hablar(idiomaActual === "es" ? `¿Cuánto es ${limpia}?` : `What is ${limpia}?`);
		} else hablar(idiomaActual === "es" ? "¡Gira la ruleta para comenzar!" : "Spin the wheel to start!");
	}
	if (esDispositivoIOS) mostrarTextoFlotante(idiomaActual === "es" ? "🔊 En iPhone: si no escuchas la voz, desactiva el silencio lateral" : "🔊 On iPhone: if no voice, turn off the side silent switch", false, "22%");
});
function actualizarBotonSonido() {
	if (!botonSonido) return;
	const t = i18n[idiomaActual] || i18n.es;
	const titulo = sonidoActivo ? t.audioTituloOn || "Sonido: Activado" : t.audioTituloOff || "Sonido: Silenciado";
	botonSonido.textContent = sonidoActivo ? "🔊" : "🔇";
	botonSonido.style.opacity = sonidoActivo ? "1" : "0.68";
	botonSonido.setAttribute("title", titulo);
	botonSonido.setAttribute("aria-label", titulo);
}
function toggleSonido() {
	sonidoActivo = !sonidoActivo;
	musicaActiva = false;
	detenerMusicaFondo();
	if (sonidoActivo) {
		activarCanalMultimediaIOS();
		try {
			const ctxAudio = obtenerAudioContext();
			if (ctxAudio && ctxAudio.state === "suspended") ctxAudio.resume().catch(() => {});
		} catch (e) {}
	} else if ("speechSynthesis" in window) try {
		window.speechSynthesis.cancel();
	} catch (e) {}
	actualizarBotonSonido();
	if (sonidoActivo) reproducirSonido("click");
	const t = i18n[idiomaActual] || i18n.es;
	const toastMsg = sonidoActivo ? t.audioSonidoOn || "🔊 Sonido activado" : t.audioSonidoOff || "🔇 Sonido desactivado";
	if (typeof mostrarTextoFlotante === "function") mostrarTextoFlotante(toastMsg, sonidoActivo, "14%");
	guardarPuntajes();
}
function toggleIdioma() {
	reproducirSonido("click");
	idiomaActual = idiomaActual === "es" ? "en" : "es";
	actualizarSelectorTablas();
	actualizarTextosUI();
	guardarPuntajes();
	const iframeE51 = document.getElementById("iframeEnduro51");
	if (iframeE51 && iframeE51.contentWindow) try {
		iframeE51.contentWindow.postMessage({
			type: "SET_LANG",
			lang: idiomaActual
		}, window.location.origin);
	} catch (_) {}
}
function cambiarModoTiempo() {
	reproducirSonido("click");
	modoTiempo = {
		1: 2,
		2: 3,
		3: 0,
		0: 1
	}[modoTiempo] ?? 1;
	actualizarBotonModoUI();
	guardarPuntajes();
	mostrarTextoFlotante((idiomaActual === "es" ? {
		1: "⏱️ 6s · Normal",
		2: "⚡ 4s · Rápido",
		3: "🚀 2s · Bala",
		0: "⏱️ Sin límite"
	} : {
		1: "⏱️ 6s · Normal",
		2: "⚡ 4s · Fast",
		3: "🚀 2s · Bullet",
		0: "⏱️ No limit"
	})[modoTiempo], modoTiempo > 0, "24%");
}
function verificarInsignias(esSuperacion = false, silencioso = false) {
	let nuevaDesbloqueada = false;
	if (aciertos >= 1 && !insigniasDesbloqueadas.primerAcierto) {
		insigniasDesbloqueadas.primerAcierto = true;
		nuevaDesbloqueada = true;
	}
	if (racha >= 5 && !insigniasDesbloqueadas.rachaCinco) {
		insigniasDesbloqueadas.rachaCinco = true;
		nuevaDesbloqueada = true;
	}
	if (racha >= 10 && !insigniasDesbloqueadas.rachaDiez) {
		insigniasDesbloqueadas.rachaDiez = true;
		nuevaDesbloqueada = true;
	}
	if (racha >= 7 && modoTiempo > 0 && !insigniasDesbloqueadas.velocista) {
		insigniasDesbloqueadas.velocista = true;
		nuevaDesbloqueada = true;
	}
	if (puntos >= 50 && !insigniasDesbloqueadas.cincuentaPuntos) {
		insigniasDesbloqueadas.cincuentaPuntos = true;
		nuevaDesbloqueada = true;
	}
	if (puntos >= 200 && !insigniasDesbloqueadas.cienPuntos) {
		insigniasDesbloqueadas.cienPuntos = true;
		nuevaDesbloqueada = true;
	}
	if (esSuperacion && !insigniasDesbloqueadas.maestroRevancha) {
		insigniasDesbloqueadas.maestroRevancha = true;
		nuevaDesbloqueada = true;
	}
	if ((aciertosPorTabla[1] || 0) >= 5 && !insigniasDesbloqueadas.tabla1) {
		insigniasDesbloqueadas.tabla1 = true;
		nuevaDesbloqueada = true;
	}
	if ((aciertosPorTabla[5] || 0) >= 10 && !insigniasDesbloqueadas.tabla5) {
		insigniasDesbloqueadas.tabla5 = true;
		nuevaDesbloqueada = true;
	}
	if ((aciertosPorTabla[10] || 0) >= 15 && !insigniasDesbloqueadas.tabla10) {
		insigniasDesbloqueadas.tabla10 = true;
		nuevaDesbloqueada = true;
	}
	if (selectorTabla.value === "mixto" && aciertos >= 10 && !insigniasDesbloqueadas.todasTablas) {
		insigniasDesbloqueadas.todasTablas = true;
		nuevaDesbloqueada = true;
	}
	if (aciertos >= 100 && !insigniasDesbloqueadas.leyendaRuleta) {
		insigniasDesbloqueadas.leyendaRuleta = true;
		nuevaDesbloqueada = true;
	}
	if (recordDesafioRelampago >= 10 && !insigniasDesbloqueadas.relampagoBronce) {
		insigniasDesbloqueadas.relampagoBronce = true;
		nuevaDesbloqueada = true;
	}
	if (recordDesafioRelampago >= 20 && !insigniasDesbloqueadas.relampagoPlata) {
		insigniasDesbloqueadas.relampagoPlata = true;
		nuevaDesbloqueada = true;
	}
	if (recordDesafioRelampago >= 30 && !insigniasDesbloqueadas.relampagoOro) {
		insigniasDesbloqueadas.relampagoOro = true;
		nuevaDesbloqueada = true;
	}
	if (aciertosLluviaTotal >= 5 && !insigniasDesbloqueadas.lluviaEstrellas) {
		insigniasDesbloqueadas.lluviaEstrellas = true;
		nuevaDesbloqueada = true;
	}
	if (victoriasAjedrez >= 1 && !insigniasDesbloqueadas.ajedrezVictoria) {
		insigniasDesbloqueadas.ajedrezVictoria = true;
		nuevaDesbloqueada = true;
	}
	if (aciertosTrampaTotal >= 5 && !insigniasDesbloqueadas.agenteTrampa) {
		insigniasDesbloqueadas.agenteTrampa = true;
		nuevaDesbloqueada = true;
	}
	if (laberintosCompletados >= 1 && !insigniasDesbloqueadas.maestroLaberinto) {
		insigniasDesbloqueadas.maestroLaberinto = true;
		nuevaDesbloqueada = true;
	}
	if (duelosGanados >= 1 && !insigniasDesbloqueadas.campeonDuelo) {
		insigniasDesbloqueadas.campeonDuelo = true;
		nuevaDesbloqueada = true;
	}
	if (nuevaDesbloqueada && !silencioso) setTimeout(() => {
		mostrarTextoFlotante(i18n[idiomaActual].msjNuevaInsignia, true, "66%");
		reproducirSonido("racha");
	}, 1400);
	renderizarInsigniasUI();
}
function renderizarAlbumCoronasUI() {
	const grid = document.getElementById("gridAlbumCoronas");
	const lblTit = document.getElementById("lblAlbumCoronasTitulo");
	if (!grid) return;
	grid.replaceChildren();
	const esEs = idiomaActual === "es";
	let coronas = 0;
	for (let i = 1; i <= TOTAL; i++) {
		const est = obtenerEstadoTabla(i);
		const esDom = est.clave === "dominada";
		const esAv = est.clave === "avanzada";
		if (esDom) coronas++;
		const item = document.createElement("div");
		item.className = "corona-tabla-item" + (esDom ? " dominada" : esAv ? " avanzada" : "");
		const icoSpan = document.createElement("span");
		icoSpan.style.fontSize = "16px";
		icoSpan.textContent = esDom ? "👑" : esAv ? "⭐" : "○";
		const numSpan = document.createElement("strong");
		numSpan.textContent = esEs ? `Tabla ${i}` : `Table ${i}`;
		const fracSpan = document.createElement("span");
		fracSpan.style.fontSize = "9px";
		fracSpan.textContent = `${est.factoresCubiertos}/12`;
		item.append(icoSpan, numSpan, fracSpan);
		grid.appendChild(item);
	}
	if (lblTit) lblTit.textContent = esEs ? `👑 Álbum de Coronas por Tabla (${coronas}/12)` : `👑 Table Crown Album (${coronas}/12)`;
}
function renderizarInsigniasUI() {
	gridInsignias.replaceChildren();
	const t = i18n[idiomaActual];
	let totalDesbloqueadas = 0;
	t.insigniasLista.forEach((ins) => {
		const estaDesbloqueada = insigniasDesbloqueadas[ins.id];
		if (estaDesbloqueada) totalDesbloqueadas++;
		const div = document.createElement("div");
		div.className = `item-insignia ${estaDesbloqueada ? "desbloqueada" : ""}`;
		div.innerHTML = `<span class="icono-insignia">${ins.icono}</span><span class="titulo-insignia">${ins.titulo}</span><p style="font-size:9px; color:#475569; margin:3px 0 0; line-height:1.2;">${ins.desc}</p>`;
		gridInsignias.appendChild(div);
	});
	document.getElementById("contadorInsignias").textContent = `${totalDesbloqueadas}/${t.insigniasLista.length}`;
	renderizarAlbumCoronasUI();
}
function renderizarTiendaAvatares() {
	const gridTienda = document.getElementById("gridTiendaAvatares");
	if (!gridTienda) return;
	gridTienda.replaceChildren();
	const t = i18n[idiomaActual];
	catalogoTienda.forEach((item) => {
		const comprado = avataresDesbloqueados.includes(item.avatar);
		const div = document.createElement("div");
		div.style.cssText = "background:#f8fafc; border:1.5px solid #cbd5e1; border-radius:10px; padding:6px; text-align:center; display:flex; flex-direction:column; align-items:center; justify-content:center;";
		div.innerHTML = `
      <span style="font-size:22px;">${item.avatar}</span>
      <span style="font-size:10px; font-weight:bold; color:#1e3a8a; margin:2px 0;">${comprado ? t.comprado : `⭐ ${item.costo}`}</span>
      <button type="button" class="principal" style="font-size:9px; padding:4px 6px; width:100%; background:${comprado ? "#16a34a" : "#8b5cf6"};" ${comprado ? "disabled" : ""}>
        ${comprado ? t.comprado : t.btnComprar}
      </button>
    `;
		if (!comprado) div.querySelector("button").addEventListener("click", () => {
			if (puntos >= item.costo) {
				puntos -= item.costo;
				avataresDesbloqueados.push(item.avatar);
				avatarActual = item.avatar;
				actualizarIconoAvatarUI();
				actualizarEstadisticas();
				guardarPuntajes();
				renderizarTiendaAvatares();
				renderizarAvataresDisponibles();
				if (item.costo >= 1e3) {
					reproducirSonido("explosion");
					vibrar([
						100,
						50,
						100,
						50,
						200
					]);
					mostrarTextoFlotante(`¡BOOM! ¡${item.avatar} DESBLOQUEADO!`, true, "50%");
					const mensajesExplosion = t.mensajesExplosion || [
						"💥 ¡BOOM! ¡GRAN MAESTRO!",
						"🚀 ¡IMPARABLE!",
						"⭐ ¡NIVEL DIOS!",
						"🔥 ¡ÉPICO!"
					];
					const contenedorExplosion = document.createElement("div");
					contenedorExplosion.style.cssText = "position:fixed; top:50%; left:50%; transform:translate(-50%, -50%); z-index:99999; pointer-events:none; width:100%; text-align:center;";
					document.body.appendChild(contenedorExplosion);
					mensajesExplosion.forEach((textoMsg, index) => {
						setTimeout(() => {
							const span = document.createElement("div");
							span.textContent = textoMsg;
							const offsetX = (Math.random() - .5) * 300;
							const offsetY = (Math.random() - .5) * 200;
							span.style.cssText = `
                  position: absolute;
                  left: 50%;
                  top: 50%;
                  transform: translate(calc(-50% + ${offsetX}px), calc(-50% + ${offsetY}px)) scale(0.5);
                  background: linear-gradient(135deg, #f59e0b, #ef4444);
                  color: white;
                  padding: 8px 14px;
                  border-radius: 20px;
                  font-weight: 900;
                  font-size: ${Math.floor(Math.random() * 8) + 14}px;
                  box-shadow: 0 4px 15px rgba(0,0,0,0.3);
                  white-space: nowrap;
                  opacity: 1;
                  transition: all 0.8s ease-out;
                `;
							contenedorExplosion.appendChild(span);
							setTimeout(() => {
								span.style.transform = `translate(calc(-50% + ${offsetX * 1.5}px), calc(-50% + ${offsetY * 1.8}px - 60px)) scale(1.2)`;
								span.style.opacity = "0";
							}, 50);
							setTimeout(() => {
								span.remove();
							}, 900);
						}, index * 40);
					});
					setTimeout(() => {
						contenedorExplosion.remove();
					}, mensajesExplosion.length * 40 + 1e3);
				} else {
					reproducirSonido("acierto");
					vibrar(50);
					mostrarTextoFlotante(t.msjTiendaExito, true, "24%");
				}
			} else {
				mostrarTextoFlotante(t.faltaPuntos, false, "24%");
				reproducirSonido("error");
				vibrar([
					50,
					50,
					50
				]);
			}
		});
		gridTienda.appendChild(div);
	});
}
function actualizarIconoAvatarUI() {
	const ico = document.getElementById("avatarActualIcono");
	if (ico) ico.textContent = avatarActual;
	else if (btnAbrirAvatares) btnAbrirAvatares.textContent = avatarActual;
}
function renderizarAvataresDisponibles() {
	const inputNombreModal = document.getElementById("inputNombreModal");
	if (inputNombreModal) {
		const valActual = (inputNombre?.value || nombre || "").trim();
		inputNombreModal.value = valActual;
		if (inputNombre && !inputNombre.value && valActual) inputNombre.value = valActual;
	}
	const gridAvatares = document.querySelector(".grid-avatares");
	if (!gridAvatares) return;
	gridAvatares.replaceChildren();
	avataresDesbloqueados.forEach((av) => {
		const el = document.createElement("div");
		el.className = "opcion-avatar";
		el.textContent = av;
		el.setAttribute("data-avatar", av);
		el.addEventListener("click", () => {
			avatarActual = av;
			actualizarIconoAvatarUI();
			modalAvatares.hidden = true;
			guardarPuntajes();
		});
		gridAvatares.appendChild(el);
	});
	renderizarTiendaAvatares();
}
function escaparHtmlTexto(valor) {
	return String(valor ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
async function copiarTextoAlPortapapeles(texto) {
	const contenido = String(texto ?? "");
	if (!contenido) return false;
	if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") try {
		await navigator.clipboard.writeText(contenido);
		return true;
	} catch (e) {}
	try {
		const area = document.createElement("textarea");
		area.value = contenido;
		area.setAttribute("readonly", "");
		area.style.position = "fixed";
		area.style.top = "0";
		area.style.left = "0";
		area.style.width = "2em";
		area.style.height = "2em";
		area.style.padding = "0";
		area.style.border = "none";
		area.style.outline = "none";
		area.style.boxShadow = "none";
		area.style.background = "transparent";
		area.style.fontSize = "16px";
		area.style.opacity = "0";
		document.body.appendChild(area);
		try {
			area.focus({ preventScroll: true });
		} catch (_) {
			area.focus();
		}
		area.select();
		if (typeof area.setSelectionRange === "function") area.setSelectionRange(0, contenido.length);
		const ok = typeof document.execCommand === "function" ? document.execCommand("copy") : false;
		document.body.removeChild(area);
		return !!ok;
	} catch (e) {
		return false;
	}
}
function abrirModalCompartirFallback(titulo, texto) {
	const modalComp = document.getElementById("modalCompartirTexto");
	const txtArea = document.getElementById("txtCompartirModalContenido");
	const lblTit = document.getElementById("lblCompartirModalTitulo");
	if (!modalComp || !txtArea) return false;
	if (lblTit && titulo) lblTit.textContent = `📤 ${titulo}`;
	txtArea.value = texto || "";
	modalComp.hidden = false;
	setTimeout(() => {
		try {
			txtArea.focus();
			txtArea.select();
		} catch (_) {}
	}, 50);
	return true;
}
async function compartirTextoConRespaldo(titulo, texto, msgCopiado, topPos = "40%") {
	const esEs = idiomaActual === "es";
	if (typeof navigator.share === "function") try {
		await navigator.share({
			title: titulo,
			text: texto
		});
		return true;
	} catch (err) {
		if (err && err.name === "AbortError") return false;
	}
	if (await copiarTextoAlPortapapeles(texto)) {
		mostrarTextoFlotante(msgCopiado, true, topPos);
		return true;
	}
	if (abrirModalCompartirFallback(esEs ? "Compartir resumen" : "Share summary", texto)) return true;
	mostrarTextoFlotante(esEs ? "⚠️ No se pudo copiar automáticamente" : "⚠️ Could not copy automatically", false, topPos);
	return false;
}
var CLAVES_INSEGURAS_BACKUP = /* @__PURE__ */ new Set([
	"__proto__",
	"constructor",
	"prototype"
]);
var CLAVE_ENDURO_LOCAL = "enduro-tablas-v1";
var CLAVE_ENDURO_LANG_LOCAL = "enduro-tablas-lang";
var CLAVE_PRE_RESTORE_BACKUP = "ruletaPreRestoreBackup_v1";
var MAX_BYTES_ARCHIVO_BACKUP = 5242880;
var ultimoRespaldoPrevioMemoria = null;
function limpiarObjetoSeguroProfundo(val, profundidad = 0) {
	if (profundidad > 6 || val === null || val === void 0) return val;
	if (typeof val === "number") return Number.isFinite(val) ? val : 0;
	if (typeof val === "string" || typeof val === "boolean") return val;
	if (Array.isArray(val)) return val.slice(0, 300).map((item) => limpiarObjetoSeguroProfundo(item, profundidad + 1));
	if (typeof val === "object") {
		const limpio = {};
		for (const [k, v] of Object.entries(val)) {
			if (CLAVES_INSEGURAS_BACKUP.has(k)) continue;
			limpio[k] = limpiarObjetoSeguroProfundo(v, profundidad + 1);
		}
		return limpio;
	}
}
function leerEnduro51Local() {
	try {
		const raw = localStorage.getItem(CLAVE_ENDURO_LOCAL);
		if (!raw) return null;
		const parsed = JSON.parse(raw);
		if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return null;
		let langEnduro = "";
		try {
			const l = localStorage.getItem(CLAVE_ENDURO_LANG_LOCAL);
			if (l === "es" || l === "en") langEnduro = l;
		} catch (_) {}
		return {
			save: limpiarObjetoSeguroProfundo(parsed),
			lang: langEnduro
		};
	} catch (_) {
		return null;
	}
}
function esRespaldoEnduroTablas(obj) {
	if (!obj || typeof obj !== "object" || Array.isArray(obj)) return false;
	if (obj.app === "Enduro Tablas" && obj.save && typeof obj.save === "object" && !Array.isArray(obj.save)) return true;
	return Boolean(obj.facts && typeof obj.facts === "object" && !Array.isArray(obj.facts) && (obj.mastery !== void 0 || obj.circuitRecords !== void 0 || obj.careerPoints !== void 0));
}
function guardarEnduro51Local(rawSave, langEnduro) {
	if (!rawSave || typeof rawSave !== "object" || Array.isArray(rawSave)) return false;
	try {
		const limpio = limpiarObjetoSeguroProfundo(rawSave);
		localStorage.setItem(CLAVE_ENDURO_LOCAL, JSON.stringify(limpio));
		if (langEnduro === "es" || langEnduro === "en") localStorage.setItem(CLAVE_ENDURO_LANG_LOCAL, langEnduro);
		return true;
	} catch (_) {
		return false;
	}
}
function extraerNombreDeRespaldo(datos) {
	if (!datos || typeof datos !== "object") return "";
	const candidatos = [
		datos.nombre,
		datos.n,
		datos.nombreJugador,
		datos.nombreNino,
		datos.jugador,
		datos.name,
		datos.player,
		datos.usuario
	];
	for (const c of candidatos) if (c !== void 0 && c !== null) {
		const s = String(c).trim();
		if (s) return s.slice(0, 24);
	}
	return "";
}
function esObjetoRespaldoValido(obj) {
	if (!obj || typeof obj !== "object" || Array.isArray(obj)) return false;
	if (obj.__soloEnduro51 && obj.enduro51 && typeof obj.enduro51 === "object") return true;
	return obj.app === "RuletaMultiplicar" || obj.p !== void 0 || obj.puntos !== void 0 || obj.a !== void 0 || obj.aciertos !== void 0 || obj.apt !== void 0 || obj.aciertosPorTabla !== void 0 || obj.ins !== void 0 || obj.insigniasDesbloqueadas !== void 0 || obj.h !== void 0 || obj.historialPartidas !== void 0 || obj.cep !== void 0 || obj.n !== void 0 || obj.nombre !== void 0 || extraerNombreDeRespaldo(obj) !== "";
}
function generarObjetoRespaldo() {
	sincronizarAciertosPorTabla();
	const nomActual = (inputNombre?.value || inputNombreModal?.value || nombre || "").trim().slice(0, 24);
	if (nomActual) {
		nombre = nomActual;
		if (inputNombre && inputNombre.value !== nomActual) inputNombre.value = nomActual;
		if (inputNombreModal && inputNombreModal.value !== nomActual) inputNombreModal.value = nomActual;
	}
	const obj = {
		v: 9,
		app: "RuletaMultiplicar",
		fecha: (/* @__PURE__ */ new Date()).toISOString(),
		n: nomActual,
		nombre: nomActual,
		p: Number.isFinite(Number(puntos)) ? Math.max(0, Math.floor(Number(puntos))) : 0,
		a: Number.isFinite(Number(aciertos)) ? Math.max(0, Math.floor(Number(aciertos))) : 0,
		r: Number.isFinite(Number(racha)) ? Math.max(0, Math.floor(Number(racha))) : 0,
		maxRacha: Number.isFinite(Number(maxRacha)) ? Math.max(0, Math.floor(Number(maxRacha))) : 0,
		av: avatarActual || "🦖",
		avs: Array.isArray(avataresDesbloqueados) ? [...avataresDesbloqueados] : [
			"🦖",
			"🚀",
			"🦉",
			"🤖"
		],
		ins: { ...insigniasDesbloqueadas },
		apt: { ...aciertosPorTabla },
		cce: { ...conteoCombinacionesExactas },
		revancha: revanchaPendiente ? { ...revanchaPendiente } : null,
		recDes: Number.isFinite(Number(recordDesafioRelampago)) ? Math.max(0, Math.floor(Number(recordDesafioRelampago))) : 0,
		llv: Number.isFinite(Number(aciertosLluviaTotal)) ? Math.max(0, Math.floor(Number(aciertosLluviaTotal))) : 0,
		ajv: Number.isFinite(Number(victoriasAjedrez)) ? Math.max(0, Math.floor(Number(victoriasAjedrez))) : 0,
		trp: Number.isFinite(Number(aciertosTrampaTotal)) ? Math.max(0, Math.floor(Number(aciertosTrampaTotal))) : 0,
		lab: Number.isFinite(Number(laberintosCompletados)) ? Math.max(0, Math.floor(Number(laberintosCompletados))) : 0,
		due: Number.isFinite(Number(duelosGanados)) ? Math.max(0, Math.floor(Number(duelosGanados))) : 0,
		cep: Array.from(celdasExploradasPitagoras || []),
		hep: Array.from(hitosExploracionPitagoras || []),
		h: Array.isArray(historialPartidas) ? historialPartidas.slice(-200) : [],
		activado: !!activado,
		giros: Number.isFinite(Number(girosRealizados)) ? Math.max(0, Math.floor(Number(girosRealizados))) : 0,
		tokenSol: tokenSolicitudActual || "",
		idioma: idiomaActual || "es",
		sonido: !!sonidoActivo,
		musica: !!musicaActiva,
		tema: temaGlobalActual || "google",
		temaTablero: colorTemaTableroActual || "google",
		modoTiempo: [
			0,
			1,
			2,
			3
		].includes(Number(modoTiempo)) ? Number(modoTiempo) : 0,
		tablaSel: selectorTabla ? selectorTabla.value : String(tabla),
		md: normalizarEstadoMisiones(misionesDiariasEstado)
	};
	const enduroLocal = leerEnduro51Local();
	if (enduroLocal && enduroLocal.save) {
		obj.enduro51 = enduroLocal.save;
		if (enduroLocal.lang) obj.enduro51Lang = enduroLocal.lang;
	}
	return obj;
}
function generarCodigoRespaldoTexto() {
	const json = JSON.stringify(generarObjetoRespaldo());
	try {
		if (typeof TextEncoder === "function") {
			const bytes = new TextEncoder().encode(json);
			let bin = "";
			for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
			return "RULETA_BK:" + btoa(bin);
		}
	} catch (e) {}
	return "RULETA_BK:" + btoa(encodeURIComponent(json));
}
function normalizarObjetoRespaldoEntrante(obj) {
	if (!obj || typeof obj !== "object" || Array.isArray(obj)) return null;
	if (esObjetoRespaldoValido(obj)) return obj;
	if (esRespaldoEnduroTablas(obj)) {
		const saveObj = obj.save && typeof obj.save === "object" ? obj.save : obj;
		return {
			__soloEnduro51: true,
			app: "Enduro Tablas",
			fecha: typeof obj.exportedAt === "string" ? obj.exportedAt : "",
			enduro51: limpiarObjetoSeguroProfundo(saveObj)
		};
	}
	return null;
}
function decodificarBase64Respaldo(payloadBase64) {
	let base64 = String(payloadBase64 || "").replace(/[\u200B-\u200D\uFEFF\s]+/g, "").replace(/-/g, "+").replace(/_/g, "/");
	if (!base64 || base64.length % 4 === 1) return null;
	while (base64.length % 4 !== 0) base64 += "=";
	const binario = atob(base64);
	if (binario.startsWith("%7B") || binario.startsWith("%7b")) {
		const decodificado = decodeURIComponent(binario);
		return normalizarObjetoRespaldoEntrante(JSON.parse(decodificado));
	}
	try {
		if (typeof TextDecoder === "function") {
			const bytes = new Uint8Array(binario.length);
			for (let i = 0; i < binario.length; i++) bytes[i] = binario.charCodeAt(i);
			const utf8 = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
			const norm = normalizarObjetoRespaldoEntrante(JSON.parse(utf8));
			if (norm) return norm;
		}
	} catch (e) {}
	try {
		const norm = normalizarObjetoRespaldoEntrante(JSON.parse(binario));
		if (norm) return norm;
	} catch (e) {}
	try {
		const norm = normalizarObjetoRespaldoEntrante(JSON.parse(decodeURIComponent(binario)));
		if (norm) return norm;
	} catch (e) {}
	return null;
}
function desglosarCodigoRespaldo(textoEntrada) {
	if (!textoEntrada || typeof textoEntrada !== "string") return null;
	let str = textoEntrada.replace(/[\u200B-\u200D\uFEFF]/g, "").trim().replace(/^["'`]+|["'`]+$/g, "").trim();
	if (!str) return null;
	const matchFence = str.match(/^```(?:json|txt|text)?\s*([\s\S]*?)\s*```$/i);
	if (matchFence && matchFence[1]) str = matchFence[1].trim();
	const matchTokenEstricto = str.match(/RULETA_BK:\s*([A-Za-z0-9+/=_-]+)/i);
	if (matchTokenEstricto && matchTokenEstricto[1]) try {
		const obj = decodificarBase64Respaldo(matchTokenEstricto[1]);
		if (obj) return obj;
	} catch (e) {}
	const matchTokenMultilinea = str.match(/RULETA_BK:\s*([A-Za-z0-9+/=_\-\r\n]+)/i);
	if (matchTokenMultilinea && matchTokenMultilinea[1]) try {
		const obj = decodificarBase64Respaldo(matchTokenMultilinea[1]);
		if (obj) return obj;
	} catch (e) {}
	if (str.startsWith("{") && str.endsWith("}")) try {
		const norm = normalizarObjetoRespaldoEntrante(JSON.parse(str));
		if (norm) return norm;
	} catch (e) {}
	const primerLlave = str.indexOf("{");
	const ultimaLlave = str.lastIndexOf("}");
	if (primerLlave !== -1 && ultimaLlave > primerLlave) try {
		const norm = normalizarObjetoRespaldoEntrante(JSON.parse(str.slice(primerLlave, ultimaLlave + 1)));
		if (norm) return norm;
	} catch (e) {}
	if (/^[A-Za-z0-9+/=_\-\s]+$/.test(str)) try {
		const obj = decodificarBase64Respaldo(str);
		if (obj) return obj;
	} catch (e) {}
	return null;
}
function calcularResumenDatosRespaldo(datos) {
	if (datos && datos.__soloEnduro51 && datos.enduro51) {
		const e51 = datos.enduro51;
		const nomE = typeof e51.profileName === "string" && e51.profileName.trim() ? e51.profileName.trim().slice(0, 24) : "Piloto";
		const ptsE = Number.isFinite(Number(e51.careerPoints)) ? Math.max(0, Math.floor(Number(e51.careerPoints))) : 0;
		const acE = Number.isFinite(Number(e51.careerCorrect)) ? Math.max(0, Math.floor(Number(e51.careerCorrect))) : 0;
		const insE = Array.isArray(e51.achievements) ? e51.achievements.length : 0;
		let domE = 0;
		let progE = 0;
		const masteryE = e51.mastery && typeof e51.mastery === "object" ? e51.mastery : {};
		for (let i = 1; i <= TOTAL; i++) {
			const m = masteryE[i] || masteryE[String(i)] || {};
			const ok = Number(m.correct) || 0;
			if (ok >= 12) domE++;
			else if (ok >= 3) progE++;
		}
		return {
			soloEnduro51: true,
			tieneEnduro51: true,
			nombre: nomE,
			avatar: "🏎️",
			puntos: ptsE,
			aciertos: acE,
			tablasDominadas: domE,
			tablasEnProgreso: progE,
			totalInsignias: insE
		};
	}
	const nom = extraerNombreDeRespaldo(datos);
	const av = typeof datos.av === "string" && datos.av.trim() ? datos.av.trim() : typeof datos.avatarActual === "string" && datos.avatarActual.trim() ? datos.avatarActual.trim() : "🦖";
	const hist = Array.isArray(datos.h) ? datos.h : Array.isArray(datos.historialPartidas) ? datos.historialPartidas : [];
	const aptRaw = datos.apt || datos.aciertosPorTabla || {};
	const tablas = {};
	for (let i = 1; i <= TOTAL; i++) {
		const val = Number(aptRaw[i] ?? aptRaw[String(i)] ?? 0);
		tablas[i] = Number.isFinite(val) ? Math.max(0, Math.floor(val)) : 0;
	}
	const conteoHist = {};
	for (let i = 1; i <= TOTAL; i++) conteoHist[i] = 0;
	let aciertosHist = 0;
	hist.forEach((item) => {
		if (item && item.acertado) {
			aciertosHist++;
			const tNum = Number(item.tabla);
			if (Number.isInteger(tNum) && tNum >= 1 && tNum <= TOTAL) conteoHist[tNum]++;
		}
	});
	for (let i = 1; i <= TOTAL; i++) if (conteoHist[i] > tablas[i]) tablas[i] = conteoHist[i];
	const sumaTablas = Object.values(tablas).reduce((s, v) => s + v, 0);
	const aRaw = Number(datos.a ?? datos.aciertos ?? 0);
	const aciertosTotal = Math.max(Number.isFinite(aRaw) ? Math.max(0, Math.floor(aRaw)) : 0, sumaTablas, aciertosHist);
	const pRaw = datos.p !== void 0 ? Number(datos.p) : datos.puntos !== void 0 ? Number(datos.puntos) : NaN;
	const pts = Number.isFinite(pRaw) ? Math.max(0, Math.floor(pRaw)) : aciertosTotal * 20;
	const cceRaw = datos.cce || datos.conteoCombinacionesExactas || {};
	let dominadas = 0;
	let enProgreso = 0;
	for (let i = 1; i <= TOTAL; i++) {
		const factores = /* @__PURE__ */ new Set();
		hist.forEach((item) => {
			if (item && item.acertado && Number(item.tabla) === i && Number(item.factor) >= 1 && Number(item.factor) <= TOTAL) factores.add(Number(item.factor));
		});
		for (let f = 1; f <= TOTAL; f++) if (Number(cceRaw[`${i}-${f}`]) >= 1) factores.add(f);
		if (factores.size >= 12 && tablas[i] >= 12) dominadas++;
		else if (factores.size >= 3 || tablas[i] >= 3) enProgreso++;
	}
	const ins = datos.ins || datos.insigniasDesbloqueadas || {};
	const totalIns = ins && typeof ins === "object" ? Object.keys(insigniasDesbloqueadas).filter((k) => Boolean(ins[k])).length : 0;
	return {
		soloEnduro51: false,
		tieneEnduro51: Boolean(datos.enduro51 && typeof datos.enduro51 === "object"),
		nombre: nom,
		avatar: av,
		puntos: pts,
		aciertos: aciertosTotal,
		tablasDominadas: dominadas,
		tablasEnProgreso: enProgreso,
		totalInsignias: totalIns
	};
}
function guardarSnapshotPreRestauracion() {
	try {
		const snap = generarObjetoRespaldo();
		ultimoRespaldoPrevioMemoria = snap;
		localStorage.setItem(CLAVE_PRE_RESTORE_BACKUP, JSON.stringify(snap));
	} catch (_) {}
}
function aplicarDatosRespaldo(datos, opciones = {}) {
	if (!esObjetoRespaldoValido(datos)) return false;
	if (!opciones.omitirSnapshot) guardarSnapshotPreRestauracion();
	if (datos.__soloEnduro51 && datos.enduro51) return guardarEnduro51Local(datos.enduro51, datos.enduro51Lang);
	const nomRestaurado = extraerNombreDeRespaldo(datos);
	if (nomRestaurado) nombre = nomRestaurado.slice(0, 24);
	else if (!nombre && inputNombre && inputNombre.value.trim()) nombre = inputNombre.value.trim().slice(0, 24);
	else if (!nombre && inputNombreModal && inputNombreModal.value.trim()) nombre = inputNombreModal.value.trim().slice(0, 24);
	if (inputNombre) inputNombre.value = nombre;
	if (inputNombreModal) inputNombreModal.value = nombre;
	const pVal = datos.p !== void 0 ? datos.p : datos.puntos;
	const pNum = Number(pVal);
	const tienePuntosExplicitos = pVal !== void 0 && pVal !== null && pVal !== "" && Number.isFinite(pNum);
	puntos = tienePuntosExplicitos ? Math.max(0, Math.floor(pNum)) : 0;
	const aVal = datos.a !== void 0 ? datos.a : datos.aciertos;
	const aNum = Number(aVal);
	aciertos = aVal !== void 0 && aVal !== null && aVal !== "" && Number.isFinite(aNum) ? Math.max(0, Math.floor(aNum)) : 0;
	const rVal = datos.r !== void 0 ? datos.r : datos.racha;
	const rNum = Number(rVal);
	racha = rVal !== void 0 && rVal !== null && rVal !== "" && Number.isFinite(rNum) ? Math.max(0, Math.floor(rNum)) : 0;
	const maxRVal = datos.maxRacha !== void 0 ? datos.maxRacha : rVal;
	const maxRNum = Number(maxRVal);
	maxRacha = maxRVal !== void 0 && maxRVal !== null && maxRVal !== "" && Number.isFinite(maxRNum) ? Math.max(racha, Math.floor(maxRNum)) : racha;
	const av = datos.av || datos.avatarActual;
	const avs = datos.avs || datos.avataresDesbloqueados;
	const avBase = [
		"🦖",
		"🚀",
		"🦉",
		"🤖"
	];
	if (Array.isArray(avs)) avataresDesbloqueados = Array.from(/* @__PURE__ */ new Set([...avBase, ...avs.filter((x) => typeof x === "string" && x.trim() && x.length <= 16)]));
	else avataresDesbloqueados = [...avBase];
	avatarActual = typeof av === "string" && av.trim() && av.trim().length <= 16 ? av.trim() : "🦖";
	if (!avataresDesbloqueados.includes(avatarActual)) avataresDesbloqueados.push(avatarActual);
	actualizarIconoAvatarUI();
	const h = datos.h !== void 0 ? datos.h : datos.historialPartidas;
	historialPartidas = Array.isArray(h) ? h.filter((it) => {
		if (!it || typeof it !== "object" || Array.isArray(it)) return false;
		const tN = Number(it.tabla);
		const fN = Number(it.factor);
		return Number.isInteger(tN) && tN >= 1 && tN <= TOTAL && Number.isInteger(fN) && fN >= 1 && fN <= TOTAL;
	}).slice(-200).map((it) => {
		const tN = Number(it.tabla);
		const fN = Number(it.factor);
		return {
			tabla: tN,
			factor: fN,
			respuestaUsuario: typeof it.respuestaUsuario === "number" || typeof it.respuestaUsuario === "string" ? typeof it.respuestaUsuario === "string" ? it.respuestaUsuario.slice(0, 20) : it.respuestaUsuario : "",
			correcta: Number.isFinite(Number(it.correcta)) ? Number(it.correcta) : tN * fN,
			acertado: Boolean(it.acertado),
			fecha: typeof it.fecha === "string" ? it.fecha.slice(0, 32) : "",
			tipo: typeof it.tipo === "string" ? it.tipo.slice(0, 24) : "ruleta"
		};
	}) : [];
	const apt = datos.apt || datos.aciertosPorTabla;
	const nuevasTablas = {};
	for (let i = 1; i <= TOTAL; i++) {
		const val = apt && typeof apt === "object" && !Array.isArray(apt) ? Number(apt[i] ?? apt[String(i)] ?? 0) : 0;
		nuevasTablas[i] = Number.isFinite(val) ? Math.max(0, Math.floor(val)) : 0;
	}
	aciertosPorTabla = nuevasTablas;
	const cce = datos.cce || datos.conteoCombinacionesExactas;
	const cceLimpio = {};
	if (cce && typeof cce === "object" && !Array.isArray(cce)) for (const [k, v] of Object.entries(cce)) {
		if (CLAVES_INSEGURAS_BACKUP.has(k) || !/^\d{1,2}-\d{1,2}$/.test(k)) continue;
		const numV = Number(v);
		if (Number.isFinite(numV) && numV > 0) cceLimpio[k] = Math.floor(numV);
	}
	conteoCombinacionesExactas = cceLimpio;
	const revCargada = datos.revancha || datos.revanchaPendiente || null;
	revanchaPendiente = revCargada && typeof revCargada === "object" && Number.isInteger(Number(revCargada.tabla)) && Number(revCargada.tabla) >= 1 && Number(revCargada.tabla) <= TOTAL && Number.isInteger(Number(revCargada.factor)) && Number(revCargada.factor) >= 1 && Number(revCargada.factor) <= TOTAL ? {
		tabla: Number(revCargada.tabla),
		factor: Number(revCargada.factor)
	} : null;
	const leerEnteroSeguro = (a, b) => {
		const bruto = a !== void 0 ? a : b;
		const n = Number(bruto);
		return bruto !== void 0 && bruto !== null && bruto !== "" && Number.isFinite(n) ? Math.max(0, Math.floor(n)) : 0;
	};
	recordDesafioRelampago = leerEnteroSeguro(datos.recDes, datos.recordDesafioRelampago);
	aciertosLluviaTotal = leerEnteroSeguro(datos.llv, datos.aciertosLluviaTotal);
	victoriasAjedrez = leerEnteroSeguro(datos.ajv, datos.victoriasAjedrez);
	aciertosTrampaTotal = leerEnteroSeguro(datos.trp, datos.aciertosTrampaTotal);
	laberintosCompletados = leerEnteroSeguro(datos.lab, datos.laberintosCompletados);
	duelosGanados = leerEnteroSeguro(datos.due, datos.duelosGanados);
	celdasExploradasPitagoras = Array.isArray(datos.cep) ? new Set(datos.cep.filter((k) => typeof k === "string" && /^\d{1,2}-\d{1,2}$/.test(k))) : /* @__PURE__ */ new Set();
	hitosExploracionPitagoras = Array.isArray(datos.hep) ? new Set(datos.hep.map(Number).filter((n) => Number.isFinite(n))) : /* @__PURE__ */ new Set();
	[
		36,
		72,
		108,
		144
	].forEach((meta) => {
		if (celdasExploradasPitagoras.size >= meta) hitosExploracionPitagoras.add(meta);
	});
	const idiomaBk = datos.idioma || datos.idiomaActual;
	if (idiomaBk === "es" || idiomaBk === "en") idiomaActual = idiomaBk;
	if (typeof datos.sonido === "boolean") sonidoActivo = datos.sonido;
	if (typeof datos.sonidoActivo === "boolean") sonidoActivo = datos.sonidoActivo;
	if (typeof datos.musica === "boolean") musicaActiva = datos.musica;
	if (typeof datos.musicaActiva === "boolean") musicaActiva = datos.musicaActiva;
	const temaBk = datos.tema || datos.temaGlobalActual;
	if (typeof temaBk === "string" && ORDEN_TEMAS_GLOBAL.includes(temaBk)) aplicarTemaGlobal(temaBk);
	if (typeof datos.temaTablero === "string" && datos.temaTablero.length <= 32) {
		colorTemaTableroActual = datos.temaTablero;
		const selTab = document.getElementById("selectColorTemaTablero");
		if (selTab) selTab.value = colorTemaTableroActual;
	}
	if ([
		0,
		1,
		2,
		3
	].includes(Number(datos.modoTiempo))) modoTiempo = Number(datos.modoTiempo);
	if (datos.md && typeof datos.md === "object") misionesDiariasEstado = normalizarEstadoMisiones(datos.md);
	if (typeof datos.giroTurbo === "boolean") giroTurboActivo = datos.giroTurbo;
	if (typeof datos.modoIncognita === "boolean") modoIncognitaActivo = datos.modoIncognita;
	if (typeof datos.activado === "boolean") activado = datos.activado;
	if (typeof datos.tokenSol === "string") tokenSolicitudActual = datos.tokenSol.slice(0, 128);
	girosRealizados = leerEnteroSeguro(datos.giros, datos.girosRealizados);
	if (typeof actualizarEstadoBotonActivacionUI === "function") actualizarEstadoBotonActivacionUI();
	if (typeof actualizarVistaModalActivacion === "function") actualizarVistaModalActivacion();
	if (datos.enduro51 && typeof datos.enduro51 === "object" && !Array.isArray(datos.enduro51)) guardarEnduro51Local(datos.enduro51, datos.enduro51Lang);
	sincronizarAciertosPorTabla();
	if (!tienePuntosExplicitos && aciertos > 0) puntos = aciertos * 20;
	actualizarSelectorTablas();
	if (typeof datos.tablaSel === "string" && selectorTabla) {
		if (Array.from(selectorTabla.options || []).some((o) => o.value === datos.tablaSel)) {
			selectorTabla.value = datos.tablaSel;
			if (datos.tablaSel !== "mixto") tabla = Number(datos.tablaSel);
		}
	}
	const ins = datos.ins || datos.insigniasDesbloqueadas;
	const limpiasIns = {};
	Object.keys(insigniasDesbloqueadas).forEach((k) => {
		limpiasIns[k] = Boolean(ins && typeof ins === "object" && !Array.isArray(ins) && ins[k]);
	});
	insigniasDesbloqueadas = limpiasIns;
	verificarInsignias(false, true);
	actualizarBadgeTablaActiva();
	actualizarBotonRevanchaUI();
	actualizarBotonModoUI();
	actualizarEstadisticas();
	renderizarInsigniasUI();
	renderizarAvataresDisponibles();
	if (typeof renderizarTiendaAvatares === "function") renderizarTiendaAvatares();
	if (typeof actualizarProgresoExploradorPitagoras === "function") actualizarProgresoExploradorPitagoras();
	detenerMusicaFondo();
	actualizarBotonSonido();
	actualizarTextosUI();
	guardarPuntajes();
	if (modalHistorial && !modalHistorial.hidden) abrirModalHistorial(typeof vistaHistorialActual !== "undefined" ? vistaHistorialActual : "aciertos");
	if (typeof modalDiploma !== "undefined" && modalDiploma && !modalDiploma.hidden && typeof abrirModalDiploma === "function") abrirModalDiploma();
	return true;
}
function descargarArchivoRespaldo() {
	const esEs = idiomaActual === "es";
	try {
		const datos = generarObjetoRespaldo();
		const jsonStr = JSON.stringify(datos, null, 2);
		const blob = new Blob([jsonStr], { type: "application/json;charset=utf-8" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		const nombreBase = (inputNombre.value || nombre || "campeon").trim().normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/gi, "_").replace(/^_+|_+$/g, "") || "campeon";
		const fechaStr = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
		a.href = url;
		a.download = `ruleta_respaldo_${nombreBase}_${fechaStr}.json`;
		a.style.display = "none";
		document.body.appendChild(a);
		a.click();
		document.body.removeChild(a);
		setTimeout(() => {
			try {
				URL.revokeObjectURL(url);
			} catch (e) {}
		}, 3e4);
		reproducirSonido("click");
		mostrarTextoFlotante(esEs ? "💾 ¡Archivo de respaldo descargado!" : "💾 Backup file downloaded!", true, "40%");
	} catch (err) {
		console.error("Error al descargar backup:", err);
		mostrarTextoFlotante(esEs ? "⚠️ No se pudo descargar el archivo" : "⚠️ Could not download backup file", false, "40%");
	}
}
function copiarCodigoRespaldo() {
	reproducirSonido("click");
	abrirModalBackupDirecto("copia");
}
function restaurarDesdeCodigoTexto() {
	reproducirSonido("click");
	abrirModalBackupDirecto("restaurar");
}
var modalBackupRestaurar = document.getElementById("modalBackupRestaurar");
var btnCerrarModalBackup = document.getElementById("btnCerrarModalBackup");
var tabBtnHacerBackup = document.getElementById("tabBtnHacerBackup");
var tabBtnRestaurarBackup = document.getElementById("tabBtnRestaurarBackup");
var seccionHacerBackup = document.getElementById("seccionHacerBackup");
var seccionRestaurarBackup = document.getElementById("seccionRestaurarBackup");
document.getElementById("cardResumenBackup");
var lblResumenJugadorBackup = document.getElementById("lblResumenJugadorBackup");
var lblResumenPuntosBackup = document.getElementById("lblResumenPuntosBackup");
var lblResumenTablasBackup = document.getElementById("lblResumenTablasBackup");
var lblResumenInsigniasBackup = document.getElementById("lblResumenInsigniasBackup");
var lblResumenRecordBackup = document.getElementById("lblResumenRecordBackup");
var txtCodigoBackupGenerado = document.getElementById("txtCodigoBackupGenerado");
var btnCopiarCodigoModal = document.getElementById("btnCopiarCodigoModal");
var btnDescargarJsonModal = document.getElementById("btnDescargarJsonModal");
var btnCompartirCodigoModal = document.getElementById("btnCompartirCodigoModal");
var txtCodigoRestaurarEntrada = document.getElementById("txtCodigoRestaurarEntrada");
var fileInputRespaldo = document.getElementById("fileInputRespaldo");
var btnSubirArchivoBackup = document.getElementById("btnSubirArchivoBackup");
var btnPegarPortapapelesModal = document.getElementById("btnPegarPortapapelesModal");
var cardPreviewRestauracion = document.getElementById("cardPreviewRestauracion");
var lblPreviewTitulo = document.getElementById("lblPreviewTitulo");
var lblPreviewDetalles = document.getElementById("lblPreviewDetalles");
var lblPreviewAdvertencia = document.getElementById("lblPreviewAdvertencia");
var cardErrorRestauracion = document.getElementById("cardErrorRestauracion");
var lblErrorRestauracion = document.getElementById("lblErrorRestauracion");
var btnEjecutarRestauracion = document.getElementById("btnEjecutarRestauracion");
var btnDeshacerRestauracion = document.getElementById("btnDeshacerRestauracion");
var datosRestaurarPendientes = null;
function sincronizarBotonDeshacerRestauracion() {
	if (!btnDeshacerRestauracion) return;
	let haySnap = Boolean(ultimoRespaldoPrevioMemoria);
	if (!haySnap) try {
		haySnap = Boolean(localStorage.getItem(CLAVE_PRE_RESTORE_BACKUP));
	} catch (_) {}
	btnDeshacerRestauracion.style.display = haySnap ? "block" : "none";
}
function cambiarPestanaBackup(pestaña) {
	if (pestaña === "copia") {
		tabBtnHacerBackup.style.background = "#8b5cf6";
		tabBtnHacerBackup.style.color = "white";
		tabBtnHacerBackup.style.border = "none";
		tabBtnRestaurarBackup.style.background = "#f8fafc";
		tabBtnRestaurarBackup.style.color = "#475569";
		tabBtnRestaurarBackup.style.border = "1px solid #cbd5e1";
		seccionHacerBackup.style.display = "flex";
		seccionRestaurarBackup.style.display = "none";
		actualizarVistaHacerBackup();
	} else {
		tabBtnRestaurarBackup.style.background = "#2563eb";
		tabBtnRestaurarBackup.style.color = "white";
		tabBtnRestaurarBackup.style.border = "none";
		tabBtnHacerBackup.style.background = "#f8fafc";
		tabBtnHacerBackup.style.color = "#475569";
		tabBtnHacerBackup.style.border = "1px solid #cbd5e1";
		seccionRestaurarBackup.style.display = "flex";
		seccionHacerBackup.style.display = "none";
		actualizarVistaPreviaRestauracion();
		sincronizarBotonDeshacerRestauracion();
	}
}
function actualizarVistaHacerBackup() {
	const esEs = idiomaActual === "es";
	const nomActual = (inputNombre?.value || inputNombreModal?.value || nombre || "").trim().slice(0, 24);
	if (nomActual) {
		nombre = nomActual;
		if (inputNombre && inputNombre.value !== nomActual) inputNombre.value = nomActual;
		if (inputNombreModal && inputNombreModal.value !== nomActual) inputNombreModal.value = nomActual;
	}
	const nom = nomActual || (esEs ? "Campeón" : "Champion");
	let tablasCompletas = 0;
	for (let i = 1; i <= TOTAL; i++) if (obtenerEstadoTabla(i).clave === "dominada") tablasCompletas++;
	const insigniasTotales = Object.values(insigniasDesbloqueadas).filter(Boolean).length;
	if (lblResumenJugadorBackup) lblResumenJugadorBackup.textContent = `${avatarActual} ${nom}`;
	if (lblResumenPuntosBackup) lblResumenPuntosBackup.textContent = `⭐ ${puntos} pts`;
	if (lblResumenTablasBackup) lblResumenTablasBackup.textContent = esEs ? `👑 ${tablasCompletas}/12 tablas dominadas` : `👑 ${tablasCompletas}/12 tables mastered`;
	if (lblResumenInsigniasBackup) lblResumenInsigniasBackup.textContent = esEs ? `🏆 ${insigniasTotales}/20 insignias` : `🏆 ${insigniasTotales}/20 badges`;
	if (lblResumenRecordBackup) {
		const tieneEnduro = Boolean(leerEnduro51Local());
		const txtRec = esEs ? `⚡ Récord 60s: ${recordDesafioRelampago}` : `⚡ 60s Record: ${recordDesafioRelampago}`;
		lblResumenRecordBackup.textContent = tieneEnduro ? `${txtRec} · 🏎️ F1` : txtRec;
	}
	const codigo = generarCodigoRespaldoTexto();
	if (txtCodigoBackupGenerado) txtCodigoBackupGenerado.value = codigo;
}
function mostrarErrorRestauracionTexto(mensajeCustom) {
	const esEs = idiomaActual === "es";
	if (lblErrorRestauracion) lblErrorRestauracion.textContent = mensajeCustom || (esEs ? "⚠️ El texto o archivo no contiene un código de respaldo válido." : "⚠️ The text or file does not contain a valid backup code.");
	cardPreviewRestauracion.style.display = "none";
	cardErrorRestauracion.style.display = "block";
	btnEjecutarRestauracion.disabled = true;
}
function actualizarVistaPreviaRestauracion() {
	const esEs = idiomaActual === "es";
	const valor = txtCodigoRestaurarEntrada ? txtCodigoRestaurarEntrada.value.trim() : "";
	cardPreviewRestauracion.style.display = "none";
	cardErrorRestauracion.style.display = "none";
	if (lblPreviewAdvertencia) lblPreviewAdvertencia.style.display = "none";
	btnEjecutarRestauracion.disabled = true;
	datosRestaurarPendientes = null;
	if (!valor) return;
	const datos = desglosarCodigoRespaldo(valor);
	if (datos) {
		datosRestaurarPendientes = datos;
		const resumen = calcularResumenDatosRespaldo(datos);
		const nom = resumen.nombre || (esEs ? "Jugador" : "Player");
		const fechaTxt = typeof datos.fecha === "string" && datos.fecha.length >= 10 ? ` · 📅 ${escaparHtmlTexto(datos.fecha.slice(0, 10))}` : "";
		if (resumen.soloEnduro51) {
			lblPreviewTitulo.textContent = esEs ? "🏎️ ¡Respaldo de Enduro Tablas 5.1 detectado!" : "🏎️ Enduro Tables 5.1 backup detected!";
			lblPreviewDetalles.innerHTML = esEs ? `<strong>${escaparHtmlTexto(resumen.avatar)} ${escaparHtmlTexto(nom)}</strong> • ⭐ <strong>${resumen.puntos} pts</strong> · ✅ <strong>${resumen.aciertos}</strong>${fechaTxt}<br>👑 <strong>${resumen.tablasDominadas}/12</strong> dominadas · 🌱 <strong>${resumen.tablasEnProgreso}</strong> en progreso · 🏆 <strong>${resumen.totalInsignias}</strong> logros` : `<strong>${escaparHtmlTexto(resumen.avatar)} ${escaparHtmlTexto(nom)}</strong> • ⭐ <strong>${resumen.puntos} pts</strong> · ✅ <strong>${resumen.aciertos}</strong>${fechaTxt}<br>👑 <strong>${resumen.tablasDominadas}/12</strong> mastered · 🌱 <strong>${resumen.tablasEnProgreso}</strong> in progress · 🏆 <strong>${resumen.totalInsignias}</strong> badges`;
			if (lblPreviewAdvertencia) {
				lblPreviewAdvertencia.textContent = esEs ? "ℹ️ Solo actualizará tu progreso de Enduro Tablas 5.1 (no borra tus puntos de la Ruleta)." : "ℹ️ Will only update your Enduro Tables 5.1 progress (keeps your Wheel points).";
				lblPreviewAdvertencia.style.display = "block";
			}
		} else {
			lblPreviewTitulo.textContent = esEs ? "✅ ¡Copia válida detectada!" : "✅ Valid backup detected!";
			const extraEnduro = resumen.tieneEnduro51 ? esEs ? " · 🏎️ +Enduro F1" : " · 🏎️ +Enduro F1" : "";
			lblPreviewDetalles.innerHTML = esEs ? `<strong>${escaparHtmlTexto(resumen.avatar)} ${escaparHtmlTexto(nom)}</strong> • ⭐ <strong>${resumen.puntos} pts</strong> · ✅ <strong>${resumen.aciertos}</strong>${fechaTxt}<br>👑 <strong>${resumen.tablasDominadas}/12</strong> dominadas · 🌱 <strong>${resumen.tablasEnProgreso}</strong> en progreso · 🏆 <strong>${resumen.totalInsignias}</strong> logros${extraEnduro}` : `<strong>${escaparHtmlTexto(resumen.avatar)} ${escaparHtmlTexto(nom)}</strong> • ⭐ <strong>${resumen.puntos} pts</strong> · ✅ <strong>${resumen.aciertos}</strong>${fechaTxt}<br>👑 <strong>${resumen.tablasDominadas}/12</strong> mastered · 🌱 <strong>${resumen.tablasEnProgreso}</strong> in progress · 🏆 <strong>${resumen.totalInsignias}</strong> badges${extraEnduro}`;
			if (lblPreviewAdvertencia && (puntos > 0 || aciertos > 0)) {
				const nomAct = escaparHtmlTexto((nombre || (esEs ? "actual" : "current")).trim());
				lblPreviewAdvertencia.textContent = esEs ? `⚠️ Reemplazará el progreso de "${nomAct}" (${puntos} pts). Podrás deshacer si te equivocas.` : `⚠️ Will replace "${nomAct}" progress (${puntos} pts). You can undo right after if needed.`;
				lblPreviewAdvertencia.style.display = "block";
			}
		}
		cardPreviewRestauracion.style.display = "block";
		btnEjecutarRestauracion.disabled = false;
	} else mostrarErrorRestauracionTexto();
}
function abrirModalBackupDirecto(pestaña = "copia") {
	if (modalHistorial) modalHistorial.hidden = true;
	if (modalBackupRestaurar) modalBackupRestaurar.hidden = true;
	modalBackupRestaurar.hidden = false;
	cambiarPestanaBackup(pestaña);
	if (pestaña === "copia") copiarTextoAlPortapapeles(txtCodigoBackupGenerado?.value || generarCodigoRespaldoTexto()).then((ok) => {
		if (ok) mostrarTextoFlotante(idiomaActual === "es" ? "📋 ¡Código de respaldo copiado!" : "📋 Backup code copied!", true, "40%");
	});
}
if (btnCerrarModalBackup) btnCerrarModalBackup.addEventListener("click", () => {
	modalBackupRestaurar.hidden = true;
});
if (modalBackupRestaurar) modalBackupRestaurar.addEventListener("click", (e) => {
	if (e.target === modalBackupRestaurar) modalBackupRestaurar.hidden = true;
});
if (tabBtnHacerBackup) tabBtnHacerBackup.addEventListener("click", () => cambiarPestanaBackup("copia"));
if (tabBtnRestaurarBackup) tabBtnRestaurarBackup.addEventListener("click", () => cambiarPestanaBackup("restaurar"));
if (txtCodigoBackupGenerado) txtCodigoBackupGenerado.addEventListener("click", () => {
	txtCodigoBackupGenerado.select();
});
if (btnCopiarCodigoModal) btnCopiarCodigoModal.addEventListener("click", async () => {
	reproducirSonido("click");
	const esEs = idiomaActual === "es";
	if (await copiarTextoAlPortapapeles(txtCodigoBackupGenerado.value)) mostrarTextoFlotante(esEs ? "📋 ¡Código copiado al portapapeles!" : "📋 Backup code copied to clipboard!", true, "40%");
	else {
		txtCodigoBackupGenerado.select();
		mostrarTextoFlotante(esEs ? "Selecciona y copia el texto" : "Select and copy the text", false, "40%");
	}
});
if (btnDescargarJsonModal) btnDescargarJsonModal.addEventListener("click", descargarArchivoRespaldo);
if (btnCompartirCodigoModal) btnCompartirCodigoModal.addEventListener("click", () => {
	reproducirSonido("click");
	const codigo = txtCodigoBackupGenerado.value;
	const t = i18n[idiomaActual];
	const esEs = idiomaActual === "es";
	compartirTextoConRespaldo(t?.titulo || "Ruleta de Multiplicar", codigo, esEs ? "📋 ¡Código copiado para compartir!" : "📋 Backup code copied to share!", "40%");
});
if (txtCodigoRestaurarEntrada) txtCodigoRestaurarEntrada.addEventListener("input", actualizarVistaPreviaRestauracion);
if (btnSubirArchivoBackup && fileInputRespaldo) {
	btnSubirArchivoBackup.addEventListener("click", () => {
		fileInputRespaldo.click();
	});
	fileInputRespaldo.addEventListener("change", (e) => {
		const esEs = idiomaActual === "es";
		const file = e.target.files?.[0];
		if (!file) return;
		if (file.size > MAX_BYTES_ARCHIVO_BACKUP) {
			mostrarErrorRestauracionTexto(esEs ? "⚠️ El archivo supera el tamaño máximo permitido (5 MB)." : "⚠️ File exceeds maximum allowed size (5 MB).");
			fileInputRespaldo.value = "";
			return;
		}
		const reader = new FileReader();
		reader.onload = (event) => {
			const contenido = event.target.result;
			if (typeof contenido === "string") {
				txtCodigoRestaurarEntrada.value = contenido.trim();
				actualizarVistaPreviaRestauracion();
				reproducirSonido("click");
			}
			fileInputRespaldo.value = "";
		};
		reader.onerror = () => {
			mostrarErrorRestauracionTexto();
			fileInputRespaldo.value = "";
		};
		reader.readAsText(file);
	});
}
if (btnPegarPortapapelesModal) btnPegarPortapapelesModal.addEventListener("click", async () => {
	reproducirSonido("click");
	const esEs = idiomaActual === "es";
	if (navigator.clipboard && navigator.clipboard.readText) try {
		const texto = await navigator.clipboard.readText();
		if (texto && texto.trim()) {
			txtCodigoRestaurarEntrada.value = texto.trim();
			actualizarVistaPreviaRestauracion();
			mostrarTextoFlotante(esEs ? "📋 Pegado desde portapapeles" : "📋 Pasted from clipboard", true, "40%");
			return;
		}
	} catch (err) {}
	txtCodigoRestaurarEntrada.focus();
	mostrarTextoFlotante(esEs ? "Mantén pulsado o usa Ctrl+V para pegar" : "Press & hold or Ctrl+V to paste", false, "40%");
});
if (btnEjecutarRestauracion) btnEjecutarRestauracion.addEventListener("click", () => {
	if (!datosRestaurarPendientes) return;
	const esEs = idiomaActual === "es";
	const eraSoloEnduro = Boolean(datosRestaurarPendientes.__soloEnduro51);
	if (aplicarDatosRespaldo(datosRestaurarPendientes)) {
		reproducirSonido("victoria");
		if (txtCodigoRestaurarEntrada) txtCodigoRestaurarEntrada.value = "";
		datosRestaurarPendientes = null;
		cardPreviewRestauracion.style.display = "none";
		if (lblPreviewAdvertencia) lblPreviewAdvertencia.style.display = "none";
		btnEjecutarRestauracion.disabled = true;
		sincronizarBotonDeshacerRestauracion();
		if (eraSoloEnduro) {
			mostrarTextoFlotante(esEs ? "🏎️ ¡Progreso de Enduro Tablas 5.1 restaurado!" : "🏎️ Enduro Tables 5.1 progress restored!", true, "40%");
			return;
		}
		let domRest = 0;
		for (let i = 1; i <= TOTAL; i++) if (obtenerEstadoTabla(i).clave === "dominada") domRest++;
		const nomMostrado = nombre || (esEs ? "Campeón" : "Champion");
		mostrarTextoFlotante(idiomaActual === "es" ? `🎉 ¡Restaurado para ${nomMostrado}! ⭐ ${puntos} pts · ✅ ${aciertos} aciertos · 👑 ${domRest}/12 dominadas` : `🎉 Restored for ${nomMostrado}! ⭐ ${puntos} pts · ✅ ${aciertos} correct · 👑 ${domRest}/12 mastered`, true, "40%");
	} else mostrarTextoFlotante(esEs ? "⚠️ No se pudieron restaurar los datos" : "⚠️ Could not restore data", false, "40%");
});
if (btnDeshacerRestauracion) btnDeshacerRestauracion.addEventListener("click", () => {
	const esEs = idiomaActual === "es";
	let snap = ultimoRespaldoPrevioMemoria;
	if (!snap) try {
		const raw = localStorage.getItem(CLAVE_PRE_RESTORE_BACKUP);
		if (raw) snap = JSON.parse(raw);
	} catch (_) {}
	if (!snap || !aplicarDatosRespaldo(snap, { omitirSnapshot: true })) {
		mostrarTextoFlotante(esEs ? "⚠️ No hay respaldo previo disponible" : "⚠️ No previous snapshot available", false, "40%");
		return;
	}
	ultimoRespaldoPrevioMemoria = null;
	try {
		localStorage.removeItem(CLAVE_PRE_RESTORE_BACKUP);
	} catch (_) {}
	sincronizarBotonDeshacerRestauracion();
	reproducirSonido("acierto");
	mostrarTextoFlotante(esEs ? "↩️ ¡Estado anterior recuperado!" : "↩️ Previous state restored!", true, "40%");
});
function actualizarEstadisticas() {
	const t = i18n[idiomaActual];
	if (racha > maxRacha) maxRacha = racha;
	let categoria = t.catNormal;
	if (racha >= 10) categoria = t.catDominador;
	else if (racha >= 5) categoria = t.catVeloz;
	document.getElementById("lblRachaTexto").textContent = `${t.lblRachaBase}: ${categoria}`;
	document.getElementById("puntos").textContent = puntos;
	document.getElementById("aciertos").textContent = aciertos;
	document.getElementById("racha").textContent = racha;
}
function cargarPuntajes() {
	try {
		const guardado = localStorage.getItem(CLAVE_PUNTAJES);
		if (guardado) {
			const datos = JSON.parse(guardado);
			if (datos) {
				puntos = Number(datos.puntos) || 0;
				aciertos = Number(datos.aciertos) || 0;
				racha = Number(datos.racha) || 0;
				maxRacha = Number(datos.maxRacha) || racha;
				nombre = (datos.nombre || datos.n || "").trim();
				if (datos.avatarActual) avatarActual = datos.avatarActual;
				if (Array.isArray(datos.avataresDesbloqueados)) avataresDesbloqueados = datos.avataresDesbloqueados;
				if (datos.insigniasDesbloqueadas) insigniasDesbloqueadas = {
					...insigniasDesbloqueadas,
					...datos.insigniasDesbloqueadas
				};
				if (datos.apt) aciertosPorTabla = datos.apt;
				else if (datos.aciertosPorTabla) aciertosPorTabla = datos.aciertosPorTabla;
				if (datos.cce) conteoCombinacionesExactas = {
					...conteoCombinacionesExactas,
					...datos.cce
				};
				else if (datos.conteoCombinacionesExactas) conteoCombinacionesExactas = {
					...conteoCombinacionesExactas,
					...datos.conteoCombinacionesExactas
				};
				if (typeof datos.recDes === "number") recordDesafioRelampago = datos.recDes;
				else if (typeof datos.recordDesafioRelampago === "number") recordDesafioRelampago = datos.recordDesafioRelampago;
				if (typeof datos.aciertosLluviaTotal === "number") aciertosLluviaTotal = datos.aciertosLluviaTotal;
				else if (typeof datos.llv === "number") aciertosLluviaTotal = datos.llv;
				if (typeof datos.victoriasAjedrez === "number") victoriasAjedrez = datos.victoriasAjedrez;
				else if (typeof datos.ajv === "number") victoriasAjedrez = datos.ajv;
				if (typeof datos.aciertosTrampaTotal === "number") aciertosTrampaTotal = datos.aciertosTrampaTotal;
				else if (typeof datos.trp === "number") aciertosTrampaTotal = datos.trp;
				if (typeof datos.laberintosCompletados === "number") laberintosCompletados = datos.laberintosCompletados;
				else if (typeof datos.lab === "number") laberintosCompletados = datos.lab;
				if (typeof datos.duelosGanados === "number") duelosGanados = datos.duelosGanados;
				else if (typeof datos.due === "number") duelosGanados = datos.due;
				if (Array.isArray(datos.cep)) celdasExploradasPitagoras = new Set(datos.cep.filter((k) => typeof k === "string"));
				if (Array.isArray(datos.hep)) hitosExploracionPitagoras = new Set(datos.hep.map(Number).filter((n) => !isNaN(n)));
				const hRaw = datos.historialPartidas || datos.h;
				if (Array.isArray(hRaw)) historialPartidas = hRaw.filter((it) => it && typeof it === "object" && !Array.isArray(it) && Number.isInteger(Number(it.tabla)) && Number(it.tabla) >= 1 && Number(it.tabla) <= TOTAL && Number.isInteger(Number(it.factor)) && Number(it.factor) >= 1 && Number(it.factor) <= TOTAL).slice(-250).map((it) => {
					const tN = Number(it.tabla);
					const fN = Number(it.factor);
					return {
						tabla: tN,
						factor: fN,
						respuestaUsuario: typeof it.respuestaUsuario === "number" || typeof it.respuestaUsuario === "string" ? typeof it.respuestaUsuario === "string" ? it.respuestaUsuario.slice(0, 20) : it.respuestaUsuario : "",
						correcta: Number.isFinite(Number(it.correcta)) ? Number(it.correcta) : tN * fN,
						acertado: Boolean(it.acertado),
						fecha: typeof it.fecha === "string" ? it.fecha.slice(0, 32) : "",
						tipo: typeof it.tipo === "string" ? it.tipo.slice(0, 24) : "ruleta"
					};
				});
				if (typeof datos.sonidoActivo === "boolean") sonidoActivo = datos.sonidoActivo;
				if (typeof datos.musicaActiva === "boolean") musicaActiva = datos.musicaActiva;
				if (typeof datos.temaGlobalActual === "string") temaGlobalActual = datos.temaGlobalActual;
				if (typeof datos.colorTemaTableroActual === "string" && datos.colorTemaTableroActual) {
					colorTemaTableroActual = datos.colorTemaTableroActual;
					const selTab = document.getElementById("selectColorTemaTablero");
					if (selTab) selTab.value = colorTemaTableroActual;
				}
				if (datos.idiomaActual) idiomaActual = datos.idiomaActual;
				if (typeof datos.modoTiempo === "number") modoTiempo = datos.modoTiempo;
				if (typeof datos.giroTurbo === "boolean") giroTurboActivo = datos.giroTurbo;
				if (typeof datos.modoIncognita === "boolean") modoIncognitaActivo = datos.modoIncognita;
				if (datos.revanchaPendiente && Number(datos.revanchaPendiente.tabla) >= 1 && Number(datos.revanchaPendiente.factor) >= 1) revanchaPendiente = {
					tabla: Number(datos.revanchaPendiente.tabla),
					factor: Number(datos.revanchaPendiente.factor)
				};
				else revanchaPendiente = null;
				if (typeof datos.activado === "boolean") activado = datos.activado;
				if (typeof datos.girosRealizados === "number") girosRealizados = datos.girosRealizados;
				if (typeof datos.tokenSolicitud === "string") tokenSolicitudActual = datos.tokenSolicitud;
				if (datos.md && typeof datos.md === "object") misionesDiariasEstado = normalizarEstadoMisiones(datos.md);
				if (typeof datos.tablaSel === "string" && selectorTabla) selectorTabla.dataset.savedTablaSel = datos.tablaSel;
			}
		}
		const temaGuardado = localStorage.getItem("ruletaTemaGlobal");
		if (temaGuardado) temaGlobalActual = temaGuardado;
	} catch (e) {}
	sincronizarAciertosPorTabla();
	inputNombre.value = nombre;
	if (inputNombreModal) inputNombreModal.value = nombre;
	actualizarIconoAvatarUI();
	aplicarTemaGlobal(temaGlobalActual);
	actualizarSelectorTablas();
	if (selectorTabla && selectorTabla.dataset?.savedTablaSel) {
		const savedSel = selectorTabla.dataset.savedTablaSel;
		delete selectorTabla.dataset.savedTablaSel;
		if (Array.from(selectorTabla.options || []).some((o) => o.value === savedSel)) selectorTabla.value = savedSel;
	}
	actualizarEstadisticas();
	renderizarInsigniasUI();
	if (typeof renderizarMisionesDiariasUI === "function") renderizarMisionesDiariasUI();
	renderizarAvataresDisponibles();
	if (typeof actualizarProgresoExploradorPitagoras === "function") actualizarProgresoExploradorPitagoras();
	actualizarBotonSonido();
	actualizarTextosUI();
}
function normalizarEstadoMisiones(raw) {
	const hoy = obtenerFechaLocalISO();
	const base = crearMisionesDiariasPorDefecto(hoy);
	if (!raw || typeof raw !== "object" || raw.fecha !== hoy) return base;
	base.aciertos = Math.max(0, Math.min(5, Math.floor(Number(raw.aciertos) || 0)));
	base.pitagoras = Math.max(0, Math.min(1, Math.floor(Number(raw.pitagoras) || 0)));
	base.arcade = Math.max(0, Math.min(1, Math.floor(Number(raw.arcade) || 0)));
	if (raw.recompensa && typeof raw.recompensa === "object") base.recompensa = {
		aciertos: Boolean(raw.recompensa.aciertos) || base.aciertos >= 5,
		pitagoras: Boolean(raw.recompensa.pitagoras) || base.pitagoras >= 1,
		arcade: Boolean(raw.recompensa.arcade) || base.arcade >= 1,
		bonus: Boolean(raw.recompensa.bonus)
	};
	return base;
}
function renderizarMisionesDiariasUI() {
	const grid = document.getElementById("gridMisionesDiarias");
	const lblTit = document.getElementById("lblMisionesDiariasTitulo");
	const lblCont = document.getElementById("lblMisionesDiariasContador");
	if (!grid) return;
	misionesDiariasEstado = normalizarEstadoMisiones(misionesDiariasEstado);
	const esEs = idiomaActual === "es";
	const defs = [
		{
			key: "aciertos",
			titulo: esEs ? "🔥 5 Aciertos" : "🔥 5 Hits",
			cur: misionesDiariasEstado.aciertos,
			meta: 5
		},
		{
			key: "pitagoras",
			titulo: esEs ? "📊 Pitágoras" : "📊 Pythagoras",
			cur: misionesDiariasEstado.pitagoras,
			meta: 1
		},
		{
			key: "arcade",
			titulo: esEs ? "🎮 Minijuego" : "🎮 Minigame",
			cur: misionesDiariasEstado.arcade,
			meta: 1
		}
	];
	let doneCount = 0;
	grid.replaceChildren();
	defs.forEach((d) => {
		const comp = d.cur >= d.meta;
		if (comp) doneCount++;
		const chip = document.createElement("div");
		chip.className = "mision-chip" + (comp ? " completada" : "");
		const tEl = document.createElement("span");
		tEl.className = "mision-chip-titulo";
		tEl.textContent = d.titulo;
		const pEl = document.createElement("span");
		pEl.className = "mision-chip-prog";
		pEl.textContent = comp ? "✅ +25⭐" : `${d.cur}/${d.meta}`;
		chip.append(tEl, pEl);
		grid.appendChild(chip);
	});
	if (lblTit) lblTit.textContent = esEs ? "🎯 Misiones de Hoy" : "🎯 Today's Quests";
	if (lblCont) lblCont.textContent = `${doneCount}/3`;
}
function animarCelebracionAvatar() {
	const ico = document.getElementById("avatarActualIcono");
	if (!ico) return;
	ico.classList.remove("avatar-celebrando");
	ico.offsetWidth;
	ico.classList.add("avatar-celebrando");
	setTimeout(() => ico.classList.remove("avatar-celebrando"), 800);
}
function registrarProgresoMisionDiaria(clave, cantidad = 1) {
	misionesDiariasEstado = normalizarEstadoMisiones(misionesDiariasEstado);
	const metas = {
		aciertos: 5,
		pitagoras: 1,
		arcade: 1
	};
	if (!(clave in metas)) return;
	const antes = misionesDiariasEstado[clave];
	const nuevo = Math.min(metas[clave], antes + Math.max(1, Math.floor(Number(cantidad) || 1)));
	misionesDiariasEstado[clave] = nuevo;
	const esEs = idiomaActual === "es";
	let huboCambioPuntos = false;
	if (nuevo >= metas[clave] && !misionesDiariasEstado.recompensa[clave]) {
		misionesDiariasEstado.recompensa[clave] = true;
		puntos += 25;
		huboCambioPuntos = true;
		mostrarTextoFlotante(esEs ? "🎯 ¡Misión cumplida! +25 pts ⭐" : "🎯 Quest complete! +25 pts ⭐", true, "24%");
		reproducirSonido("racha");
	}
	if (misionesDiariasEstado.recompensa.aciertos && misionesDiariasEstado.recompensa.pitagoras && misionesDiariasEstado.recompensa.arcade && !misionesDiariasEstado.recompensa.bonus) {
		misionesDiariasEstado.recompensa.bonus = true;
		puntos += 50;
		huboCambioPuntos = true;
		setTimeout(() => {
			dispararConfetiVictoria();
			animarCelebracionAvatar();
			mostrarTextoFlotante(esEs ? "🏆 ¡3/3 Misiones de Hoy! +50 pts ⭐" : "🏆 3/3 Daily Quests! +50 pts ⭐", true, "30%");
		}, 500);
	}
	renderizarMisionesDiariasUI();
	if (huboCambioPuntos) actualizarEstadisticas();
	guardarPuntajes();
}
function seleccionarTablaYFactorAdaptativo(opciones = {}) {
	const minT = Number.isInteger(opciones.minTablaMix) ? opciones.minTablaMix : 2;
	const maxT = Number.isInteger(opciones.maxTablaMix) ? opciones.maxTablaMix : 12;
	const valSel = selectorTabla ? selectorTabla.value : "mixto";
	const numSel = parseInt(valSel, 10);
	let tElegida;
	if (valSel !== "mixto" && !isNaN(numSel) && numSel >= 1 && numSel <= TOTAL) tElegida = numSel;
	else {
		const pendientes = [];
		for (let t = minT; t <= maxT; t++) if (obtenerEstadoTabla(t).clave !== "dominada") pendientes.push(t);
		if (pendientes.length > 0 && Math.random() < .7) tElegida = pendientes[Math.floor(Math.random() * pendientes.length)];
		else tElegida = Math.floor(Math.random() * (maxT - minT + 1)) + minT;
	}
	const fElegido = Math.max(1, Math.min(TOTAL, Math.floor(elegirFactorValido(tElegida) || 1)));
	return {
		tTabla: tElegida,
		fFactor: fElegido
	};
}
var confirmacionPendienteCb = null;
function mostrarConfirmacionInApp(titulo, mensaje, onConfirm) {
	const modal = document.getElementById("modalConfirmarAccion");
	const lblTit = document.getElementById("lblConfirmarTitulo");
	const lblMsg = document.getElementById("lblConfirmarMensaje");
	if (!modal) return;
	if (lblTit) lblTit.textContent = titulo;
	if (lblMsg) lblMsg.textContent = mensaje;
	confirmacionPendienteCb = typeof onConfirm === "function" ? onConfirm : null;
	modal.hidden = false;
}
function guardarPuntajes() {
	try {
		nombre = (inputNombre?.value || inputNombreModal?.value || nombre || "").trim();
		if (inputNombre && inputNombre.value !== nombre) inputNombre.value = nombre;
		if (inputNombreModal && inputNombreModal.value !== nombre) inputNombreModal.value = nombre;
		localStorage.setItem(CLAVE_PUNTAJES, JSON.stringify({
			nombre,
			n: nombre,
			puntos,
			aciertos,
			racha,
			maxRacha,
			avatarActual,
			avataresDesbloqueados,
			insigniasDesbloqueadas,
			aciertosPorTabla,
			conteoCombinacionesExactas,
			recordDesafioRelampago,
			aciertosLluviaTotal,
			victoriasAjedrez,
			aciertosTrampaTotal,
			laberintosCompletados,
			duelosGanados,
			cep: Array.from(celdasExploradasPitagoras || []),
			hep: Array.from(hitosExploracionPitagoras || []),
			historialPartidas,
			sonidoActivo,
			musicaActiva,
			temaGlobalActual,
			colorTemaTableroActual,
			idiomaActual,
			modoTiempo,
			giroTurbo: giroTurboActivo,
			modoIncognita: modoIncognitaActivo,
			revanchaPendiente,
			activado,
			girosRealizados,
			tokenSolicitud: tokenSolicitudActual || "",
			tablaSel: selectorTabla ? selectorTabla.value : String(tabla),
			md: normalizarEstadoMisiones(misionesDiariasEstado)
		}));
		if (typeof sincronizarNombreEnduro51 === "function") sincronizarNombreEnduro51(nombre);
	} catch (e) {}
}
function mezclar(array) {
	for (let i = array.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[array[i], array[j]] = [array[j], array[i]];
	}
	return array;
}
function generarOpciones(correcta, tTabla = tabla, fFactor = factor, esIncognita = false) {
	const conjunto = /* @__PURE__ */ new Set([correcta]);
	if (esIncognita) {
		const candidatos = [
			fFactor - 1,
			fFactor + 1,
			fFactor - 2,
			fFactor + 2,
			fFactor - 3,
			fFactor + 3
		];
		for (const c of candidatos) {
			if (conjunto.size >= 4) break;
			if (c >= 1 && c <= TOTAL && c !== correcta) conjunto.add(c);
		}
		while (conjunto.size < 4) {
			const rnd = Math.floor(Math.random() * TOTAL) + 1;
			if (rnd !== correcta) conjunto.add(rnd);
		}
		return mezclar([...conjunto]);
	}
	mezclar([
		tTabla * Math.max(1, fFactor - 1),
		tTabla * Math.min(12, fFactor + 1),
		Math.max(1, tTabla - 1) * fFactor,
		Math.min(12, tTabla + 1) * fFactor,
		correcta + 2,
		correcta - 2,
		correcta + 10,
		correcta - 10
	]).forEach((cand) => {
		if (conjunto.size < 4 && cand >= 1 && cand <= 144 && cand !== correcta) conjunto.add(cand);
	});
	while (conjunto.size < 4) {
		const opcion = correcta + (Math.floor(Math.random() * 17) - 8);
		if (opcion >= 1 && opcion <= 144 && opcion !== correcta) conjunto.add(opcion);
	}
	return mezclar([...conjunto]);
}
function elegirFactorValido(tActual) {
	const factoresAfianzados = obtenerFactoresAcertadosTabla(tActual, ACIERTOS_PARA_DOMINAR_FACTOR);
	const faltantes = [];
	for (let f = 1; f <= TOTAL; f++) if (!factoresAfianzados.has(f)) faltantes.push(f);
	let seleccionado = null;
	if (faltantes.length > 0 && Math.random() < .85) {
		const enRefuerzo = faltantes.filter((f) => {
			const k = `${tActual}-${f}`;
			const hits = Number(conteoCombinacionesExactas[k] || 0);
			return hits >= 1 && hits < ACIERTOS_PARA_DOMINAR_FACTOR;
		});
		const poolObjetivo = enRefuerzo.length > 0 && Math.random() < .75 ? enRefuerzo : faltantes;
		let candidatosFaltantes = poolObjetivo.filter((f) => !historialFactoresRecientes.includes(f));
		if (candidatosFaltantes.length === 0) candidatosFaltantes = poolObjetivo.filter((f) => f !== factor);
		const poolFaltantes = candidatosFaltantes.length > 0 ? candidatosFaltantes : poolObjetivo;
		seleccionado = poolFaltantes[Math.floor(Math.random() * poolFaltantes.length)];
	} else {
		let menorFrecuencia = 1e400;
		let candidatos = [];
		for (let f = 1; f <= TOTAL; f++) {
			const k = `${tActual}-${f}`;
			const hits = Number(conteoCombinacionesExactas[k] || 0);
			if (hits < menorFrecuencia) {
				menorFrecuencia = hits;
				candidatos = [f];
			} else if (hits === menorFrecuencia) candidatos.push(f);
		}
		let candidatosFiltrados = candidatos.filter((f) => !historialFactoresRecientes.includes(f));
		if (candidatosFiltrados.length === 0) candidatosFiltrados = candidatos.filter((f) => f !== factor);
		const pool = candidatosFiltrados.length > 0 ? candidatosFiltrados : candidatos;
		if (pool.length > 0) seleccionado = pool[Math.floor(Math.random() * pool.length)];
		else seleccionado = Math.floor(Math.random() * TOTAL) + 1;
	}
	const numSel = Number(seleccionado);
	if (!seleccionado || isNaN(numSel) || numSel < 1 || numSel > TOTAL) seleccionado = Math.floor(Math.random() * TOTAL) + 1;
	else seleccionado = Math.max(1, Math.min(TOTAL, Math.floor(numSel)));
	historialFactoresRecientes.push(seleccionado);
	if (historialFactoresRecientes.length > 3) historialFactoresRecientes.shift();
	return seleccionado;
}
function iniciarRevancha() {
	if (!revanchaPendiente || girando) return;
	detenerTemporizador();
	reproducirSonido("click");
	contestada = false;
	preguntaActiva = false;
	const tNum = Number(revanchaPendiente.tabla);
	const fNum = Number(revanchaPendiente.factor);
	tabla = !isNaN(tNum) && tNum >= 1 && tNum <= TOTAL ? Math.floor(tNum) : 2;
	factor = !isNaN(fNum) && fNum >= 1 && fNum <= TOTAL ? Math.floor(fNum) : 1;
	actualizarBadgeTablaActiva();
	selectorTabla.disabled = true;
	inputNombre.disabled = true;
	botonSiguiente.hidden = true;
	botonRevancha.style.display = "none";
	contenedorRespuestas.replaceChildren();
	document.getElementById("mensaje").textContent = "";
	document.getElementById("instruccion").textContent = i18n[idiomaActual].instruccionRevancha;
	document.getElementById("operacion").textContent = `${tabla} × ${factor} = ?`;
	mostrarPregunta(true);
}
function generarTokenSolicitudDispositivo(incluirDetallesDispositivo = true, nombreForzado = null) {
	const nombreLimpio = (nombreForzado !== null ? nombreForzado : inputNombre?.value || nombre || "Usuario").trim() || "Usuario";
	let payloadObj = { n: nombreLimpio };
	if (incluirDetallesDispositivo) {
		let zonaSegura = "UTC";
		try {
			zonaSegura = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
		} catch (e) {}
		const ancho = window.screen?.width || window.innerWidth || 360;
		const alto = window.screen?.height || window.innerHeight || 640;
		payloadObj = {
			n: nombreLimpio,
			ua: navigator.userAgent || "Browser",
			pantalla: `${ancho}x${alto}`,
			zona: zonaSegura
		};
	}
	const raw = JSON.stringify(payloadObj) + ":::MiRuletaMultiplicarSecreta2026";
	try {
		return btoa(encodeURIComponent(raw));
	} catch (e) {
		return btoa(unescape(encodeURIComponent(raw)));
	}
}
function calcularLlaveDesdeToken(token) {
	if (!token || typeof token !== "string") return "";
	return "KEY-" + token.split("").reverse().join("").substring(0, 18);
}
function actualizarEstadoBotonActivacionUI() {
	if (!btnAbrirActivacion) return;
	const t = i18n[idiomaActual];
	if (activado) {
		btnAbrirActivacion.textContent = t.btnAbrirActivacionActiva;
		btnAbrirActivacion.style.background = "linear-gradient(135deg, #16a34a, #15803d)";
	} else {
		btnAbrirActivacion.textContent = t.btnAbrirActivacionPendiente;
		btnAbrirActivacion.style.background = "linear-gradient(135deg, #0284c7, #0369a1)";
	}
}
function actualizarVistaModalActivacion() {
	const t = i18n[idiomaActual];
	if (bannerEstadoLicencia) {
		bannerEstadoLicencia.classList.remove("activa", "prueba");
		if (activado) {
			bannerEstadoLicencia.classList.add("activa");
			bannerEstadoLicencia.textContent = t.activacionEstadoActiva;
		} else {
			bannerEstadoLicencia.classList.add("prueba");
			bannerEstadoLicencia.textContent = t.activacionEstadoPrueba;
		}
	}
	if (inputSolicitudEncriptada) inputSolicitudEncriptada.value = tokenSolicitudActual || "";
	if (accionesSolicitudRow) accionesSolicitudRow.style.display = tokenSolicitudActual ? "flex" : "none";
}
function verificarActivacionTurno() {
	const tablaSeleccionada = Number(selectorTabla.value);
	if (activado || tablaSeleccionada === 1 || tablaSeleccionada === 2) return false;
	girosRealizados++;
	guardarPuntajes();
	if (girosRealizados % 2 === 0) {
		mostrarModalActivacion(false);
		return true;
	}
	return false;
}
function mostrarModalActivacion(esManual = false) {
	if (!modalActivacion) return;
	const esEs = idiomaActual === "es";
	modalActivacion.hidden = false;
	if (inputCodigoActivacion) inputCodigoActivacion.value = "";
	if (lblMensajeActivacionModal) {
		lblMensajeActivacionModal.textContent = "";
		lblMensajeActivacionModal.hidden = true;
	}
	actualizarVistaModalActivacion();
	if (activacionTimerInterval) {
		clearInterval(activacionTimerInterval);
		activacionTimerInterval = null;
	}
	if (!!esManual || !!activado) {
		if (timerContainerActivacion) timerContainerActivacion.style.display = "none";
		if (timerBarActivacion) timerBarActivacion.style.width = "0%";
		if (btnCerrarActivacion) {
			btnCerrarActivacion.disabled = false;
			btnCerrarActivacion.style.opacity = "1";
			btnCerrarActivacion.textContent = esEs ? "✖️ Cerrar" : "✖️ Close";
		}
		if (btnCerrarActivacionHeader) {
			btnCerrarActivacionHeader.disabled = false;
			btnCerrarActivacionHeader.style.opacity = "1";
		}
		return;
	}
	if (timerContainerActivacion) timerContainerActivacion.style.display = "block";
	const duracionSegundos = 3;
	const duracionMs = duracionSegundos * 1e3;
	const inicioMs = Date.now();
	if (timerBarActivacion) timerBarActivacion.style.width = "100%";
	const actualizarTextoEspera = (segs) => {
		if (!btnCerrarActivacion) return;
		btnCerrarActivacion.disabled = true;
		btnCerrarActivacion.style.opacity = "0.6";
		btnCerrarActivacion.textContent = esEs ? `⏳ Espera (${segs}s)...` : `⏳ Wait (${segs}s)...`;
		if (btnCerrarActivacionHeader) {
			btnCerrarActivacionHeader.disabled = true;
			btnCerrarActivacionHeader.style.opacity = "0.45";
		}
	};
	actualizarTextoEspera(duracionSegundos);
	activacionTimerInterval = setInterval(() => {
		const transcurrido = Date.now() - inicioMs;
		const restanteMs = Math.max(0, duracionMs - transcurrido);
		const porcentaje = restanteMs / duracionMs * 100;
		if (timerBarActivacion) timerBarActivacion.style.width = `${porcentaje}%`;
		if (restanteMs <= 0) {
			clearInterval(activacionTimerInterval);
			activacionTimerInterval = null;
			if (timerContainerActivacion) timerContainerActivacion.style.display = "none";
			if (btnCerrarActivacion) {
				btnCerrarActivacion.disabled = false;
				btnCerrarActivacion.style.opacity = "1";
				btnCerrarActivacion.textContent = esEs ? "✖️ Continuar jugando" : "✖️ Continue playing";
			}
			if (btnCerrarActivacionHeader) {
				btnCerrarActivacionHeader.disabled = false;
				btnCerrarActivacionHeader.style.opacity = "1";
			}
		} else {
			const segsRestantes = Math.max(1, Math.ceil(restanteMs / 1e3));
			actualizarTextoEspera(segsRestantes);
		}
	}, 100);
}
function cerrarModalActivacionSiPermitido() {
	if (!modalActivacion) return;
	if (btnCerrarActivacion && btnCerrarActivacion.disabled && !activado) return;
	if (activacionTimerInterval) {
		clearInterval(activacionTimerInterval);
		activacionTimerInterval = null;
	}
	modalActivacion.hidden = true;
}
if (btnGenerarSolicitud) btnGenerarSolicitud.addEventListener("click", async () => {
	reproducirSonido("click");
	const t = i18n[idiomaActual];
	tokenSolicitudActual = generarTokenSolicitudDispositivo(true);
	if (inputSolicitudEncriptada) inputSolicitudEncriptada.value = tokenSolicitudActual;
	if (accionesSolicitudRow) accionesSolicitudRow.style.display = "flex";
	guardarPuntajes();
	if (await copiarTextoAlPortapapeles(tokenSolicitudActual)) mostrarTextoFlotante(t.msjSolicitudCopiada, true, "22%");
});
if (inputSolicitudEncriptada) inputSolicitudEncriptada.addEventListener("click", async () => {
	if (!inputSolicitudEncriptada.value) return;
	inputSolicitudEncriptada.select();
	if (await copiarTextoAlPortapapeles(inputSolicitudEncriptada.value)) mostrarTextoFlotante(i18n[idiomaActual].msjSolicitudCopiada, true, "22%");
});
if (btnCopiarSolicitud) btnCopiarSolicitud.addEventListener("click", async () => {
	reproducirSonido("click");
	const t = i18n[idiomaActual];
	const codigo = tokenSolicitudActual || inputSolicitudEncriptada?.value || "";
	if (!codigo) return;
	if (await copiarTextoAlPortapapeles(codigo)) mostrarTextoFlotante(t.msjSolicitudCopiada, true, "22%");
	else if (inputSolicitudEncriptada) inputSolicitudEncriptada.select();
});
if (btnCompartirSolicitud) btnCompartirSolicitud.addEventListener("click", () => {
	reproducirSonido("click");
	const t = i18n[idiomaActual];
	const codigo = tokenSolicitudActual || inputSolicitudEncriptada?.value || "";
	if (!codigo) return;
	const mensaje = t.msjCompartirSolicitud + codigo;
	compartirTextoConRespaldo(t.titulo, mensaje, t.msjSolicitudCopiada, "22%");
});
function validarCodigoActivacion() {
	const t = i18n[idiomaActual];
	const entradaCruda = (inputCodigoActivacion?.value || "").replace(/[\u200B-\u200D\uFEFF]/g, "").trim();
	if (!entradaCruda) {
		if (lblMensajeActivacionModal) {
			lblMensajeActivacionModal.textContent = t.msjClaveVacia;
			lblMensajeActivacionModal.hidden = false;
		}
		reproducirSonido("error");
		inputCodigoActivacion?.focus();
		return false;
	}
	const candidatos = /* @__PURE__ */ new Set();
	const compacta = entradaCruda.replace(/\s+/g, "");
	if (compacta) candidatos.add(compacta);
	const matchKey = entradaCruda.match(/KEY-[A-Za-z0-9+/=_-]{8,}/i);
	if (matchKey && matchKey[0]) candidatos.add(matchKey[0]);
	const llavesValidas = /* @__PURE__ */ new Set();
	if (tokenSolicitudActual) llavesValidas.add(calcularLlaveDesdeToken(tokenSolicitudActual));
	llavesValidas.add(calcularLlaveDesdeToken(generarTokenSolicitudDispositivo(true)));
	llavesValidas.add(calcularLlaveDesdeToken(generarTokenSolicitudDispositivo(true, "Usuario")));
	llavesValidas.add(calcularLlaveDesdeToken(generarTokenSolicitudDispositivo(false)));
	llavesValidas.add(calcularLlaveDesdeToken(generarTokenSolicitudDispositivo(false, "Usuario")));
	let esValida = false;
	for (const cand of candidatos) if (cand.toUpperCase() === "RULETA2026" || llavesValidas.has(cand)) {
		esValida = true;
		break;
	}
	if (esValida) {
		activado = true;
		if (activacionTimerInterval) {
			clearInterval(activacionTimerInterval);
			activacionTimerInterval = null;
		}
		if (lblMensajeActivacionModal) {
			lblMensajeActivacionModal.textContent = "";
			lblMensajeActivacionModal.hidden = true;
		}
		modalActivacion.hidden = true;
		actualizarEstadoBotonActivacionUI();
		actualizarVistaModalActivacion();
		guardarPuntajes();
		reproducirSonido("acierto");
		dispararConfetiVictoria();
		mostrarTextoFlotante(t.msjExitoActivacion, true, "40%");
		return true;
	} else {
		if (lblMensajeActivacionModal) {
			lblMensajeActivacionModal.textContent = t.msjErrorActivacion;
			lblMensajeActivacionModal.hidden = false;
		}
		reproducirSonido("error");
		inputCodigoActivacion?.focus();
		return false;
	}
}
var miniRachaActual = 0;
function abrirMinijuego() {
	reproducirSonido("click");
	miniRachaActual = 0;
	modalMinijuego.hidden = false;
	generarNuevoRetoMinijuego();
}
function generarNuevoRetoMinijuego() {
	btnMiniVerdadero.disabled = false;
	btnMiniFalso.disabled = false;
	btnMiniSiguiente.hidden = true;
	miniMensaje.textContent = "";
	const par = seleccionarTablaYFactorAdaptativo({
		minTablaMix: 2,
		maxTablaMix: 12
	});
	miniTabla = par.tTabla;
	miniFactor = par.fFactor;
	const real = miniTabla * miniFactor;
	miniEsRealmenteCorrecta = Math.random() < .5;
	if (miniEsRealmenteCorrecta) miniRespuestaMostrada = real;
	else {
		const candidatosFalsos = [
			real + miniTabla,
			real - miniTabla,
			(miniTabla + 1) * miniFactor,
			(miniTabla - 1) * miniFactor,
			real + 1,
			real - 1,
			real + 2,
			real - 2
		].filter((v) => v > 0 && v !== real);
		miniRespuestaMostrada = candidatosFalsos.length > 0 ? candidatosFalsos[Math.floor(Math.random() * candidatosFalsos.length)] : real + 2;
	}
	miniOperacion.textContent = `${miniTabla} × ${miniFactor} = ${miniRespuestaMostrada}`;
}
function evaluarMinijuego(verdadero) {
	btnMiniVerdadero.disabled = true;
	btnMiniFalso.disabled = true;
	const t = i18n[idiomaActual];
	if (verdadero === miniEsRealmenteCorrecta) {
		miniRachaActual++;
		reproducirSonido(miniRachaActual > 0 && miniRachaActual % 3 === 0 ? "racha" : "acierto");
		puntos += 15;
		aciertosTrampaTotal++;
		verificarInsignias();
		actualizarEstadisticas();
		guardarPuntajes();
		miniMensaje.style.color = "#166534";
		miniMensaje.textContent = t.miniAcierto;
	} else {
		miniRachaActual = 0;
		reproducirSonido("error");
		miniMensaje.style.color = "#991b1b";
		miniMensaje.textContent = t.miniError(miniTabla * miniFactor);
	}
	btnMiniSiguiente.hidden = false;
}
function abrirDesafioRelampago() {
	reproducirSonido("click");
	modalDesafio.hidden = false;
	desafioActivo = false;
	desafioScoreActual = 0;
	desafioRachaActual = 0;
	lblDesafioScore.textContent = `⭐ 0`;
	lblDesafioFrenesi.textContent = `🔥 Racha: 0`;
	lblDesafioTiempo.textContent = "⏱️ 60s";
	timerBarDesafio.style.width = "100%";
	timerBarDesafio.style.background = "linear-gradient(90deg, #ec4899, #be185d)";
	modalDesafioContenido.classList.remove("frenesi-alerta");
	desafioOperacion.textContent = "? × ? = ?";
	desafioRespuestas.replaceChildren();
	desafioMensaje.textContent = "";
	btnIniciarDesafio.style.display = "block";
	btnIniciarDesafio.textContent = i18n[idiomaActual].desafioBtnComenzar;
}
function iniciarDesafioRelampago() {
	reproducirSonido("click");
	desafioActivo = true;
	desafioScoreActual = 0;
	desafioRachaActual = 0;
	btnIniciarDesafio.style.display = "none";
	lblDesafioScore.textContent = `⭐ 0`;
	lblDesafioFrenesi.textContent = `🔥 Racha: 0`;
	const duracionTotal = 6e4;
	const tiempoInicio = performance.now();
	let ultimoSegundoAlertaDesafio = -1;
	timerBarDesafio.style.width = "100%";
	if (desafioTimer) clearInterval(desafioTimer);
	siguientePreguntaDesafio();
	desafioTimer = setInterval(() => {
		const transcurrido = performance.now() - tiempoInicio;
		const restanteMs = Math.max(0, duracionTotal - transcurrido);
		const porcentaje = restanteMs / duracionTotal * 100;
		timerBarDesafio.style.width = `${porcentaje}%`;
		const segundosRestantes = Math.ceil(restanteMs / 1e3);
		lblDesafioTiempo.textContent = `⏱️ ${segundosRestantes}s`;
		if (segundosRestantes <= 10 && segundosRestantes > 0) {
			modalDesafioContenido.classList.add("frenesi-alerta");
			timerBarDesafio.style.background = "linear-gradient(90deg, #ef4444, #991b1b)";
			if (segundosRestantes !== ultimoSegundoAlertaDesafio) {
				ultimoSegundoAlertaDesafio = segundosRestantes;
				reproducirSonido("alerta");
			}
		}
		if (transcurrido >= duracionTotal) finalizarDesafioRelampago();
	}, 100);
}
function siguientePreguntaDesafio() {
	if (!desafioActivo) return;
	const par = seleccionarTablaYFactorAdaptativo({
		minTablaMix: 2,
		maxTablaMix: 12
	});
	desafioTablaActual = par.tTabla;
	desafioFactorActual = par.fFactor;
	const correcta = desafioTablaActual * desafioFactorActual;
	desafioOperacion.textContent = `${desafioTablaActual} × ${desafioFactorActual} = ?`;
	desafioRespuestas.replaceChildren();
	generarOpciones(correcta, desafioTablaActual, desafioFactorActual).forEach((v) => {
		const btn = document.createElement("button");
		btn.type = "button";
		btn.textContent = v;
		btn.className = "btn-desafio-opcion";
		btn.addEventListener("click", () => {
			if (!desafioActivo) return;
			if (v === correcta) {
				desafioScoreActual++;
				desafioRachaActual++;
				reproducirSonido(desafioRachaActual % 5 === 0 ? "racha" : "acierto");
				let multiplicador = desafioRachaActual >= 5 ? " 🚀x2" : "";
				lblDesafioScore.textContent = `⭐ ${desafioScoreActual}`;
				lblDesafioFrenesi.textContent = `🔥 Racha: ${desafioRachaActual}${multiplicador}`;
				if (desafioRachaActual % 5 === 0) mostrarTextoFlotante(`¡FRENESÍ x${Math.floor(desafioRachaActual / 5) + 1}! 🔥`, true, "40%");
				siguientePreguntaDesafio();
			} else {
				desafioRachaActual = 0;
				lblDesafioFrenesi.textContent = `🔥 Racha: 0`;
				reproducirSonido("error");
				vibrar(90);
				siguientePreguntaDesafio();
			}
		});
		desafioRespuestas.appendChild(btn);
	});
}
function finalizarDesafioRelampago() {
	desafioActivo = false;
	if (desafioTimer) clearInterval(desafioTimer);
	modalDesafioContenido.classList.remove("frenesi-alerta");
	const t = i18n[idiomaActual];
	reproducirSonido("victoria");
	let esNuevoRecord = false;
	if (desafioScoreActual > recordDesafioRelampago) {
		recordDesafioRelampago = desafioScoreActual;
		esNuevoRecord = true;
		dispararConfetiVictoria();
	}
	verificarInsignias(false);
	const puntosGanados = desafioScoreActual * 5;
	puntos += puntosGanados;
	aciertos += desafioScoreActual;
	actualizarEstadisticas();
	guardarPuntajes();
	desafioOperacion.textContent = "🏁 ¡TIEMPO!";
	desafioRespuestas.replaceChildren();
	desafioMensaje.style.color = esNuevoRecord ? "#b45309" : "#166534";
	desafioMensaje.textContent = t.desafioFin(desafioScoreActual, puntosGanados, esNuevoRecord);
	btnIniciarDesafio.style.display = "block";
	btnIniciarDesafio.textContent = t.desafioBtnJugarOtra;
}
function girarRuleta() {
	if (modoRepasoErrores) return;
	if (!inputNombre.value.trim()) {
		mostrarTextoFlotante((i18n[idiomaActual] || i18n.es).alertaNombreFaltante || "👋 ¡Escribe tu nombre primero para girar!", false, "18%");
		if (inputNombre) {
			inputNombre.classList.remove("input-nombre-alerta");
			inputNombre.offsetWidth;
			inputNombre.classList.add("input-nombre-alerta");
			setTimeout(() => inputNombre.classList.remove("input-nombre-alerta"), 1400);
		}
		const modalBienv = document.getElementById("modalBienvenidaNombre");
		const inpBienv = document.getElementById("inputNombreBienvenida");
		if (modalBienv) {
			modalBienv.hidden = false;
			document.querySelectorAll("#gridAvataresBienvenida .bienvenida-avatar-btn").forEach((b) => {
				b.classList.toggle("activo", b.getAttribute("data-avatar") === avatarActual);
			});
			if (inpBienv) {
				inpBienv.value = "";
				setTimeout(() => inpBienv.focus(), 40);
			}
		} else if (inputNombre) inputNombre.focus();
		reproducirSonido("error");
		return;
	}
	if (girando || verificarActivacionTurno()) return;
	detenerTemporizador();
	reproducirSonido("click");
	girando = true;
	contestada = false;
	preguntaActiva = false;
	const valSel = selectorTabla ? selectorTabla.value : "mixto";
	const numSel = parseInt(valSel, 10);
	if (valSel === "mixto" || isNaN(numSel) || numSel < 1 || numSel > TOTAL) tabla = Math.floor(Math.random() * 11) + 2;
	else tabla = Math.max(1, Math.min(TOTAL, numSel));
	factor = Math.max(1, Math.min(TOTAL, Math.floor(elegirFactorValido(tabla) || 1)));
	actualizarBadgeTablaActiva();
	const t = i18n[idiomaActual];
	botonGirar.disabled = true;
	botonGirar.textContent = t.btnGirando;
	selectorTabla.disabled = true;
	inputNombre.disabled = true;
	botonSiguiente.hidden = true;
	botonRevancha.style.display = "none";
	ruletaContenedorDiv.classList.add("girando-zoom");
	contenedorRespuestas.replaceChildren();
	document.getElementById("mensaje").textContent = "";
	document.getElementById("instruccion").textContent = t.instruccionGirando;
	document.getElementById("operacion").textContent = "? × ? = ?";
	const duracionGiro = giroTurboActivo ? 1150 : 3200;
	const vueltas = giroTurboActivo ? 3 : 6;
	const destino = -((factor - 1) * sector + sector / 2) - Math.PI / 2;
	const inicio = angulo, final = angulo + Math.PI * 2 * vueltas + (destino - angulo % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
	const tiempoInicial = performance.now();
	let sectorPrevio = Math.floor(inicio / sector);
	function animar(ahora) {
		const progreso = Math.min((ahora - tiempoInicial) / duracionGiro, 1);
		angulo = inicio + (final - inicio) * (1 - Math.pow(1 - progreso, 4));
		const sectorActual = Math.floor(angulo / sector);
		if (sectorActual !== sectorPrevio) {
			reproducirSonido("ruletaTick");
			vibrar(6);
			sectorPrevio = sectorActual;
		}
		dibujar();
		if (progreso < 1) requestAnimationFrame(animar);
		else {
			angulo = final % (Math.PI * 2);
			dibujar();
			ruletaContenedorDiv.classList.remove("girando-zoom");
			girando = false;
			botonGirar.disabled = false;
			botonGirar.textContent = t.btnGirar;
			selectorTabla.disabled = false;
			inputNombre.disabled = false;
			mostrarPregunta(false);
		}
	}
	requestAnimationFrame(animar);
}
function mostrarPregunta(esRevancha = false) {
	preguntaActiva = true;
	contestada = false;
	tabla = Math.max(1, Math.min(TOTAL, Math.floor(Number(tabla) || 2)));
	factor = Math.max(1, Math.min(TOTAL, Math.floor(Number(factor) || 1)));
	factorOcultoRonda = !!modoIncognitaActivo;
	const t = i18n[idiomaActual];
	const producto = tabla * factor;
	if (!esRevancha) document.getElementById("instruccion").textContent = t.instruccionGiro(avatarActual, factorOcultoRonda ? "?" : factor, tabla);
	document.getElementById("operacion").textContent = factorOcultoRonda ? `${tabla} × ? = ${producto}` : `${tabla} × ${factor} = ?`;
	document.getElementById("mensaje").textContent = t.mensajeElegir;
	hablar(factorOcultoRonda && t.hablarPreguntaIncognita ? t.hablarPreguntaIncognita(tabla, producto) : t.hablarPregunta(tabla, factor));
	actualizarMultiplicadorRuletaUI();
	iniciarTemporizador();
	if (typeof verificarAvisoSilencioIOS === "function") verificarAvisoSilencioIOS();
	const esperada = factorOcultoRonda ? factor : producto;
	contenedorRespuestas.replaceChildren();
	generarOpciones(esperada, tabla, factor, factorOcultoRonda).forEach((v) => {
		const boton = document.createElement("button");
		boton.type = "button";
		boton.textContent = v;
		boton.addEventListener("click", () => {
			reproducirSonido("click");
			responder(v, esRevancha);
		});
		contenedorRespuestas.appendChild(boton);
	});
}
function responder(valor, esRevancha = false) {
	if (!preguntaActiva || contestada || girando) return;
	detenerTemporizador();
	contestada = true;
	preguntaActiva = false;
	const t = i18n[idiomaActual];
	const correctaProd = tabla * factor;
	const esperada = factorOcultoRonda ? factor : correctaProd;
	if (factorOcultoRonda) document.getElementById("operacion").textContent = `${tabla} × ${factor} = ${correctaProd}`;
	contenedorRespuestas.querySelectorAll("button").forEach((b) => {
		b.disabled = true;
		if (Number(b.textContent) === esperada) {
			b.style.backgroundColor = "#bbf7d0";
			b.style.color = "#166534";
		} else if (Number(b.textContent) === valor) {
			b.style.backgroundColor = "#fecaca";
			b.style.color = "#991b1b";
		}
	});
	const fechaSimple = (/* @__PURE__ */ new Date()).toLocaleDateString();
	if (valor === esperada) {
		const factoresAntes = obtenerFactoresAcertadosTabla(tabla, ACIERTOS_PARA_DOMINAR_FACTOR);
		const cantAntes = factoresAntes.size;
		const yaAfianzadoEsteFactor = factoresAntes.has(factor);
		aciertos++;
		racha++;
		const baseVelPts = modoTiempo === 3 ? 35 : modoTiempo === 2 ? 25 : 20;
		const multRacha = racha >= 10 ? 2 : racha >= 5 ? 1.5 : 1;
		const ptsGanados = Math.round(baseVelPts * multRacha);
		puntos += ptsGanados;
		aciertosPorTabla[tabla] = (aciertosPorTabla[tabla] || 0) + 1;
		const kComb = `${tabla}-${factor}`;
		const hitsPrevios = Number(conteoCombinacionesExactas[kComb] || 0);
		conteoCombinacionesExactas[kComb] = hitsPrevios + 1;
		const hitsAhora = conteoCombinacionesExactas[kComb];
		let esSuperacion = revanchaPendiente && revanchaPendiente.tabla === tabla && revanchaPendiente.factor === factor;
		if (esSuperacion) revanchaPendiente = null;
		verificarInsignias(esSuperacion);
		erroresConsecutivosRuleta = 0;
		const avisoPedEl = document.getElementById("avisoSugerenciaPedagogica");
		if (avisoPedEl) avisoPedEl.hidden = true;
		registrarProgresoMisionDiaria("aciertos", 1);
		historialPartidas.push({
			tabla,
			factor,
			respuestaUsuario: valor,
			correcta: esperada,
			acertado: true,
			fecha: fechaSimple,
			tipo: "ruleta"
		});
		actualizarSelectorTablas();
		actualizarBadgeTablaActiva();
		actualizarMultiplicadorRuletaUI();
		vibrar([
			40,
			30,
			40
		]);
		const frase = t.frasesAcierto[Math.floor(Math.random() * t.frasesAcierto.length)];
		const tagMult = multRacha > 1 ? ` 🔥x${multRacha}` : "";
		mostrarTextoFlotante(frase, true, "36%");
		mostrarTextoFlotante(`+${ptsGanados} pts ⭐${tagMult}`, true, "52%");
		const cantAhora = obtenerFactoresAcertadosTabla(tabla, ACIERTOS_PARA_DOMINAR_FACTOR).size;
		if (cantAhora === 12 && cantAntes < 12) {
			animarCelebracionAvatar();
			setTimeout(() => {
				dispararConfetiVictoria();
				reproducirSonido("jaqueMate");
				mostrarTextoFlotante(idiomaActual === "es" ? `👑 ¡TABLA DOMINADA AL 100%! ¡Conseguiste la Corona de la Tabla del ${tabla}! (12/12 consolidadas × 3 aciertos) ⭐⭐⭐` : `👑 TABLE 100% MASTERED! You earned the Crown of Table ${tabla}! (12/12 reinforced × 3 hits) ⭐⭐⭐`, true, "28%");
			}, 700);
		} else if (hitsAhora === 3 && !yaAfianzadoEsteFactor) {
			animarCelebracionAvatar();
			setTimeout(() => {
				mostrarTextoFlotante(idiomaActual === "es" ? `⭐ ¡Factor afianzado al 100%: ${tabla}×${factor}! (${cantAhora}/12 consolidadas)` : `⭐ Factor 100% consolidated: ${tabla}×${factor}! (${cantAhora}/12 consolidated)`, true, "26%");
			}, 650);
		} else if (hitsAhora === 2) setTimeout(() => {
			mostrarTextoFlotante(idiomaActual === "es" ? `🔄 ¡2° acierto de ${tabla}×${factor}! (Falta 1 para afianzarlo)` : `🔄 2nd hit for ${tabla}×${factor}! (1 more hit to consolidate)`, true, "26%");
		}, 650);
		else if (hitsAhora === 1) setTimeout(() => {
			mostrarTextoFlotante(idiomaActual === "es" ? `🎯 ¡1er acierto de ${tabla}×${factor}! (1 de 3 completado)` : `🎯 1st hit for ${tabla}×${factor}! (1 of 3 completed)`, true, "26%");
		}, 650);
		reproducirSonido(racha >= 3 ? "racha" : "acierto");
		document.getElementById("mensaje").textContent = `${frase} +${ptsGanados} pts${tagMult}`;
		hablar(t.hablarAcierto(inputNombre.value.trim() || "Campeón", frase, tabla, factor, correctaProd));
	} else {
		racha = 0;
		erroresConsecutivosRuleta++;
		if (erroresConsecutivosRuleta >= 2) {
			const avisoPedEl = document.getElementById("avisoSugerenciaPedagogica");
			const btnTipSR = document.getElementById("btnTipSinReloj");
			if (btnTipSR) btnTipSR.style.display = modoTiempo > 0 ? "" : "none";
			if (avisoPedEl) avisoPedEl.hidden = false;
		}
		actualizarMultiplicadorRuletaUI();
		reproducirSonido("error");
		vibrar(100);
		revanchaPendiente = {
			tabla,
			factor
		};
		historialPartidas.push({
			tabla,
			factor,
			respuestaUsuario: valor,
			correcta: esperada,
			acertado: false,
			fecha: fechaSimple,
			tipo: "ruleta"
		});
		const frase = t.frasesError[Math.floor(Math.random() * t.frasesError.length)](esperada, tabla, factor);
		document.getElementById("mensaje").textContent = frase;
		mostrarTextoFlotante(frase, false, "52%");
		hablar(t.hablarError(tabla, factor, correctaProd));
	}
	actualizarSelectorTablas();
	actualizarBadgeTablaActiva();
	actualizarBotonRevanchaUI();
	actualizarEstadisticas();
	guardarPuntajes();
	selectorTabla.disabled = false;
	inputNombre.disabled = false;
	botonSiguiente.hidden = false;
	botonSiguiente.focus();
}
function reiniciarPuntajes() {
	detenerTemporizador();
	reproducirSonido("click");
	const t = i18n[idiomaActual] || i18n.es;
	mostrarConfirmacionInApp(idiomaActual === "es" ? "⚠️ Reiniciar progreso" : "⚠️ Reset progress", t.confirmarReiniciar, () => {
		puntos = 0;
		aciertos = 0;
		racha = 0;
		maxRacha = 0;
		avatarActual = "🦖";
		recordDesafioRelampago = 0;
		aciertosLluviaTotal = 0;
		victoriasAjedrez = 0;
		aciertosTrampaTotal = 0;
		laberintosCompletados = 0;
		duelosGanados = 0;
		erroresConsecutivosRuleta = 0;
		const avisoPedEl = document.getElementById("avisoSugerenciaPedagogica");
		if (avisoPedEl) avisoPedEl.hidden = true;
		misionesDiariasEstado = crearMisionesDiariasPorDefecto();
		insigniasDesbloqueadas = Object.keys(insigniasDesbloqueadas).reduce((acc, k) => ({
			...acc,
			[k]: false
		}), {});
		aciertosPorTabla = Object.keys(aciertosPorTabla).reduce((acc, k) => ({
			...acc,
			[k]: 0
		}), {});
		historialPartidas = [];
		revanchaPendiente = null;
		conteoCombinacionesExactas = {};
		historialFactoresRecientes = [];
		factor = 1;
		celdasExploradasPitagoras.clear();
		hitosExploracionPitagoras.clear();
		if (typeof actualizarProgresoExploradorPitagoras === "function") actualizarProgresoExploradorPitagoras();
		actualizarEstadisticas();
		actualizarBadgeTablaActiva();
		actualizarMultiplicadorRuletaUI();
		renderizarInsigniasUI();
		renderizarMisionesDiariasUI();
		renderizarAvataresDisponibles();
		actualizarSelectorTablas();
		guardarPuntajes();
	});
}
function iniciarTemporizador() {
	detenerTemporizador();
	if (modoTiempo === 0) {
		timerContainer.style.display = "none";
		return;
	}
	let duracion = 6e3;
	if (modoTiempo === 2) duracion = 4e3;
	if (modoTiempo === 3) duracion = 2e3;
	const tiempoInicio = performance.now();
	timerContainer.style.display = "block";
	timerBar.style.width = "100%";
	timerInterval = setInterval(() => {
		const transcurrido = performance.now() - tiempoInicio;
		const porcentaje = Math.max(0, 100 - transcurrido / duracion * 100);
		timerBar.style.width = `${porcentaje}%`;
		if (transcurrido >= duracion) {
			detenerTemporizador();
			if (!contestada && preguntaActiva) responder(-999, false);
		}
	}, 50);
}
function detenerTemporizador() {
	if (timerInterval) clearInterval(timerInterval);
	timerInterval = null;
	timerBar.style.width = "100%";
}
function dibujar() {
	if (!ctx) return;
	const dpr = Math.min(2.5, window.devicePixelRatio || 1);
	const baseSize = 340;
	const targetPx = Math.round(baseSize * dpr);
	if (canvas.width !== targetPx || canvas.height !== targetPx) {
		canvas.width = targetPx;
		canvas.height = targetPx;
	}
	ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
	ctx.clearRect(0, 0, baseSize, baseSize);
	const centro = baseSize / 2;
	const radio = 158;
	const esTemaGoogle = typeof temaGlobalActual !== "undefined" && temaGlobalActual === "google";
	const paletaActivaRuleta = esTemaGoogle ? [
		"#4285f4",
		"#ea4335",
		"#f9ab00",
		"#34a853",
		"#1a73e8",
		"#d93025",
		"#e37400",
		"#1e8e3e",
		"#1967d2",
		"#c5221f",
		"#f29900",
		"#137333"
	] : colores;
	ctx.beginPath();
	ctx.arc(centro, centro, 166, 0, Math.PI * 2);
	ctx.fillStyle = esTemaGoogle ? "#ffffff" : "#1e293b";
	ctx.fill();
	ctx.lineWidth = esTemaGoogle ? 3 : 4;
	ctx.strokeStyle = esTemaGoogle ? "#dadce0" : "#f59e0b";
	ctx.stroke();
	ctx.save();
	ctx.translate(centro, centro);
	ctx.rotate(angulo);
	for (let i = 0; i < TOTAL; i++) {
		const inicioAngulo = i * sector;
		const finAngulo = (i + 1) * sector;
		ctx.beginPath();
		ctx.moveTo(0, 0);
		ctx.arc(0, 0, radio, inicioAngulo, finAngulo);
		ctx.closePath();
		ctx.fillStyle = paletaActivaRuleta[i % paletaActivaRuleta.length];
		ctx.fill();
		ctx.lineWidth = 2;
		ctx.strokeStyle = "#ffffff";
		ctx.stroke();
		ctx.save();
		ctx.rotate(inicioAngulo + sector / 2);
		ctx.textAlign = "right";
		ctx.fillStyle = "#ffffff";
		ctx.font = "900 22px -apple-system, BlinkMacSystemFont, sans-serif";
		ctx.shadowColor = esTemaGoogle ? "rgba(0, 0, 0, 0.22)" : "rgba(0, 0, 0, 0.4)";
		ctx.shadowBlur = 4;
		ctx.fillText(i + 1, 140, 8);
		ctx.restore();
		const pinX = Math.cos(inicioAngulo) * 160;
		const pinY = Math.sin(inicioAngulo) * 160;
		ctx.beginPath();
		ctx.arc(pinX, pinY, 3.5, 0, Math.PI * 2);
		ctx.fillStyle = esTemaGoogle ? "#f1f3f4" : "#fbbf24";
		ctx.fill();
		ctx.strokeStyle = esTemaGoogle ? "#9aa0a6" : "#78350f";
		ctx.lineWidth = 1;
		ctx.stroke();
	}
	ctx.restore();
	ctx.beginPath();
	ctx.arc(centro, centro, 17, 0, Math.PI * 2);
	ctx.fillStyle = esTemaGoogle ? "#ffffff" : "#1e3a8a";
	ctx.fill();
	ctx.lineWidth = 3;
	ctx.strokeStyle = esTemaGoogle ? "#1a73e8" : "#fbbf24";
	ctx.stroke();
	ctx.beginPath();
	ctx.arc(centro, centro, 7, 0, Math.PI * 2);
	ctx.fillStyle = esTemaGoogle ? "#4285f4" : "#60a5fa";
	ctx.fill();
}
function iniciarModoRepasoErrores() {
	reproducirSonido("click");
	i18n[idiomaActual];
	const unicos = {};
	historialPartidas.forEach((item) => {
		const tNum = Number(item.tabla);
		const fNum = Number(item.factor);
		if (tNum >= 1 && fNum >= 1) {
			const k = `${tNum}-${fNum}`;
			if (!item.acertado) unicos[k] = {
				tabla: tNum,
				factor: fNum,
				correcta: tNum * fNum
			};
			else if (unicos[k]) delete unicos[k];
		}
	});
	listaErroresPendientes = Object.values(unicos);
	if (listaErroresPendientes.length === 0) {
		mostrarTextoFlotante(idiomaActual === "es" ? "🎉 ¡Excelente! No tienes errores pendientes por repasar en el historial." : "🎉 Awesome! You have no pending errors to review in history.", true, "34%");
		return;
	}
	modoRepasoErrores = true;
	document.querySelector("main")?.classList.add("modo-repaso-activo");
	modalHistorial.hidden = true;
	document.getElementById("panelModoRepaso").style.display = "flex";
	selectorTabla.disabled = true;
	botonGirar.style.display = "none";
	botonRevancha.style.display = "none";
	document.getElementById("txtBtnSalir").textContent = idiomaActual === "es" ? "Salir a Ruleta" : "Exit to Wheel";
	botonRevancha.style.display = "none";
	const ruletaEscenario = document.querySelector(".ruleta-escenario");
	if (ruletaEscenario) ruletaEscenario.style.display = "none";
	if (ruletaContenedorDiv) ruletaContenedorDiv.style.display = "none";
	const ruletaWrapper = document.querySelector(".ruleta-wrapper");
	if (ruletaWrapper) ruletaWrapper.style.display = "none";
	cargarSiguientePreguntaRepaso();
}
function registrarErrorArcade(tNum, fNum, elegida, origen) {
	const tN = Number(tNum);
	const fN = Number(fNum);
	if (!Number.isFinite(tN) || !Number.isFinite(fN) || tN < 1 || tN > 12 || fN < 1 || fN > 12) return;
	const prod = tN * fN;
	const respUsuario = Number.isFinite(Number(elegida)) ? Number(elegida) : "⏱️";
	const fechaSimple = (/* @__PURE__ */ new Date()).toLocaleDateString();
	historialPartidas.push({
		tabla: tN,
		factor: fN,
		respuestaUsuario: respUsuario,
		correcta: prod,
		acertado: false,
		fecha: fechaSimple,
		tipo: origen || "arcade"
	});
	if (historialPartidas.length > 250) historialPartidas = historialPartidas.slice(-250);
	guardarPuntajes();
}
function salirModoRepaso() {
	if (botonSiguiente) botonSiguiente.onclick = null;
	reproducirSonido("click");
	modoRepasoErrores = false;
	document.querySelector("main")?.classList.remove("modo-repaso-activo");
	listaErroresPendientes = [];
	document.getElementById("panelModoRepaso").style.display = "none";
	selectorTabla.disabled = false;
	botonGirar.style.display = "block";
	const ruletaEscenario = document.querySelector(".ruleta-escenario");
	if (ruletaEscenario) ruletaEscenario.style.display = "flex";
	if (ruletaContenedorDiv) ruletaContenedorDiv.style.display = "block";
	const ruletaWrapper = document.querySelector(".ruleta-wrapper");
	if (ruletaWrapper) ruletaWrapper.style.display = "flex";
	document.getElementById("instruccion").textContent = i18n[idiomaActual].instruccionInicial;
	document.getElementById("operacion").textContent = "? × ? = ?";
	contenedorRespuestas.replaceChildren();
	document.getElementById("mensaje").textContent = "";
	detenerTemporizador();
}
function cargarSiguientePreguntaRepaso() {
	if (!modoRepasoErrores) return;
	if (listaErroresPendientes.length === 0) {
		reproducirSonido("acierto");
		dispararConfetiVictoria();
		mostrarTextoFlotante(idiomaActual === "es" ? "🌟 ¡Increíble! ¡Has repasado y superado todos tus errores pendientes! 🎉" : "🌟 Amazing! You've reviewed and conquered all your pending errors! 🎉", true, "30%");
		salirModoRepaso();
		return;
	}
	const actual = listaErroresPendientes[0];
	const tNum = Number(actual?.tabla);
	const fNum = Number(actual?.factor);
	tabla = !isNaN(tNum) && tNum >= 1 && tNum <= TOTAL ? Math.floor(tNum) : 2;
	factor = !isNaN(fNum) && fNum >= 1 && fNum <= TOTAL ? Math.floor(fNum) : 1;
	actualizarBadgeTablaActiva();
	const pendientesTexto = idiomaActual === "es" ? `🧠 Repasando errores (${listaErroresPendientes.length} pendientes)` : `🧠 Reviewing errors (${listaErroresPendientes.length} pending)`;
	document.getElementById("txtModoRepasoInfo").textContent = pendientesTexto;
	preguntaActiva = true;
	contestada = false;
	const t = i18n[idiomaActual];
	document.getElementById("instruccion").textContent = idiomaActual === "es" ? `🔄 Repaso de error: Tabla del ${tabla}` : `🔄 Error review: Table of ${tabla}`;
	document.getElementById("operacion").textContent = `${tabla} × ${factor} = ?`;
	document.getElementById("mensaje").textContent = t.mensajeElegir;
	hablar(t.hablarPregunta(tabla, factor));
	iniciarTemporizador();
	const correcta = tabla * factor;
	contenedorRespuestas.replaceChildren();
	generarOpciones(correcta).forEach((v) => {
		const boton = document.createElement("button");
		boton.type = "button";
		boton.textContent = v;
		boton.addEventListener("click", () => {
			reproducirSonido("click");
			responderEnModoRepaso(v, correcta);
		});
		contenedorRespuestas.appendChild(boton);
	});
}
function responderEnModoRepaso(valor, correcta) {
	if (!preguntaActiva || contestada) return;
	detenerTemporizador();
	contestada = true;
	preguntaActiva = false;
	const t = i18n[idiomaActual];
	contenedorRespuestas.querySelectorAll("button").forEach((b) => {
		b.disabled = true;
		if (Number(b.textContent) === correcta) {
			b.style.backgroundColor = "#bbf7d0";
			b.style.color = "#166534";
		} else if (Number(b.textContent) === valor) {
			b.style.backgroundColor = "#fecaca";
			b.style.color = "#991b1b";
		}
	});
	const fechaSimple = (/* @__PURE__ */ new Date()).toLocaleDateString();
	if (valor === correcta) {
		puntos += 10;
		aciertos++;
		racha++;
		aciertosPorTabla[tabla] = (aciertosPorTabla[tabla] || 0) + 1;
		const kComb = `${tabla}-${factor}`;
		conteoCombinacionesExactas[kComb] = (conteoCombinacionesExactas[kComb] || 0) + 1;
		listaErroresPendientes.shift();
		historialPartidas.push({
			tabla,
			factor,
			respuestaUsuario: valor,
			correcta,
			acertado: true,
			fecha: fechaSimple,
			tipo: "repaso"
		});
		const frase = t.frasesAcierto[Math.floor(Math.random() * t.frasesAcierto.length)];
		mostrarTextoFlotante(`¡Superado! +10 pts ⭐`, true, "36%");
		reproducirSonido("acierto");
		document.getElementById("mensaje").textContent = `${frase} ¡Error corregido!`;
		hablar(t.hablarAcierto(inputNombre.value.trim() || "Campeón", frase, tabla, factor, correcta));
	} else {
		racha = 0;
		reproducirSonido("error");
		vibrar(100);
		const fallada = listaErroresPendientes.shift();
		listaErroresPendientes.push(fallada);
		historialPartidas.push({
			tabla,
			factor,
			respuestaUsuario: valor,
			correcta,
			acertado: false,
			fecha: fechaSimple,
			tipo: "repaso"
		});
		const frase = t.frasesError[Math.floor(Math.random() * t.frasesError.length)](correcta, tabla, factor);
		document.getElementById("mensaje").textContent = frase;
		mostrarTextoFlotante(`¡A seguir practicando!`, false, "52%");
		hablar(t.hablarError(tabla, factor, correcta));
	}
	actualizarSelectorTablas();
	actualizarEstadisticas();
	guardarPuntajes();
	botonSiguiente.hidden = false;
	botonSiguiente.onclick = () => {
		botonSiguiente.hidden = true;
		cargarSiguientePreguntaRepaso();
	};
	botonSiguiente.focus();
}
document.getElementById("btnSalirRepaso").addEventListener("click", salirModoRepaso);
var vistaHistorialActual = "todo";
var tabHistorialActual = "progreso";
function esModoTestHabilitado() {
	try {
		const q = new URLSearchParams(window.location.search).get("test");
		if (q === "1" || q === "true") return true;
		return localStorage.getItem("ruletaDebugTest") === "1";
	} catch (_) {
		return false;
	}
}
function cambiarTabHistorial(tabKey) {
	tabHistorialActual = [
		"progreso",
		"respaldo",
		"config"
	].includes(tabKey) ? tabKey : "progreso";
	const tabsBar = document.getElementById("historialTabsBar");
	if (tabsBar) tabsBar.querySelectorAll("[data-historial-tab]").forEach((btn) => {
		const activo = btn.getAttribute("data-historial-tab") === tabHistorialActual;
		btn.classList.toggle("activo", activo);
		btn.setAttribute("aria-selected", activo ? "true" : "false");
	});
	const pPro = document.getElementById("panelHistorialProgreso");
	const pResp = document.getElementById("panelHistorialRespaldo");
	const pCfg = document.getElementById("panelHistorialConfig");
	if (pPro) pPro.hidden = tabHistorialActual !== "progreso";
	if (pResp) pResp.hidden = tabHistorialActual !== "respaldo";
	if (pCfg) pCfg.hidden = tabHistorialActual !== "config";
	if (listaHistorialDiv) listaHistorialDiv.hidden = tabHistorialActual !== "progreso";
}
function actualizarBotonesContextualesHistorial(tipoVista = "todo") {
	const vista = [
		"puntos",
		"aciertos",
		"racha"
	].includes(tipoVista) ? tipoVista : "todo";
	const btnDiplomaEl = document.getElementById("btnHistorialDiploma");
	const btnHubEl = document.getElementById("btnAbrirHub");
	const tabsBar = document.getElementById("historialTabsBar");
	if (tabsBar) tabsBar.style.display = vista === "todo" ? "grid" : "none";
	if (vista !== "todo") cambiarTabHistorial("progreso");
	else cambiarTabHistorial(tabHistorialActual);
	const visibilidad = {
		compartir: true,
		diploma: true,
		copiarCodigo: vista === "todo",
		pegarCodigo: vista === "todo",
		hub: vista === "todo" || vista === "puntos",
		activacion: vista === "todo",
		limpiar: vista === "todo",
		resetTest: vista === "todo" && esModoTestHabilitado()
	};
	const aplicarVisibilidad = (el, visible) => {
		if (!el) return;
		el.hidden = !visible;
		el.style.display = visible ? "" : "none";
	};
	aplicarVisibilidad(compartirHistorialBtn, visibilidad.compartir);
	aplicarVisibilidad(btnDiplomaEl, visibilidad.diploma);
	aplicarVisibilidad(btnCopiarCodigo, visibilidad.copiarCodigo);
	aplicarVisibilidad(btnPegarCodigo, visibilidad.pegarCodigo);
	aplicarVisibilidad(btnHubEl, visibilidad.hub);
	aplicarVisibilidad(btnAbrirActivacion, visibilidad.activacion);
	aplicarVisibilidad(limpiarHistorialBtn, visibilidad.limpiar);
	aplicarVisibilidad(btnResetTestActivacion, visibilidad.resetTest);
	if (listaHistorialDiv) {
		if (vista === "aciertos") listaHistorialDiv.style.maxHeight = "360px";
		else if (vista === "puntos" || vista === "racha") listaHistorialDiv.style.maxHeight = "260px";
		else listaHistorialDiv.style.maxHeight = "220px";
	}
}
function abrirModalHistorial(tipoVista = "todo") {
	const vistaNormalizada = [
		"puntos",
		"aciertos",
		"racha"
	].includes(tipoVista) ? tipoVista : "todo";
	vistaHistorialActual = vistaNormalizada;
	if (vistaNormalizada === "todo") tabHistorialActual = "progreso";
	modalHistorial.hidden = false;
	actualizarBotonesContextualesHistorial(vistaNormalizada);
	listaHistorialDiv.replaceChildren();
	const t = i18n[idiomaActual];
	const esEs = idiomaActual === "es";
	const headerTitulo = document.getElementById("lblHistorialTitulo");
	if (vistaNormalizada === "puntos") {
		headerTitulo.textContent = t.historialTituloPuntos;
		const divRuleta = document.createElement("div");
		divRuleta.className = "item-historial";
		divRuleta.innerHTML = `<span>🎯 <strong>${esEs ? "Giros de Ruleta / Práctica" : "Wheel Spins / Practice"}</strong></span><span>${aciertos * 20} pts ⭐</span>`;
		listaHistorialDiv.appendChild(divRuleta);
		const divDesafio = document.createElement("div");
		divDesafio.className = "item-historial";
		divDesafio.innerHTML = `<span>⚡ <strong>${esEs ? "Desafíos Relámpago (60s)" : "Lightning Challenges (60s)"}</strong></span><span>${esEs ? "Récord" : "Record"}: ${recordDesafioRelampago} ops</span>`;
		listaHistorialDiv.appendChild(divDesafio);
		const divTotal = document.createElement("div");
		divTotal.className = "item-historial";
		divTotal.style.background = "#fef3c7";
		divTotal.style.color = "#92400e";
		divTotal.innerHTML = `<span>⭐ <strong>${esEs ? "Puntaje Acumulado Total" : "Total Accumulated Score"}</strong></span><span><strong>${puntos} pts ⭐</strong></span>`;
		listaHistorialDiv.appendChild(divTotal);
	} else if (vistaNormalizada === "aciertos") {
		headerTitulo.textContent = t.historialTituloAciertos;
		let tablaMasDificil = 1;
		let maxBalanceNegativo = -999;
		for (let i = 1; i <= TOTAL; i++) {
			const balanceDebilidad = historialPartidas.filter((item) => item.tabla === i && !item.acertado).length - historialPartidas.filter((item) => item.tabla === i && item.acertado).length;
			if (balanceDebilidad > maxBalanceNegativo && balanceDebilidad > 0) {
				maxBalanceNegativo = balanceDebilidad;
				tablaMasDificil = i;
			}
		}
		if (maxBalanceNegativo > 0) {
			const divAlertaDebilidad = document.createElement("div");
			divAlertaDebilidad.className = "item-historial";
			divAlertaDebilidad.style.background = "#fef2f2";
			divAlertaDebilidad.style.borderColor = "#f87171";
			divAlertaDebilidad.style.color = "#7f1d1d";
			divAlertaDebilidad.innerHTML = `<span>⚠️ <strong>${esEs ? "Tabla a reforzar:" : "Table to practice:"}</strong></span><span style="color:#b91c1c; font-weight:bold;">${esEs ? `Tabla del ${tablaMasDificil}` : `Table of ${tablaMasDificil}`}</span>`;
			listaHistorialDiv.appendChild(divAlertaDebilidad);
		}
		const textoBtnRepaso = esEs ? "🧠 Repasar mis errores pendientes" : "🧠 Review pending errors";
		const divBtnRepaso = document.createElement("div");
		divBtnRepaso.style.margin = "8px 0";
		divBtnRepaso.innerHTML = `<button type="button" class="principal btn-modal-accion" style="background:#f59e0b; font-size:12px; padding:8px;">${textoBtnRepaso}</button>`;
		divBtnRepaso.querySelector("button").addEventListener("click", () => {
			modalHistorial.hidden = true;
			iniciarModoRepasoErrores();
		});
		listaHistorialDiv.appendChild(divBtnRepaso);
		const divCabeceraTabla = document.createElement("div");
		divCabeceraTabla.className = "cabecera-tabla-aciertos";
		divCabeceraTabla.innerHTML = `
      <span style="text-align: left;">${esEs ? "Tabla" : "Table"}</span>
      <span>${esEs ? "Aciertos" : "Correct"}</span>
      <span style="text-align: right;">${esEs ? "Estado" : "Status"}</span>
    `;
		listaHistorialDiv.appendChild(divCabeceraTabla);
		sincronizarAciertosPorTabla();
		for (let i = 1; i <= TOTAL; i++) {
			const cantAciertos = Number(aciertosPorTabla[i] ?? aciertosPorTabla[String(i)] ?? 0);
			const estrellas = obtenerEstrellasTabla(i);
			const est = obtenerEstadoTabla(i);
			const divFila = document.createElement("div");
			divFila.className = `fila-tabla-aciertos estado-${est.clave}`;
			const subInfo = est.clave === "dominada" ? `<small style="display:block; font-size:10px; color:#10b981; font-weight:normal;">${esEs ? "¡12/12 factores dominados!" : "12/12 factors mastered!"}</small>` : `<small style="display:block; font-size:10px; color:#64748b; font-weight:normal;">${est.factoresCubiertos}/12 ${esEs ? "factores" : "factors"}${est.factoresFaltantes && est.factoresFaltantes.length > 0 && est.factoresFaltantes.length <= 4 ? ` (${esEs ? "falta" : "need"}: ${est.factoresFaltantes.map((f) => `${i}×${f}`).join(", ")})` : ""}</small>`;
			divFila.innerHTML = `
        <span style="font-weight: bold; text-align: left;">${esEs ? `Tabla ${i}` : `Table ${i}`}</span>
        <span style="text-align: center; white-space: nowrap;">${cantAciertos} ${esEs ? "aciertos" : "hits"} <span style="font-size:11px;">${estrellas}</span></span>
        <span style="text-align: right; font-weight: bold; font-size: 11px;">${est.icono} ${est.texto}${subInfo}</span>
      `;
			listaHistorialDiv.appendChild(divFila);
		}
		const divLeyenda = document.createElement("div");
		divLeyenda.className = "leyenda-tabla-aciertos";
		divLeyenda.textContent = esEs ? "Progreso: ⚪⚪⚪ Iniciando · ⭐⚪⚪ 3+ factores · ⭐⭐⚪ 7+ factores · ⭐⭐⭐ 👑 Dominada (12/12 factores acertados)" : "Progress: ⚪⚪⚪ Starting · ⭐⚪⚪ 3+ factors · ⭐⭐⚪ 7+ factors · ⭐⭐⭐ 👑 Mastered (12/12 factors correct)";
		listaHistorialDiv.appendChild(divLeyenda);
	} else if (vistaNormalizada === "racha") {
		headerTitulo.textContent = t.historialTituloRacha;
		let categoriaRacha = t.catNormal;
		if (racha >= 10) categoriaRacha = t.catDominador;
		else if (racha >= 5) categoriaRacha = t.catVeloz;
		const divRachaActual = document.createElement("div");
		divRachaActual.className = "item-historial";
		divRachaActual.innerHTML = `<span>🔥 ${esEs ? "Racha Actual" : "Current Streak"}</span><span><strong>${racha} ${esEs ? "seguidas" : "in a row"}</strong></span>`;
		listaHistorialDiv.appendChild(divRachaActual);
		const divMaxRacha = document.createElement("div");
		divMaxRacha.className = "item-historial";
		divMaxRacha.innerHTML = `<span>👑 ${esEs ? "Mejor Racha Histórica" : "Best All-Time Streak"}</span><span><strong>${maxRacha} ${esEs ? "seguidas" : "in a row"}</strong></span>`;
		listaHistorialDiv.appendChild(divMaxRacha);
		const divCat = document.createElement("div");
		divCat.className = "item-historial";
		divCat.innerHTML = `<span>🎖️ ${esEs ? "Categoría Actual" : "Current Rank"}</span><span><strong>${categoriaRacha}</strong></span>`;
		listaHistorialDiv.appendChild(divCat);
		const divRecDes = document.createElement("div");
		divRecDes.className = "item-historial";
		divRecDes.style.background = "#fdf2f8";
		divRecDes.style.color = "#831843";
		divRecDes.innerHTML = `<span>⚡ ${esEs ? "Récord Desafío Relámpago" : "Lightning Challenge Record"}</span><span><strong>${recordDesafioRelampago} ${esEs ? "aciertos" : "correct"}</strong></span>`;
		listaHistorialDiv.appendChild(divRecDes);
	} else {
		headerTitulo.textContent = esEs ? "📋 Historial General de Partidas" : "📋 General Game History";
		if (historialPartidas.length === 0) listaHistorialDiv.textContent = t.historialVacio;
		else historialPartidas.slice().reverse().forEach((item) => {
			const div = document.createElement("div");
			div.className = "item-historial";
			const spanOp = document.createElement("span");
			spanOp.textContent = `${Number(item.tabla) || 0} × ${Number(item.factor) || 0} = ${Number.isFinite(Number(item.correcta)) ? Number(item.correcta) : ""}`;
			const spanFecha = document.createElement("span");
			const fechaSegura = typeof item.fecha === "string" ? item.fecha.slice(0, 32) : "";
			spanFecha.textContent = `${item.acertado ? "✅" : "❌"} (${fechaSegura})`;
			div.append(spanOp, spanFecha);
			listaHistorialDiv.appendChild(div);
		});
	}
}
function limpiarHistorial() {
	reproducirSonido("click");
	historialPartidas = [];
	actualizarSelectorTablas();
	guardarPuntajes();
	abrirModalHistorial("todo");
}
function compartirResultados() {
	reproducirSonido("click");
	const t = i18n[idiomaActual];
	const esEs = idiomaActual === "es";
	sincronizarAciertosPorTabla();
	const medallasConseguidas = Object.values(insigniasDesbloqueadas).filter(Boolean).length;
	let tablasDominadasCount = 0;
	let tablasAvanzadasCount = 0;
	let tablasIniciadasCount = 0;
	const tablasDominadasLista = [];
	const tablasRepasarLista = [];
	let tablaMasDebil = null;
	let maxBalanceNegativo = 0;
	for (let i = 1; i <= TOTAL; i++) {
		const est = obtenerEstadoTabla(i);
		if (est.clave === "dominada") {
			tablasDominadasCount++;
			tablasDominadasLista.push(i);
		} else if (est.clave === "avanzada") tablasAvanzadasCount++;
		else if (est.clave === "iniciada") tablasIniciadasCount++;
		else if (est.clave === "repasar") tablasRepasarLista.push(i);
		const balance = historialPartidas.filter((item) => item && item.tabla === i && !item.acertado).length - historialPartidas.filter((item) => item && item.tabla === i && item.acertado).length;
		if (balance > maxBalanceNegativo) {
			maxBalanceNegativo = balance;
			tablaMasDebil = i;
		}
	}
	let precisionReciente = null;
	let totalPartidasHist = 0;
	if (Array.isArray(historialPartidas) && historialPartidas.length > 0) {
		totalPartidasHist = historialPartidas.length;
		const aciertosHist = historialPartidas.filter((item) => item && item.acertado).length;
		precisionReciente = Math.round(aciertosHist / totalPartidasHist * 100);
	}
	let rangoRacha = t.catNormal;
	if (racha >= 10) rangoRacha = t.catDominador;
	else if (racha >= 5) rangoRacha = t.catVeloz;
	let fechaHoy = "";
	try {
		fechaHoy = (/* @__PURE__ */ new Date()).toLocaleDateString(esEs ? "es-ES" : "en-US", {
			year: "numeric",
			month: "long",
			day: "numeric"
		});
	} catch (e) {}
	const minijuegosItems = [];
	if (aciertosLluviaTotal > 0) minijuegosItems.push(esEs ? `🌠 ${aciertosLluviaTotal} estrellas` : `🌠 ${aciertosLluviaTotal} stars`);
	if (aciertosTrampaTotal > 0) minijuegosItems.push(esEs ? `🕵️ ${aciertosTrampaTotal} pistas` : `🕵️ ${aciertosTrampaTotal} clues`);
	if (laberintosCompletados > 0) minijuegosItems.push(esEs ? `🗺️ ${laberintosCompletados} laberintos` : `🗺️ ${laberintosCompletados} mazes`);
	if (victoriasAjedrez > 0) minijuegosItems.push(esEs ? `♟️ ${victoriasAjedrez} partidas` : `♟️ ${victoriasAjedrez} matches`);
	if (duelosGanados > 0) minijuegosItems.push(esEs ? `⚔️ ${duelosGanados} duelos` : `⚔️ ${duelosGanados} duels`);
	const estMisiones = normalizarEstadoMisiones(misionesDiariasEstado);
	const misionesDoneCount = (estMisiones.aciertos >= 5 ? 1 : 0) + (estMisiones.pitagoras >= 1 ? 1 : 0) + (estMisiones.arcade >= 1 ? 1 : 0);
	const texto = t.textoCompartir((inputNombre.value || nombre || "").trim(), puntos, aciertos, racha, maxRacha, medallasConseguidas, t.insigniasLista.length, recordDesafioRelampago, tablasDominadasCount, {
		avatar: avatarActual,
		fecha: fechaHoy,
		rangoRacha,
		avanzadas: tablasAvanzadasCount,
		iniciadas: tablasIniciadasCount,
		dominadasLista: tablasDominadasLista,
		repasarLista: tablasRepasarLista,
		precision: precisionReciente,
		totalPartidas: totalPartidasHist,
		exploradas: celdasExploradasPitagoras ? celdasExploradasPitagoras.size : 0,
		minijuegos: minijuegosItems,
		misionesHoy: `${misionesDoneCount}/3`,
		tablaReforzar: tablaMasDebil
	});
	compartirTextoConRespaldo(t.titulo, texto, t.msjResumenCopiado || (esEs ? "📊 ¡Resumen general copiado para compartir!" : "📊 General summary copied to share!"), "40%");
}
var lluviaEstrellasObjetos = [];
var lluviaMitadesObjetos = [];
var lluviaChispasObjetos = [];
var lluviaAnimFrameId = null;
var lluviaTablaActual = 3;
var lluviaFactorActual = 4;
var lluviaCorrecta = 0;
var lluviaRondaResuelta = false;
var lluviaTimeouts = [];
var lluviaCanvas = null;
var lluviaCtx = null;
var lluviaPuntosTrail = [];
var lluviaTouchActivo = false;
var btnModoLluviaClasica = document.getElementById("btnModoLluviaClasica");
var btnModoLluviaNinja = document.getElementById("btnModoLluviaNinja");
var lblLluviaModoDesc = document.getElementById("lblLluviaModoDesc");
var lblLluviaModoEtiqueta = document.getElementById("lblLluviaModoEtiqueta");
document.getElementById("txtModoClasica");
document.getElementById("txtModoNinja");
function setModoLluvia(modo) {
	modoLluviaEstilo = modo;
	const t = i18n[idiomaActual];
	if (btnModoLluviaClasica && btnModoLluviaNinja) {
		if (modo === "clasica") {
			btnModoLluviaClasica.className = "modo-lluvia-btn activo-clasica";
			btnModoLluviaNinja.className = "modo-lluvia-btn";
			if (lblLluviaModoDesc) lblLluviaModoDesc.textContent = t.lluviaDescClasica;
			if (lblLluviaModoEtiqueta) {
				lblLluviaModoEtiqueta.textContent = t.lluviaModoClasica;
				lblLluviaModoEtiqueta.style.color = "#0284c7";
				lblLluviaModoEtiqueta.style.borderColor = "#bae6fd";
			}
			if (temaGlobalActual === "google") {
				lluviaAreaJuego.style.background = "#f8f9fa";
				lluviaAreaJuego.style.borderColor = "#dadce0";
				btnIniciarLluvia.style.background = "#1a73e8";
			} else {
				lluviaAreaJuego.style.background = "linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 100%)";
				lluviaAreaJuego.style.borderColor = "#38bdf8";
				btnIniciarLluvia.style.background = "#0284c7";
			}
		} else {
			btnModoLluviaClasica.className = "modo-lluvia-btn";
			btnModoLluviaNinja.className = "modo-lluvia-btn activo-ninja";
			if (lblLluviaModoDesc) lblLluviaModoDesc.textContent = t.lluviaDescNinja;
			if (lblLluviaModoEtiqueta) {
				lblLluviaModoEtiqueta.textContent = t.lluviaModoNinja;
				lblLluviaModoEtiqueta.style.color = "#d97706";
				lblLluviaModoEtiqueta.style.borderColor = "#fcd34d";
			}
			lluviaAreaJuego.style.background = "radial-gradient(circle at 50% 25%, #1e1b4b 0%, #0f172a 100%)";
			lluviaAreaJuego.style.borderColor = "#f59e0b";
			btnIniciarLluvia.style.background = "linear-gradient(135deg, #d97706, #b45309)";
		}
	}
	detenerLluviaLoop();
	reiniciarLluviaUI();
}
if (btnModoLluviaClasica) btnModoLluviaClasica.addEventListener("click", () => {
	reproducirSonido("click");
	setModoLluvia("clasica");
});
if (btnModoLluviaNinja) btnModoLluviaNinja.addEventListener("click", () => {
	reproducirSonido("click");
	setModoLluvia("ninja");
});
function abrirLluviaEstrellasModal() {
	reproducirSonido("click");
	modalLluvia.hidden = false;
	setModoLluvia(modoLluviaEstilo);
	reiniciarLluviaUI();
}
if (btnLluvia) btnLluvia.addEventListener("click", abrirLluviaEstrellasModal);
cerrarLluvia.addEventListener("click", () => {
	detenerLluviaLoop();
	modalLluvia.hidden = true;
});
btnIniciarLluvia.addEventListener("click", iniciarLluviaEstrellas);
function inicializarCanvasNinja() {
	lluviaCanvas = document.getElementById("ninjaSlashCanvas");
	if (!lluviaCanvas || !lluviaAreaJuego) return;
	const w = lluviaAreaJuego.clientWidth || 340;
	const h = lluviaAreaJuego.clientHeight || 240;
	lluviaCanvas.width = w;
	lluviaCanvas.height = h;
	lluviaCtx = lluviaCanvas.getContext("2d");
}
function distanciaSegmentoAPunto(x1, y1, x2, y2, px, py) {
	const dx = x2 - x1;
	const dy = y2 - y1;
	const l2 = dx * dx + dy * dy;
	if (l2 === 0) {
		const ddx = px - x1, ddy = py - y1;
		return Math.sqrt(ddx * ddx + ddy * ddy);
	}
	let t = ((px - x1) * dx + (py - y1) * dy) / l2;
	t = Math.max(0, Math.min(1, t));
	const projX = x1 + t * dx;
	const projY = y1 + t * dy;
	const dpx = px - projX, dpy = py - projY;
	return Math.sqrt(dpx * dpx + dpy * dpy);
}
function registrarPuntoCorte(clientX, clientY) {
	if (!lluviaAreaJuego || !lluviaActiva) return;
	const rect = lluviaAreaJuego.getBoundingClientRect();
	const px = clientX - rect.left;
	const py = clientY - rect.top;
	const puntoNuevo = {
		x: px,
		y: py,
		t: performance.now()
	};
	const puntoPrev = lluviaPuntosTrail.length > 0 ? lluviaPuntosTrail[lluviaPuntosTrail.length - 1] : null;
	lluviaPuntosTrail.push(puntoNuevo);
	if (puntoPrev) comprobarCorteConSegmento(puntoPrev.x, puntoPrev.y, px, py);
	else comprobarCorteConPunto(px, py);
}
function comprobarCorteConSegmento(x1, y1, x2, y2) {
	if (!lluviaActiva || lluviaRondaResuelta) return;
	lluviaEstrellasObjetos.forEach((star) => {
		if (star.cortada) return;
		if (distanciaSegmentoAPunto(x1, y1, x2, y2, star.x + 32, star.y + 18) <= 36) cortarEstrella(star);
	});
}
function comprobarCorteConPunto(px, py) {
	if (!lluviaActiva || lluviaRondaResuelta) return;
	lluviaEstrellasObjetos.forEach((star) => {
		if (star.cortada) return;
		const ddx = star.x + 32 - px;
		const ddy = star.y + 18 - py;
		if (Math.sqrt(ddx * ddx + ddy * ddy) <= 36) cortarEstrella(star);
	});
}
lluviaAreaJuego.addEventListener("pointerdown", (e) => {
	if (!lluviaActiva) return;
	lluviaTouchActivo = true;
	lluviaPuntosTrail = [];
	registrarPuntoCorte(e.clientX, e.clientY);
});
lluviaAreaJuego.addEventListener("pointermove", (e) => {
	if (!lluviaActiva) return;
	if (e.pointerType === "touch" || lluviaTouchActivo) registrarPuntoCorte(e.clientX, e.clientY);
});
window.addEventListener("pointerup", () => {
	lluviaTouchActivo = false;
});
window.addEventListener("pointercancel", () => {
	lluviaTouchActivo = false;
});
function crearMitadesEstrella(x, y, val) {
	const mIzq = document.createElement("div");
	mIzq.className = "estrella-mitad";
	mIzq.textContent = `⭐ ${val}`;
	mIzq.style.clipPath = "polygon(0 0, 52% 0, 48% 100%, 0 100%)";
	lluviaAreaJuego.appendChild(mIzq);
	lluviaMitadesObjetos.push({
		elem: mIzq,
		x,
		y,
		vx: -4.2 - Math.random() * 1.5,
		vy: -4 - Math.random() * 1.8,
		rot: 0,
		vrot: -6 - Math.random() * 4
	});
	const mDer = document.createElement("div");
	mDer.className = "estrella-mitad";
	mDer.textContent = `⭐ ${val}`;
	mDer.style.clipPath = "polygon(48% 0, 100% 0, 100% 100%, 44% 100%)";
	lluviaAreaJuego.appendChild(mDer);
	lluviaMitadesObjetos.push({
		elem: mDer,
		x,
		y,
		vx: 4.2 + Math.random() * 1.5,
		vy: -4 - Math.random() * 1.8,
		rot: 0,
		vrot: 6 + Math.random() * 4
	});
}
function crearChispasCorte(cx, cy) {
	for (let i = 0; i < 14; i++) {
		const p = document.createElement("div");
		p.className = "chispa-corte";
		lluviaAreaJuego.appendChild(p);
		const ang = Math.PI * 2 * i / 14 + Math.random() * .4;
		const vel = 2.5 + Math.random() * 3.8;
		lluviaChispasObjetos.push({
			elem: p,
			x: cx,
			y: cy,
			vx: Math.cos(ang) * vel,
			vy: Math.sin(ang) * vel,
			vida: 1,
			decay: .045 + Math.random() * .03
		});
	}
}
function actualizarBadgeComboNinja() {
	if (!lluviaAreaJuego) return;
	let badge = document.getElementById("badgeComboNinja");
	if (lluviaCombo >= 2) {
		if (!badge) {
			badge = document.createElement("div");
			badge.id = "badgeComboNinja";
			badge.className = "badge-combo-ninja";
			lluviaAreaJuego.appendChild(badge);
		}
		badge.textContent = `🔥 COMBO x${lluviaCombo}!`;
	} else if (badge) badge.remove();
}
function cortarEstrella(star) {
	if (!lluviaActiva || star.cortada) return;
	star.cortada = true;
	if (star.val === lluviaCorrecta) {
		lluviaRondaResuelta = true;
		const ahora = performance.now();
		const tiempoReaccion = lluviaRondaInicioTiempo > 0 ? ahora - lluviaRondaInicioTiempo : 9999;
		if (lluviaUltimoAciertoTiempo > 0 && tiempoReaccion <= 3600) lluviaCombo = Math.min(5, lluviaCombo + 1);
		else lluviaCombo = 1;
		lluviaUltimoAciertoTiempo = ahora;
		const puntosRonda = 10 * lluviaCombo;
		lluviaScore += puntosRonda;
		aciertosLluviaTotal++;
		lluviaRachaNinja++;
		if (modoLluviaEstilo === "ninja") reproducirSonido("corteKatana");
		else reproducirSonido("corte");
		let bonoRachaPts = 0;
		let txtBonoRacha = "";
		if (lluviaRachaNinja > 0 && lluviaRachaNinja % 3 === 0) {
			bonoRachaPts = lluviaRachaNinja * 15;
			lluviaScore += bonoRachaPts;
			puntos += bonoRachaPts;
			setTimeout(() => {
				reproducirSonido("explosionNinja");
				reproducirSonido("racha");
			}, 70);
			txtBonoRacha = idiomaActual === "es" ? `🥷 ¡RACHA PERFECTA x${lluviaRachaNinja}! +${bonoRachaPts} ⭐` : `🥷 PERFECT STREAK x${lluviaRachaNinja}! +${bonoRachaPts} ⭐`;
		} else if (lluviaCombo >= 2) setTimeout(() => reproducirSonido("combo", lluviaCombo), 35);
		else setTimeout(() => reproducirSonido("acierto"), 35);
		vibrar([
			40,
			25,
			60
		]);
		verificarInsignias();
		guardarPuntajes();
		lblLluviaPuntos.textContent = `⭐ Puntos: ${lluviaScore}`;
		actualizarBadgeComboNinja();
		let txtSlash;
		if (txtBonoRacha) txtSlash = txtBonoRacha;
		else if (lluviaCombo >= 2) txtSlash = `🔥 COMBO x${lluviaCombo}! +${puntosRonda} ⭐`;
		else txtSlash = modoLluviaEstilo === "ninja" ? idiomaActual === "es" ? "¡Corte Katana! +10 ⭐" : "Katana Slash! +10 ⭐" : "+10 ⭐";
		mostrarTextoFlotante(txtSlash, true, "40%");
		star.elem.style.display = "none";
		crearMitadesEstrella(star.x, star.y, star.val);
		crearChispasCorte(star.x + 32, star.y + 18);
		lluviaEstrellasObjetos.forEach((s) => {
			if (s !== star && !s.cortada) {
				s.cortada = true;
				s.elem.style.transition = "opacity 0.25s ease, transform 0.25s ease";
				s.elem.style.opacity = "0.2";
			}
		});
		const tId = setTimeout(() => {
			if (lluviaActiva && lluviaVidas > 0) siguienteRondaLluvia();
		}, 600);
		lluviaTimeouts.push(tId);
	} else {
		lluviaCombo = 0;
		lluviaUltimoAciertoTiempo = 0;
		actualizarBadgeComboNinja();
		reproducirSonido("error");
		vibrar(90);
		star.elem.style.background = "linear-gradient(135deg, #ef4444, #b91c1c)";
		star.elem.style.borderColor = "#7f1d1d";
		star.elem.style.color = "#fff";
		star.elem.textContent = `❌ ${star.val}`;
		star.elem.style.transform = `translate(${star.x}px, ${star.y}px) scale(0.9)`;
		star.elem.style.animation = "sacudir 0.3s ease";
		registrarErrorArcade(lluviaTablaActual, lluviaFactorActual, star.val, "lluvia");
		perderVidaLluvia(true);
	}
}
function reiniciarLluviaUI() {
	detenerLluviaLoop();
	lluviaVidas = 3;
	lluviaScore = 0;
	lluviaCombo = 0;
	lluviaRachaNinja = 0;
	lluviaUltimoAciertoTiempo = 0;
	lluviaRondaInicioTiempo = 0;
	const t = i18n[idiomaActual];
	lblLluviaVidas.textContent = t.vidasTexto ? t.vidasTexto(3) : `❤️❤️❤️ Vidas: 3`;
	lblLluviaPuntos.textContent = `⭐ Puntos: 0`;
	lluviaOperacion.textContent = "? × ? = ?";
	limpiarRondaAnterior();
	btnIniciarLluvia.style.display = "block";
	btnIniciarLluvia.textContent = modoLluviaEstilo === "ninja" ? t.lluviaBtnComenzarNinja : t.lluviaBtnComenzarClasica;
}
function iniciarLluviaEstrellas() {
	reproducirSonido("click");
	reiniciarLluviaUI();
	lluviaActiva = true;
	btnIniciarLluvia.style.display = "none";
	siguienteRondaLluvia();
}
function limpiarRondaAnterior() {
	if (lluviaAnimFrameId) {
		cancelAnimationFrame(lluviaAnimFrameId);
		lluviaAnimFrameId = null;
	}
	lluviaTimeouts.forEach((id) => {
		clearTimeout(id);
		clearInterval(id);
	});
	lluviaTimeouts = [];
	lluviaEstrellasObjetos = [];
	lluviaMitadesObjetos = [];
	lluviaChispasObjetos = [];
	lluviaPuntosTrail = [];
	if (lluviaAreaJuego) lluviaAreaJuego.querySelectorAll(".estrella-item, .estrella-mitad, .chispa-corte").forEach((el) => el.remove());
	const prepOverlay = document.getElementById("lluviaPrepOverlay");
	if (prepOverlay) prepOverlay.style.display = "none";
	if (lluviaCtx && lluviaCanvas) lluviaCtx.clearRect(0, 0, lluviaCanvas.width, lluviaCanvas.height);
	if (!lluviaCanvas || !lluviaCtx) inicializarCanvasNinja();
}
function siguienteRondaLluvia() {
	if (!lluviaActiva || lluviaVidas <= 0) return;
	limpiarRondaAnterior();
	lluviaRondaResuelta = false;
	const parLluvia = seleccionarTablaYFactorAdaptativo({
		minTablaMix: 2,
		maxTablaMix: 11
	});
	const tablaR = parLluvia.tTabla;
	const factorR = parLluvia.fFactor;
	lluviaTablaActual = tablaR;
	lluviaFactorActual = factorR;
	lluviaCorrecta = tablaR * factorR;
	const textoOperacion = `${tablaR} × ${factorR} = ?`;
	lluviaOperacion.textContent = textoOperacion;
	hablar(idiomaActual === "es" ? `¿Cuánto es ${tablaR} por ${factorR}?` : `What is ${tablaR} times ${factorR}?`);
	const t = i18n[idiomaActual];
	const lluviaPrepOverlay = document.getElementById("lluviaPrepOverlay");
	const lluviaPrepOp = document.getElementById("lluviaPrepOp");
	const lluviaPrepTitulo = document.getElementById("lluviaPrepTitulo");
	const lluviaPrepCuenta = document.getElementById("lluviaPrepCuenta");
	const lluviaPrepBarra = document.getElementById("lluviaPrepBarra");
	const lluviaPrepIcono = document.getElementById("lluviaPrepIcono");
	const tiempoEsperaMs = modoLluviaEstilo === "ninja" ? 2200 : 1300;
	let segRestantes = modoLluviaEstilo === "ninja" ? 2 : 1;
	if (lluviaPrepOverlay) {
		lluviaPrepOverlay.style.display = "flex";
		if (lluviaPrepOp) lluviaPrepOp.textContent = textoOperacion;
		if (lluviaPrepTitulo) lluviaPrepTitulo.textContent = t.lluviaPrepTitulo;
		if (lluviaPrepCuenta) lluviaPrepCuenta.textContent = t.lluviaPrepCuenta(segRestantes);
		if (lluviaPrepIcono) lluviaPrepIcono.textContent = modoLluviaEstilo === "ninja" ? "🥷" : "🧠";
		if (lluviaPrepBarra) {
			lluviaPrepBarra.style.transition = "none";
			lluviaPrepBarra.style.width = "100%";
			const barTid = setTimeout(() => {
				if (lluviaPrepBarra && lluviaActiva) {
					lluviaPrepBarra.style.transition = `width ${tiempoEsperaMs}ms linear`;
					lluviaPrepBarra.style.width = "0%";
				}
			}, 30);
			lluviaTimeouts.push(barTid);
		}
		const intv = setInterval(() => {
			segRestantes--;
			if (lluviaPrepCuenta && segRestantes >= 1) lluviaPrepCuenta.textContent = t.lluviaPrepCuenta(segRestantes);
		}, 1e3);
		lluviaTimeouts.push(intv);
	}
	const tid = setTimeout(() => {
		if (!lluviaActiva || lluviaVidas <= 0) return;
		if (lluviaPrepOverlay) lluviaPrepOverlay.style.display = "none";
		reproducirSonido("ruletaTick");
		mostrarTextoFlotante(modoLluviaEstilo === "ninja" ? t.lluviaPrepLanza : t.lluviaPrepLanzaClasica, true, "35%");
		lanzarEstrellasEnArena();
	}, tiempoEsperaMs);
	lluviaTimeouts.push(tid);
}
function lanzarEstrellasEnArena() {
	lluviaRondaInicioTiempo = performance.now();
	actualizarBadgeComboNinja();
	const opciones = generarOpciones(lluviaCorrecta);
	const W = lluviaAreaJuego.clientWidth || 360;
	const H = lluviaAreaJuego.clientHeight || 340;
	if (modoLluviaEstilo === "clasica") {
		const espaciado = Math.floor((W - 80) / Math.max(1, opciones.length - 1));
		opciones.forEach((val, index) => {
			const btn = document.createElement("button");
			btn.type = "button";
			btn.className = "estrella-item clasica";
			btn.textContent = `⭐ ${val}`;
			const posX = 15 + index * espaciado;
			const starObj = {
				elem: btn,
				val,
				x: Math.min(posX, W - 80),
				y: -45,
				vy: .85 + Math.random() * .25,
				cortada: false
			};
			btn.style.transform = `translate(${starObj.x}px, ${starObj.y}px)`;
			lluviaAreaJuego.appendChild(btn);
			btn.addEventListener("pointerdown", (e) => {
				e.stopPropagation();
				cortarEstrella(starObj);
			});
			lluviaEstrellasObjetos.push(starObj);
		});
	} else {
		const espaciado = Math.floor((W - 90) / Math.max(1, opciones.length - 1));
		opciones.forEach((val, index) => {
			const btn = document.createElement("button");
			btn.type = "button";
			btn.className = "estrella-item ninja";
			btn.textContent = `⭐ ${val}`;
			const posX = 20 + index * espaciado;
			const deriva = (W / 2 - posX) / W * 1.8 + (Math.random() * 1.4 - .7);
			const impulsoY = -(10.2 + Math.random() * 2.2);
			const starObj = {
				elem: btn,
				val,
				x: posX,
				y: H + 12,
				vx: deriva,
				vy: impulsoY,
				rot: 0,
				vrot: Math.random() * 2.6 - 1.3,
				cortada: false
			};
			btn.style.transform = `translate(${starObj.x}px, ${starObj.y}px)`;
			lluviaAreaJuego.appendChild(btn);
			btn.addEventListener("pointerdown", (e) => {
				e.stopPropagation();
				cortarEstrella(starObj);
			});
			lluviaEstrellasObjetos.push(starObj);
		});
	}
	iniciarLluviaLoopAnimacion();
}
function iniciarLluviaLoopAnimacion() {
	if (lluviaAnimFrameId) cancelAnimationFrame(lluviaAnimFrameId);
	let lastTs = performance.now();
	const loop = (ts) => {
		if (!lluviaActiva) return;
		const now = ts || performance.now();
		const dtScale = Math.min(2.5, Math.max(.25, (now - lastTs) / 1e3 * 60));
		lastTs = now;
		const W = lluviaAreaJuego.clientWidth || 360;
		const H = lluviaAreaJuego.clientHeight || 340;
		if (lluviaCtx && lluviaCanvas) {
			lluviaCtx.clearRect(0, 0, lluviaCanvas.width, lluviaCanvas.height);
			lluviaPuntosTrail = lluviaPuntosTrail.filter((p) => now - p.t < 200);
			if (lluviaPuntosTrail.length >= 2) {
				lluviaCtx.save();
				lluviaCtx.beginPath();
				lluviaCtx.moveTo(lluviaPuntosTrail[0].x, lluviaPuntosTrail[0].y);
				for (let i = 1; i < lluviaPuntosTrail.length; i++) lluviaCtx.lineTo(lluviaPuntosTrail[i].x, lluviaPuntosTrail[i].y);
				lluviaCtx.strokeStyle = "rgba(251, 191, 36, 0.6)";
				lluviaCtx.lineWidth = 11;
				lluviaCtx.lineCap = "round";
				lluviaCtx.lineJoin = "round";
				lluviaCtx.shadowColor = "#f59e0b";
				lluviaCtx.shadowBlur = 12;
				lluviaCtx.stroke();
				lluviaCtx.beginPath();
				lluviaCtx.moveTo(lluviaPuntosTrail[0].x, lluviaPuntosTrail[0].y);
				for (let i = 1; i < lluviaPuntosTrail.length; i++) lluviaCtx.lineTo(lluviaPuntosTrail[i].x, lluviaPuntosTrail[i].y);
				lluviaCtx.strokeStyle = "#ffffff";
				lluviaCtx.lineWidth = 3.5;
				lluviaCtx.shadowColor = "#ffffff";
				lluviaCtx.shadowBlur = 4;
				lluviaCtx.stroke();
				lluviaCtx.restore();
			}
		}
		let estrellaCorrectaEscapo = false;
		lluviaEstrellasObjetos.forEach((star) => {
			if (star.cortada) return;
			if (modoLluviaEstilo === "clasica") {
				star.y += star.vy * dtScale;
				star.elem.style.transform = `translate(${star.x}px, ${star.y}px)`;
				if (star.y >= H - 28 && star.val === lluviaCorrecta && !lluviaRondaResuelta) {
					estrellaCorrectaEscapo = true;
					star.cortada = true;
				} else if (star.y > H + 15) {
					star.cortada = true;
					star.elem.remove();
				}
			} else {
				star.vy += .13 * dtScale;
				star.x += star.vx * dtScale;
				star.y += star.vy * dtScale;
				star.rot += star.vrot * dtScale;
				if (star.x <= 10) {
					star.x = 10;
					star.vx = Math.abs(star.vx) * .75;
				} else if (star.x >= W - 75) {
					star.x = W - 75;
					star.vx = -Math.abs(star.vx) * .75;
				}
				star.elem.style.transform = `translate(${star.x}px, ${star.y}px) rotate(${star.rot}deg)`;
				if (star.y > H + 30 && star.vy > 0) {
					star.cortada = true;
					if (star.val === lluviaCorrecta && !lluviaRondaResuelta) estrellaCorrectaEscapo = true;
					star.elem.remove();
				}
			}
		});
		if (estrellaCorrectaEscapo) {
			registrarErrorArcade(lluviaTablaActual, lluviaFactorActual, "⏱️", "lluvia");
			perderVidaLluvia();
			return;
		}
		for (let i = lluviaMitadesObjetos.length - 1; i >= 0; i--) {
			const m = lluviaMitadesObjetos[i];
			m.vy += .32 * dtScale;
			m.x += m.vx * dtScale;
			m.y += m.vy * dtScale;
			m.rot += m.vrot * dtScale;
			m.elem.style.transform = `translate(${m.x}px, ${m.y}px) rotate(${m.rot}deg)`;
			if (m.y > H + 50) {
				m.elem.remove();
				lluviaMitadesObjetos.splice(i, 1);
			}
		}
		for (let i = lluviaChispasObjetos.length - 1; i >= 0; i--) {
			const c = lluviaChispasObjetos[i];
			c.x += c.vx * dtScale;
			c.y += c.vy * dtScale;
			c.vida -= c.decay * dtScale;
			c.elem.style.transform = `translate(${c.x}px, ${c.y}px)`;
			c.elem.style.opacity = Math.max(0, c.vida);
			if (c.vida <= 0) {
				c.elem.remove();
				lluviaChispasObjetos.splice(i, 1);
			}
		}
		lluviaAnimFrameId = requestAnimationFrame(loop);
	};
	lluviaAnimFrameId = requestAnimationFrame(loop);
}
function perderVidaLluvia(yaSonoError = false) {
	if (!yaSonoError) reproducirSonido("error");
	lluviaVidas--;
	lluviaCombo = 0;
	lluviaRachaNinja = 0;
	lluviaUltimoAciertoTiempo = 0;
	actualizarBadgeComboNinja();
	const t = i18n[idiomaActual];
	lblLluviaVidas.textContent = t.vidasTexto ? t.vidasTexto(Math.max(0, lluviaVidas)) : `Vidas: ${lluviaVidas}`;
	vibrar(120);
	if (lluviaOperacion && lluviaTablaActual && lluviaFactorActual) lluviaOperacion.textContent = `❌ ${lluviaTablaActual} × ${lluviaFactorActual} = ${lluviaCorrecta}`;
	if (lluviaVidas <= 0) finalizarLluviaEstrellas();
	else {
		mostrarTextoFlotante(`❌ ${lluviaTablaActual} × ${lluviaFactorActual} = ${lluviaCorrecta}`, false, "40%");
		const tId = setTimeout(() => {
			if (lluviaActiva) siguienteRondaLluvia();
		}, 900);
		lluviaTimeouts.push(tId);
	}
}
function detenerLluviaLoop() {
	lluviaActiva = false;
	if (lluviaAnimFrameId) {
		cancelAnimationFrame(lluviaAnimFrameId);
		lluviaAnimFrameId = null;
	}
	lluviaTimeouts.forEach((id) => {
		clearTimeout(id);
		clearInterval(id);
	});
	lluviaTimeouts = [];
	lluviaPuntosTrail = [];
	lluviaTouchActivo = false;
}
function finalizarLluviaEstrellas() {
	detenerLluviaLoop();
	limpiarRondaAnterior();
	lluviaOperacion.textContent = "🏁 ¡TIEMPO / FIN!";
	puntos += lluviaScore;
	actualizarEstadisticas();
	guardarPuntajes();
	reproducirSonido("victoria");
	dispararConfetiVictoria();
	btnIniciarLluvia.style.display = "block";
	btnIniciarLluvia.textContent = idiomaActual === "es" ? "⚡ ¡Jugar otra vez!" : "⚡ Play Again!";
}
var globosVidas = 3;
var globosPuntos = 0;
var globosCombo = 1;
var globosActivo = false;
var globosTablaActual = 3;
var globosFactorActual = 4;
var globosCorrecta = 12;
var globosObjetos = [];
var globosParticulas = [];
var globosAnimFrameId = null;
var globosRondaResuelta = false;
var globosTimeouts = [];
var modalGlobos = document.getElementById("modalGlobos");
var cerrarGlobos = document.getElementById("cerrarGlobos");
var btnIniciarGlobos = document.getElementById("btnIniciarGlobos");
var btnGlobos = document.getElementById("btnGlobos");
var lblGlobosVidas = document.getElementById("lblGlobosVidas");
var lblGlobosCombo = document.getElementById("lblGlobosCombo");
var lblGlobosPuntos = document.getElementById("lblGlobosPuntos");
var globosOperacion = document.getElementById("globosOperacion");
var globosAreaJuego = document.getElementById("globosAreaJuego");
var PALETA_GLOBOS = [
	{
		bg: "linear-gradient(135deg, #ef4444 0%, #b91c1c 100%)",
		borde: "#991b1b"
	},
	{
		bg: "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)",
		borde: "#1e40af"
	},
	{
		bg: "linear-gradient(135deg, #10b981 0%, #047857 100%)",
		borde: "#065f46"
	},
	{
		bg: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
		borde: "#b45309"
	},
	{
		bg: "linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)",
		borde: "#5b21b6"
	},
	{
		bg: "linear-gradient(135deg, #ec4899 0%, #be185d 100%)",
		borde: "#9d174d"
	},
	{
		bg: "linear-gradient(135deg, #06b6d4 0%, #0e7490 100%)",
		borde: "#155e75"
	}
];
function abrirRompeGlobos() {
	reproducirSonido("click");
	if (modalGlobos) modalGlobos.hidden = false;
	reiniciarGlobosUI();
}
function detenerGlobosLoop() {
	globosActivo = false;
	if (globosAnimFrameId) {
		cancelAnimationFrame(globosAnimFrameId);
		globosAnimFrameId = null;
	}
	globosTimeouts.forEach((id) => clearTimeout(id));
	globosTimeouts = [];
}
function reiniciarGlobosUI() {
	detenerGlobosLoop();
	globosVidas = 3;
	globosPuntos = 0;
	globosCombo = 1;
	globosRondaResuelta = false;
	const t = i18n[idiomaActual];
	if (lblGlobosVidas) lblGlobosVidas.textContent = t.globosVidasTexto ? t.globosVidasTexto(3) : `❤️❤️❤️ Vidas: 3`;
	if (lblGlobosCombo) lblGlobosCombo.textContent = t.globosComboTexto ? t.globosComboTexto(1) : `🔥 Combo: x1`;
	if (lblGlobosPuntos) lblGlobosPuntos.textContent = t.globosPuntosTexto ? t.globosPuntosTexto(0) : `⭐ Puntos: 0`;
	if (globosOperacion) globosOperacion.textContent = idiomaActual === "es" ? `🎈 ¡Prepárate!` : `🎈 Get Ready!`;
	if (btnIniciarGlobos) {
		btnIniciarGlobos.style.display = "block";
		btnIniciarGlobos.textContent = t.globosBtnIniciar || (idiomaActual === "es" ? "🚀 ¡Comenzar Rompe-Globos!" : "🚀 Start Balloon Pop!");
	}
	limpiarAreaGlobos();
}
function limpiarAreaGlobos() {
	if (!globosAreaJuego) return;
	const nubes = Array.from(globosAreaJuego.children).filter((c) => c.textContent && c.textContent.includes("☁️"));
	globosAreaJuego.replaceChildren(...nubes);
	globosObjetos = [];
	globosParticulas = [];
}
function iniciarRompeGlobos() {
	reproducirSonido("click");
	if (btnIniciarGlobos) btnIniciarGlobos.style.display = "none";
	globosVidas = 3;
	globosPuntos = 0;
	globosCombo = 1;
	globosActivo = true;
	const t = i18n[idiomaActual];
	if (lblGlobosVidas) lblGlobosVidas.textContent = t.globosVidasTexto ? t.globosVidasTexto(3) : `❤️❤️❤️ Vidas: 3`;
	if (lblGlobosCombo) lblGlobosCombo.textContent = t.globosComboTexto ? t.globosComboTexto(1) : `🔥 Combo: x1`;
	if (lblGlobosPuntos) lblGlobosPuntos.textContent = t.globosPuntosTexto ? t.globosPuntosTexto(0) : `⭐ Puntos: 0`;
	siguienteRondaGlobos();
}
function siguienteRondaGlobos() {
	if (!globosActivo || globosVidas <= 0) return;
	limpiarAreaGlobos();
	globosRondaResuelta = false;
	const parGlobos = seleccionarTablaYFactorAdaptativo({
		minTablaMix: 2,
		maxTablaMix: 12
	});
	globosTablaActual = parGlobos.tTabla;
	globosFactorActual = parGlobos.fFactor;
	globosCorrecta = globosTablaActual * globosFactorActual;
	if (globosOperacion) globosOperacion.textContent = `${globosTablaActual} × ${globosFactorActual} = ?`;
	const conjunto = /* @__PURE__ */ new Set([globosCorrecta]);
	while (conjunto.size < 4) {
		const delta = (Math.floor(Math.random() * 9) - 4) * globosTablaActual;
		const opc = globosCorrecta + (delta !== 0 ? delta : Math.random() < .5 ? 2 : -2);
		if (opc > 0 && opc <= 144 && opc !== globosCorrecta) conjunto.add(opc);
		else {
			const alt = Math.floor(Math.random() * 100) + 1;
			if (alt !== globosCorrecta) conjunto.add(alt);
		}
	}
	const opciones = mezclar([...conjunto]);
	const W = globosAreaJuego ? globosAreaJuego.clientWidth || 360 : 360;
	const H = globosAreaJuego ? globosAreaJuego.clientHeight || 340 : 340;
	const anchoColumna = W / opciones.length;
	opciones.forEach((val, idx) => {
		const paleta = PALETA_GLOBOS[idx % PALETA_GLOBOS.length];
		const btn = document.createElement("div");
		btn.className = "globo-item";
		btn.style.background = paleta.bg;
		btn.style.borderColor = paleta.borde;
		btn.textContent = String(val);
		const nudo = document.createElement("div");
		nudo.className = "globo-nudo";
		btn.appendChild(nudo);
		const cuerda = document.createElement("div");
		cuerda.className = "globo-cuerda";
		btn.appendChild(cuerda);
		const xBase = idx * anchoColumna + (anchoColumna - 68) / 2 + (Math.random() * 16 - 8);
		const startY = H + 10 + Math.random() * 40;
		const speedY = -(1.1 + Math.random() * .7 + Math.min(1.2, globosCombo * .08));
		const obj = {
			elem: btn,
			val,
			x: Math.max(8, Math.min(W - 76, xBase)),
			y: startY,
			vy: speedY,
			oscOffset: Math.random() * Math.PI * 2,
			reventado: false
		};
		btn.style.transform = `translate(${obj.x}px, ${obj.y}px)`;
		if (globosAreaJuego) globosAreaJuego.appendChild(btn);
		const reventarHandler = (e) => {
			e.stopPropagation();
			e.preventDefault();
			reventarGlobo(obj);
		};
		btn.addEventListener("pointerdown", reventarHandler);
		globosObjetos.push(obj);
	});
	iniciarGlobosAnimacion();
}
function iniciarGlobosAnimacion() {
	if (globosAnimFrameId) cancelAnimationFrame(globosAnimFrameId);
	let lastTs = performance.now();
	const loop = (ts) => {
		if (!globosActivo) return;
		const tsNow = ts || performance.now();
		const dtScale = Math.min(2.5, Math.max(.25, (tsNow - lastTs) / 1e3 * 60));
		lastTs = tsNow;
		const now = tsNow * .003;
		let correctaEscapo = false;
		globosObjetos.forEach((g) => {
			if (g.reventado) return;
			g.y += g.vy * dtScale;
			const xOscilado = g.x + Math.sin(now + g.oscOffset) * 6;
			g.elem.style.transform = `translate(${xOscilado}px, ${g.y}px)`;
			if (g.y < -95) {
				g.reventado = true;
				g.elem.remove();
				if (g.val === globosCorrecta && !globosRondaResuelta) correctaEscapo = true;
			}
		});
		for (let i = globosParticulas.length - 1; i >= 0; i--) {
			const p = globosParticulas[i];
			p.x += p.vx * dtScale;
			p.y += p.vy * dtScale;
			p.vy += .25 * dtScale;
			p.vida -= .035 * dtScale;
			p.elem.style.transform = `translate(${p.x}px, ${p.y}px)`;
			p.elem.style.opacity = Math.max(0, p.vida);
			if (p.vida <= 0) {
				p.elem.remove();
				globosParticulas.splice(i, 1);
			}
		}
		if (correctaEscapo && !globosRondaResuelta) {
			globosRondaResuelta = true;
			registrarErrorArcade(globosTablaActual, globosFactorActual, "⏱️", "globos");
			perderVidaGlobos(`🎈 ${globosTablaActual} × ${globosFactorActual} = ${globosCorrecta}`);
			return;
		}
		globosAnimFrameId = requestAnimationFrame(loop);
	};
	globosAnimFrameId = requestAnimationFrame(loop);
}
function reventarGlobo(obj) {
	if (!globosActivo || obj.reventado || globosRondaResuelta) return;
	if (obj.val === globosCorrecta) {
		globosRondaResuelta = true;
		obj.reventado = true;
		obj.elem.style.display = "none";
		reproducirSonido("popGlobo");
		reproducirSonido(globosCombo >= 3 && globosCombo % 3 === 0 ? "racha" : "acierto");
		vibrar([
			40,
			25,
			50
		]);
		crearParticulasGlobo(obj.x + 34, obj.y + 42, obj.elem.style.background);
		const pts = 25 * globosCombo;
		globosPuntos += pts;
		puntos += pts;
		if (lblGlobosPuntos) lblGlobosPuntos.textContent = `⭐ Puntos: ${globosPuntos}`;
		globosCombo++;
		if (lblGlobosCombo) lblGlobosCombo.textContent = `🔥 Combo: x${globosCombo}`;
		mostrarTextoFlotante(`🎈 ¡POOOP! +${pts} ⭐`, true, "35%");
		actualizarEstadisticas();
		guardarPuntajes();
		globosObjetos.forEach((g) => {
			if (g !== obj && !g.reventado) {
				g.reventado = true;
				g.elem.style.transition = "opacity 0.2s ease";
				g.elem.style.opacity = "0.2";
			}
		});
		const tId = setTimeout(() => {
			if (globosActivo && globosVidas > 0) siguienteRondaGlobos();
		}, 550);
		globosTimeouts.push(tId);
	} else {
		reproducirSonido("error");
		vibrar(90);
		obj.reventado = true;
		obj.elem.style.background = "linear-gradient(135deg, #64748b, #334155)";
		obj.elem.style.transform = `translate(${obj.x}px, ${obj.y}px) scale(0.85)`;
		obj.elem.textContent = "💨";
		setTimeout(() => obj.elem.remove(), 250);
		globosCombo = 1;
		if (lblGlobosCombo) lblGlobosCombo.textContent = `🔥 Combo: x1`;
		registrarErrorArcade(globosTablaActual, globosFactorActual, obj.val, "globos");
		perderVidaGlobos(`❌ ${globosTablaActual} × ${globosFactorActual} = ${globosCorrecta}`, true);
	}
}
function crearParticulasGlobo(x, y, colorBg) {
	if (!globosAreaJuego) return;
	for (let i = 0; i < 10; i++) {
		const p = document.createElement("div");
		p.className = "particula-globo";
		p.style.background = colorBg || "#ef4444";
		const ang = Math.random() * Math.PI * 2;
		const vel = 2.5 + Math.random() * 4.5;
		const pObj = {
			elem: p,
			x,
			y,
			vx: Math.cos(ang) * vel,
			vy: Math.sin(ang) * vel,
			vida: 1
		};
		p.style.transform = `translate(${x}px, ${y}px)`;
		globosAreaJuego.appendChild(p);
		globosParticulas.push(pObj);
	}
}
function perderVidaGlobos(motivo = "", yaSonoError = false) {
	if (!yaSonoError) reproducirSonido("error");
	globosVidas--;
	vibrar(120);
	const t = i18n[idiomaActual];
	if (lblGlobosVidas) lblGlobosVidas.textContent = t.globosVidasTexto ? t.globosVidasTexto(Math.max(0, globosVidas)) : `Vidas: ${globosVidas}`;
	if (globosOperacion && globosTablaActual && globosFactorActual) globosOperacion.textContent = `❌ ${globosTablaActual} × ${globosFactorActual} = ${globosCorrecta}`;
	if (globosVidas <= 0) finalizarRompeGlobos();
	else {
		mostrarTextoFlotante(motivo || `❌ ${globosTablaActual} × ${globosFactorActual} = ${globosCorrecta}`, false, "40%");
		const tId = setTimeout(() => {
			if (globosActivo) siguienteRondaGlobos();
		}, 850);
		globosTimeouts.push(tId);
	}
}
function finalizarRompeGlobos() {
	detenerGlobosLoop();
	limpiarAreaGlobos();
	const t = i18n[idiomaActual];
	if (globosOperacion) globosOperacion.textContent = t.globosFinPartida || (idiomaActual === "es" ? "🏁 ¡FIN DE PARTIDA!" : "🏁 GAME OVER!");
	reproducirSonido("victoria");
	dispararConfetiVictoria();
	mostrarTextoFlotante(idiomaActual === "es" ? `🏆 ¡Obtuviste ${globosPuntos} Puntos! ⭐` : `🏆 You got ${globosPuntos} Points! ⭐`, true, "35%");
	if (btnIniciarGlobos) {
		btnIniciarGlobos.style.display = "block";
		btnIniciarGlobos.textContent = t.globosBtnReintentar || (idiomaActual === "es" ? "🔄 ¡Jugar de Nuevo!" : "🔄 Play Again!");
	}
}
var toposVidas = 3;
var toposPuntos = 0;
var toposRacha = 0;
var toposActivo = false;
var toposTablaActual = 4;
var toposFactorActual = 5;
var toposCorrecta = 20;
var toposTimerEsconder = null;
var toposTimeouts = [];
var toposRondaResuelta = false;
var toposCasillas = [];
var modalTopos = document.getElementById("modalTopos");
var cerrarTopos = document.getElementById("cerrarTopos");
var btnIniciarTopos = document.getElementById("btnIniciarTopos");
var btnTopos = document.getElementById("btnTopos");
var lblToposVidas = document.getElementById("lblToposVidas");
var lblToposRacha = document.getElementById("lblToposRacha");
var lblToposPuntos = document.getElementById("lblToposPuntos");
var toposOperacion = document.getElementById("toposOperacion");
var toposGridContainer = document.getElementById("toposGridContainer");
document.getElementById("toposAreaJuego");
function abrirMartillazoTopos() {
	reproducirSonido("click");
	if (modalTopos) modalTopos.hidden = false;
	inicializarGridTopos();
	reiniciarToposUI();
}
function inicializarGridTopos() {
	if (!toposGridContainer) return;
	toposGridContainer.replaceChildren();
	toposCasillas = [];
	for (let i = 0; i < 6; i++) {
		const wrap = document.createElement("div");
		wrap.className = "topo-hoyo-wrap";
		const cueva = document.createElement("div");
		cueva.className = "topo-cueva-base";
		wrap.appendChild(cueva);
		const hierba = document.createElement("div");
		hierba.className = "topo-hierba-frente";
		hierba.innerHTML = `<span style="font-size:10px;">🌱</span><span style="font-size:10px;">🌿</span><span style="font-size:10px;">🌱</span>`;
		wrap.appendChild(hierba);
		const topo = document.createElement("div");
		topo.className = "topo-criatura";
		topo.innerHTML = `
      <div class="topo-cartel-numero" id="cartelTopo_${i}">?</div>
      <div class="topo-cara">
        <div class="topo-ojos">
          <div class="topo-ojo" id="ojoL_${i}"></div>
          <div class="topo-ojo" id="ojoR_${i}"></div>
        </div>
        <div class="topo-hocico"></div>
      </div>
    `;
		wrap.appendChild(topo);
		toposGridContainer.appendChild(wrap);
		const casillaObj = {
			wrap,
			topoElem: topo,
			cartel: topo.querySelector(".topo-cartel-numero"),
			valor: 0,
			arriba: false
		};
		wrap.addEventListener("pointerdown", (e) => {
			e.preventDefault();
			e.stopPropagation();
			martillarCasilla(casillaObj, e.clientX, e.clientY);
		});
		toposCasillas.push(casillaObj);
	}
}
function detenerToposLoop() {
	toposActivo = false;
	if (toposTimerEsconder) {
		clearTimeout(toposTimerEsconder);
		toposTimerEsconder = null;
	}
	toposTimeouts.forEach((id) => clearTimeout(id));
	toposTimeouts = [];
}
function reiniciarToposUI() {
	detenerToposLoop();
	toposVidas = 3;
	toposPuntos = 0;
	toposRacha = 0;
	toposRondaResuelta = false;
	const t = i18n[idiomaActual];
	if (lblToposVidas) lblToposVidas.textContent = t.toposVidasTexto ? t.toposVidasTexto(3) : `❤️❤️❤️ Vidas: 3`;
	if (lblToposRacha) lblToposRacha.textContent = t.toposRachaTexto ? t.toposRachaTexto(0) : `🔨 Racha: 0`;
	if (lblToposPuntos) lblToposPuntos.textContent = t.toposPuntosTexto ? t.toposPuntosTexto(0) : `⭐ Puntos: 0`;
	if (toposOperacion) toposOperacion.textContent = idiomaActual === "es" ? `🔨 ¡Prepárate!` : `🔨 Get Ready!`;
	if (btnIniciarTopos) {
		btnIniciarTopos.style.display = "block";
		btnIniciarTopos.textContent = t.toposBtnIniciar || (idiomaActual === "es" ? "🔨 ¡Comenzar Martillazos!" : "🔨 Start Whacking!");
	}
	bajarTodosLosTopos();
}
function bajarTodosLosTopos() {
	toposCasillas.forEach((c) => {
		c.arriba = false;
		c.topoElem.classList.remove("arriba", "golpeado");
	});
}
function iniciarMartillazoTopos() {
	reproducirSonido("click");
	if (btnIniciarTopos) btnIniciarTopos.style.display = "none";
	toposVidas = 3;
	toposPuntos = 0;
	toposRacha = 0;
	toposActivo = true;
	const t = i18n[idiomaActual];
	if (lblToposVidas) lblToposVidas.textContent = t.toposVidasTexto ? t.toposVidasTexto(3) : `❤️❤️❤️ Vidas: 3`;
	if (lblToposRacha) lblToposRacha.textContent = t.toposRachaTexto ? t.toposRachaTexto(0) : `🔨 Racha: 0`;
	if (lblToposPuntos) lblToposPuntos.textContent = t.toposPuntosTexto ? t.toposPuntosTexto(0) : `⭐ Puntos: 0`;
	siguienteRondaTopos();
}
function siguienteRondaTopos() {
	if (!toposActivo || toposVidas <= 0) return;
	bajarTodosLosTopos();
	toposRondaResuelta = false;
	const parTopos = seleccionarTablaYFactorAdaptativo({
		minTablaMix: 2,
		maxTablaMix: 12
	});
	toposTablaActual = parTopos.tTabla;
	toposFactorActual = parTopos.fFactor;
	toposCorrecta = toposTablaActual * toposFactorActual;
	if (toposOperacion) toposOperacion.textContent = `${toposTablaActual} × ${toposFactorActual} = ?`;
	const indicesHoyos = mezclar([
		0,
		1,
		2,
		3,
		4,
		5
	]);
	const cantTopos = Math.random() < .5 ? 3 : 4;
	const hoyosSeleccionados = indicesHoyos.slice(0, cantTopos);
	const hoyoCorrectoIdx = hoyosSeleccionados[0];
	const conjuntoOpciones = /* @__PURE__ */ new Set([toposCorrecta]);
	while (conjuntoOpciones.size < cantTopos) {
		const delta = (Math.floor(Math.random() * 7) - 3) * toposTablaActual;
		const opc = toposCorrecta + (delta !== 0 ? delta : Math.random() < .5 ? 4 : -4);
		if (opc > 0 && opc <= 144 && opc !== toposCorrecta) conjuntoOpciones.add(opc);
		else conjuntoOpciones.add(Math.floor(Math.random() * 99) + 1);
	}
	const distractores = mezclar([...conjuntoOpciones].filter((v) => v !== toposCorrecta));
	hoyosSeleccionados.forEach((hoyoIdx, i) => {
		const c = toposCasillas[hoyoIdx];
		const val = hoyoIdx === hoyoCorrectoIdx ? toposCorrecta : distractores.pop();
		c.valor = val;
		c.cartel.textContent = String(val);
		c.arriba = true;
		c.topoElem.classList.remove("golpeado");
		setTimeout(() => {
			if (toposActivo && !toposRondaResuelta) c.topoElem.classList.add("arriba");
		}, 60 + i * 40);
	});
	reproducirSonido("click");
	const tiempoAsomado = Math.max(1800, 3600 - toposRacha * 140);
	if (toposTimerEsconder) clearTimeout(toposTimerEsconder);
	toposTimerEsconder = setTimeout(() => {
		if (toposActivo && !toposRondaResuelta) {
			toposRondaResuelta = true;
			bajarTodosLosTopos();
			registrarErrorArcade(toposTablaActual, toposFactorActual, "⏱️", "topos");
			perderVidaTopos(`🕳️ ${toposTablaActual} × ${toposFactorActual} = ${toposCorrecta}`);
		}
	}, tiempoAsomado);
}
function martillarCasilla(casillaObj, clickX, clickY) {
	if (!toposActivo || toposRondaResuelta) return;
	mostrarMartilloGolpe(casillaObj.wrap, clickX, clickY);
	if (!casillaObj.arriba) {
		reproducirSonido("martillazo");
		return;
	}
	if (casillaObj.valor === toposCorrecta) {
		toposRondaResuelta = true;
		if (toposTimerEsconder) clearTimeout(toposTimerEsconder);
		reproducirSonido("martillazo");
		toposRacha++;
		reproducirSonido(toposRacha % 3 === 0 ? "racha" : "acierto");
		vibrar([
			50,
			30,
			70
		]);
		casillaObj.topoElem.classList.add("golpeado");
		casillaObj.cartel.textContent = "⭐";
		const pts = 25 + toposRacha * 5;
		toposPuntos += pts;
		puntos += pts;
		if (lblToposPuntos) lblToposPuntos.textContent = `⭐ Puntos: ${toposPuntos}`;
		if (lblToposRacha) lblToposRacha.textContent = `🔨 Racha: ${toposRacha}`;
		mostrarTextoFlotante(`🔨 ¡MARTILLAZO! +${pts} ⭐`, true, "35%");
		actualizarEstadisticas();
		guardarPuntajes();
		const tId = setTimeout(() => {
			if (toposActivo && toposVidas > 0) siguienteRondaTopos();
		}, 650);
		toposTimeouts.push(tId);
	} else {
		reproducirSonido("martillazo");
		setTimeout(() => reproducirSonido("error"), 60);
		vibrar(90);
		casillaObj.cartel.textContent = "😜";
		toposRacha = 0;
		if (lblToposRacha) lblToposRacha.textContent = `🔨 Racha: 0`;
		registrarErrorArcade(toposTablaActual, toposFactorActual, casillaObj.valor, "topos");
		perderVidaTopos(`❌ ${toposTablaActual} × ${toposFactorActual} = ${toposCorrecta}`, true);
	}
}
function mostrarMartilloGolpe(container, clientX, clientY) {
	const m = document.createElement("div");
	m.className = "martillo-animado";
	m.textContent = "🔨";
	const rect = container.getBoundingClientRect();
	const relX = clientX ? clientX - rect.left : rect.width / 2;
	const relY = clientY ? clientY - rect.top : rect.height / 2;
	m.style.left = `${relX - 15}px`;
	m.style.top = `${relY - 30}px`;
	container.appendChild(m);
	setTimeout(() => m.remove(), 320);
}
function perderVidaTopos(motivo = "", yaSonoError = false) {
	if (!yaSonoError) reproducirSonido("error");
	toposVidas--;
	vibrar(120);
	const t = i18n[idiomaActual];
	if (lblToposVidas) lblToposVidas.textContent = t.toposVidasTexto ? t.toposVidasTexto(Math.max(0, toposVidas)) : `Vidas: ${toposVidas}`;
	if (toposOperacion && toposTablaActual && toposFactorActual) toposOperacion.textContent = `❌ ${toposTablaActual} × ${toposFactorActual} = ${toposCorrecta}`;
	if (toposVidas <= 0) finalizarMartillazoTopos();
	else {
		mostrarTextoFlotante(motivo || `❌ ${toposTablaActual} × ${toposFactorActual} = ${toposCorrecta}`, false, "40%");
		const tId = setTimeout(() => {
			if (toposActivo) siguienteRondaTopos();
		}, 850);
		toposTimeouts.push(tId);
	}
}
function finalizarMartillazoTopos() {
	detenerToposLoop();
	bajarTodosLosTopos();
	const t = i18n[idiomaActual];
	if (toposOperacion) toposOperacion.textContent = t.toposFinPartida || (idiomaActual === "es" ? "🏁 ¡FIN DE PARTIDA!" : "🏁 GAME OVER!");
	reproducirSonido("victoria");
	dispararConfetiVictoria();
	mostrarTextoFlotante(idiomaActual === "es" ? `🏆 ¡Lograste ${toposPuntos} Puntos! ⭐` : `🏆 You got ${toposPuntos} Points! ⭐`, true, "35%");
	if (btnIniciarTopos) {
		btnIniciarTopos.style.display = "block";
		btnIniciarTopos.textContent = t.toposBtnReintentar || (idiomaActual === "es" ? "🔄 ¡Jugar de Nuevo!" : "🔄 Play Again!");
	}
}
if (btnGlobos) btnGlobos.addEventListener("click", abrirRompeGlobos);
if (cerrarGlobos) cerrarGlobos.addEventListener("click", () => {
	if (modalGlobos) modalGlobos.hidden = true;
	detenerGlobosLoop();
});
if (btnIniciarGlobos) btnIniciarGlobos.addEventListener("click", iniciarRompeGlobos);
if (btnTopos) btnTopos.addEventListener("click", abrirMartillazoTopos);
if (cerrarTopos) cerrarTopos.addEventListener("click", () => {
	if (modalTopos) modalTopos.hidden = true;
	detenerToposLoop();
});
if (btnIniciarTopos) btnIniciarTopos.addEventListener("click", iniciarMartillazoTopos);
var nitroVidas = 3;
var nitroPuntos = 0;
var nitroVelocidad = 120;
var nitroRacha = 0;
var nitroCarrilActual = 1;
var nitroActivo = false;
var nitroTablaActual = 3;
var nitroFactorActual = 4;
var nitroCorrecta = 12;
var nitroRondaResuelta = false;
var nitroTimeouts = [];
var nitroAnimFrameId = null;
var nitroOpciones = [];
var carreraModoActual = "nitro";
var enduroDia = 1;
var enduroAutosRestantes = 10;
var enduroAutosTotal = 0;
var enduroTiempoSegundos = 60;
var enduroRelojInterval = null;
var enduroFrenado = false;
var enduroVelocidad = 120;
var modalNitro = document.getElementById("modalNitro");
var cerrarNitro = document.getElementById("cerrarNitro");
var btnIniciarNitro = document.getElementById("btnIniciarNitro");
var btnNitro = document.getElementById("btnNitro");
var lblNitroVidas = document.getElementById("lblNitroVidas");
var lblNitroVelocidad = document.getElementById("lblNitroVelocidad");
var lblNitroPuntos = document.getElementById("lblNitroPuntos");
var nitroOperacion = document.getElementById("nitroOperacion");
var nitroAreaJuego = document.getElementById("nitroAreaJuego");
var nitroCarrilesWrap = document.getElementById("nitroCarrilesWrap");
var nitroAutoPlayer = document.getElementById("nitroAutoPlayer");
var btnNitroCarril0 = document.getElementById("btnNitroCarril0");
var btnNitroCarril1 = document.getElementById("btnNitroCarril1");
var btnNitroCarril2 = document.getElementById("btnNitroCarril2");
var tabModoNitro = document.getElementById("tabModoNitro");
var tabModoEnduro = document.getElementById("tabModoEnduro");
var nitroBarraEstado = document.getElementById("nitroBarraEstado");
var enduroBarraEstado = document.getElementById("enduroBarraEstado");
var lblEnduroDia = document.getElementById("lblEnduroDia");
var lblEnduroRestan = document.getElementById("lblEnduroRestan");
var lblEnduroTiempo = document.getElementById("lblEnduroTiempo");
var lblEnduroKm = document.getElementById("lblEnduroKm");
var enduroHorizonte = document.getElementById("enduroHorizonte");
var lblEnduroClimaTexto = document.getElementById("lblEnduroClimaTexto");
var enduroCapaNiebla = document.getElementById("enduroCapaNiebla");
var enduroHazLuces = document.getElementById("enduroHazLuces");
var lblAutoBadge = document.getElementById("lblAutoBadge");
var nitroArrastrando = false;
var nitroUltimoPointerX = null;
function abrirCarreraNitro() {
	reproducirSonido("click");
	if (modalNitro) modalNitro.hidden = false;
	cambiarModoCarrera(carreraModoActual || "nitro");
}
function cambiarModoCarrera(modo) {
	if (carreraModoActual !== modo) reproducirSonido("click");
	detenerNitroLoop();
	carreraModoActual = modo;
	if (tabModoNitro) {
		if (modo === "nitro") {
			tabModoNitro.classList.add("activo");
			tabModoNitro.style.background = "#ea580c";
			tabModoNitro.style.color = "#fff";
		} else {
			tabModoNitro.classList.remove("activo");
			tabModoNitro.style.background = "transparent";
			tabModoNitro.style.color = "#7c2d12";
		}
	}
	if (tabModoEnduro) {
		if (modo === "enduro") {
			tabModoEnduro.classList.add("activo");
			tabModoEnduro.style.background = "#ea580c";
			tabModoEnduro.style.color = "#fff";
		} else {
			tabModoEnduro.classList.remove("activo");
			tabModoEnduro.style.background = "transparent";
			tabModoEnduro.style.color = "#7c2d12";
		}
	}
	const t = i18n[idiomaActual];
	const txtNitroConsejo = document.getElementById("txtNitroConsejo");
	if (modo === "enduro") {
		if (nitroBarraEstado) nitroBarraEstado.style.display = "none";
		if (enduroBarraEstado) enduroBarraEstado.style.display = "flex";
		if (enduroHorizonte) enduroHorizonte.classList.add("visible");
		if (lblAutoBadge) {
			lblAutoBadge.textContent = "ATARI";
			lblAutoBadge.style.background = "#0284c7";
		}
		if (txtNitroConsejo) txtNitroConsejo.textContent = t.enduroConsejo || "¡Adelanta los autos correctos antes de que caiga la noche!";
		if (btnIniciarNitro) {
			btnIniciarNitro.style.display = "block";
			btnIniciarNitro.textContent = t.enduroBtnIniciar || (idiomaActual === "es" ? "🕹️ ¡Arrancar Enduro Atari!" : "🕹️ Start Enduro Atari!");
		}
		enduroDia = 1;
		enduroAutosRestantes = 10;
		enduroAutosTotal = 0;
		enduroTiempoSegundos = 60;
		enduroVelocidad = 120;
		aplicarClimaEnduro(enduroDia);
		actualizarHUDEnduro();
	} else {
		if (nitroBarraEstado) nitroBarraEstado.style.display = "flex";
		if (enduroBarraEstado) enduroBarraEstado.style.display = "none";
		if (enduroHorizonte) {
			enduroHorizonte.classList.remove("visible");
			enduroHorizonte.className = "enduro-horizonte dia";
		}
		if (enduroCapaNiebla) enduroCapaNiebla.classList.remove("visible");
		if (enduroHazLuces) enduroHazLuces.classList.remove("visible");
		if (nitroAreaJuego) nitroAreaJuego.className = "nitro-pista";
		if (lblAutoBadge) {
			lblAutoBadge.textContent = "NITRO";
			lblAutoBadge.style.background = "#991b1b";
		}
		if (txtNitroConsejo) txtNitroConsejo.textContent = t.nitroConsejo || "¡Desliza tu dedo o haz clic en la pista para conducir a toda velocidad!";
		if (btnIniciarNitro) {
			btnIniciarNitro.style.display = "block";
			btnIniciarNitro.textContent = t.nitroBtnIniciar || (idiomaActual === "es" ? "🏁 ¡Arrancar Carrera de Nitro!" : "🏁 Start Nitro Race!");
		}
		reiniciarNitroUI();
	}
	ajustarAutoACarril(1);
	limpiarMetasNitro();
	if (nitroOperacion) nitroOperacion.textContent = modo === "enduro" ? idiomaActual === "es" ? "🕹️ ENDURO 1983" : "🕹️ ENDURO 1983" : idiomaActual === "es" ? "🏎️ ¡Enciende motores!" : "🏎️ Start your engines!";
}
function aplicarClimaEnduro(dia) {
	if (!nitroAreaJuego) return;
	const ciclo = (dia - 1) % 4 + 1;
	let climaNombre = "dia";
	let climaLabel = idiomaActual === "es" ? "☀️ DÍA SOLEADO" : "☀️ SUNNY DAY";
	if (ciclo === 1) {
		climaNombre = "dia";
		climaLabel = idiomaActual === "es" ? "☀️ DÍA SOLEADO" : "☀️ SUNNY DAY";
	} else if (ciclo === 2) {
		climaNombre = "atardecer";
		climaLabel = idiomaActual === "es" ? "🌅 ATARDECER RETRO" : "🌅 RETRO SUNSET";
	} else if (ciclo === 3) {
		climaNombre = "noche";
		climaLabel = idiomaActual === "es" ? "🌙 NOCHE TOTAL" : "🌙 PITCH NIGHT";
	} else if (ciclo === 4) {
		climaNombre = "niebla";
		climaLabel = idiomaActual === "es" ? "🌫️ NIEBLA & HIELO" : "🌫️ FOG & ICE";
	}
	if (enduroHorizonte) enduroHorizonte.className = `enduro-horizonte visible ${climaNombre}`;
	if (lblEnduroClimaTexto) lblEnduroClimaTexto.textContent = climaLabel;
	if (enduroHazLuces) {
		if (climaNombre === "noche") enduroHazLuces.classList.add("visible");
		else enduroHazLuces.classList.remove("visible");
	}
	if (enduroCapaNiebla) {
		if (climaNombre === "niebla") enduroCapaNiebla.classList.add("visible");
		else enduroCapaNiebla.classList.remove("visible");
	}
	nitroAreaJuego.className = `nitro-pista enduro-pista-${climaNombre}`;
}
function actualizarHUDEnduro() {
	const t = i18n[idiomaActual];
	const icono = [
		"☀️",
		"🌅",
		"🌙",
		"🌫️"
	][(enduroDia - 1) % 4] || "☀️";
	if (lblEnduroDia) lblEnduroDia.textContent = t.enduroDiaTexto ? t.enduroDiaTexto(enduroDia, icono) : `📅 Día ${enduroDia} ${icono}`;
	if (lblEnduroRestan) lblEnduroRestan.textContent = t.enduroRestanTexto ? t.enduroRestanTexto(Math.max(0, enduroAutosRestantes)) : `🎯 Restan: ${enduroAutosRestantes} 🚗`;
	if (lblEnduroTiempo) {
		lblEnduroTiempo.textContent = t.enduroTiempoTexto ? t.enduroTiempoTexto(Math.max(0, enduroTiempoSegundos)) : `⏳ ${enduroTiempoSegundos}s`;
		lblEnduroTiempo.style.color = enduroTiempoSegundos <= 10 ? "#ef4444" : "#4ade80";
	}
	if (lblEnduroKm) lblEnduroKm.textContent = `⚡ ${enduroVelocidad} km/h`;
}
function detenerNitroLoop() {
	nitroActivo = false;
	nitroArrastrando = false;
	nitroUltimoPointerX = null;
	if (enduroRelojInterval) {
		clearInterval(enduroRelojInterval);
		enduroRelojInterval = null;
	}
	if (nitroAutoPlayer) {
		nitroAutoPlayer.classList.remove("arrastrando");
		nitroAutoPlayer.style.transform = "rotate(0deg)";
	}
	if (nitroAnimFrameId) {
		cancelAnimationFrame(nitroAnimFrameId);
		nitroAnimFrameId = null;
	}
	nitroTimeouts.forEach((id) => clearTimeout(id));
	nitroTimeouts = [];
}
function reiniciarNitroUI() {
	detenerNitroLoop();
	nitroVidas = 3;
	nitroPuntos = 0;
	nitroVelocidad = 120;
	nitroRacha = 0;
	nitroRondaResuelta = false;
	ajustarAutoACarril(1);
	const t = i18n[idiomaActual];
	if (lblNitroVidas) lblNitroVidas.textContent = t.nitroVidasTexto ? t.nitroVidasTexto(3) : `❤️❤️❤️ Vidas: 3`;
	if (lblNitroVelocidad) lblNitroVelocidad.textContent = t.nitroVelocidadTexto ? t.nitroVelocidadTexto(120) : `⚡ 120 km/h`;
	if (lblNitroPuntos) lblNitroPuntos.textContent = t.nitroPuntosTexto ? t.nitroPuntosTexto(0) : `⭐ Puntos: 0`;
	if (nitroOperacion) nitroOperacion.textContent = idiomaActual === "es" ? "🏎️ ¡Enciende motores!" : "🏎️ Start your engines!";
	const txtNitroConsejo = document.getElementById("txtNitroConsejo");
	if (txtNitroConsejo && t.nitroConsejo) txtNitroConsejo.textContent = t.nitroConsejo;
	if (btnIniciarNitro) {
		btnIniciarNitro.style.display = "block";
		btnIniciarNitro.textContent = t.nitroBtnIniciar || (idiomaActual === "es" ? "🏁 ¡Arrancar Carrera de Nitro!" : "🏁 Start Nitro Race!");
	}
	limpiarMetasNitro();
}
function limpiarMetasNitro() {
	if (!nitroCarrilesWrap) return;
	for (let i = 0; i < 3; i++) {
		const carrilElem = document.getElementById(`carrilNitro_${i}`);
		if (carrilElem) carrilElem.replaceChildren();
	}
	nitroOpciones = [];
}
function ajustarAutoACarril(carrilIdx) {
	nitroCarrilActual = Math.max(0, Math.min(2, carrilIdx));
	if (!nitroAutoPlayer) return;
	const posiciones = [
		"calc(16.6% - 31px)",
		"calc(50% - 31px)",
		"calc(83.3% - 31px)"
	];
	nitroAutoPlayer.style.left = posiciones[nitroCarrilActual];
	nitroAutoPlayer.style.transform = "rotate(0deg)";
	if (enduroHazLuces) {
		const posLuces = [
			"calc(16.6% - 45px)",
			"calc(50% - 45px)",
			"calc(83.3% - 45px)"
		];
		enduroHazLuces.style.left = posLuces[nitroCarrilActual];
	}
}
function moverAutoNitro(carrilIdx) {
	const anterior = nitroCarrilActual;
	ajustarAutoACarril(carrilIdx);
	if (nitroAutoPlayer && carrilIdx !== anterior) {
		const rot = carrilIdx > anterior ? 14 : -14;
		nitroAutoPlayer.style.transform = `rotate(${rot}deg)`;
		setTimeout(() => {
			if (nitroAutoPlayer && !nitroArrastrando) nitroAutoPlayer.style.transform = "rotate(0deg)";
		}, 160);
	}
	reproducirSonido("click");
}
function actualizarAutoDesdePointer(clientX, esArrastre = false) {
	if (!nitroAreaJuego || !nitroAutoPlayer) return;
	const rect = nitroAreaJuego.getBoundingClientRect();
	const relX = clientX - rect.left;
	const W = rect.width || 360;
	const carWidth = 62;
	const minX = 6;
	const maxX = W - carWidth - 6;
	const clampedX = Math.max(minX, Math.min(maxX, relX - carWidth / 2));
	const carCenter = clampedX + carWidth / 2;
	let nuevoCarril = 1;
	if (carCenter < W * .38) nuevoCarril = 0;
	else if (carCenter > W * .62) nuevoCarril = 2;
	else nuevoCarril = 1;
	let rot = 0;
	if (esArrastre && nitroUltimoPointerX !== null) {
		const dx = clientX - nitroUltimoPointerX;
		rot = Math.max(-16, Math.min(16, dx * 3.2));
	} else if (nuevoCarril !== nitroCarrilActual) rot = nuevoCarril > nitroCarrilActual ? 14 : -14;
	nitroUltimoPointerX = clientX;
	if (nuevoCarril !== nitroCarrilActual) {
		nitroCarrilActual = nuevoCarril;
		reproducirSonido("click");
		vibrar(20);
	}
	nitroAutoPlayer.style.left = `${clampedX}px`;
	nitroAutoPlayer.style.transform = `rotate(${rot}deg)`;
	if (enduroHazLuces) enduroHazLuces.style.left = `${clampedX - 14}px`;
	if (!esArrastre) setTimeout(() => {
		if (nitroAutoPlayer && !nitroArrastrando) nitroAutoPlayer.style.transform = "rotate(0deg)";
	}, 160);
}
function iniciarCarreraNitro() {
	if (carreraModoActual === "enduro") {
		iniciarEnduroAtari();
		return;
	}
	reproducirSonido("nitro");
	if (btnIniciarNitro) btnIniciarNitro.style.display = "none";
	nitroVidas = 3;
	nitroPuntos = 0;
	nitroVelocidad = 120;
	nitroRacha = 0;
	nitroActivo = true;
	nitroArrastrando = false;
	const t = i18n[idiomaActual];
	if (lblNitroVidas) lblNitroVidas.textContent = t.nitroVidasTexto ? t.nitroVidasTexto(3) : `❤️❤️❤️ Vidas: 3`;
	if (lblNitroVelocidad) lblNitroVelocidad.textContent = t.nitroVelocidadTexto ? t.nitroVelocidadTexto(120) : `⚡ 120 km/h`;
	if (lblNitroPuntos) lblNitroPuntos.textContent = t.nitroPuntosTexto ? t.nitroPuntosTexto(0) : `⭐ Puntos: 0`;
	siguienteRondaNitro();
}
function iniciarEnduroAtari() {
	reproducirSonido("nitro");
	if (btnIniciarNitro) btnIniciarNitro.style.display = "none";
	enduroDia = 1;
	enduroAutosRestantes = 10;
	enduroAutosTotal = 0;
	enduroTiempoSegundos = 60;
	enduroVelocidad = 120;
	nitroVelocidad = 120;
	nitroPuntos = 0;
	nitroActivo = true;
	nitroArrastrando = false;
	enduroFrenado = false;
	aplicarClimaEnduro(enduroDia);
	actualizarHUDEnduro();
	if (enduroRelojInterval) clearInterval(enduroRelojInterval);
	enduroRelojInterval = setInterval(() => {
		if (!nitroActivo || carreraModoActual !== "enduro") return;
		enduroTiempoSegundos--;
		actualizarHUDEnduro();
		if (enduroTiempoSegundos <= 0) finalizarEnduroAtari(false);
	}, 1e3);
	siguienteRondaNitro();
}
function siguienteRondaNitro() {
	if (!nitroActivo) return;
	if (carreraModoActual === "nitro" && nitroVidas <= 0) return;
	if (carreraModoActual === "enduro" && enduroTiempoSegundos <= 0) return;
	limpiarMetasNitro();
	nitroRondaResuelta = false;
	const parNitro = seleccionarTablaYFactorAdaptativo({
		minTablaMix: 2,
		maxTablaMix: 12
	});
	nitroTablaActual = parNitro.tTabla;
	nitroFactorActual = parNitro.fFactor;
	nitroCorrecta = nitroTablaActual * nitroFactorActual;
	if (nitroOperacion) nitroOperacion.textContent = `${nitroTablaActual} × ${nitroFactorActual} = ?`;
	const conjuntoValores = /* @__PURE__ */ new Set([nitroCorrecta]);
	while (conjuntoValores.size < 3) {
		const delta = (Math.floor(Math.random() * 5) - 2) * nitroTablaActual;
		const opc = nitroCorrecta + (delta !== 0 ? delta : Math.random() < .5 ? 3 : -3);
		if (opc > 0 && opc <= 144 && opc !== nitroCorrecta) conjuntoValores.add(opc);
		else conjuntoValores.add(Math.floor(Math.random() * 90) + 1);
	}
	const carrilesBarajados = mezclar([
		0,
		1,
		2
	]);
	const valoresDistractores = mezclar([...conjuntoValores].filter((v) => v !== nitroCorrecta));
	const carrilGanador = carrilesBarajados[0];
	const estilosBarajados = mezclar([
		{
			bg: "linear-gradient(180deg, #facc15 0%, #ca8a04 100%)",
			border: "#fef08a",
			icono: "🏎️"
		},
		{
			bg: "linear-gradient(180deg, #38bdf8 0%, #0284c7 100%)",
			border: "#bae6fd",
			icono: "🚙"
		},
		{
			bg: "linear-gradient(180deg, #34d399 0%, #059669 100%)",
			border: "#a7f3d0",
			icono: "🚗"
		},
		{
			bg: "linear-gradient(180deg, #c084fc 0%, #7e22ce 100%)",
			border: "#f3e8ff",
			icono: "🏎️"
		}
	]);
	const desfasesY = mezclar([
		-70,
		-160,
		-250
	]);
	for (let c = 0; c < 3; c++) {
		const val = c === carrilGanador ? nitroCorrecta : valoresDistractores.pop();
		const estilo = estilosBarajados[c];
		const startY = desfasesY[c] - Math.floor(Math.random() * 25);
		const factorVy = .94 + Math.random() * .12;
		const metaDiv = document.createElement("div");
		metaDiv.className = "nitro-meta-item";
		metaDiv.style.background = estilo.bg;
		metaDiv.style.borderColor = estilo.border;
		metaDiv.style.top = `${startY}px`;
		if (carreraModoActual === "enduro" && (enduroDia - 1) % 4 === 2) metaDiv.style.boxShadow = "0 0 10px rgba(239, 68, 68, 0.9), inset 0 -4px 0 #ef4444";
		metaDiv.innerHTML = `
      <span class="nitro-auto-rival-icono">${estilo.icono}</span>
      <span class="nitro-auto-rival-numero">${val}</span>
    `;
		const carrilElem = document.getElementById(`carrilNitro_${c}`);
		if (carrilElem) carrilElem.appendChild(metaDiv);
		const objMeta = {
			elem: metaDiv,
			carril: c,
			val,
			y: startY,
			factorVy,
			recogida: false
		};
		metaDiv.addEventListener("pointerdown", (e) => {
			e.stopPropagation();
			e.preventDefault();
			moverAutoNitro(c);
		});
		nitroOpciones.push(objMeta);
	}
	iniciarNitroAnimacion();
}
function iniciarNitroAnimacion() {
	if (nitroAnimFrameId) cancelAnimationFrame(nitroAnimFrameId);
	let lastTs = performance.now();
	const loop = (ts) => {
		if (!nitroActivo) return;
		const tsNow = ts || performance.now();
		const dtScale = Math.min(2.5, Math.max(.25, (tsNow - lastTs) / 1e3 * 60));
		lastTs = tsNow;
		const H = nitroCarrilesWrap ? nitroCarrilesWrap.clientHeight || 330 : 330;
		const velocidadBase = carreraModoActual === "enduro" ? enduroFrenado ? .4 : 2.4 + (enduroVelocidad - 120) * .022 : 2.4 + (nitroVelocidad - 120) * .022;
		let impactoDetectado = false;
		let pasadaCompleta = false;
		const W = nitroAreaJuego ? nitroAreaJuego.clientWidth || 360 : 360;
		const autoCenterX = (nitroCarrilActual + .5) * (W / 3);
		nitroOpciones.forEach((obj) => {
			if (obj.recogida) return;
			obj.y += velocidadBase * (obj.factorVy || 1) * dtScale;
			obj.elem.style.top = `${obj.y}px`;
			const zonaAutoY = H - 95;
			const targetCenterX = (obj.carril + .5) * (W / 3);
			const cercaHorizontal = Math.abs(autoCenterX - targetCenterX) < W / 5.2;
			if (obj.y >= zonaAutoY && obj.y <= zonaAutoY + 48 && (obj.carril === nitroCarrilActual || cercaHorizontal) && !nitroRondaResuelta) {
				impactoDetectado = true;
				resolverImpactoNitro(obj);
			} else if (obj.y > H + 12) {
				obj.recogida = true;
				if (obj.elem) obj.elem.remove();
				if (obj.val === nitroCorrecta && !nitroRondaResuelta) pasadaCompleta = true;
			}
		});
		if (!impactoDetectado && pasadaCompleta && !nitroRondaResuelta) {
			nitroRondaResuelta = true;
			if (carreraModoActual === "enduro") {
				enduroTiempoSegundos = Math.max(0, enduroTiempoSegundos - 3);
				reproducirSonido("choqueEnduro");
				registrarErrorArcade(nitroTablaActual, nitroFactorActual, "⏱️", "enduro");
				if (nitroOperacion) nitroOperacion.textContent = `❌ ${nitroTablaActual} × ${nitroFactorActual} = ${nitroCorrecta}`;
				mostrarTextoFlotante(`💨 ${nitroTablaActual} × ${nitroFactorActual} = ${nitroCorrecta} (-3s)`, false, "40%");
				actualizarHUDEnduro();
				if (enduroTiempoSegundos <= 0) {
					finalizarEnduroAtari(false);
					return;
				}
				const tId = setTimeout(() => {
					if (nitroActivo && enduroTiempoSegundos > 0) siguienteRondaNitro();
				}, 850);
				nitroTimeouts.push(tId);
			} else {
				registrarErrorArcade(nitroTablaActual, nitroFactorActual, "⏱️", "nitro");
				perderVidaNitro(`💨 ${nitroTablaActual} × ${nitroFactorActual} = ${nitroCorrecta}`);
			}
			return;
		}
		if (!impactoDetectado) nitroAnimFrameId = requestAnimationFrame(loop);
	};
	nitroAnimFrameId = requestAnimationFrame(loop);
}
function resolverImpactoNitro(obj) {
	nitroRondaResuelta = true;
	obj.recogida = true;
	if (carreraModoActual === "enduro") {
		resolverImpactoEnduro(obj);
		return;
	}
	if (obj.val === nitroCorrecta) {
		reproducirSonido("nitro");
		reproducirSonido("acierto");
		vibrar([
			50,
			30,
			80
		]);
		nitroRacha++;
		nitroVelocidad = Math.min(320, nitroVelocidad + 20);
		const pts = 30 + nitroRacha * 10;
		nitroPuntos += pts;
		puntos += pts;
		const t = i18n[idiomaActual];
		if (lblNitroPuntos) lblNitroPuntos.textContent = t.nitroPuntosTexto ? t.nitroPuntosTexto(nitroPuntos) : `⭐ Puntos: ${nitroPuntos}`;
		if (lblNitroVelocidad) lblNitroVelocidad.textContent = t.nitroVelocidadTexto ? t.nitroVelocidadTexto(nitroVelocidad) : `⚡ ${nitroVelocidad} km/h`;
		obj.elem.style.background = "#22c55e";
		obj.elem.style.color = "#fff";
		obj.elem.style.transform = "scale(1.15)";
		mostrarTextoFlotante(`⚡ ¡NITRO BOOST! +${pts} ⭐`, true, "35%");
		actualizarEstadisticas();
		guardarPuntajes();
		const tId = setTimeout(() => {
			if (nitroActivo && nitroVidas > 0) siguienteRondaNitro();
		}, 600);
		nitroTimeouts.push(tId);
	} else {
		reproducirSonido("explosion");
		reproducirSonido("error");
		vibrar(120);
		nitroRacha = 0;
		nitroVelocidad = Math.max(100, nitroVelocidad - 40);
		const t = i18n[idiomaActual];
		if (lblNitroVelocidad) lblNitroVelocidad.textContent = t.nitroVelocidadTexto ? t.nitroVelocidadTexto(nitroVelocidad) : `⚡ ${nitroVelocidad} km/h`;
		obj.elem.style.background = "#ef4444";
		obj.elem.style.color = "#fff";
		obj.elem.style.transform = "scale(0.9)";
		registrarErrorArcade(nitroTablaActual, nitroFactorActual, obj.val, "nitro");
		perderVidaNitro(`💥 ${nitroTablaActual} × ${nitroFactorActual} = ${nitroCorrecta}`, true);
	}
}
function resolverImpactoEnduro(obj) {
	const t = i18n[idiomaActual];
	if (obj.val === nitroCorrecta) {
		reproducirSonido("nitro");
		reproducirSonido("acierto");
		vibrar([
			40,
			20,
			60
		]);
		enduroAutosRestantes--;
		enduroAutosTotal++;
		enduroTiempoSegundos += 4;
		enduroVelocidad = Math.min(320, enduroVelocidad + 15);
		nitroVelocidad = enduroVelocidad;
		const pts = 35;
		nitroPuntos += pts;
		puntos += pts;
		obj.elem.style.background = "#22c55e";
		obj.elem.style.color = "#fff";
		obj.elem.style.transform = "scale(1.15)";
		if (enduroAutosRestantes <= 0) {
			reproducirSonido("etapaEnduro");
			dispararConfetiVictoria();
			enduroDia++;
			enduroTiempoSegundos += 25;
			enduroAutosRestantes = 10 + (enduroDia - 1) * 2;
			aplicarClimaEnduro(enduroDia);
			mostrarTextoFlotante(t.enduroMsjEtapa ? t.enduroMsjEtapa(enduroDia - 1) : `🏁 ¡DÍA ${enduroDia - 1} COMPLETADO! +25s`, true, "28%");
		} else mostrarTextoFlotante(`⚡ ¡ADELANTADO! +4s 🚗⭐`, true, "35%");
		actualizarHUDEnduro();
		actualizarEstadisticas();
		guardarPuntajes();
		const tId = setTimeout(() => {
			if (nitroActivo && enduroTiempoSegundos > 0) siguienteRondaNitro();
		}, 550);
		nitroTimeouts.push(tId);
	} else {
		reproducirSonido("choqueEnduro");
		vibrar(150);
		enduroFrenado = true;
		enduroTiempoSegundos = Math.max(0, enduroTiempoSegundos - 3);
		enduroVelocidad = 0;
		nitroVelocidad = 60;
		obj.elem.style.background = "#ef4444";
		obj.elem.style.color = "#fff";
		obj.elem.style.transform = "scale(0.85)";
		if (nitroAutoPlayer) nitroAutoPlayer.style.transform = "rotate(360deg) scale(0.9)";
		registrarErrorArcade(nitroTablaActual, nitroFactorActual, obj.val, "enduro");
		if (nitroOperacion) nitroOperacion.textContent = `❌ ${nitroTablaActual} × ${nitroFactorActual} = ${nitroCorrecta}`;
		mostrarTextoFlotante(`💥 ${nitroTablaActual} × ${nitroFactorActual} = ${nitroCorrecta} (-3s)`, false, "38%");
		actualizarHUDEnduro();
		if (enduroTiempoSegundos <= 0) {
			finalizarEnduroAtari(false);
			return;
		}
		const tId = setTimeout(() => {
			enduroVelocidad = 120;
			nitroVelocidad = 120;
			enduroFrenado = false;
			if (nitroAutoPlayer && !nitroArrastrando) nitroAutoPlayer.style.transform = "rotate(0deg)";
			actualizarHUDEnduro();
			if (nitroActivo && enduroTiempoSegundos > 0) siguienteRondaNitro();
		}, 900);
		nitroTimeouts.push(tId);
	}
}
function perderVidaNitro(motivo = "", yaSonoError = false) {
	if (!yaSonoError) reproducirSonido("error");
	nitroVidas--;
	vibrar(120);
	const t = i18n[idiomaActual];
	if (lblNitroVidas) lblNitroVidas.textContent = t.nitroVidasTexto ? t.nitroVidasTexto(Math.max(0, nitroVidas)) : `Vidas: ${nitroVidas}`;
	if (nitroOperacion && nitroTablaActual && nitroFactorActual) nitroOperacion.textContent = `❌ ${nitroTablaActual} × ${nitroFactorActual} = ${nitroCorrecta}`;
	if (nitroVidas <= 0) finalizarCarreraNitro();
	else {
		mostrarTextoFlotante(motivo || `❌ ${nitroTablaActual} × ${nitroFactorActual} = ${nitroCorrecta}`, false, "40%");
		const tId = setTimeout(() => {
			if (nitroActivo) siguienteRondaNitro();
		}, 850);
		nitroTimeouts.push(tId);
	}
}
function finalizarCarreraNitro() {
	detenerNitroLoop();
	limpiarMetasNitro();
	const t = i18n[idiomaActual];
	if (nitroOperacion) nitroOperacion.textContent = t.nitroFinPartida || (idiomaActual === "es" ? "🏁 ¡CARRERA TERMINADA!" : "🏁 RACE FINISHED!");
	reproducirSonido("victoria");
	dispararConfetiVictoria();
	mostrarTextoFlotante(idiomaActual === "es" ? `🏆 ¡Gran Carrera! ${nitroPuntos} Puntos ⭐` : `🏆 Great Race! ${nitroPuntos} Points ⭐`, true, "35%");
	if (btnIniciarNitro) {
		btnIniciarNitro.style.display = "block";
		btnIniciarNitro.textContent = t.nitroBtnReintentar || (idiomaActual === "es" ? "🔄 ¡Correr de Nuevo!" : "🔄 Race Again!");
	}
}
function finalizarEnduroAtari(victoria = false) {
	detenerNitroLoop();
	limpiarMetasNitro();
	reproducirSonido("victoria");
	dispararConfetiVictoria();
	const t = i18n[idiomaActual];
	if (nitroOperacion) nitroOperacion.textContent = t.enduroMsjTiempoAgotado || (idiomaActual === "es" ? "⏱️ ¡TIEMPO AGOTADO!" : "⏱️ TIME'S UP!");
	mostrarTextoFlotante(t.enduroFinVictoria ? t.enduroFinVictoria(enduroDia, enduroAutosTotal, nitroPuntos) : idiomaActual === "es" ? `🏆 ¡Piloto Enduro! ${enduroDia} Días, ${enduroAutosTotal} Autos, ${nitroPuntos} Pts ⭐` : `🏆 Enduro Pilot! ${enduroDia} Days, ${enduroAutosTotal} Cars, ${nitroPuntos} Pts ⭐`, true, "32%");
	actualizarEstadisticas();
	guardarPuntajes();
	if (btnIniciarNitro) {
		btnIniciarNitro.style.display = "block";
		btnIniciarNitro.textContent = t.enduroBtnReintentar || (idiomaActual === "es" ? "🔄 ¡Reintentar Enduro!" : "🔄 Retry Enduro!");
	}
}
if (nitroAreaJuego) {
	nitroAreaJuego.addEventListener("pointerdown", (e) => {
		if (!nitroActivo) return;
		nitroArrastrando = true;
		nitroUltimoPointerX = e.clientX;
		if (nitroAutoPlayer) nitroAutoPlayer.classList.add("arrastrando");
		try {
			nitroAreaJuego.setPointerCapture(e.pointerId);
		} catch (_) {}
		actualizarAutoDesdePointer(e.clientX, false);
	});
	nitroAreaJuego.addEventListener("pointermove", (e) => {
		if (!nitroArrastrando || !nitroActivo) return;
		actualizarAutoDesdePointer(e.clientX, true);
	});
	const finalizarArrastreNitro = (e) => {
		if (!nitroArrastrando) return;
		nitroArrastrando = false;
		nitroUltimoPointerX = null;
		if (nitroAutoPlayer) {
			nitroAutoPlayer.classList.remove("arrastrando");
			ajustarAutoACarril(nitroCarrilActual);
		}
		try {
			if (e && e.pointerId) nitroAreaJuego.releasePointerCapture(e.pointerId);
		} catch (_) {}
	};
	nitroAreaJuego.addEventListener("pointerup", finalizarArrastreNitro);
	nitroAreaJuego.addEventListener("pointercancel", finalizarArrastreNitro);
}
for (let c = 0; c < 3; c++) {
	const cElem = document.getElementById(`carrilNitro_${c}`);
	if (cElem) cElem.addEventListener("pointerdown", (e) => {
		if (nitroActivo) {
			e.stopPropagation();
			moverAutoNitro(c);
		}
	});
}
if (btnNitroCarril0) btnNitroCarril0.addEventListener("click", () => moverAutoNitro(0));
if (btnNitroCarril1) btnNitroCarril1.addEventListener("click", () => moverAutoNitro(1));
if (btnNitroCarril2) btnNitroCarril2.addEventListener("click", () => moverAutoNitro(2));
if (tabModoNitro) tabModoNitro.addEventListener("click", () => cambiarModoCarrera("nitro"));
if (tabModoEnduro) tabModoEnduro.addEventListener("click", () => cambiarModoCarrera("enduro"));
if (btnNitro) btnNitro.addEventListener("click", abrirCarreraNitro);
if (cerrarNitro) cerrarNitro.addEventListener("click", () => {
	if (modalNitro) modalNitro.hidden = true;
	detenerNitroLoop();
});
if (btnIniciarNitro) btnIniciarNitro.addEventListener("click", iniciarCarreraNitro);
window.addEventListener("keydown", (e) => {
	if (!modalNitro || modalNitro.hidden) return;
	if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "SELECT" || e.target.tagName === "TEXTAREA")) return;
	if (e.key === "ArrowLeft" || e.code === "KeyA") {
		e.preventDefault();
		if (nitroCarrilActual > 0) moverAutoNitro(nitroCarrilActual - 1);
		else if (nitroAutoPlayer) {
			nitroAutoPlayer.style.transform = "rotate(-14deg)";
			setTimeout(() => {
				if (nitroAutoPlayer && !nitroArrastrando) nitroAutoPlayer.style.transform = "rotate(0deg)";
			}, 150);
		}
		return;
	}
	if (e.key === "ArrowRight" || e.code === "KeyD") {
		e.preventDefault();
		if (nitroCarrilActual < 2) moverAutoNitro(nitroCarrilActual + 1);
		else if (nitroAutoPlayer) {
			nitroAutoPlayer.style.transform = "rotate(14deg)";
			setTimeout(() => {
				if (nitroAutoPlayer && !nitroArrastrando) nitroAutoPlayer.style.transform = "rotate(0deg)";
			}, 150);
		}
		return;
	}
	if (e.key === "ArrowUp" || e.code === "KeyW") {
		e.preventDefault();
		moverAutoNitro(1);
		return;
	}
	if (e.key === "1" || e.code === "Numpad1") {
		e.preventDefault();
		moverAutoNitro(0);
		return;
	}
	if (e.key === "2" || e.code === "Numpad2") {
		e.preventDefault();
		moverAutoNitro(1);
		return;
	}
	if (e.key === "3" || e.code === "Numpad3") {
		e.preventDefault();
		moverAutoNitro(2);
		return;
	}
	if ((e.code === "Space" || e.code === "Enter") && !nitroActivo) {
		if (btnIniciarNitro && btnIniciarNitro.style.display !== "none") {
			e.preventDefault();
			iniciarCarreraNitro();
			return;
		}
	}
	if (e.key === "Escape") {
		e.preventDefault();
		modalNitro.hidden = true;
		detenerNitroLoop();
		return;
	}
});
var galacticaVidas = 3;
var galacticaPuntos = 0;
var galacticaOleada = 1;
var galacticaActivo = false;
var galacticaTablaActual = 5;
var galacticaFactorActual = 6;
var galacticaCorrecta = 30;
var galacticaRondaResuelta = false;
var galacticaTimeouts = [];
var galacticaAnimFrameId = null;
var galacticaInvasores = [];
var modalGalactica = document.getElementById("modalGalactica");
var cerrarGalactica = document.getElementById("cerrarGalactica");
var btnIniciarGalactica = document.getElementById("btnIniciarGalactica");
var btnGalactica = document.getElementById("btnGalactica");
var lblGalacticaVidas = document.getElementById("lblGalacticaVidas");
var lblGalacticaOleada = document.getElementById("lblGalacticaOleada");
var lblGalacticaPuntos = document.getElementById("lblGalacticaPuntos");
var galacticaOperacion = document.getElementById("galacticaOperacion");
var galacticaAreaJuego = document.getElementById("galacticaAreaJuego");
var galacticaCanon = document.getElementById("galacticaCanon");
function abrirDefensaGalactica() {
	reproducirSonido("click");
	if (modalGalactica) modalGalactica.hidden = false;
	crearFondoEstrellasGalactica();
	reiniciarGalacticaUI();
}
function crearFondoEstrellasGalactica() {
	if (!galacticaAreaJuego) return;
	Array.from(galacticaAreaJuego.querySelectorAll(".galactica-estrella-fondo")).forEach((e) => e.remove());
	for (let i = 0; i < 28; i++) {
		const s = document.createElement("div");
		s.className = "galactica-estrella-fondo";
		const size = Math.random() < .2 ? 3 : 2;
		s.style.width = `${size}px`;
		s.style.height = `${size}px`;
		s.style.left = `${Math.random() * 96}%`;
		s.style.top = `${Math.random() * 90}%`;
		s.style.animationDelay = `${Math.random() * 2}s`;
		galacticaAreaJuego.appendChild(s);
	}
}
function detenerGalacticaLoop() {
	galacticaActivo = false;
	if (galacticaAnimFrameId) {
		cancelAnimationFrame(galacticaAnimFrameId);
		galacticaAnimFrameId = null;
	}
	galacticaTimeouts.forEach((id) => clearTimeout(id));
	galacticaTimeouts = [];
}
function reiniciarGalacticaUI() {
	detenerGalacticaLoop();
	galacticaVidas = 3;
	galacticaPuntos = 0;
	galacticaOleada = 1;
	galacticaRondaResuelta = false;
	if (galacticaCanon) galacticaCanon.style.transform = "translateX(-50%) rotate(0deg)";
	const t = i18n[idiomaActual];
	if (lblGalacticaVidas) lblGalacticaVidas.textContent = t.galacticaEscudosTexto ? t.galacticaEscudosTexto(3) : `🛡️ Escudos: 3`;
	if (lblGalacticaOleada) lblGalacticaOleada.textContent = t.galacticaOleadaTexto ? t.galacticaOleadaTexto(1) : `👾 Oleada: 1`;
	if (lblGalacticaPuntos) lblGalacticaPuntos.textContent = t.galacticaPuntosTexto ? t.galacticaPuntosTexto(0) : `⭐ Puntos: 0`;
	if (galacticaOperacion) galacticaOperacion.textContent = idiomaActual === "es" ? "🚀 ¡Invasores en radar!" : "🚀 Invaders on radar!";
	if (btnIniciarGalactica) {
		btnIniciarGalactica.style.display = "block";
		btnIniciarGalactica.textContent = t.galacticaBtnIniciar || (idiomaActual === "es" ? "🚀 ¡Iniciar Defensa Planetaria!" : "🚀 Launch Planetary Defense!");
	}
	limpiarInvasoresGalactica();
}
function limpiarInvasoresGalactica() {
	if (!galacticaAreaJuego) return;
	Array.from(galacticaAreaJuego.querySelectorAll(".galactica-enemigo, .galactica-rayo-laser")).forEach((e) => e.remove());
	const overlay = document.getElementById("galacticaLaserOverlay");
	if (overlay) overlay.replaceChildren();
	galacticaInvasores = [];
}
function iniciarDefensaGalactica() {
	reproducirSonido("laser");
	if (btnIniciarGalactica) btnIniciarGalactica.style.display = "none";
	galacticaVidas = 3;
	galacticaPuntos = 0;
	galacticaOleada = 1;
	galacticaActivo = true;
	const t = i18n[idiomaActual];
	if (lblGalacticaVidas) lblGalacticaVidas.textContent = t.galacticaEscudosTexto ? t.galacticaEscudosTexto(3) : `🛡️ Escudos: 3`;
	if (lblGalacticaOleada) lblGalacticaOleada.textContent = t.galacticaOleadaTexto ? t.galacticaOleadaTexto(1) : `👾 Oleada: 1`;
	if (lblGalacticaPuntos) lblGalacticaPuntos.textContent = t.galacticaPuntosTexto ? t.galacticaPuntosTexto(0) : `⭐ Puntos: 0`;
	siguienteRondaGalactica();
}
function siguienteRondaGalactica() {
	if (!galacticaActivo || galacticaVidas <= 0) return;
	limpiarInvasoresGalactica();
	galacticaRondaResuelta = false;
	const parGal = seleccionarTablaYFactorAdaptativo({
		minTablaMix: 2,
		maxTablaMix: 12
	});
	galacticaTablaActual = parGal.tTabla;
	galacticaFactorActual = parGal.fFactor;
	galacticaCorrecta = galacticaTablaActual * galacticaFactorActual;
	if (galacticaOperacion) galacticaOperacion.textContent = `${galacticaTablaActual} × ${galacticaFactorActual} = ?`;
	const conjuntoResp = /* @__PURE__ */ new Set([galacticaCorrecta]);
	while (conjuntoResp.size < 3) {
		const delta = (Math.floor(Math.random() * 5) - 2) * galacticaTablaActual;
		const opc = galacticaCorrecta + (delta !== 0 ? delta : Math.random() < .5 ? 5 : -5);
		if (opc > 0 && opc <= 144 && opc !== galacticaCorrecta) conjuntoResp.add(opc);
		else conjuntoResp.add(Math.floor(Math.random() * 95) + 1);
	}
	const valores = mezclar([...conjuntoResp]);
	const anchoZona = (galacticaAreaJuego ? galacticaAreaJuego.clientWidth || 360 : 360) / 3;
	const iconosAsteroide = [
		"☄️",
		"🪨",
		"🌑",
		"👾"
	];
	const temasAsteroide = [
		{
			bg: "radial-gradient(circle at 35% 35%, #78716c 0%, #44403c 55%, #1c1917 100%)",
			border: "#d97706",
			shadow: "0 0 14px rgba(245, 158, 11, 0.6)"
		},
		{
			bg: "radial-gradient(circle at 30% 30%, #57534e 0%, #292524 60%, #0c0a09 100%)",
			border: "#ea580c",
			shadow: "0 0 14px rgba(234, 88, 12, 0.6)"
		},
		{
			bg: "radial-gradient(circle at 40% 30%, #475569 0%, #1e293b 60%, #0f172a 100%)",
			border: "#38bdf8",
			shadow: "0 0 14px rgba(56, 189, 248, 0.5)"
		}
	];
	const formasAsteroide = [
		"46% 54% 50% 50% / 52% 48% 52% 48%",
		"55% 45% 48% 52% / 47% 53% 49% 51%",
		"48% 52% 54% 46% / 51% 49% 52% 48%"
	];
	valores.forEach((val, idx) => {
		const invDiv = document.createElement("div");
		invDiv.className = "galactica-enemigo";
		const icono = iconosAsteroide[idx % iconosAsteroide.length];
		const tema = temasAsteroide[idx % temasAsteroide.length];
		const forma = formasAsteroide[idx % formasAsteroide.length];
		invDiv.style.borderRadius = forma;
		invDiv.style.background = tema.bg;
		invDiv.style.borderColor = tema.border;
		invDiv.style.boxShadow = tema.shadow;
		invDiv.innerHTML = `
      <span class="galactica-enemigo-icono">${icono}</span>
      <span class="galactica-enemigo-numero">${val}</span>
    `;
		const baseX = idx * anchoZona + (anchoZona - 66) / 2 + (Math.random() * 12 - 6);
		const startY = -65 - idx * 28 - Math.random() * 30;
		const speedY = 1.05 + galacticaOleada * .11 + Math.random() * .25;
		const speedX = (Math.random() * .6 - .3) * (1 + galacticaOleada * .04);
		const rot = Math.random() * 360;
		const vRot = (Math.random() < .5 ? -1 : 1) * (.8 + Math.random() * 1.2);
		const wobbleAmp = 9 + Math.random() * 10;
		const wobbleFreq = .024 + Math.random() * .018;
		const wobblePhase = Math.random() * Math.PI * 2;
		invDiv.style.transform = `translate(${baseX.toFixed(1)}px, ${startY.toFixed(1)}px) rotate(${rot.toFixed(1)}deg)`;
		galacticaAreaJuego.appendChild(invDiv);
		const objInv = {
			elem: invDiv,
			val,
			baseX,
			currentX: baseX,
			y: startY,
			vx: speedX,
			vy: speedY,
			rotacion: rot,
			vRot,
			wobbleAmp,
			wobbleFreq,
			wobblePhase,
			tiempo: 0,
			destruido: false
		};
		invDiv.addEventListener("pointerdown", (e) => {
			e.stopPropagation();
			e.preventDefault();
			dispararLaserAInvasor(objInv);
		});
		galacticaInvasores.push(objInv);
	});
	iniciarGalacticaAnimacion();
}
function iniciarGalacticaAnimacion() {
	if (galacticaAnimFrameId) cancelAnimationFrame(galacticaAnimFrameId);
	let lastTs = performance.now();
	const loop = (ts) => {
		if (!galacticaActivo) return;
		const tsNow = ts || performance.now();
		const dtScale = Math.min(2.5, Math.max(.25, (tsNow - lastTs) / 1e3 * 60));
		lastTs = tsNow;
		const H = galacticaAreaJuego ? galacticaAreaJuego.clientHeight || 330 : 330;
		const W = galacticaAreaJuego ? galacticaAreaJuego.clientWidth || 360 : 360;
		let invasorLlegoAlFondo = false;
		galacticaInvasores.forEach((inv) => {
			if (inv.destruido) return;
			inv.y += inv.vy * dtScale;
			inv.tiempo += dtScale;
			inv.baseX += inv.vx * dtScale;
			if (inv.baseX < 6) {
				inv.baseX = 6;
				inv.vx = Math.abs(inv.vx);
			} else if (inv.baseX > W - 72) {
				inv.baseX = W - 72;
				inv.vx = -Math.abs(inv.vx);
			}
			const sway = Math.sin(inv.tiempo * inv.wobbleFreq + inv.wobblePhase) * inv.wobbleAmp;
			inv.currentX = Math.max(4, Math.min(W - 70, inv.baseX + sway));
			inv.rotacion += inv.vRot * dtScale;
			inv.elem.style.transform = `translate(${inv.currentX.toFixed(1)}px, ${inv.y.toFixed(1)}px) rotate(${inv.rotacion.toFixed(1)}deg)`;
			if (inv.y > H - 85) {
				inv.destruido = true;
				if (inv.val === galacticaCorrecta && !galacticaRondaResuelta) invasorLlegoAlFondo = true;
				else {
					inv.elem.style.opacity = "0";
					setTimeout(() => {
						if (inv.elem) inv.elem.remove();
					}, 200);
				}
			}
		});
		if (invasorLlegoAlFondo && !galacticaRondaResuelta) {
			galacticaRondaResuelta = true;
			registrarErrorArcade(galacticaTablaActual, galacticaFactorActual, "⏱️", "galactica");
			perderVidaGalactica(`☄️ ${galacticaTablaActual} × ${galacticaFactorActual} = ${galacticaCorrecta}`);
			return;
		}
		galacticaAnimFrameId = requestAnimationFrame(loop);
	};
	galacticaAnimFrameId = requestAnimationFrame(loop);
}
function dispararLaserAInvasor(obj) {
	if (!galacticaActivo || obj.destruido || galacticaRondaResuelta) return;
	const areaRect = galacticaAreaJuego ? galacticaAreaJuego.getBoundingClientRect() : {
		left: 0,
		top: 0,
		width: 360,
		height: 330
	};
	const alienRect = obj.elem.getBoundingClientRect();
	const targetX = (alienRect.left + alienRect.right) / 2 - areaRect.left;
	const targetY = (alienRect.top + alienRect.bottom) / 2 - areaRect.top;
	const canonRect = galacticaCanon ? galacticaCanon.getBoundingClientRect() : {
		left: areaRect.left + 150,
		top: areaRect.top + 260,
		width: 58,
		height: 64
	};
	const canonCenterX = (canonRect.left + canonRect.right) / 2 - areaRect.left;
	const canonPivotY = canonRect.top + canonRect.height * .86 - areaRect.top;
	const dx = targetX - canonCenterX;
	const dy = targetY - canonPivotY;
	const angDeg = Math.atan2(dy, dx) * (180 / Math.PI) + 90;
	if (galacticaCanon) {
		galacticaCanon.style.transform = `translateX(-50%) rotate(${angDeg.toFixed(1)}deg) scale(0.92)`;
		setTimeout(() => {
			if (galacticaCanon) galacticaCanon.style.transform = `translateX(-50%) rotate(${angDeg.toFixed(1)}deg) scale(1)`;
		}, 80);
	}
	const barrelLength = 32;
	crearHazLaser(canonCenterX + Math.sin(angDeg * (Math.PI / 180)) * barrelLength, canonPivotY - Math.cos(angDeg * (Math.PI / 180)) * barrelLength, targetX, targetY);
	reproducirSonido("laser");
	if (obj.val === galacticaCorrecta) {
		galacticaRondaResuelta = true;
		obj.destruido = true;
		setTimeout(() => {
			reproducirSonido("explosionLaser");
			reproducirSonido("acierto");
		}, 60);
		vibrar([
			40,
			30,
			70
		]);
		obj.elem.style.background = "linear-gradient(135deg, #059669, #10b981)";
		obj.elem.style.borderColor = "#6ee7b7";
		obj.elem.innerHTML = `<span style="font-size:26px;">💥</span>`;
		galacticaOleada++;
		const pts = 30 + galacticaOleada * 5;
		galacticaPuntos += pts;
		puntos += pts;
		const t = i18n[idiomaActual];
		if (lblGalacticaPuntos) lblGalacticaPuntos.textContent = t.galacticaPuntosTexto ? t.galacticaPuntosTexto(galacticaPuntos) : `⭐ Puntos: ${galacticaPuntos}`;
		if (lblGalacticaOleada) lblGalacticaOleada.textContent = t.galacticaOleadaTexto ? t.galacticaOleadaTexto(galacticaOleada) : `👾 Oleada: ${galacticaOleada}`;
		mostrarTextoFlotante(`🚀 ¡PULVERIZADO! +${pts} ⭐`, true, "35%");
		actualizarEstadisticas();
		guardarPuntajes();
		setTimeout(() => {
			if (obj.elem) obj.elem.remove();
		}, 250);
		const tId = setTimeout(() => {
			if (galacticaActivo && galacticaVidas > 0) {
				if (galacticaCanon) galacticaCanon.style.transform = "translateX(-50%) rotate(0deg)";
				siguienteRondaGalactica();
			}
		}, 650);
		galacticaTimeouts.push(tId);
	} else {
		obj.destruido = true;
		reproducirSonido("error");
		vibrar(90);
		obj.elem.style.background = "linear-gradient(135deg, #ef4444, #b91c1c)";
		obj.elem.innerHTML = `<span style="font-size:22px;">🛡️❌</span>`;
		registrarErrorArcade(galacticaTablaActual, galacticaFactorActual, obj.val, "galactica");
		perderVidaGalactica(`❌ ${galacticaTablaActual} × ${galacticaFactorActual} = ${galacticaCorrecta}`, true);
	}
}
function crearHazLaser(x1, y1, x2, y2) {
	const overlay = document.getElementById("galacticaLaserOverlay");
	if (!overlay) return;
	const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
	g.setAttribute("class", "galactica-laser-grupo");
	const aura = document.createElementNS("http://www.w3.org/2000/svg", "line");
	aura.setAttribute("x1", x1.toFixed(1));
	aura.setAttribute("y1", y1.toFixed(1));
	aura.setAttribute("x2", x2.toFixed(1));
	aura.setAttribute("y2", y2.toFixed(1));
	aura.setAttribute("stroke", "#818cf8");
	aura.setAttribute("stroke-width", "8");
	aura.setAttribute("stroke-linecap", "round");
	aura.setAttribute("opacity", "0.6");
	g.appendChild(aura);
	const core = document.createElementNS("http://www.w3.org/2000/svg", "line");
	core.setAttribute("x1", x1.toFixed(1));
	core.setAttribute("y1", y1.toFixed(1));
	core.setAttribute("x2", x2.toFixed(1));
	core.setAttribute("y2", y2.toFixed(1));
	core.setAttribute("stroke", "#38bdf8");
	core.setAttribute("stroke-width", "4.5");
	core.setAttribute("stroke-linecap", "round");
	g.appendChild(core);
	const white = document.createElementNS("http://www.w3.org/2000/svg", "line");
	white.setAttribute("x1", x1.toFixed(1));
	white.setAttribute("y1", y1.toFixed(1));
	white.setAttribute("x2", x2.toFixed(1));
	white.setAttribute("y2", y2.toFixed(1));
	white.setAttribute("stroke", "#ffffff");
	white.setAttribute("stroke-width", "2");
	white.setAttribute("stroke-linecap", "round");
	g.appendChild(white);
	const flash = document.createElementNS("http://www.w3.org/2000/svg", "circle");
	flash.setAttribute("cx", x1.toFixed(1));
	flash.setAttribute("cy", y1.toFixed(1));
	flash.setAttribute("r", "8");
	flash.setAttribute("fill", "#ffffff");
	flash.setAttribute("filter", "drop-shadow(0 0 6px #38bdf8)");
	g.appendChild(flash);
	const impact = document.createElementNS("http://www.w3.org/2000/svg", "circle");
	impact.setAttribute("cx", x2.toFixed(1));
	impact.setAttribute("cy", y2.toFixed(1));
	impact.setAttribute("r", "14");
	impact.setAttribute("fill", "none");
	impact.setAttribute("stroke", "#67e8f9");
	impact.setAttribute("stroke-width", "3");
	impact.setAttribute("filter", "drop-shadow(0 0 8px #67e8f9)");
	g.appendChild(impact);
	overlay.appendChild(g);
	setTimeout(() => g.remove(), 230);
}
function perderVidaGalactica(motivo = "", yaSonoError = false) {
	if (!yaSonoError) {
		reproducirSonido("explosionLaser");
		setTimeout(() => reproducirSonido("error"), 70);
	}
	galacticaVidas--;
	vibrar(120);
	const t = i18n[idiomaActual];
	if (lblGalacticaVidas) lblGalacticaVidas.textContent = t.galacticaEscudosTexto ? t.galacticaEscudosTexto(Math.max(0, galacticaVidas)) : `Escudos: ${galacticaVidas}`;
	if (galacticaOperacion && galacticaTablaActual && galacticaFactorActual) galacticaOperacion.textContent = `❌ ${galacticaTablaActual} × ${galacticaFactorActual} = ${galacticaCorrecta}`;
	if (galacticaVidas <= 0) finalizarDefensaGalactica();
	else {
		mostrarTextoFlotante(motivo || `❌ ${galacticaTablaActual} × ${galacticaFactorActual} = ${galacticaCorrecta}`, false, "40%");
		const tId = setTimeout(() => {
			if (galacticaActivo) siguienteRondaGalactica();
		}, 850);
		galacticaTimeouts.push(tId);
	}
}
function finalizarDefensaGalactica() {
	detenerGalacticaLoop();
	limpiarInvasoresGalactica();
	const t = i18n[idiomaActual];
	if (galacticaOperacion) galacticaOperacion.textContent = t.galacticaFinPartida || (idiomaActual === "es" ? "🏁 ¡DEFENSA FINALIZADA!" : "🏁 DEFENSE COMPLETED!");
	reproducirSonido("victoria");
	dispararConfetiVictoria();
	mostrarTextoFlotante(idiomaActual === "es" ? `🏆 ¡Gran Defensa! ${galacticaPuntos} Puntos ⭐` : `🏆 Heroic Defense! ${galacticaPuntos} Points ⭐`, true, "35%");
	if (btnIniciarGalactica) {
		btnIniciarGalactica.style.display = "block";
		btnIniciarGalactica.textContent = t.galacticaBtnReintentar || (idiomaActual === "es" ? "🔄 ¡Defender de Nuevo!" : "🔄 Defend Again!");
	}
}
if (btnGalactica) btnGalactica.addEventListener("click", abrirDefensaGalactica);
if (cerrarGalactica) cerrarGalactica.addEventListener("click", () => {
	if (modalGalactica) modalGalactica.hidden = true;
	detenerGalacticaLoop();
});
if (btnIniciarGalactica) btnIniciarGalactica.addEventListener("click", iniciarDefensaGalactica);
var modalFeria = document.getElementById("modalFeria");
var btnFeria = document.getElementById("btnFeria");
var cerrarFeria = document.getElementById("cerrarFeria");
var tabFeriaTiro = document.getElementById("tabFeriaTiro");
var tabFeriaGarra = document.getElementById("tabFeriaGarra");
var lblFeriaVidas = document.getElementById("lblFeriaVidas");
var lblFeriaRacha = document.getElementById("lblFeriaRacha");
var lblFeriaPuntos = document.getElementById("lblFeriaPuntos");
var feriaOperacion = document.getElementById("feriaOperacion");
var feriaAreaJuego = document.getElementById("feriaAreaJuego");
var feriaMira = document.getElementById("feriaMira");
var feriaGarraSistema = document.getElementById("feriaGarraSistema");
var feriaGarraCable = document.getElementById("feriaGarraCable");
var feriaGarraPinzas = document.getElementById("feriaGarraPinzas");
var feriaFxOverlay = document.getElementById("feriaFxOverlay");
var feriaControlesGarra = document.getElementById("feriaControlesGarra");
var btnFeriaIzq = document.getElementById("btnFeriaIzq");
var btnFeriaSoltar = document.getElementById("btnFeriaSoltar");
var btnFeriaDer = document.getElementById("btnFeriaDer");
var lblFeriaPcGuia = document.getElementById("lblFeriaPcGuia");
var btnIniciarFeria = document.getElementById("btnIniciarFeria");
var feriaModoActual = "tiro";
var feriaActivo = false;
var feriaVidas = 3;
var feriaPuntos = 0;
var feriaRacha = 0;
var feriaTablaActual = 5;
var feriaFactorActual = 6;
var feriaCorrecta = 0;
var feriaRondaResuelta = false;
var feriaAnimFrameId = null;
var feriaTimeouts = [];
var feriaObjetos = [];
var feriaMiraX = 50;
var feriaMiraY = 54;
var feriaGarraX = 50;
var feriaGarraOcupada = false;
var feriaTeclas = {
	left: false,
	right: false,
	up: false,
	down: false
};
function generarOperacionYSetFeria(cantidad) {
	const { tTabla, fFactor } = seleccionarTablaYFactorAdaptativo({
		minTablaMix: 2,
		maxTablaMix: 12
	});
	const resp = tTabla * fFactor;
	const setOpts = /* @__PURE__ */ new Set([resp]);
	while (setOpts.size < cantidad) {
		const delta = Math.floor(Math.random() * 5) - 2;
		const alt = Math.random() < .55 ? tTabla * Math.max(1, Math.min(12, fFactor + (delta === 0 ? 1 : delta))) : Math.max(1, resp + (Math.floor(Math.random() * 15) - 7));
		if (alt >= 1 && alt !== resp) setOpts.add(alt);
	}
	return {
		tTabla,
		fFactor,
		resp,
		opciones: Array.from(setOpts).sort(() => Math.random() - .5)
	};
}
function detenerFeriaLoop() {
	feriaActivo = false;
	feriaGarraOcupada = false;
	if (feriaAnimFrameId) {
		cancelAnimationFrame(feriaAnimFrameId);
		feriaAnimFrameId = null;
	}
	feriaTimeouts.forEach((id) => clearTimeout(id));
	feriaTimeouts = [];
	feriaTeclas.left = false;
	feriaTeclas.right = false;
	feriaTeclas.up = false;
	feriaTeclas.down = false;
}
function limpiarEscenaFeria() {
	if (!feriaAreaJuego) return;
	Array.from(feriaAreaJuego.querySelectorAll(".feria-riel, .feria-blanco, .feria-capsula")).forEach((el) => el.remove());
	if (feriaFxOverlay) feriaFxOverlay.replaceChildren();
	feriaObjetos = [];
}
function actualizarHudFeria() {
	const t = i18n[idiomaActual];
	const esDorada = feriaRacha >= 3;
	if (lblFeriaVidas) lblFeriaVidas.textContent = t.feriaVidasTexto ? t.feriaVidasTexto(Math.max(0, feriaVidas)) : `Vidas: ${feriaVidas}`;
	if (lblFeriaRacha) lblFeriaRacha.textContent = t.feriaRachaTexto ? t.feriaRachaTexto(feriaRacha, esDorada) : `🔥 ${feriaRacha}`;
	if (lblFeriaPuntos) lblFeriaPuntos.textContent = t.feriaPuntosTexto ? t.feriaPuntosTexto(feriaPuntos) : `⭐ ${feriaPuntos}`;
	if (feriaAreaJuego) feriaAreaJuego.classList.toggle("ronda-dorada", esDorada);
}
function cambiarTabFeria(modo) {
	reproducirSonido("click");
	feriaModoActual = modo === "garra" ? "garra" : "tiro";
	if (tabFeriaTiro) tabFeriaTiro.classList.toggle("activo", feriaModoActual === "tiro");
	if (tabFeriaGarra) tabFeriaGarra.classList.toggle("activo", feriaModoActual === "garra");
	reiniciarFeriaUI();
}
function reiniciarFeriaUI() {
	detenerFeriaLoop();
	limpiarEscenaFeria();
	feriaVidas = 3;
	feriaPuntos = 0;
	feriaRacha = 0;
	feriaRondaResuelta = false;
	feriaMiraX = 50;
	feriaMiraY = 54;
	feriaGarraX = 50;
	const t = i18n[idiomaActual];
	const esGarra = feriaModoActual === "garra";
	if (feriaAreaJuego) {
		feriaAreaJuego.classList.toggle("modo-garra", esGarra);
		feriaAreaJuego.classList.remove("ronda-dorada");
	}
	if (feriaMira) {
		feriaMira.hidden = true;
		feriaMira.style.left = "50%";
		feriaMira.style.top = "54%";
	}
	if (feriaGarraSistema) {
		feriaGarraSistema.hidden = !esGarra;
		feriaGarraSistema.style.left = "50%";
	}
	if (feriaGarraCable) feriaGarraCable.style.height = "26px";
	if (feriaGarraPinzas) {
		feriaGarraPinzas.textContent = "🦾";
		feriaGarraPinzas.classList.remove("cerrada");
	}
	if (feriaControlesGarra) feriaControlesGarra.hidden = !esGarra;
	if (lblFeriaPcGuia) lblFeriaPcGuia.textContent = esGarra ? t.feriaPcGuiaGarra : t.feriaPcGuiaTiro;
	if (feriaOperacion) feriaOperacion.textContent = esGarra ? idiomaActual === "es" ? "🕹️ ¡Premios listos!" : "🕹️ Prizes ready!" : idiomaActual === "es" ? "🎯 ¡Caseta lista!" : "🎯 Booth ready!";
	if (btnIniciarFeria) {
		btnIniciarFeria.style.display = "block";
		btnIniciarFeria.textContent = esGarra ? t.feriaBtnIniciarGarra : t.feriaBtnIniciarTiro;
		btnIniciarFeria.style.background = esGarra ? "linear-gradient(135deg, #7c3aed, #5b21b6)" : "linear-gradient(135deg, #dc2626, #b91c1c)";
	}
	actualizarHudFeria();
}
function abrirFeriaJuego() {
	if (!modalFeria) return;
	reproducirSonido("click");
	reiniciarFeriaUI();
	modalFeria.hidden = false;
}
var feriaLastTs = 0;
function iniciarFeriaJuego() {
	reproducirSonido("click");
	if (feriaAnimFrameId) {
		cancelAnimationFrame(feriaAnimFrameId);
		feriaAnimFrameId = null;
	}
	if (btnIniciarFeria) btnIniciarFeria.style.display = "none";
	feriaVidas = 3;
	feriaPuntos = 0;
	feriaRacha = 0;
	feriaActivo = true;
	feriaGarraOcupada = false;
	feriaMiraX = 50;
	feriaMiraY = 54;
	feriaGarraX = 50;
	if (feriaMira) feriaMira.hidden = feriaModoActual !== "tiro";
	if (feriaGarraSistema) feriaGarraSistema.hidden = feriaModoActual !== "garra";
	actualizarHudFeria();
	siguienteRondaFeria();
	feriaLastTs = performance.now();
	feriaAnimFrameId = requestAnimationFrame(bucleFeriaAnimacion);
}
function siguienteRondaFeria() {
	if (!feriaActivo || feriaVidas <= 0 || !feriaAreaJuego) return;
	limpiarEscenaFeria();
	feriaRondaResuelta = false;
	feriaGarraOcupada = false;
	if (feriaGarraCable) feriaGarraCable.style.height = "26px";
	if (feriaGarraPinzas) {
		feriaGarraPinzas.textContent = "🦾";
		feriaGarraPinzas.classList.remove("cerrada");
	}
	const esGarra = feriaModoActual === "garra";
	const { tTabla, fFactor, resp, opciones } = generarOperacionYSetFeria(esGarra ? 4 : 6);
	feriaTablaActual = tTabla;
	feriaFactorActual = fFactor;
	feriaCorrecta = resp;
	if (feriaOperacion) feriaOperacion.textContent = `${tTabla} × ${fFactor} = ?`;
	if (!esGarra) {
		const rielesY = [
			26,
			53,
			80
		];
		rielesY.forEach((ry) => {
			const riel = document.createElement("div");
			riel.className = "feria-riel";
			riel.style.top = `calc(${ry}% + 18px)`;
			feriaAreaJuego.appendChild(riel);
		});
		const iconos = [
			"🦆",
			"🎯",
			"🎪",
			"🎈",
			"🌟",
			"🧸"
		];
		opciones.forEach((val, idx) => {
			const carril = idx % 3;
			const dir = carril % 2 === 0 ? 1 : -1;
			const colEnCarril = Math.floor(idx / 3);
			const x = dir === 1 ? 24 + colEnCarril * 46 : 76 - colEnCarril * 46;
			const y = rielesY[carril];
			const div = document.createElement("div");
			div.className = "feria-blanco";
			div.style.left = `${x}%`;
			div.style.top = `${y}%`;
			div.innerHTML = `
        <div class="feria-diana-disco">
          <span class="feria-diana-icono">${iconos[idx % iconos.length]}</span>
          <span class="feria-diana-num">${val}</span>
        </div>
      `;
			const obj = {
				elem: div,
				val,
				x,
				y,
				carril,
				dir,
				speed: .22 + carril * .06 + Math.min(.24, feriaRacha * .025),
				eliminado: false
			};
			div.addEventListener("pointerdown", (e) => {
				e.stopPropagation();
				e.preventDefault();
				if (!feriaActivo || feriaModoActual !== "tiro") return;
				feriaMiraX = obj.x;
				feriaMiraY = obj.y;
				if (feriaMira) {
					feriaMira.style.left = `${feriaMiraX}%`;
					feriaMira.style.top = `${feriaMiraY}%`;
				}
				dispararTiroFeria(obj);
			});
			feriaAreaJuego.appendChild(div);
			feriaObjetos.push(obj);
		});
	} else {
		const paletas = [
			{
				bg: "radial-gradient(circle at 30% 30%, #f472b6, #db2777)",
				emoji: "🧸"
			},
			{
				bg: "radial-gradient(circle at 30% 30%, #38bdf8, #0284c7)",
				emoji: "🎁"
			},
			{
				bg: "radial-gradient(circle at 30% 30%, #facc15, #ca8a04)",
				emoji: "🏆"
			},
			{
				bg: "radial-gradient(circle at 30% 30%, #4ade80, #16a34a)",
				emoji: "🌟"
			}
		];
		opciones.forEach((val, idx) => {
			const cap = document.createElement("div");
			cap.className = "feria-capsula";
			const pal = paletas[idx % paletas.length];
			cap.style.background = pal.bg;
			const x = 16 + idx * 22.5;
			const y = 80;
			cap.style.left = `${x}%`;
			cap.style.top = `${y}%`;
			cap.innerHTML = `
        <span class="feria-capsula-emoji">${pal.emoji}</span>
        <span class="feria-capsula-num">${val}</span>
      `;
			const obj = {
				elem: cap,
				val,
				x,
				y,
				phase: idx * 1.4,
				dir: 1,
				speed: .12 + Math.min(.16, feriaRacha * .02),
				eliminado: false
			};
			cap.addEventListener("pointerdown", (e) => {
				e.stopPropagation();
				e.preventDefault();
				if (!feriaActivo || feriaModoActual !== "garra" || feriaGarraOcupada || feriaRondaResuelta) return;
				feriaGarraX = Math.max(10, Math.min(90, obj.x));
				if (feriaGarraSistema) feriaGarraSistema.style.left = `${feriaGarraX}%`;
				soltarGarraFeria();
			});
			feriaAreaJuego.appendChild(cap);
			feriaObjetos.push(obj);
		});
	}
}
function dibujarDestelloDardo(xPct, yPct, color) {
	if (!feriaFxOverlay || !feriaAreaJuego) return;
	const w = feriaAreaJuego.clientWidth || 340;
	const h = feriaAreaJuego.clientHeight || 310;
	const cx = xPct / 100 * w;
	const cy = yPct / 100 * h;
	const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
	g.setAttribute("class", "galactica-laser-grupo");
	const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
	line.setAttribute("x1", (w / 2).toFixed(1));
	line.setAttribute("y1", h.toFixed(1));
	line.setAttribute("x2", cx.toFixed(1));
	line.setAttribute("y2", cy.toFixed(1));
	line.setAttribute("stroke", color);
	line.setAttribute("stroke-width", "4");
	line.setAttribute("stroke-linecap", "round");
	g.appendChild(line);
	const ring = document.createElementNS("http://www.w3.org/2000/svg", "circle");
	ring.setAttribute("cx", cx.toFixed(1));
	ring.setAttribute("cy", cy.toFixed(1));
	ring.setAttribute("r", "16");
	ring.setAttribute("fill", "none");
	ring.setAttribute("stroke", "#fde047");
	ring.setAttribute("stroke-width", "3");
	g.appendChild(ring);
	feriaFxOverlay.appendChild(g);
	setTimeout(() => g.remove(), 220);
}
function dispararTiroFeria(objDirecto = null) {
	if (!feriaActivo || feriaRondaResuelta || feriaModoActual !== "tiro") return;
	reproducirSonido("dardoFeria");
	let blanco = objDirecto;
	if (!blanco) blanco = feriaObjetos.find((o) => !o.eliminado && Math.hypot(o.x - feriaMiraX, (o.y - feriaMiraY) * .95) < 13);
	dibujarDestelloDardo(feriaMiraX, feriaMiraY, blanco && blanco.val === feriaCorrecta ? "#4ade80" : "#facc15");
	if (!blanco) return;
	if (blanco.val === feriaCorrecta) {
		feriaRondaResuelta = true;
		blanco.eliminado = true;
		feriaRacha++;
		const esDorada = feriaRacha >= 3;
		const pts = esDorada ? 20 : 10;
		feriaPuntos += pts;
		puntos += pts;
		aciertos++;
		reproducirSonido(esDorada ? "campanaFeria" : "acierto");
		vibrar([
			35,
			25,
			60
		]);
		blanco.elem.style.transform = "translate(-50%, -50%) scale(1.25)";
		blanco.elem.innerHTML = `<span style="font-size:32px;">💥</span>`;
		actualizarHudFeria();
		actualizarEstadisticas();
		guardarPuntajes();
		const t = i18n[idiomaActual];
		if (feriaRacha === 3) mostrarTextoFlotante(t.feriaMsjDorada || "✨ ¡RONDA DORADA x2!", true, "34%");
		else mostrarTextoFlotante(`🎯 +${pts} ⭐`, true, "36%");
		const tId = setTimeout(() => {
			if (feriaActivo && feriaVidas > 0) siguienteRondaFeria();
		}, 580);
		feriaTimeouts.push(tId);
	} else {
		blanco.eliminado = true;
		blanco.elem.style.opacity = "0.35";
		blanco.elem.innerHTML = `<span style="font-size:26px;">❌</span>`;
		registrarErrorArcade(feriaTablaActual, feriaFactorActual, blanco.val, "feria");
		perderVidaFeria(`🎯 ${feriaTablaActual} × ${feriaFactorActual} = ${feriaCorrecta}`);
	}
}
function soltarGarraFeria() {
	if (!feriaActivo || feriaModoActual !== "garra" || feriaGarraOcupada || feriaRondaResuelta || !feriaAreaJuego) return;
	feriaGarraOcupada = true;
	reproducirSonido("garraFeria");
	const maxCable = Math.max(130, (feriaAreaJuego.clientHeight || 310) * .6);
	let progreso = 0;
	let bajando = true;
	let capsulaAtrapada = null;
	let garraLastTs = performance.now();
	const animarGarra = (ts) => {
		if (!feriaActivo || feriaModoActual !== "garra") {
			feriaGarraOcupada = false;
			return;
		}
		const tsNow = ts || performance.now();
		const dtScale = Math.min(2.5, Math.max(.25, (tsNow - garraLastTs) / 1e3 * 60));
		garraLastTs = tsNow;
		if (bajando) {
			progreso += .085 * dtScale;
			if (progreso >= 1) {
				progreso = 1;
				bajando = false;
				if (feriaGarraPinzas) feriaGarraPinzas.classList.add("cerrada");
				reproducirSonido("click");
				let mejor = null;
				let mejorDist = 14;
				feriaObjetos.forEach((c) => {
					if (c.eliminado) return;
					const d = Math.abs(c.x - feriaGarraX);
					if (d < mejorDist) {
						mejorDist = d;
						mejor = c;
					}
				});
				capsulaAtrapada = mejor;
			}
		} else {
			progreso -= .085 * dtScale;
			if (capsulaAtrapada) {
				capsulaAtrapada.x = feriaGarraX;
				const nuevoTopPct = 22 + progreso * 58;
				capsulaAtrapada.y = nuevoTopPct;
				capsulaAtrapada.elem.style.left = `${capsulaAtrapada.x}%`;
				capsulaAtrapada.elem.style.top = `${capsulaAtrapada.y}%`;
			}
			if (progreso <= 0) {
				progreso = 0;
				if (feriaGarraCable) feriaGarraCable.style.height = "26px";
				if (feriaGarraPinzas) feriaGarraPinzas.classList.remove("cerrada");
				feriaGarraOcupada = false;
				const t = i18n[idiomaActual];
				if (!capsulaAtrapada) {
					reproducirSonido("click");
					mostrarTextoFlotante(t.feriaMsjVacio || "💨 ¡Vacía!", false, "38%");
					return;
				}
				if (capsulaAtrapada.val === feriaCorrecta) {
					feriaRondaResuelta = true;
					capsulaAtrapada.eliminado = true;
					feriaRacha++;
					const pts = feriaRacha >= 3 ? 30 : 15;
					feriaPuntos += pts;
					puntos += pts;
					aciertos++;
					reproducirSonido("campanaFeria");
					vibrar([
						40,
						30,
						75
					]);
					actualizarHudFeria();
					actualizarEstadisticas();
					guardarPuntajes();
					mostrarTextoFlotante(`🏆 +${pts} ⭐`, true, "34%");
					const tId = setTimeout(() => {
						if (feriaActivo && feriaVidas > 0) siguienteRondaFeria();
					}, 580);
					feriaTimeouts.push(tId);
				} else {
					capsulaAtrapada.y = 80;
					capsulaAtrapada.elem.style.top = "80%";
					registrarErrorArcade(feriaTablaActual, feriaFactorActual, capsulaAtrapada.val, "garra");
					perderVidaFeria(`🕹️ ${feriaTablaActual} × ${feriaFactorActual} = ${feriaCorrecta}`);
				}
				return;
			}
		}
		if (feriaGarraCable) feriaGarraCable.style.height = `${26 + progreso * maxCable}px`;
		requestAnimationFrame(animarGarra);
	};
	requestAnimationFrame(animarGarra);
}
function perderVidaFeria(motivo) {
	feriaVidas--;
	feriaRacha = 0;
	reproducirSonido("error");
	vibrar(110);
	actualizarHudFeria();
	if (feriaOperacion && feriaTablaActual && feriaFactorActual) feriaOperacion.textContent = `❌ ${feriaTablaActual} × ${feriaFactorActual} = ${feriaCorrecta}`;
	if (feriaVidas <= 0) finalizarFeriaJuego();
	else mostrarTextoFlotante(motivo || `❌ ${feriaTablaActual} × ${feriaFactorActual} = ${feriaCorrecta}`, false, "38%");
}
function finalizarFeriaJuego() {
	detenerFeriaLoop();
	limpiarEscenaFeria();
	const t = i18n[idiomaActual];
	if (feriaOperacion) feriaOperacion.textContent = t.feriaFinPartida || "🎪 ¡FERIA FINALIZADA!";
	reproducirSonido("victoria");
	dispararConfetiVictoria();
	mostrarTextoFlotante(`🎪 ${feriaPuntos} ⭐`, true, "34%");
	if (btnIniciarFeria) {
		btnIniciarFeria.style.display = "block";
		btnIniciarFeria.textContent = t.feriaBtnReintentar || "🔄 ¡Jugar otra vez!";
	}
}
function bucleFeriaAnimacion(ts) {
	if (!feriaActivo) return;
	const tsNow = ts || performance.now();
	const dtScale = feriaLastTs ? Math.min(2.5, Math.max(.25, (tsNow - feriaLastTs) / 1e3 * 60)) : 1;
	feriaLastTs = tsNow;
	if (feriaModoActual === "tiro") {
		if (feriaTeclas.left) feriaMiraX = Math.max(8, feriaMiraX - 1.35 * dtScale);
		if (feriaTeclas.right) feriaMiraX = Math.min(92, feriaMiraX + 1.35 * dtScale);
		if (feriaTeclas.up) feriaMiraY = Math.max(16, feriaMiraY - 1.35 * dtScale);
		if (feriaTeclas.down) feriaMiraY = Math.min(88, feriaMiraY + 1.35 * dtScale);
		if (feriaMira && (feriaTeclas.left || feriaTeclas.right || feriaTeclas.up || feriaTeclas.down)) {
			feriaMira.style.left = `${feriaMiraX}%`;
			feriaMira.style.top = `${feriaMiraY}%`;
		}
		feriaObjetos.forEach((o) => {
			if (o.eliminado) return;
			o.x += o.dir * o.speed * dtScale;
			if (o.dir === 1 && o.x > 110) o.x = -10;
			if (o.dir === -1 && o.x < -10) o.x = 110;
			o.elem.style.left = `${o.x.toFixed(2)}%`;
		});
	} else {
		if (!feriaGarraOcupada) {
			if (feriaTeclas.left) feriaGarraX = Math.max(10, feriaGarraX - 1.3 * dtScale);
			if (feriaTeclas.right) feriaGarraX = Math.min(90, feriaGarraX + 1.3 * dtScale);
			if (feriaGarraSistema) feriaGarraSistema.style.left = `${feriaGarraX.toFixed(2)}%`;
		}
		feriaObjetos.forEach((c) => {
			if (c.eliminado || feriaGarraOcupada && c.y < 76) return;
			c.phase += .05 * dtScale;
			c.x += c.dir * c.speed * dtScale;
			if (c.dir === 1 && c.x > 108) c.x = -8;
			c.y = 80 + Math.sin(c.phase) * 2.2;
			c.elem.style.left = `${c.x.toFixed(2)}%`;
			c.elem.style.top = `${c.y.toFixed(2)}%`;
		});
	}
	feriaAnimFrameId = requestAnimationFrame(bucleFeriaAnimacion);
}
if (btnFeria) btnFeria.addEventListener("click", abrirFeriaJuego);
if (cerrarFeria) cerrarFeria.addEventListener("click", () => {
	if (modalFeria) modalFeria.hidden = true;
	detenerFeriaLoop();
});
if (btnIniciarFeria) btnIniciarFeria.addEventListener("click", iniciarFeriaJuego);
if (tabFeriaTiro) tabFeriaTiro.addEventListener("click", () => cambiarTabFeria("tiro"));
if (tabFeriaGarra) tabFeriaGarra.addEventListener("click", () => cambiarTabFeria("garra"));
if (feriaAreaJuego) {
	feriaAreaJuego.addEventListener("pointermove", (e) => {
		if (!feriaActivo) return;
		const r = feriaAreaJuego.getBoundingClientRect();
		const px = Math.max(8, Math.min(92, (e.clientX - r.left) / r.width * 100));
		const py = Math.max(14, Math.min(88, (e.clientY - r.top) / r.height * 100));
		if (feriaModoActual === "tiro") {
			feriaMiraX = px;
			feriaMiraY = py;
			if (feriaMira) {
				feriaMira.style.left = `${px}%`;
				feriaMira.style.top = `${py}%`;
			}
		} else if (!feriaGarraOcupada) {
			feriaGarraX = px;
			if (feriaGarraSistema) feriaGarraSistema.style.left = `${px}%`;
		}
	});
	feriaAreaJuego.addEventListener("pointerdown", (e) => {
		if (!feriaActivo) return;
		const r = feriaAreaJuego.getBoundingClientRect();
		const px = Math.max(8, Math.min(92, (e.clientX - r.left) / r.width * 100));
		const py = Math.max(14, Math.min(88, (e.clientY - r.top) / r.height * 100));
		if (feriaModoActual === "tiro") {
			feriaMiraX = px;
			feriaMiraY = py;
			if (feriaMira) {
				feriaMira.style.left = `${px}%`;
				feriaMira.style.top = `${py}%`;
			}
			dispararTiroFeria(null);
		} else if (!feriaGarraOcupada && !feriaRondaResuelta) {
			feriaGarraX = px;
			if (feriaGarraSistema) feriaGarraSistema.style.left = `${px}%`;
			soltarGarraFeria();
		}
	});
}
if (btnFeriaIzq) {
	btnFeriaIzq.addEventListener("pointerdown", (e) => {
		e.preventDefault();
		feriaTeclas.left = true;
	});
	btnFeriaIzq.addEventListener("pointerup", () => {
		feriaTeclas.left = false;
	});
	btnFeriaIzq.addEventListener("pointerleave", () => {
		feriaTeclas.left = false;
	});
}
if (btnFeriaDer) {
	btnFeriaDer.addEventListener("pointerdown", (e) => {
		e.preventDefault();
		feriaTeclas.right = true;
	});
	btnFeriaDer.addEventListener("pointerup", () => {
		feriaTeclas.right = false;
	});
	btnFeriaDer.addEventListener("pointerleave", () => {
		feriaTeclas.right = false;
	});
}
if (btnFeriaSoltar) btnFeriaSoltar.addEventListener("click", () => soltarGarraFeria());
window.addEventListener("keydown", (e) => {
	if (!modalFeria || modalFeria.hidden) return;
	if ([
		"ArrowLeft",
		"ArrowRight",
		"ArrowUp",
		"ArrowDown",
		"Space"
	].includes(e.code) || e.key === " ") e.preventDefault();
	if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") feriaTeclas.left = true;
	if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") feriaTeclas.right = true;
	if (e.key === "ArrowUp" || e.key.toLowerCase() === "w") feriaTeclas.up = true;
	if (e.key === "ArrowDown" || e.key.toLowerCase() === "s") {
		if (feriaModoActual === "garra" && feriaActivo) soltarGarraFeria();
		else feriaTeclas.down = true;
	}
	if (e.code === "Space" || e.key === "Enter") {
		if (!feriaActivo) iniciarFeriaJuego();
		else if (feriaModoActual === "tiro") dispararTiroFeria(null);
		else soltarGarraFeria();
	}
});
window.addEventListener("keyup", (e) => {
	if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") feriaTeclas.left = false;
	if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") feriaTeclas.right = false;
	if (e.key === "ArrowUp" || e.key.toLowerCase() === "w") feriaTeclas.up = false;
	if (e.key === "ArrowDown" || e.key.toLowerCase() === "s") feriaTeclas.down = false;
});
var modalDino = document.getElementById("modalDino");
var btnDino = document.getElementById("btnDino");
var cerrarDino = document.getElementById("cerrarDino");
var lblDinoVidas = document.getElementById("lblDinoVidas");
var lblDinoBioma = document.getElementById("lblDinoBioma");
var lblDinoPuntos = document.getElementById("lblDinoPuntos");
var dinoOperacion = document.getElementById("dinoOperacion");
var dinoAreaJuego = document.getElementById("dinoAreaJuego");
var dinoJugador = document.getElementById("dinoJugador");
var btnDinoCarril0 = document.getElementById("btnDinoCarril0");
var btnDinoCarril1 = document.getElementById("btnDinoCarril1");
var btnDinoCarril2 = document.getElementById("btnDinoCarril2");
var btnIniciarDino = document.getElementById("btnIniciarDino");
var DINO_LANES_Y = [
	19,
	50,
	81
];
var dinoActivo = false;
var dinoVidas = 3;
var dinoPuntos = 0;
var dinoRacha = 0;
var dinoOleada = 1;
var dinoCarril = 2;
var dinoEscudo = false;
var dinoTablaActual = 5;
var dinoFactorActual = 6;
var dinoCorrecta = 0;
var dinoRondaResuelta = false;
var dinoAnimFrameId = null;
var dinoTimeouts = [];
var dinoPuertas = [];
var dinoTouchStartY = null;
function detenerDinoLoop() {
	dinoActivo = false;
	if (dinoAnimFrameId) {
		cancelAnimationFrame(dinoAnimFrameId);
		dinoAnimFrameId = null;
	}
	dinoTimeouts.forEach((id) => clearTimeout(id));
	dinoTimeouts = [];
}
function limpiarPuertasDino() {
	if (!dinoAreaJuego) return;
	Array.from(dinoAreaJuego.querySelectorAll(".dino-puerta")).forEach((el) => el.remove());
	dinoPuertas = [];
}
function moverDinoCarril(nuevoCarril) {
	const clamped = Math.max(0, Math.min(2, nuevoCarril));
	if (clamped !== dinoCarril) reproducirSonido("saltoDino");
	dinoCarril = clamped;
	if (dinoJugador) dinoJugador.style.top = `${DINO_LANES_Y[dinoCarril]}%`;
	[
		btnDinoCarril0,
		btnDinoCarril1,
		btnDinoCarril2
	].forEach((b, idx) => {
		if (b) b.classList.toggle("activo", idx === dinoCarril);
	});
}
function obtenerBiomaDino() {
	if (dinoOleada >= 7) return 2;
	if (dinoOleada >= 4) return 1;
	return 0;
}
function actualizarHudDino() {
	const t = i18n[idiomaActual];
	const bioma = obtenerBiomaDino();
	if (lblDinoVidas) lblDinoVidas.textContent = t.dinoVidasTexto ? t.dinoVidasTexto(Math.max(0, dinoVidas)) : `Vidas: ${dinoVidas}`;
	if (lblDinoBioma) lblDinoBioma.textContent = t.dinoBiomaTexto ? t.dinoBiomaTexto(bioma, dinoOleada) : `🌿 Nv.${dinoOleada}`;
	if (lblDinoPuntos) lblDinoPuntos.textContent = t.dinoPuntosTexto ? t.dinoPuntosTexto(dinoPuntos) : `⭐ ${dinoPuntos}`;
	if (dinoAreaJuego) {
		dinoAreaJuego.classList.toggle("bioma-volcan", bioma === 1);
		dinoAreaJuego.classList.toggle("bioma-neon", bioma === 2);
	}
	if (dinoJugador) dinoJugador.classList.toggle("escudo-activo", dinoEscudo);
}
function reiniciarDinoUI() {
	detenerDinoLoop();
	limpiarPuertasDino();
	dinoVidas = 3;
	dinoPuntos = 0;
	dinoRacha = 0;
	dinoOleada = 1;
	dinoEscudo = false;
	dinoRondaResuelta = false;
	moverDinoCarril(2);
	const t = i18n[idiomaActual];
	if (dinoOperacion) dinoOperacion.textContent = idiomaActual === "es" ? "🦖 ¡Listo para correr!" : "🦖 Ready to run!";
	if (btnIniciarDino) {
		btnIniciarDino.style.display = "block";
		btnIniciarDino.textContent = t.dinoBtnIniciar || "🦖 ¡Correr con Dino!";
	}
	actualizarHudDino();
}
function abrirDinoJuego() {
	if (!modalDino) return;
	reproducirSonido("click");
	reiniciarDinoUI();
	modalDino.hidden = false;
}
var dinoLastTs = 0;
function iniciarDinoJuego() {
	reproducirSonido("saltoDino");
	if (dinoAnimFrameId) {
		cancelAnimationFrame(dinoAnimFrameId);
		dinoAnimFrameId = null;
	}
	if (btnIniciarDino) btnIniciarDino.style.display = "none";
	dinoVidas = 3;
	dinoPuntos = 0;
	dinoRacha = 0;
	dinoOleada = 1;
	dinoEscudo = false;
	dinoActivo = true;
	moverDinoCarril(2);
	actualizarHudDino();
	siguienteOleadaDino();
	dinoLastTs = performance.now();
	dinoAnimFrameId = requestAnimationFrame(bucleDinoAnimacion);
}
function siguienteOleadaDino() {
	if (!dinoActivo || dinoVidas <= 0 || !dinoAreaJuego) return;
	limpiarPuertasDino();
	dinoRondaResuelta = false;
	const { tTabla, fFactor, resp, opciones } = generarOperacionYSetFeria(3);
	dinoTablaActual = tTabla;
	dinoFactorActual = fFactor;
	dinoCorrecta = resp;
	if (dinoOperacion) dinoOperacion.textContent = `${tTabla} × ${fFactor} = ?`;
	const tags = [
		"☁️",
		"⚡",
		"🌵"
	];
	opciones.forEach((val, carrilIdx) => {
		const puerta = document.createElement("div");
		puerta.className = "dino-puerta";
		puerta.style.left = "108%";
		puerta.style.top = `${DINO_LANES_Y[carrilIdx]}%`;
		puerta.innerHTML = `
      <span class="dino-puerta-num">${val}</span>
      <span class="dino-puerta-tag">${tags[carrilIdx]}</span>
    `;
		dinoAreaJuego.appendChild(puerta);
		dinoPuertas.push({
			elem: puerta,
			val,
			carril: carrilIdx,
			x: 108,
			speed: .44 + Math.min(.45, dinoOleada * .045),
			procesada: false
		});
	});
}
function resolverChoqueDino(puertaElegida) {
	if (!dinoActivo || dinoRondaResuelta) return;
	dinoRondaResuelta = true;
	const t = i18n[idiomaActual];
	if (puertaElegida && puertaElegida.val === dinoCorrecta) {
		dinoRacha++;
		const biomaAntes = obtenerBiomaDino();
		dinoOleada++;
		const biomaDespues = obtenerBiomaDino();
		const pts = 10 + (dinoEscudo ? 5 : 0);
		dinoPuntos += pts;
		puntos += pts;
		aciertos++;
		puertaElegida.elem.style.background = "linear-gradient(145deg, #4ade80, #16a34a)";
		puertaElegida.elem.innerHTML = `<span style="font-size:26px;">⭐</span>`;
		if (dinoRacha > 0 && dinoRacha % 3 === 0 && !dinoEscudo) {
			dinoEscudo = true;
			reproducirSonido("turboDino");
			mostrarTextoFlotante(t.dinoMsjEscudo || "🛡️ ¡ESCUDO TURBO!", true, "34%");
		} else if (biomaDespues > biomaAntes) {
			reproducirSonido("turboDino");
			mostrarTextoFlotante(t.dinoMsjNuevoBioma ? t.dinoMsjNuevoBioma(biomaDespues) : "🌋 ¡NUEVO BIOMA!", true, "34%");
		} else {
			reproducirSonido("acierto");
			mostrarTextoFlotante(`🦖 +${pts} ⭐`, true, "36%");
		}
		vibrar([
			35,
			25,
			65
		]);
		actualizarHudDino();
		actualizarEstadisticas();
		guardarPuntajes();
	} else {
		dinoRacha = 0;
		registrarErrorArcade(dinoTablaActual, dinoFactorActual, puertaElegida ? puertaElegida.val : "☄️", "dino");
		if (dinoOperacion && dinoTablaActual && dinoFactorActual) dinoOperacion.textContent = `❌ ${dinoTablaActual} × ${dinoFactorActual} = ${dinoCorrecta}`;
		if (dinoEscudo) {
			dinoEscudo = false;
			reproducirSonido("turboDino");
			vibrar(70);
			mostrarTextoFlotante(`🛡️ ${dinoTablaActual} × ${dinoFactorActual} = ${dinoCorrecta}`, true, "36%");
			actualizarHudDino();
		} else {
			dinoVidas--;
			reproducirSonido("meteoritoDino");
			vibrar(130);
			if (puertaElegida) {
				puertaElegida.elem.style.background = "linear-gradient(145deg, #f87171, #b91c1c)";
				puertaElegida.elem.innerHTML = `<span style="font-size:26px;">☄️</span>`;
			}
			actualizarHudDino();
			if (dinoVidas <= 0) {
				finalizarDinoJuego();
				return;
			}
			mostrarTextoFlotante(`☄️ ${dinoTablaActual} × ${dinoFactorActual} = ${dinoCorrecta}`, false, "36%");
		}
	}
	const tId = setTimeout(() => {
		if (dinoActivo && dinoVidas > 0) siguienteOleadaDino();
	}, 560);
	dinoTimeouts.push(tId);
}
function finalizarDinoJuego() {
	detenerDinoLoop();
	limpiarPuertasDino();
	const t = i18n[idiomaActual];
	if (dinoOperacion) dinoOperacion.textContent = t.dinoFinPartida || "🦖 ¡CARRERA FINALIZADA!";
	reproducirSonido("victoria");
	dispararConfetiVictoria();
	mostrarTextoFlotante(`🦖 ${dinoPuntos} ⭐`, true, "34%");
	if (btnIniciarDino) {
		btnIniciarDino.style.display = "block";
		btnIniciarDino.textContent = t.dinoBtnReintentar || "🔄 ¡Correr de Nuevo!";
	}
}
function bucleDinoAnimacion(ts) {
	if (!dinoActivo) return;
	const tsNow = ts || performance.now();
	const dtScale = dinoLastTs ? Math.min(2.5, Math.max(.25, (tsNow - dinoLastTs) / 1e3 * 60)) : 1;
	dinoLastTs = tsNow;
	if (!dinoRondaResuelta && dinoPuertas.length > 0) {
		for (let i = 0; i < dinoPuertas.length; i++) {
			const p = dinoPuertas[i];
			p.x -= p.speed * dtScale;
			p.elem.style.left = `${p.x.toFixed(2)}%`;
		}
		const puertaLinea = dinoPuertas[0];
		if (puertaLinea && puertaLinea.x <= 21) resolverChoqueDino(dinoPuertas.find((p) => p.carril === dinoCarril) || puertaLinea);
	}
	dinoAnimFrameId = requestAnimationFrame(bucleDinoAnimacion);
}
if (btnDino) btnDino.addEventListener("click", abrirDinoJuego);
if (cerrarDino) cerrarDino.addEventListener("click", () => {
	if (modalDino) modalDino.hidden = true;
	detenerDinoLoop();
});
if (btnIniciarDino) btnIniciarDino.addEventListener("click", iniciarDinoJuego);
if (btnDinoCarril0) btnDinoCarril0.addEventListener("click", () => moverDinoCarril(0));
if (btnDinoCarril1) btnDinoCarril1.addEventListener("click", () => moverDinoCarril(1));
if (btnDinoCarril2) btnDinoCarril2.addEventListener("click", () => moverDinoCarril(2));
if (dinoAreaJuego) {
	dinoAreaJuego.querySelectorAll(".dino-carril-guia").forEach((guia) => {
		guia.addEventListener("pointerdown", (e) => {
			const c = parseInt(guia.getAttribute("data-dino-carril"), 10);
			if (!isNaN(c)) moverDinoCarril(c);
			dinoTouchStartY = e.clientY;
		});
	});
	dinoAreaJuego.addEventListener("pointermove", (e) => {
		if (dinoTouchStartY === null) return;
		const dy = e.clientY - dinoTouchStartY;
		if (dy < -24) {
			moverDinoCarril(dinoCarril - 1);
			dinoTouchStartY = e.clientY;
		} else if (dy > 24) {
			moverDinoCarril(dinoCarril + 1);
			dinoTouchStartY = e.clientY;
		}
	});
	dinoAreaJuego.addEventListener("pointerup", () => {
		dinoTouchStartY = null;
	});
	dinoAreaJuego.addEventListener("pointercancel", () => {
		dinoTouchStartY = null;
	});
}
window.addEventListener("keydown", (e) => {
	if (!modalDino || modalDino.hidden) return;
	if ([
		"ArrowUp",
		"ArrowDown",
		"Space"
	].includes(e.code) || e.key === " ") e.preventDefault();
	if (e.key === "ArrowUp" || e.key.toLowerCase() === "w") moverDinoCarril(dinoCarril - 1);
	if (e.key === "ArrowDown" || e.key.toLowerCase() === "s") moverDinoCarril(dinoCarril + 1);
	if (e.key === "1") moverDinoCarril(0);
	if (e.key === "2") moverDinoCarril(1);
	if (e.key === "3") moverDinoCarril(2);
	if ((e.code === "Space" || e.key === "Enter") && !dinoActivo) iniciarDinoJuego();
});
var modalCocodrilo = document.getElementById("modalCocodrilo");
var cerrarCocodrilo = document.getElementById("cerrarCocodrilo");
var lblCocodriloVidas = document.getElementById("lblCocodriloVidas");
var lblCocodriloNivel = document.getElementById("lblCocodriloNivel");
var lblCocodriloPuntos = document.getElementById("lblCocodriloPuntos");
var cocoPeligroBar = document.getElementById("cocoPeligroBar");
var cocoOperacion = document.getElementById("cocoOperacion");
var cocoFilasWrap = document.getElementById("cocoFilasWrap");
var cocoJugadorSprite = document.getElementById("cocoJugadorSprite");
var btnCocoOpc0 = document.getElementById("btnCocoOpc0");
var btnCocoOpc1 = document.getElementById("btnCocoOpc1");
var btnCocoOpc2 = document.getElementById("btnCocoOpc2");
var btnIniciarCocodrilo = document.getElementById("btnIniciarCocodrilo");
var COCO_PASOS_TOTAL = 5;
var cocoActivo = false;
var cocoVidas = 3;
var cocoPuntos = 0;
var cocoRio = 1;
var cocoPaso = 0;
var cocoTablaActual = 5;
var cocoFactorActual = 6;
var cocoCorrecta = 0;
var cocoOpcionesActuales = [];
var cocoRondaBloqueada = false;
var cocoPeligroPct = 0;
var cocoAnimFrameId = null;
var cocoUltimoTick = 0;
var cocoTimeouts = [];
function detenerCocodriloLoop() {
	cocoActivo = false;
	if (cocoAnimFrameId) {
		cancelAnimationFrame(cocoAnimFrameId);
		cocoAnimFrameId = null;
	}
	cocoTimeouts.forEach((id) => clearTimeout(id));
	cocoTimeouts = [];
}
function actualizarBotonesCocodrilo() {
	const btns = [
		btnCocoOpc0,
		btnCocoOpc1,
		btnCocoOpc2
	];
	const nums = [
		"1️⃣",
		"2️⃣",
		"3️⃣"
	];
	btns.forEach((b, idx) => {
		if (!b) return;
		const val = cocoOpcionesActuales[idx];
		b.textContent = typeof val === "number" ? `${nums[idx]} ${val}` : `${nums[idx]} —`;
		b.disabled = !cocoActivo || cocoRondaBloqueada || typeof val !== "number";
	});
}
function actualizarHudCocodrilo() {
	const t = i18n[idiomaActual] || i18n.es;
	if (lblCocodriloVidas) lblCocodriloVidas.textContent = t.cocodriloVidasTexto ? t.cocodriloVidasTexto(Math.max(0, cocoVidas)) : `Vidas: ${cocoVidas}`;
	if (lblCocodriloNivel) {
		const pasoMostrar = Math.min(COCO_PASOS_TOTAL, cocoPaso + 1);
		lblCocodriloNivel.textContent = t.cocodriloNivelTexto ? t.cocodriloNivelTexto(cocoRio, pasoMostrar, COCO_PASOS_TOTAL) : `🐊 ${cocoRio} · ${pasoMostrar}/${COCO_PASOS_TOTAL}`;
	}
	if (lblCocodriloPuntos) lblCocodriloPuntos.textContent = t.cocodriloPuntosTexto ? t.cocodriloPuntosTexto(cocoPuntos) : `⭐ ${cocoPuntos}`;
	if (cocoPeligroBar) cocoPeligroBar.style.width = `${Math.max(0, Math.min(100, cocoPeligroPct)).toFixed(1)}%`;
	if (cocoJugadorSprite) cocoJugadorSprite.textContent = avatarActual || "🦖";
}
function renderizarRioCocodrilo() {
	if (!cocoFilasWrap) return;
	cocoFilasWrap.replaceChildren();
	for (let fila = 0; fila < COCO_PASOS_TOTAL; fila++) {
		const carril = document.createElement("div");
		carril.className = "coco-carril";
		if (cocoActivo && fila === cocoPaso) carril.classList.add("actual");
		else if (fila < cocoPaso) carril.classList.add("superada");
		for (let col = 0; col < 3; col++) {
			const piedra = document.createElement("button");
			piedra.type = "button";
			piedra.className = "coco-piedra";
			if (cocoActivo && fila === cocoPaso) {
				const val = cocoOpcionesActuales[col];
				piedra.textContent = typeof val === "number" ? String(val) : "🪵";
				piedra.addEventListener("click", () => elegirPiedraCocodrilo(col, piedra));
			} else if (fila < cocoPaso) {
				piedra.textContent = col === 1 ? avatarActual && fila === cocoPaso - 1 ? avatarActual : "✅" : "🪷";
				piedra.disabled = true;
			} else {
				piedra.textContent = "🪵";
				piedra.disabled = true;
			}
			carril.appendChild(piedra);
		}
		if (fila !== cocoPaso || !cocoActivo) {
			if ((fila + cocoRio) % 2 === 0) {
				const croc = document.createElement("span");
				croc.className = "coco-croc-patrulla";
				croc.textContent = "🐊";
				carril.appendChild(croc);
			}
		}
		cocoFilasWrap.appendChild(carril);
	}
	if (cocoJugadorSprite) cocoJugadorSprite.style.visibility = !cocoActivo || cocoPaso === 0 ? "visible" : "hidden";
}
function reiniciarCocodriloUI() {
	detenerCocodriloLoop();
	cocoVidas = 3;
	cocoPuntos = 0;
	cocoRio = 1;
	cocoPaso = 0;
	cocoOpcionesActuales = [];
	cocoRondaBloqueada = false;
	cocoPeligroPct = 0;
	const t = i18n[idiomaActual] || i18n.es;
	if (cocoOperacion) cocoOperacion.textContent = t.cocodriloListo || "🐊 ¡Salta hacia el tesoro!";
	if (btnIniciarCocodrilo) {
		btnIniciarCocodrilo.style.display = "block";
		btnIniciarCocodrilo.textContent = t.cocodriloBtnIniciar || "🐊 ¡Cruzar el Río!";
	}
	renderizarRioCocodrilo();
	actualizarBotonesCocodrilo();
	actualizarHudCocodrilo();
}
function abrirCocodriloJuego() {
	if (!modalCocodrilo) return;
	reproducirSonido("click");
	reiniciarCocodriloUI();
	modalCocodrilo.hidden = false;
}
function siguienteSaltoCocodrilo() {
	if (!cocoActivo || cocoVidas <= 0) return;
	cocoRondaBloqueada = false;
	cocoPeligroPct = 0;
	const { tTabla, fFactor, resp, opciones } = generarOperacionYSetFeria(3);
	cocoTablaActual = tTabla;
	cocoFactorActual = fFactor;
	cocoCorrecta = resp;
	cocoOpcionesActuales = opciones;
	if (cocoOperacion) cocoOperacion.textContent = `${tTabla} × ${fFactor} = ?`;
	renderizarRioCocodrilo();
	actualizarBotonesCocodrilo();
	actualizarHudCocodrilo();
}
function elegirPiedraCocodrilo(colIdx, piedraEl) {
	if (!cocoActivo || cocoRondaBloqueada) return;
	const valor = cocoOpcionesActuales[colIdx];
	if (typeof valor !== "number") return;
	cocoRondaBloqueada = true;
	actualizarBotonesCocodrilo();
	const t = i18n[idiomaActual] || i18n.es;
	const carrilActual = cocoFilasWrap ? cocoFilasWrap.children[cocoPaso] : null;
	const piedraObjetivo = piedraEl || (carrilActual ? carrilActual.children[colIdx] : null);
	if (valor === cocoCorrecta) {
		const pts = 15 + (cocoPeligroPct < 45 ? 10 : cocoPeligroPct < 75 ? 5 : 0);
		cocoPuntos += pts;
		puntos += pts;
		aciertos++;
		if (piedraObjetivo) piedraObjetivo.classList.add("elegida-ok");
		cocoPaso++;
		if (cocoPaso >= COCO_PASOS_TOTAL) {
			cocoPuntos += 35;
			puntos += 35;
			reproducirSonido("orillaRio");
			vibrar([
				40,
				30,
				70
			]);
			mostrarTextoFlotante(t.cocodriloMsjRioSuperado ? t.cocodriloMsjRioSuperado(cocoRio) : `🏝️ +35 ⭐`, true, "34%");
			cocoRio++;
			cocoPaso = 0;
		} else {
			reproducirSonido("saltoAgua");
			vibrar(35);
			mostrarTextoFlotante(t.cocodriloMsjSalto ? t.cocodriloMsjSalto(pts) : `🪵 +${pts} ⭐`, true, "36%");
		}
		actualizarHudCocodrilo();
		actualizarEstadisticas();
		guardarPuntajes();
		verificarInsignias();
		const tid = setTimeout(() => {
			if (cocoActivo && cocoVidas > 0) siguienteSaltoCocodrilo();
		}, 480);
		cocoTimeouts.push(tid);
	} else {
		if (piedraObjetivo) piedraObjetivo.classList.add("elegida-err");
		registrarErrorArcade(cocoTablaActual, cocoFactorActual, valor, "cocodrilo");
		perderVidaCocodrilo(`🐊 ${cocoTablaActual} × ${cocoFactorActual} = ${cocoCorrecta}`);
	}
}
function perderVidaCocodrilo(motivo) {
	cocoVidas--;
	reproducirSonido("mordidaCocodrilo");
	vibrar(130);
	actualizarHudCocodrilo();
	if (cocoOperacion && cocoTablaActual && cocoFactorActual) cocoOperacion.textContent = `❌ ${cocoTablaActual} × ${cocoFactorActual} = ${cocoCorrecta}`;
	if (cocoVidas <= 0) {
		finalizarCocodriloJuego();
		return;
	}
	mostrarTextoFlotante(motivo || `🐊 ${cocoTablaActual} × ${cocoFactorActual} = ${cocoCorrecta}`, false, "36%");
	const tid = setTimeout(() => {
		if (cocoActivo && cocoVidas > 0) siguienteSaltoCocodrilo();
	}, 850);
	cocoTimeouts.push(tid);
}
function finalizarCocodriloJuego() {
	detenerCocodriloLoop();
	const t = i18n[idiomaActual] || i18n.es;
	if (cocoOperacion) cocoOperacion.textContent = t.cocodriloFinPartida || "🐊 ¡FIN DE LA TRAVESÍA!";
	actualizarBotonesCocodrilo();
	reproducirSonido("victoria");
	dispararConfetiVictoria();
	mostrarTextoFlotante(`🐊 ${cocoPuntos} ⭐`, true, "34%");
	if (btnIniciarCocodrilo) {
		btnIniciarCocodrilo.style.display = "block";
		btnIniciarCocodrilo.textContent = t.cocodriloBtnReintentar || "🔄 ¡Cruzar de Nuevo!";
	}
}
function bucleCocodriloAnimacion(ts) {
	if (!cocoActivo) return;
	if (!cocoUltimoTick) cocoUltimoTick = ts;
	const dt = Math.min(.08, (ts - cocoUltimoTick) / 1e3);
	cocoUltimoTick = ts;
	if (!cocoRondaBloqueada) {
		const duracionSeg = Math.max(3.6, 8.5 - (cocoRio - 1) * .75);
		cocoPeligroPct += dt / duracionSeg * 100;
		if (cocoPeligroBar) cocoPeligroBar.style.width = `${Math.min(100, cocoPeligroPct).toFixed(1)}%`;
		if (cocoPeligroPct >= 100) {
			cocoRondaBloqueada = true;
			actualizarBotonesCocodrilo();
			registrarErrorArcade(cocoTablaActual, cocoFactorActual, "⏱️", "cocodrilo");
			perderVidaCocodrilo(`⏱️ ${cocoTablaActual} × ${cocoFactorActual} = ${cocoCorrecta}`);
		}
	}
	cocoAnimFrameId = requestAnimationFrame(bucleCocodriloAnimacion);
}
function iniciarCocodriloJuego() {
	reproducirSonido("saltoAgua");
	if (btnIniciarCocodrilo) btnIniciarCocodrilo.style.display = "none";
	cocoVidas = 3;
	cocoPuntos = 0;
	cocoRio = 1;
	cocoPaso = 0;
	cocoPeligroPct = 0;
	cocoRondaBloqueada = false;
	cocoUltimoTick = 0;
	cocoActivo = true;
	siguienteSaltoCocodrilo();
	cocoAnimFrameId = requestAnimationFrame(bucleCocodriloAnimacion);
}
if (cerrarCocodrilo) cerrarCocodrilo.addEventListener("click", () => {
	if (modalCocodrilo) modalCocodrilo.hidden = true;
	detenerCocodriloLoop();
});
if (btnIniciarCocodrilo) btnIniciarCocodrilo.addEventListener("click", iniciarCocodriloJuego);
[
	btnCocoOpc0,
	btnCocoOpc1,
	btnCocoOpc2
].forEach((b, idx) => {
	if (b) b.addEventListener("click", () => elegirPiedraCocodrilo(idx, null));
});
window.addEventListener("keydown", (e) => {
	if (!modalCocodrilo || modalCocodrilo.hidden) return;
	if ([
		"ArrowLeft",
		"ArrowDown",
		"ArrowRight",
		"Space"
	].includes(e.code) || e.key === " ") e.preventDefault();
	if ((e.code === "Space" || e.key === "Enter") && !cocoActivo) {
		iniciarCocodriloJuego();
		return;
	}
	if (!cocoActivo || cocoRondaBloqueada) return;
	if (e.key === "1" || e.key === "ArrowLeft") elegirPiedraCocodrilo(0, null);
	if (e.key === "2" || e.key === "ArrowDown" || e.key === "ArrowUp") elegirPiedraCocodrilo(1, null);
	if (e.key === "3" || e.key === "ArrowRight") elegirPiedraCocodrilo(2, null);
});
var modalJefeFinal = document.getElementById("modalJefeFinal");
var cerrarJefeFinal = document.getElementById("cerrarJefeFinal");
var lblJefeVidas = document.getElementById("lblJefeVidas");
var lblJefeEtapa = document.getElementById("lblJefeEtapa");
var lblJefePuntos = document.getElementById("lblJefePuntos");
var jefeArena = document.getElementById("jefeArena");
var jefeNombreTag = document.getElementById("jefeNombreTag");
var jefeHpTexto = document.getElementById("jefeHpTexto");
var jefeHpFill = document.getElementById("jefeHpFill");
var jefeCargaFill = document.getElementById("jefeCargaFill");
var jefeHeroeSprite = document.getElementById("jefeHeroeSprite");
var jefeSuperBadge = document.getElementById("jefeSuperBadge");
var jefeSprite = document.getElementById("jefeSprite");
var jefeEstadoBadge = document.getElementById("jefeEstadoBadge");
var jefeOperacion = document.getElementById("jefeOperacion");
var btnJefeOpc0 = document.getElementById("btnJefeOpc0");
var btnJefeOpc1 = document.getElementById("btnJefeOpc1");
var btnJefeOpc2 = document.getElementById("btnJefeOpc2");
var btnJefeOpc3 = document.getElementById("btnJefeOpc3");
var btnIniciarJefeFinal = document.getElementById("btnIniciarJefeFinal");
var JEFE_CONFIGS = [
	{
		sprite: "🐉",
		hpMax: 100
	},
	{
		sprite: "🗿",
		hpMax: 140
	},
	{
		sprite: "👾",
		hpMax: 180
	}
];
var jefeActivo = false;
var jefeVidas = 3;
var jefePuntos = 0;
var jefeEtapa = 1;
var jefeHp = 100;
var jefeHpMax = 100;
var jefeCargaPct = 0;
var jefeComboSuper = 0;
var jefeFuriaActiva = false;
var jefeTablaActual = 5;
var jefeFactorActual = 6;
var jefeCorrecta = 0;
var jefeOpcionesActuales = [];
var jefeRondaBloqueada = false;
var jefeAnimFrameId = null;
var jefeUltimoTick = 0;
var jefeTimeouts = [];
function detenerJefeFinalLoop() {
	jefeActivo = false;
	if (jefeAnimFrameId) {
		cancelAnimationFrame(jefeAnimFrameId);
		jefeAnimFrameId = null;
	}
	jefeTimeouts.forEach((id) => clearTimeout(id));
	jefeTimeouts = [];
}
function lanzarDanioFlotanteJefe(texto, color = "#fde047") {
	if (!jefeArena) return;
	const el = document.createElement("div");
	el.className = "jefe-dmg-float";
	el.style.left = "70%";
	el.style.top = "46%";
	el.style.color = color;
	el.textContent = texto;
	jefeArena.appendChild(el);
	setTimeout(() => el.remove(), 750);
}
function actualizarBotonesJefeFinal() {
	[
		btnJefeOpc0,
		btnJefeOpc1,
		btnJefeOpc2,
		btnJefeOpc3
	].forEach((b, idx) => {
		if (!b) return;
		const val = jefeOpcionesActuales[idx];
		const spanVal = b.querySelector(".jefe-opc-val");
		if (spanVal) spanVal.textContent = typeof val === "number" ? String(val) : "—";
		b.disabled = !jefeActivo || jefeRondaBloqueada || typeof val !== "number";
	});
}
function actualizarHudJefeFinal() {
	const t = i18n[idiomaActual] || i18n.es;
	const cfgIdx = (jefeEtapa - 1) % JEFE_CONFIGS.length;
	const cfg = JEFE_CONFIGS[cfgIdx];
	const nombres = t.jefeNombres || [
		"🐉 Dragón Numérico",
		"🗿 Gólem de Hierro",
		"👾 Titán Galáctico"
	];
	const nomBase = nombres[cfgIdx] || nombres[0];
	const tierSuffix = jefeEtapa > JEFE_CONFIGS.length ? ` Nv.${jefeEtapa}` : "";
	if (lblJefeVidas) lblJefeVidas.textContent = t.jefeVidasTexto ? t.jefeVidasTexto(Math.max(0, jefeVidas)) : `Vidas: ${jefeVidas}`;
	if (lblJefeEtapa) lblJefeEtapa.textContent = t.jefeEtapaTexto ? t.jefeEtapaTexto(jefeEtapa) : `⚔️ Jefe ${jefeEtapa}`;
	if (lblJefePuntos) lblJefePuntos.textContent = t.jefePuntosTexto ? t.jefePuntosTexto(jefePuntos) : `⭐ ${jefePuntos}`;
	if (jefeNombreTag) jefeNombreTag.textContent = `${nomBase}${tierSuffix}`;
	if (jefeSprite) jefeSprite.textContent = cfg.sprite;
	if (jefeHpTexto) jefeHpTexto.textContent = `HP: ${Math.max(0, jefeHp)}/${jefeHpMax}`;
	if (jefeHpFill) jefeHpFill.style.width = `${Math.max(0, Math.min(100, jefeHp / Math.max(1, jefeHpMax) * 100)).toFixed(1)}%`;
	if (jefeCargaFill) jefeCargaFill.style.width = `${Math.max(0, Math.min(100, jefeCargaPct)).toFixed(1)}%`;
	if (jefeHeroeSprite) jefeHeroeSprite.textContent = avatarActual || "🦖";
	if (jefeSuperBadge) {
		const esSuper = jefeComboSuper >= 3;
		jefeSuperBadge.classList.toggle("listo", esSuper);
		jefeSuperBadge.textContent = esSuper ? t.jefeSuperListo || "⚡ ¡SUPER x2!" : `⚡ ${jefeComboSuper}/3`;
	}
	if (jefeEstadoBadge) jefeEstadoBadge.textContent = jefeFuriaActiva ? t.jefeEstadoFuria || "🔥 ¡FURIA!" : t.jefeEstadoNormal || "🛡️ NORMAL";
	if (jefeArena) jefeArena.classList.toggle("furia", jefeFuriaActiva);
}
function configurarEtapaJefe(etapa) {
	jefeEtapa = etapa;
	const cfgIdx = (etapa - 1) % JEFE_CONFIGS.length;
	const vuelta = Math.floor((etapa - 1) / JEFE_CONFIGS.length);
	jefeHpMax = JEFE_CONFIGS[cfgIdx].hpMax + vuelta * 40;
	jefeHp = jefeHpMax;
	jefeCargaPct = 0;
	jefeFuriaActiva = false;
	actualizarHudJefeFinal();
}
function reiniciarJefeFinalUI() {
	detenerJefeFinalLoop();
	jefeVidas = 3;
	jefePuntos = 0;
	jefeComboSuper = 0;
	jefeOpcionesActuales = [];
	jefeRondaBloqueada = false;
	configurarEtapaJefe(1);
	const t = i18n[idiomaActual] || i18n.es;
	if (jefeOperacion) jefeOperacion.textContent = t.jefeListo || "⚔️ ¡Prepárate para la batalla!";
	if (btnIniciarJefeFinal) {
		btnIniciarJefeFinal.style.display = "block";
		btnIniciarJefeFinal.textContent = t.jefeBtnIniciar || "⚔️ ¡Desafiar al Jefe Final!";
	}
	actualizarBotonesJefeFinal();
	actualizarHudJefeFinal();
}
function abrirJefeFinalJuego() {
	if (!modalJefeFinal) return;
	reproducirSonido("click");
	reiniciarJefeFinalUI();
	modalJefeFinal.hidden = false;
}
function siguienteAtaqueJefe() {
	if (!jefeActivo || jefeVidas <= 0) return;
	jefeRondaBloqueada = false;
	const { tTabla, fFactor, resp, opciones } = generarOperacionYSetFeria(4);
	jefeTablaActual = tTabla;
	jefeFactorActual = fFactor;
	jefeCorrecta = resp;
	jefeOpcionesActuales = opciones;
	if (jefeOperacion) jefeOperacion.textContent = `${tTabla} × ${fFactor} = ?`;
	actualizarBotonesJefeFinal();
	actualizarHudJefeFinal();
}
function elegirAtaqueJefe(idx) {
	if (!jefeActivo || jefeRondaBloqueada) return;
	const valor = jefeOpcionesActuales[idx];
	if (typeof valor !== "number") return;
	jefeRondaBloqueada = true;
	actualizarBotonesJefeFinal();
	const t = i18n[idiomaActual] || i18n.es;
	if (valor === jefeCorrecta) {
		const esSuper = jefeComboSuper >= 3;
		const dmg = esSuper ? 40 : 20;
		const pts = esSuper ? 30 : 15;
		jefeComboSuper = esSuper ? 0 : jefeComboSuper + 1;
		jefeHp = Math.max(0, jefeHp - dmg);
		jefeCargaPct = Math.max(0, jefeCargaPct - (esSuper ? 45 : 28));
		jefePuntos += pts;
		puntos += pts;
		aciertos++;
		if (jefeHeroeSprite) {
			jefeHeroeSprite.classList.add("atacando");
			setTimeout(() => jefeHeroeSprite.classList.remove("atacando"), 180);
		}
		if (jefeSprite) {
			jefeSprite.classList.add("herido");
			setTimeout(() => jefeSprite.classList.remove("herido"), 220);
		}
		if (esSuper) {
			reproducirSonido("superGolpeJefe");
			vibrar([
				45,
				25,
				80
			]);
			lanzarDanioFlotanteJefe(`-${dmg} ⚡`, "#facc15");
			mostrarTextoFlotante(t.jefeMsjSuper ? t.jefeMsjSuper(dmg) : `⚡ -${dmg} HP!`, true, "34%");
		} else {
			reproducirSonido("golpeJefe");
			vibrar(40);
			lanzarDanioFlotanteJefe(`-${dmg} 💥`, "#fb923c");
			mostrarTextoFlotante(`⚔️ +${pts} ⭐`, true, "36%");
		}
		if (jefeHp > 0 && jefeHp <= jefeHpMax * .5 && !jefeFuriaActiva) {
			jefeFuriaActiva = true;
			reproducirSonido("rugidoJefe");
			mostrarTextoFlotante(t.jefeMsjFuria || "🔥 ¡FURIA!", false, "28%");
		}
		if (jefeHp <= 0) {
			const cfgIdx = (jefeEtapa - 1) % JEFE_CONFIGS.length;
			const nombres = t.jefeNombres || [
				"🐉 Dragón Numérico",
				"🗿 Gólem de Hierro",
				"👾 Titán Galáctico"
			];
			const nomJefe = nombres[cfgIdx] || nombres[0];
			jefePuntos += 50;
			puntos += 50;
			reproducirSonido("victoria");
			if (jefeEtapa >= 3) dispararConfetiVictoria();
			mostrarTextoFlotante(t.jefeMsjDerrotado ? t.jefeMsjDerrotado(nomJefe) : `🏆 +50 ⭐`, true, "32%");
			actualizarHudJefeFinal();
			actualizarEstadisticas();
			guardarPuntajes();
			verificarInsignias();
			const tid = setTimeout(() => {
				if (!jefeActivo || jefeVidas <= 0) return;
				configurarEtapaJefe(jefeEtapa + 1);
				siguienteAtaqueJefe();
			}, 900);
			jefeTimeouts.push(tid);
			return;
		}
		actualizarHudJefeFinal();
		actualizarEstadisticas();
		guardarPuntajes();
		verificarInsignias();
		const tid = setTimeout(() => {
			if (jefeActivo && jefeVidas > 0) siguienteAtaqueJefe();
		}, 340);
		jefeTimeouts.push(tid);
	} else {
		jefeComboSuper = 0;
		registrarErrorArcade(jefeTablaActual, jefeFactorActual, valor, "jefe");
		recibirGolpeJefeFinal(`💥 ${jefeTablaActual} × ${jefeFactorActual} = ${jefeCorrecta}`);
	}
}
function recibirGolpeJefeFinal(motivo) {
	jefeVidas--;
	jefeCargaPct = 0;
	reproducirSonido("rugidoJefe");
	vibrar(140);
	if (jefeArena) {
		jefeArena.classList.add("sacudir");
		setTimeout(() => jefeArena.classList.remove("sacudir"), 300);
	}
	actualizarHudJefeFinal();
	if (jefeOperacion && jefeTablaActual && jefeFactorActual) jefeOperacion.textContent = `❌ ${jefeTablaActual} × ${jefeFactorActual} = ${jefeCorrecta}`;
	if (jefeVidas <= 0) {
		finalizarJefeFinalJuego();
		return;
	}
	mostrarTextoFlotante(motivo || `💥 ${jefeTablaActual} × ${jefeFactorActual} = ${jefeCorrecta}`, false, "36%");
	const tid = setTimeout(() => {
		if (jefeActivo && jefeVidas > 0) siguienteAtaqueJefe();
	}, 850);
	jefeTimeouts.push(tid);
}
function finalizarJefeFinalJuego() {
	detenerJefeFinalLoop();
	const t = i18n[idiomaActual] || i18n.es;
	if (jefeOperacion) jefeOperacion.textContent = t.jefeFinPartida || "🏁 ¡BATALLA FINALIZADA!";
	actualizarBotonesJefeFinal();
	reproducirSonido("victoria");
	dispararConfetiVictoria();
	mostrarTextoFlotante(`🐉 ${jefePuntos} ⭐`, true, "34%");
	if (btnIniciarJefeFinal) {
		btnIniciarJefeFinal.style.display = "block";
		btnIniciarJefeFinal.textContent = t.jefeBtnReintentar || "🔄 ¡Batallar de Nuevo!";
	}
}
function bucleJefeFinalAnimacion(ts) {
	if (!jefeActivo) return;
	if (!jefeUltimoTick) jefeUltimoTick = ts;
	const dt = Math.min(.08, (ts - jefeUltimoTick) / 1e3);
	jefeUltimoTick = ts;
	if (!jefeRondaBloqueada) {
		const baseSeg = Math.max(4, 8.2 - (jefeEtapa - 1) * .6);
		const duracionSeg = jefeFuriaActiva ? baseSeg * .72 : baseSeg;
		jefeCargaPct += dt / duracionSeg * 100;
		if (jefeCargaFill) jefeCargaFill.style.width = `${Math.min(100, jefeCargaPct).toFixed(1)}%`;
		if (jefeCargaPct >= 100) {
			jefeRondaBloqueada = true;
			jefeComboSuper = 0;
			actualizarBotonesJefeFinal();
			registrarErrorArcade(jefeTablaActual, jefeFactorActual, "⏱️", "jefe");
			recibirGolpeJefeFinal(`⏱️ ${jefeTablaActual} × ${jefeFactorActual} = ${jefeCorrecta}`);
		}
	}
	jefeAnimFrameId = requestAnimationFrame(bucleJefeFinalAnimacion);
}
function iniciarJefeFinalJuego() {
	reproducirSonido("rugidoJefe");
	if (btnIniciarJefeFinal) btnIniciarJefeFinal.style.display = "none";
	jefeVidas = 3;
	jefePuntos = 0;
	jefeComboSuper = 0;
	jefeRondaBloqueada = false;
	jefeUltimoTick = 0;
	jefeActivo = true;
	configurarEtapaJefe(1);
	siguienteAtaqueJefe();
	jefeAnimFrameId = requestAnimationFrame(bucleJefeFinalAnimacion);
}
if (cerrarJefeFinal) cerrarJefeFinal.addEventListener("click", () => {
	if (modalJefeFinal) modalJefeFinal.hidden = true;
	detenerJefeFinalLoop();
});
if (btnIniciarJefeFinal) btnIniciarJefeFinal.addEventListener("click", iniciarJefeFinalJuego);
[
	btnJefeOpc0,
	btnJefeOpc1,
	btnJefeOpc2,
	btnJefeOpc3
].forEach((b, idx) => {
	if (b) b.addEventListener("click", () => elegirAtaqueJefe(idx));
});
window.addEventListener("keydown", (e) => {
	if (!modalJefeFinal || modalJefeFinal.hidden) return;
	if (e.code === "Space" || e.key === " ") e.preventDefault();
	if ((e.code === "Space" || e.key === "Enter") && !jefeActivo) {
		iniciarJefeFinalJuego();
		return;
	}
	if (!jefeActivo || jefeRondaBloqueada) return;
	if ([
		"1",
		"2",
		"3",
		"4"
	].includes(e.key)) elegirAtaqueJefe(parseInt(e.key, 10) - 1);
});
botonSonido.addEventListener("click", toggleSonido);
var menuSelectorTema = document.getElementById("menuSelectorTema");
if (btnCambiarTema) btnCambiarTema.addEventListener("click", (e) => {
	e.stopPropagation();
	reproducirSonido("click");
	if (menuSelectorTema) {
		actualizarMenuSelectorTema();
		menuSelectorTema.hidden = !menuSelectorTema.hidden;
	} else cambiarTemaGlobal();
});
if (menuSelectorTema) {
	menuSelectorTema.querySelectorAll(".opcion-tema-item").forEach((btn) => {
		btn.addEventListener("click", (e) => {
			e.stopPropagation();
			seleccionarTemaGlobal(btn.getAttribute("data-tema-opcion"));
		});
	});
	document.addEventListener("click", (e) => {
		if (!menuSelectorTema.hidden && !menuSelectorTema.contains(e.target) && e.target !== btnCambiarTema) menuSelectorTema.hidden = true;
	});
}
botonIdioma.addEventListener("click", toggleIdioma);
if (botonModo) botonModo.addEventListener("click", cambiarModoTiempo);
botonHistorial.addEventListener("click", () => abrirModalHistorial("todo"));
cerrarHistorial.addEventListener("click", () => modalHistorial.hidden = true);
if (modalHistorial) modalHistorial.addEventListener("click", (e) => {
	if (e.target === modalHistorial) modalHistorial.hidden = true;
});
limpiarHistorialBtn.addEventListener("click", limpiarHistorial);
compartirHistorialBtn.addEventListener("click", compartirResultados);
botonRevancha.addEventListener("click", iniciarRevancha);
cardPuntos.addEventListener("click", () => abrirModalHistorial("puntos"));
cardAciertos.addEventListener("click", () => abrirModalHistorial("aciertos"));
cardRacha.addEventListener("click", () => abrirModalHistorial("racha"));
cardInsignias.addEventListener("click", () => {
	modalInsignias.hidden = false;
	renderizarInsigniasUI();
});
cerrarInsignias.addEventListener("click", () => modalInsignias.hidden = true);
btnCerrarInsigniasModal.addEventListener("click", () => modalInsignias.hidden = true);
btnAbrirAvatares.addEventListener("click", () => {
	modalAvatares.hidden = false;
	renderizarAvataresDisponibles();
});
cerrarAvatares.addEventListener("click", () => modalAvatares.hidden = true);
if (btnMinijuego) btnMinijuego.addEventListener("click", abrirMinijuego);
cerrarMinijuego.addEventListener("click", () => modalMinijuego.hidden = true);
btnMiniVerdadero.addEventListener("click", () => evaluarMinijuego(true));
btnMiniFalso.addEventListener("click", () => evaluarMinijuego(false));
btnMiniSiguiente.addEventListener("click", () => {
	reproducirSonido("click");
	generarNuevoRetoMinijuego();
});
if (btnModoDesafio) btnModoDesafio.addEventListener("click", abrirDesafioRelampago);
cerrarDesafio.addEventListener("click", () => {
	if (desafioTimer) clearInterval(desafioTimer);
	desafioActivo = false;
	modalDesafio.hidden = true;
});
btnIniciarDesafio.addEventListener("click", iniciarDesafioRelampago);
btnCopiarCodigo.addEventListener("click", copiarCodigoRespaldo);
btnPegarCodigo.addEventListener("click", restaurarDesdeCodigoTexto);
if (btnAbrirActivacion) btnAbrirActivacion.addEventListener("click", () => {
	reproducirSonido("click");
	if (modalHistorial) modalHistorial.hidden = true;
	mostrarModalActivacion(true);
});
if (inputCodigoActivacion) inputCodigoActivacion.addEventListener("keydown", (e) => {
	if (e.key === "Enter") {
		e.preventDefault();
		validarCodigoActivacion();
	}
});
if (btnValidarActivacion) btnValidarActivacion.addEventListener("click", validarCodigoActivacion);
if (btnCerrarActivacion) btnCerrarActivacion.addEventListener("click", cerrarModalActivacionSiPermitido);
if (btnCerrarActivacionHeader) btnCerrarActivacionHeader.addEventListener("click", cerrarModalActivacionSiPermitido);
if (modalActivacion) modalActivacion.addEventListener("click", (e) => {
	if (e.target === modalActivacion) cerrarModalActivacionSiPermitido();
});
btnResetTestActivacion.addEventListener("click", () => {
	activado = false;
	girosRealizados = 0;
	actualizarEstadoBotonActivacionUI();
	actualizarVistaModalActivacion();
	guardarPuntajes();
	modalHistorial.hidden = true;
	mostrarTextoFlotante(idiomaActual === "es" ? "🛠️ [TEST] Activación reseteada" : "🛠️ [TEST] Activation reset", true, "40%");
});
inputNombre.addEventListener("input", (e) => {
	const val = e.target.value;
	if (inputNombreModal) inputNombreModal.value = val;
	nombre = val.trim();
	guardarPuntajes();
});
selectorTabla.addEventListener("change", () => {
	const val = selectorTabla.value;
	const num = parseInt(val, 10);
	if (val !== "mixto" && !isNaN(num) && num >= 1 && num <= TOTAL) tabla = num;
	historialFactoresRecientes = [];
	factor = 1;
	actualizarBadgeTablaActiva();
	if (typeof sincronizarTablaEnduro51 === "function") sincronizarTablaEnduro51(val);
	guardarPuntajes();
});
botonGirar.addEventListener("click", girarRuleta);
botonSiguiente.addEventListener("click", girarRuleta);
document.getElementById("reiniciar").addEventListener("click", reiniciarPuntajes);
modalHistorial.hidden = true;
modalActivacion.hidden = true;
modalInsignias.hidden = true;
modalAvatares.hidden = true;
modalMinijuego.hidden = true;
modalDesafio.hidden = true;
if (typeof modalGlobos !== "undefined" && modalGlobos) modalGlobos.hidden = true;
if (typeof modalTopos !== "undefined" && modalTopos) modalTopos.hidden = true;
if (typeof modalNitro !== "undefined" && modalNitro) modalNitro.hidden = true;
if (typeof modalGalactica !== "undefined" && modalGalactica) modalGalactica.hidden = true;
if (typeof modalFeria !== "undefined" && modalFeria) modalFeria.hidden = true;
if (typeof modalDino !== "undefined" && modalDino) modalDino.hidden = true;
if (typeof modalCocodrilo !== "undefined" && modalCocodrilo) modalCocodrilo.hidden = true;
if (typeof modalJefeFinal !== "undefined" && modalJefeFinal) modalJefeFinal.hidden = true;
actualizarSelectorTablas();
cargarPuntajes();
try {
	if (!localStorage.getItem(CLAVE_PUNTAJES)) selectorTabla.value = "mixto";
} catch (_) {
	selectorTabla.value = "mixto";
}
if (selectorTabla.value !== "mixto") {
	const num = parseInt(selectorTabla.value, 10);
	tabla = !isNaN(num) && num >= 1 && num <= TOTAL ? num : 2;
}
actualizarBadgeTablaActiva();
renderizarMisionesDiariasUI();
renderizarAlbumCoronasUI();
dibujar();
document.querySelectorAll("#historialTabsBar [data-historial-tab]").forEach((btn) => {
	btn.addEventListener("click", () => {
		reproducirSonido("click");
		cambiarTabHistorial(btn.getAttribute("data-historial-tab"));
	});
});
document.getElementById("btnTipSinReloj")?.addEventListener("click", () => {
	reproducirSonido("click");
	modoTiempo = 0;
	actualizarBotonModoUI();
	guardarPuntajes();
	const avisoPedEl = document.getElementById("avisoSugerenciaPedagogica");
	if (avisoPedEl) avisoPedEl.hidden = true;
	mostrarTextoFlotante(idiomaActual === "es" ? "⏱️ ¡Modo Sin Reloj activado!" : "⏱️ No Timer mode enabled!", true, "30%");
});
document.getElementById("btnTipAbrirPitagoras")?.addEventListener("click", () => {
	const avisoPedEl = document.getElementById("avisoSugerenciaPedagogica");
	if (avisoPedEl) avisoPedEl.hidden = true;
	if (typeof abrirTablaPitagorica === "function") abrirTablaPitagorica();
});
(() => {
	const modalBienv = document.getElementById("modalBienvenidaNombre");
	const inpBienv = document.getElementById("inputNombreBienvenida");
	const cerrarBienv = document.getElementById("cerrarBienvenidaNombre");
	const btnConfBienv = document.getElementById("btnConfirmarBienvenida");
	if (cerrarBienv) cerrarBienv.addEventListener("click", () => {
		if (modalBienv) modalBienv.hidden = true;
	});
	if (modalBienv) modalBienv.addEventListener("click", (e) => {
		if (e.target === modalBienv) modalBienv.hidden = true;
	});
	document.querySelectorAll("#gridAvataresBienvenida .bienvenida-avatar-btn").forEach((btn) => {
		btn.addEventListener("click", () => {
			reproducirSonido("click");
			const av = btn.getAttribute("data-avatar");
			if (av) {
				if (!avataresDesbloqueados.includes(av)) avataresDesbloqueados.push(av);
				avatarActual = av;
				actualizarIconoAvatarUI();
				renderizarAvataresDisponibles();
				document.querySelectorAll("#gridAvataresBienvenida .bienvenida-avatar-btn").forEach((b) => {
					b.classList.toggle("activo", b === btn);
				});
			}
		});
	});
	const completarBienvenida = () => {
		const val = (inpBienv?.value || "").trim().slice(0, 15);
		if (!val) {
			if (inpBienv) inpBienv.focus();
			reproducirSonido("error");
			return;
		}
		nombre = val;
		if (inputNombre) inputNombre.value = val;
		if (inputNombreModal) inputNombreModal.value = val;
		guardarPuntajes();
		if (modalBienv) modalBienv.hidden = true;
		girarRuleta();
	};
	if (btnConfBienv) btnConfBienv.addEventListener("click", completarBienvenida);
	if (inpBienv) inpBienv.addEventListener("keydown", (e) => {
		if (e.key === "Enter") {
			e.preventDefault();
			completarBienvenida();
		}
	});
	const modalConf = document.getElementById("modalConfirmarAccion");
	const btnCloseConf = document.getElementById("btnCerrarConfirmar");
	const btnCancelConf = document.getElementById("btnCancelarConfirmar");
	const btnAcceptConf = document.getElementById("btnAceptarConfirmar");
	const cerrarConfModal = () => {
		if (modalConf) modalConf.hidden = true;
		confirmacionPendienteCb = null;
	};
	btnCloseConf?.addEventListener("click", cerrarConfModal);
	btnCancelConf?.addEventListener("click", cerrarConfModal);
	modalConf?.addEventListener("click", (e) => {
		if (e.target === modalConf) cerrarConfModal();
	});
	btnAcceptConf?.addEventListener("click", () => {
		const cb = confirmacionPendienteCb;
		cerrarConfModal();
		if (cb) cb();
	});
	const modalComp = document.getElementById("modalCompartirTexto");
	const cerrarCompModal = () => {
		if (modalComp) modalComp.hidden = true;
	};
	document.getElementById("btnCerrarCompartirModal")?.addEventListener("click", cerrarCompModal);
	document.getElementById("btnCerrarTextoCompartirModal")?.addEventListener("click", cerrarCompModal);
	modalComp?.addEventListener("click", (e) => {
		if (e.target === modalComp) cerrarCompModal();
	});
	document.getElementById("btnCopiarTextoCompartirModal")?.addEventListener("click", async () => {
		const txtArea = document.getElementById("txtCompartirModalContenido");
		const esEs = idiomaActual === "es";
		if (!txtArea) return;
		let ok = false;
		try {
			txtArea.focus();
			txtArea.select();
			if (typeof txtArea.setSelectionRange === "function") txtArea.setSelectionRange(0, txtArea.value.length);
			ok = typeof document.execCommand === "function" ? !!document.execCommand("copy") : false;
		} catch (_) {}
		if (!ok) ok = await copiarTextoAlPortapapeles(txtArea.value);
		if (ok) {
			mostrarTextoFlotante(esEs ? "📋 ¡Resumen copiado!" : "📋 Summary copied!", true, "40%");
			cerrarCompModal();
		} else mostrarTextoFlotante(esEs ? "Selecciona y copia el texto" : "Select and copy the text", false, "40%");
	});
})();
function abrirLaberintoNumerico() {
	reproducirSonido("click");
	modalLaberinto.hidden = false;
	iniciarNuevoLaberinto();
}
function iniciarNuevoLaberinto() {
	reproducirSonido("click");
	laberintoMensaje.textContent = "";
	pasoActualIndex = 0;
	const valSelLab = selectorTabla ? selectorTabla.value : "mixto";
	const numSelLab = parseInt(valSelLab, 10);
	laberintoTablaActual = valSelLab !== "mixto" && !isNaN(numSelLab) && numSelLab >= 1 && numSelLab <= TOTAL ? numSelLab : Math.floor(Math.random() * 8) + 2;
	const esEspanol = idiomaActual === "es";
	document.getElementById("lblLaberintoTitulo").textContent = esEspanol ? "🗺️ Laberinto Numérico" : "🗺️ Number Maze";
	btnReiniciarLaberinto.textContent = esEspanol ? "🔄 Nuevo Laberinto" : "🔄 New Maze";
	lblLaberintoRegla.textContent = esEspanol ? `🎯 Regla: Toca los múltiplos de la Tabla del ${laberintoTablaActual} en orden (1 al 6)` : `🎯 Rule: Tap multiples of Table ${laberintoTablaActual} in order (1 to 6)`;
	secuenciaCorrecta = [];
	for (let i = 1; i <= 6; i++) secuenciaCorrecta.push(laberintoTablaActual * i);
	let numerosTablero = [...secuenciaCorrecta];
	while (numerosTablero.length < 9) {
		const distractor = Math.floor(Math.random() * 90) + 2;
		if (!numerosTablero.includes(distractor)) numerosTablero.push(distractor);
	}
	mezclar(numerosTablero);
	laberintoCasillas = numerosTablero;
	actualizarProgresoLaberintoPasos();
	renderizarLaberintoGrid();
}
function actualizarProgresoLaberintoPasos() {
	const container = document.getElementById("laberintoProgresoPasos");
	if (!container) return;
	container.replaceChildren();
	secuenciaCorrecta.forEach((val, idx) => {
		const dot = document.createElement("div");
		dot.className = "laberinto-paso-dot";
		if (idx < pasoActualIndex) {
			dot.classList.add("completado");
			dot.textContent = "✓";
			dot.title = `Paso ${idx + 1}: ${val} (✓)`;
		} else if (idx === pasoActualIndex) {
			dot.classList.add("activo");
			dot.textContent = idx + 1;
			dot.title = `Paso ${idx + 1}: ${val}`;
		} else {
			dot.textContent = idx + 1;
			dot.title = `Paso ${idx + 1}`;
		}
		container.appendChild(dot);
	});
}
function renderizarLaberintoGrid() {
	laberintoGrid.replaceChildren();
	laberintoCasillas.forEach((num) => {
		const btn = document.createElement("button");
		btn.type = "button";
		btn.textContent = num;
		btn.className = "celda-laberinto";
		btn.addEventListener("click", () => {
			manejarClickCasillaLaberinto(num, btn);
		});
		laberintoGrid.appendChild(btn);
	});
}
function manejarClickCasillaLaberinto(numeroElegido, elementoBtn) {
	const numeroEsperado = secuenciaCorrecta[pasoActualIndex];
	const esEspanol = idiomaActual === "es";
	if (numeroElegido === numeroEsperado) {
		reproducirSonido("acierto");
		elementoBtn.classList.add("correcta");
		elementoBtn.disabled = true;
		pasoActualIndex++;
		actualizarProgresoLaberintoPasos();
		if (pasoActualIndex === secuenciaCorrecta.length) {
			laberintosCompletados++;
			verificarInsignias();
			reproducirSonido("victoria");
			dispararConfetiVictoria();
			puntos += 30;
			actualizarEstadisticas();
			guardarPuntajes();
			const msgExito = esEspanol ? "🎉 ¡Excelente! ¡Completaste el laberinto! +30 pts ⭐" : "🎉 Awesome! You completed the maze! +30 pts ⭐";
			laberintoMensaje.style.color = "#166534";
			laberintoMensaje.textContent = msgExito;
			mostrarTextoFlotante("+30 pts ⭐", true, "45%");
		} else {
			const proximo = secuenciaCorrecta[pasoActualIndex];
			const msgPaso = esEspanol ? `✨ ¡Bien! Ahora busca el ${proximo}` : `✨ Good! Next find ${proximo}`;
			laberintoMensaje.style.color = "#047857";
			laberintoMensaje.textContent = msgPaso;
		}
	} else {
		reproducirSonido("error");
		vibrar(70);
		elementoBtn.classList.add("error");
		setTimeout(() => {
			elementoBtn.classList.remove("error");
		}, 400);
		const msgError = esEspanol ? `❌ ¡Ese no es! Busca el número ${numeroEsperado}` : `❌ Not that one! Look for number ${numeroEsperado}`;
		laberintoMensaje.style.color = "#991b1b";
		laberintoMensaje.textContent = msgError;
	}
}
if (btnLaberinto) btnLaberinto.addEventListener("click", abrirLaberintoNumerico);
cerrarLaberinto.addEventListener("click", () => modalLaberinto.hidden = true);
btnReiniciarLaberinto.addEventListener("click", iniciarNuevoLaberinto);
var TEMATICAS_TABLERO = {
	ajedrez: {
		id: "ajedrez",
		textos: {
			es: {
				titulo: "♟️ Ajedrez Matemágico",
				chistesError: [
					"¡Uy! Hasta el peón se rio de ese cálculo 😅",
					"¡Casi! El caballo sacó mal la pata 🐴",
					"¡Error! El rey niega con la cabeza 👑❌"
				],
				exitoMovimiento: "¡Jugada exitosa! Pieza posicionada 🧠✨"
			},
			en: {
				titulo: "♟️ Math Chess",
				chistesError: [
					"Oops! Even the pawn laughed at that math 😅",
					"Almost! The knight tripped on a number 🐴",
					"Error! The king shakes his head 👑❌"
				],
				exitoMovimiento: "Successful move! Piece positioned 🧠✨"
			}
		},
		iconosBlancos: {
			peon: "♙",
			caballo: "♘",
			alfil: "♗",
			torre: "♖",
			dama: "♕",
			rey: "♔"
		},
		iconosNegros: {
			peon: "♟",
			caballo: "♞",
			alfil: "♝",
			torre: "♜",
			dama: "♛",
			rey: "♚"
		}
	},
	dinosaurios: {
		id: "dinosaurios",
		textos: {
			es: {
				titulo: "🦖 Expedición Jurásica",
				chistesError: [
					"¡Cuidado! Un dinosaurio te comió la respuesta 🦖🍽️",
					"¡Ups! Te tropezaste con una roca jurásica 🪨",
					"¡Brrr! Ese cálculo dio mucho frío 🥶"
				],
				exitoMovimiento: "¡Rugido táctico! ¡Movimiento válido! 🦕🎉"
			},
			en: {
				titulo: "🦖 Dino Expedition",
				chistesError: [
					"Watch out! A dino ate your answer 🦖🍽️",
					"Oops! You tripped on a prehistoric rock 🪨",
					"Brrr! That calculation was freezing 🥶"
				],
				exitoMovimiento: "Tactical roar! Valid move! 🦕🎉"
			}
		},
		iconosBlancos: {
			peon: "🥚",
			caballo: "🦖",
			alfil: "🌿",
			torre: "🌋",
			dama: "🐲",
			rey: "👑"
		},
		iconosNegros: {
			peon: "🐣",
			caballo: "🦕",
			alfil: "🍃",
			torre: "☄️",
			dama: "🐊",
			rey: "🌟"
		}
	}
};
var textosCentroMinijuegos = {
	es: {
		titulo: "🎮 Centro Arcade (17)",
		subtitulo: "🕹️ ¡Elige tu aventura matemática y bate récords!",
		heroBadge: "17 JUEGOS",
		fichasTitulo: "📋 Fichas Arcade por Categoría",
		fichasDestacadosTitulo: "⭐ Recomendados para hoy",
		btnVerTodos: "📋 Explorar los 17 juegos por categoría",
		enduro51Badge: "🏆 F1 GRAND PRIX · 16 CIRCUITOS",
		filtros: {
			destacados: "⭐ Destacados",
			accion: "🕹️ Arcade (9)",
			reflejos: "⚡ Reflejos (4)",
			estrategia: "🧠 Estrategia (4)",
			todos: "📋 Todos (17)"
		},
		catAccion: "🕹️ Acción y Velocidad Arcade",
		catReflejos: "⚡ Reflejos y Contrarreloj",
		catEstrategia: "🧠 Estrategia, Duelo y Tablas",
		rapidos: {
			ajedrez: "Ajedrez",
			desafio: "60s",
			laberinto: "Laberinto",
			lluvia: "Ninja",
			globos: "Globos",
			topos: "Topos",
			trampa: "Trampa",
			caraACara: "Duelo",
			nitro: "Nitro",
			enduro: "Enduro",
			enduro51: "F1 5.1",
			galactica: "Galaxia",
			feria: "Feria",
			dino: "Dino",
			cocodrilo: "Río",
			jefe: "Jefe",
			pitagoras: "Pitágoras"
		},
		ajedrezTitulo: "Ajedrez Matemágico (8x8)",
		ajedrezDesc: "Tablas 1-12, Bot o 2P, Enroque, Jaque y más.",
		laberintoTitulo: "Laberinto Numérico",
		laberintoDesc: "Navega siguiendo la secuencia de múltiplos.",
		desafioTitulo: "Desafío Relámpago (60s)",
		desafioDesc: "Velocidad y cálculo contra el reloj.",
		lluviaTitulo: "Salto Ninja (Lluvia de Estrellas)",
		lluviaDesc: "Corta las estrellas correctas con katana.",
		globosTitulo: "Rompe-Globos a Toda Presión",
		globosDesc: "Revienta el globo correcto antes de que vuele al cielo.",
		toposTitulo: "Martillazo al Topo Travieso",
		toposDesc: "¡PUM! Martilla al topo con el resultado correcto.",
		trampaTitulo: "¿Correcto o Trampa?",
		trampaDesc: "Descubre al impostor matemático con rapidez.",
		caraACaraTitulo: "Duelo Cara a Cara (2-4 Jugadores)",
		caraACaraDesc: "Pantalla dividida o por equipos en la misma mesa o contra Bot.",
		nitroTitulo: "Carrera de Nitro (Nitro Rush)",
		nitroDesc: "Cambia de carril y acelera hacia el resultado correcto.",
		enduroTitulo: "Enduro Matemático (Atari Retro)",
		enduroDesc: "Adelanta autos de día, atardecer, niebla y noche con luces.",
		enduro51Titulo: "Enduro Tablas 5.1 (Circuito F1)",
		enduro51Desc: "16 circuitos reales, 2 jugadores, clima dinámico y panel docente.",
		galacticaTitulo: "Defensa Galáctica (Space Defender)",
		galacticaDesc: "Dispara rayos láser para pulverizar a los invasores.",
		feriaTitulo: "Feria Matemática & Garra Arcade",
		feriaDesc: "Tiro al blanco móvil o atrapa cápsulas premio con la garra.",
		dinoTitulo: "Dino Runner Matemático",
		dinoDesc: "Salta entre alturas, activa escudos y supera biomas épicos.",
		cocodriloTitulo: "Cruza el Río Cocodrilo",
		cocodriloDesc: "Salta entre piedras flotantes antes de que el cocodrilo te alcance.",
		jefeTitulo: "Batalla contra el Jefe Final",
		jefeDesc: "Lanza ataques críticos multiplicando rápido para derrotar jefes épicos.",
		pitagorasTitulo: "Tabla Pitagórica (Explorador y Reto)",
		pitagorasDesc: "Explora áreas del 1 al 12 o supera retos contrarreloj.",
		btnJugar: "▶ Jugar",
		btnDuelo: "⚔️ Duelo",
		btnAbrir: "📊 Abrir"
	},
	en: {
		titulo: "🎮 Arcade Hub (17)",
		subtitulo: "🕹️ Pick your math adventure and crush high scores!",
		heroBadge: "17 GAMES",
		fichasTitulo: "📋 Arcade Cards by Category",
		fichasDestacadosTitulo: "⭐ Featured Picks",
		btnVerTodos: "📋 Browse all 17 games by category",
		enduro51Badge: "🏆 F1 GRAND PRIX · 16 CIRCUITS",
		filtros: {
			destacados: "⭐ Featured",
			accion: "🕹️ Arcade (9)",
			reflejos: "⚡ Reflex (4)",
			estrategia: "🧠 Strategy (4)",
			todos: "📋 All (17)"
		},
		catAccion: "🕹️ Action & Speed Arcade",
		catReflejos: "⚡ Reflex & Timed",
		catEstrategia: "🧠 Strategy, Duel & Tables",
		rapidos: {
			ajedrez: "Chess",
			desafio: "60s",
			laberinto: "Maze",
			lluvia: "Ninja",
			globos: "Balloons",
			topos: "Moles",
			trampa: "Trap",
			caraACara: "Duel",
			nitro: "Nitro",
			enduro: "Enduro",
			enduro51: "F1 5.1",
			galactica: "Galaxy",
			feria: "Fair",
			dino: "Dino",
			cocodrilo: "River",
			jefe: "Boss",
			pitagoras: "Table 12×12"
		},
		ajedrezTitulo: "Math Chess (8x8)",
		ajedrezDesc: "Times tables 1-12, Bot or 2P, Castling, Check & more.",
		laberintoTitulo: "Number Labyrinth",
		laberintoDesc: "Navigate by solving correct math operations.",
		desafioTitulo: "Lightning Challenge (60s)",
		desafioDesc: "Speed and calculation against the clock.",
		lluviaTitulo: "Ninja Leap (Star Rain)",
		lluviaDesc: "Slice correct stars with your katana.",
		globosTitulo: "Balloon Pop Frenzy",
		globosDesc: "Pop the correct balloon before it flies away.",
		toposTitulo: "Whack-a-Mole Arcade",
		toposDesc: "WHACK! Hammer the mole with the correct answer.",
		trampaTitulo: "Correct or Trap?",
		trampaDesc: "Spot the math impostor.",
		caraACaraTitulo: "Face-to-Face Duel (2-4 Players)",
		caraACaraDesc: "Split-screen tabletop or team duel, or against AI Bot.",
		nitroTitulo: "Nitro Racing Rush",
		nitroDesc: "Switch lanes and boost toward the correct answer.",
		enduroTitulo: "Math Enduro (Atari Retro)",
		enduroDesc: "Pass cars through day, sunset, fog and headlight night.",
		enduro51Titulo: "Enduro Tables 5.1 (F1 Circuit)",
		enduro51Desc: "16 real circuits, 2 players, dynamic weather & teacher dashboard.",
		galacticaTitulo: "Galactic Space Defender",
		galacticaDesc: "Fire laser beams to blast the math invaders.",
		feriaTitulo: "Math Carnival & Arcade Claw",
		feriaDesc: "Moving target gallery or grab prize capsules with the claw.",
		dinoTitulo: "Math Dino Runner",
		dinoDesc: "Jump across lanes, activate shields & clear epic biomes.",
		cocodriloTitulo: "Crocodile River Crossing",
		cocodriloDesc: "Hop across floating stones before the crocodile catches up.",
		jefeTitulo: "Final Boss Battle",
		jefeDesc: "Unleash critical math strikes fast to defeat epic bosses.",
		pitagorasTitulo: "Pythagorean Table (Explorer & Timed)",
		pitagorasDesc: "Explore 1–12 multiplication areas or beat timed challenges.",
		btnJugar: "▶ Play",
		btnDuelo: "⚔️ Duel",
		btnAbrir: "📊 Open"
	}
};
function actualizarIdiomaCentroMinijuegos() {
	const t = textosCentroMinijuegos[idiomaActual] || textosCentroMinijuegos.es;
	const tituloModal = document.getElementById("lblHubTitulo");
	const subtituloModal = document.getElementById("lblHubSubtitulo");
	const heroBadge = document.getElementById("lblHubHeroBadge");
	const fichasTitulo = document.getElementById("lblHubFichasTitulo");
	const enduroBadge = document.getElementById("lblEnduro51Badge");
	const btnVerTodos = document.getElementById("btnHubVerTodos");
	if (tituloModal) tituloModal.textContent = t.titulo;
	if (subtituloModal) subtituloModal.textContent = t.subtitulo;
	if (heroBadge) heroBadge.textContent = t.heroBadge;
	if (fichasTitulo) fichasTitulo.textContent = typeof hubFiltroActivo !== "undefined" && hubFiltroActivo === "destacados" ? t.fichasDestacadosTitulo || t.fichasTitulo : t.fichasTitulo;
	if (enduroBadge && t.enduro51Badge) enduroBadge.textContent = t.enduro51Badge;
	if (btnVerTodos && t.btnVerTodos) btnVerTodos.textContent = t.btnVerTodos;
	if (t.filtros) {
		const mapaFiltros = {
			tabHubFiltroDestacados: t.filtros.destacados,
			tabHubFiltroAccion: t.filtros.accion,
			tabHubFiltroReflejos: t.filtros.reflejos,
			tabHubFiltroEstrategia: t.filtros.estrategia,
			tabHubFiltroTodos: t.filtros.todos
		};
		Object.entries(mapaFiltros).forEach(([id, txt]) => {
			const el = document.getElementById(id);
			if (el) el.textContent = txt;
		});
	}
	["lblHubCatAccionRapido", "lblHubCatAccionFichas"].forEach((id) => {
		const el = document.getElementById(id);
		if (el) el.textContent = t.catAccion;
	});
	["lblHubCatReflejosRapido", "lblHubCatReflejosFichas"].forEach((id) => {
		const el = document.getElementById(id);
		if (el) el.textContent = t.catReflejos;
	});
	["lblHubCatEstrategiaRapido", "lblHubCatEstrategiaFichas"].forEach((id) => {
		const el = document.getElementById(id);
		if (el) el.textContent = t.catEstrategia;
	});
	if (t.rapidos) {
		const mapaRapidos = {
			btnHubRapidoAjedrez: t.rapidos.ajedrez,
			btnHubRapidoDesafio: t.rapidos.desafio,
			btnHubRapidoLaberinto: t.rapidos.laberinto,
			btnHubRapidoLluvia: t.rapidos.lluvia,
			btnHubRapidoGlobos: t.rapidos.globos,
			btnHubRapidoTopos: t.rapidos.topos,
			btnHubRapidoTrampa: t.rapidos.trampa,
			btnHubRapidoCaraACara: t.rapidos.caraACara,
			btnHubRapidoNitro: t.rapidos.nitro,
			btnHubRapidoEnduro: t.rapidos.enduro,
			btnHubRapidoEnduro51: t.rapidos.enduro51,
			btnHubRapidoGalactica: t.rapidos.galactica,
			btnHubRapidoFeria: t.rapidos.feria,
			btnHubRapidoDino: t.rapidos.dino,
			btnHubRapidoCocodrilo: t.rapidos.cocodrilo,
			btnHubRapidoJefe: t.rapidos.jefe,
			btnHubRapidoPitagoras: t.rapidos.pitagoras
		};
		Object.entries(mapaRapidos).forEach(([id, txt]) => {
			const span = document.querySelector(`#${id} .hub-rapido-txt`);
			if (span) span.textContent = txt;
		});
	}
	[
		[
			"lblAjedrezTitulo",
			"lblAjedrezDesc",
			t.ajedrezTitulo,
			t.ajedrezDesc
		],
		[
			"lblDesafioTituloHub",
			"lblDesafioDesc",
			t.desafioTitulo,
			t.desafioDesc
		],
		[
			"lblLaberintoTituloHub",
			"lblLaberintoDesc",
			t.laberintoTitulo,
			t.laberintoDesc
		],
		[
			"lblLluviaTituloHub",
			"lblLluviaDesc",
			t.lluviaTitulo,
			t.lluviaDesc
		],
		[
			"lblGlobosTituloHub",
			"lblGlobosDesc",
			t.globosTitulo,
			t.globosDesc
		],
		[
			"lblToposTituloHub",
			"lblToposDesc",
			t.toposTitulo,
			t.toposDesc
		],
		[
			"lblTrampaTitulo",
			"lblTrampaDesc",
			t.trampaTitulo,
			t.trampaDesc
		],
		[
			"lblCaraACaraTitulo",
			"lblCaraACaraDesc",
			t.caraACaraTitulo,
			t.caraACaraDesc
		],
		[
			"lblNitroTituloHub",
			"lblNitroDesc",
			t.nitroTitulo,
			t.nitroDesc
		],
		[
			"lblEnduroTituloHub",
			"lblEnduroDesc",
			t.enduroTitulo,
			t.enduroDesc
		],
		[
			"lblEnduro51TituloHub",
			"lblEnduro51Desc",
			t.enduro51Titulo,
			t.enduro51Desc
		],
		[
			"lblGalacticaTituloHub",
			"lblGalacticaDesc",
			t.galacticaTitulo,
			t.galacticaDesc
		],
		[
			"lblFeriaTituloHub",
			"lblFeriaDesc",
			t.feriaTitulo,
			t.feriaDesc
		],
		[
			"lblDinoTituloHub",
			"lblDinoDesc",
			t.dinoTitulo,
			t.dinoDesc
		],
		[
			"lblCocodriloTituloHub",
			"lblCocodriloDesc",
			t.cocodriloTitulo,
			t.cocodriloDesc
		],
		[
			"lblJefeTituloHub",
			"lblJefeDesc",
			t.jefeTitulo,
			t.jefeDesc
		],
		[
			"lblPitagorasTituloHub",
			"lblPitagorasDesc",
			t.pitagorasTitulo,
			t.pitagorasDesc
		]
	].forEach(([idT, idD, txtT, txtD]) => {
		const elT = document.getElementById(idT);
		const elD = document.getElementById(idD);
		if (elT) elT.textContent = txtT;
		if (elD) elD.textContent = txtD;
	});
	document.querySelectorAll("#modalHubMinijuegos .card-hub-juego button").forEach((btn) => {
		const parentCard = btn.closest(".card-hub-juego");
		if (parentCard && parentCard.id === "cardHubCaraACara") btn.textContent = t.btnDuelo || "⚔️ Duelo";
		else if (parentCard && parentCard.id === "cardHubPitagoras") btn.textContent = t.btnAbrir || "📊 Abrir";
		else btn.textContent = t.btnJugar || "▶ Jugar";
	});
}
var tematicaActivaKey = "ajedrez";
var modoJuegoActual = "bot";
var dificultadBotActual = "estratega";
var botTimeoutId = null;
var partidaAjedrezTerminada = false;
var turnoActual = "blancas";
var tablero8x8 = [];
var seleccionOrigen = null;
var movimientoPendiente = null;
var ultimoMovimiento = null;
var varianteAjedrezActual = "clasico";
var rachaAciertosMatematicos = 0;
var poderSeleccionado = null;
var piezaConEscudo = null;
var modalTableroMagico = document.getElementById("modalTableroMagico");
var btnTableroMagico = document.getElementById("btnTableroMagico");
var cerrarTableroMagico = document.getElementById("cerrarTableroMagico");
var btnReiniciarTablero = document.getElementById("btnReiniciarTablero");
var selectTematica = document.getElementById("selectTematica");
var selectModoJuego = document.getElementById("selectModoJuego");
var tableroVisual8x8 = document.getElementById("tableroVisual8x8");
var tableroRetoBox = document.getElementById("tableroRetoBox");
document.getElementById("tableroOpcionesGrid");
document.getElementById("lblTableroOperacion");
var tableroMensaje = document.getElementById("tableroMensaje");
var lblTurnoJugador = document.getElementById("lblTurnoJugador");
var PALETAS_TABLERO = {
	esmeralda: {
		claro: "#f0fdf4",
		oscuro: "#86efac",
		borde: "#22c55e"
	},
	google: {
		claro: "#ffffff",
		oscuro: "#d2e3fc",
		borde: "#4285f4"
	},
	madera: {
		claro: "#fef3c7",
		oscuro: "#b45309",
		borde: "#92400e"
	},
	oceano: {
		claro: "#f0f9ff",
		oscuro: "#38bdf8",
		borde: "#0284c7"
	},
	lila: {
		claro: "#faf5ff",
		oscuro: "#c084fc",
		borde: "#7c3aed"
	}
};
var historialMovimientos = [];
var estadoJuegoAjedrez = {
	reyBlancoMovido: false,
	torreBlancaIzqMovida: false,
	torreBlancaDerMovida: false,
	reyNegroMovido: false,
	torreNegraIzqMovida: false,
	torreNegraDerMovida: false
};
function abrirTableroMagico() {
	reproducirSonido("click");
	modalTableroMagico.hidden = false;
	reiniciarPartidaTablero();
}
function mostrarFinPartidaAjedrez(tipo, mensajeTexto) {
	partidaAjedrezTerminada = true;
	if (botTimeoutId) {
		clearTimeout(botTimeoutId);
		botTimeoutId = null;
	}
	const banner = document.getElementById("ajedrezFinBanner");
	const lbl = document.getElementById("lblAjedrezFinTexto");
	const btn = document.getElementById("btnAjedrezRevanchaRapida");
	if (banner) {
		banner.className = "ajedrez-fin-banner" + (tipo === "derrota" ? " derrota" : tipo === "empate" ? " empate" : "");
		banner.hidden = false;
	}
	if (lbl) lbl.textContent = mensajeTexto || "";
	if (btn) btn.textContent = idiomaActual === "es" ? "🔄 Revancha" : "🔄 Rematch";
}
function reiniciarPartidaTablero() {
	reproducirSonido("click");
	if (botTimeoutId) {
		clearTimeout(botTimeoutId);
		botTimeoutId = null;
	}
	partidaAjedrezTerminada = false;
	const finBanner = document.getElementById("ajedrezFinBanner");
	if (finBanner) finBanner.hidden = true;
	turnoActual = "blancas";
	seleccionOrigen = null;
	movimientoPendiente = null;
	ultimoMovimiento = null;
	rachaAciertosMatematicos = 0;
	poderSeleccionado = null;
	piezaConEscudo = null;
	historialMovimientos = [];
	estadoJuegoAjedrez = {
		reyBlancoMovido: false,
		torreBlancaIzqMovida: false,
		torreBlancaDerMovida: false,
		reyNegroMovido: false,
		torreNegraIzqMovida: false,
		torreNegraDerMovida: false
	};
	tableroRetoBox.style.display = "none";
	tableroMensaje.textContent = "";
	inicializarMatrizTablero();
	renderizarTablero8x8();
	actualizarUITurno();
}
function inicializarMatrizTablero() {
	tablero8x8 = Array(8).fill(null).map(() => Array(8).fill(null));
	const ordenPiezasMayores = [
		"torre",
		"caballo",
		"alfil",
		"dama",
		"rey",
		"alfil",
		"caballo",
		"torre"
	];
	for (let c = 0; c < 8; c++) {
		tablero8x8[0][c] = {
			tipo: ordenPiezasMayores[c],
			color: "negras"
		};
		tablero8x8[1][c] = {
			tipo: "peon",
			color: "negras"
		};
	}
	for (let c = 0; c < 8; c++) {
		tablero8x8[6][c] = {
			tipo: "peon",
			color: "blancas"
		};
		tablero8x8[7][c] = {
			tipo: ordenPiezasMayores[c],
			color: "blancas"
		};
	}
}
function actualizarUITurno() {
	const tema = typeof window !== "undefined" && window.TEMATICAS_TABLERO && typeof tematicaActivaKey !== "undefined" ? window.TEMATICAS_TABLERO[tematicaActivaKey] : null;
	const lblTableroTitulo = document.getElementById("lblTableroTitulo");
	if (lblTableroTitulo && tema && tema.textos && tema.textos[idiomaActual]) lblTableroTitulo.textContent = tema.textos[idiomaActual].titulo;
	const badgeRacha = document.getElementById("ajedrezBadgeRacha");
	if (badgeRacha) {
		if (typeof varianteAjedrezActual !== "undefined" && varianteAjedrezActual === "superpoderes") {
			badgeRacha.style.display = "inline-flex";
			const streakCount = typeof rachaAciertosMatematicos !== "undefined" ? rachaAciertosMatematicos : 0;
			badgeRacha.textContent = idiomaActual === "es" ? `⚡ Racha: ${streakCount}/3` : `⚡ Streak: ${streakCount}/3`;
		} else badgeRacha.style.display = "none";
	}
	if (lblTurnoJugador) {
		if (idiomaActual === "es") lblTurnoJugador.textContent = turnoActual === "blancas" ? "Turno: ♙ Blancas (Selecciona tu pieza y muévela)" : modoJuegoActual === "bot" ? "Turno: 🤖 Bot Matemático pensando..." : "Turno: ♟️ Negras (Mueven negras)";
		else lblTurnoJugador.textContent = turnoActual === "blancas" ? "Turno: ♙ White (Select your piece and move)" : modoJuegoActual === "bot" ? "Turno: 🤖 Math Bot thinking..." : "Turno: ♟️ Black (Black to move)";
	}
}
function renderizarTablero8x8() {
	const tema = TEMATICAS_TABLERO[tematicaActivaKey];
	tableroVisual8x8.replaceChildren();
	const paleta = PALETAS_TABLERO[colorTemaTableroActual] || PALETAS_TABLERO.esmeralda;
	const jaqueBlancas = elReyEstaEnJaque("blancas");
	const jaqueNegras = elReyEstaEnJaque("negras");
	let casillasValidas = [];
	if (seleccionOrigen) {
		const piezaSel = tablero8x8[seleccionOrigen.f][seleccionOrigen.c];
		for (let f = 0; f < 8; f++) for (let c = 0; c < 8; c++) if (esMovimientoLegalValido(piezaSel, seleccionOrigen.f, seleccionOrigen.c, f, c)) casillasValidas.push(`${f},${c}`);
	}
	for (let f = 0; f < 8; f++) for (let c = 0; c < 8; c++) {
		const casillaDiv = document.createElement("div");
		casillaDiv.className = "casilla-ajedrez";
		const pieza = tablero8x8[f][c];
		const esSeleccionada = seleccionOrigen && seleccionOrigen.f === f && seleccionOrigen.c === c;
		const esValida = casillasValidas.includes(`${f},${c}`);
		const esUltimoMovimiento = typeof ultimoMovimiento !== "undefined" && ultimoMovimiento && (ultimoMovimiento.origenF === f && ultimoMovimiento.origenC === c || ultimoMovimiento.destinoF === f && ultimoMovimiento.destinoC === c);
		const esReyEnJaque = pieza && pieza.tipo === "rey" && (pieza.color === "blancas" && jaqueBlancas || pieza.color === "negras" && jaqueNegras);
		const tieneEscudo = piezaConEscudo && piezaConEscudo.f === f && piezaConEscudo.c === c;
		let bgColor = (f + c) % 2 === 0 ? paleta.claro : paleta.oscuro;
		let borderStyle = "1px solid " + (paleta.borde ? paleta.borde + "55" : "rgba(168, 85, 247, 0.2)");
		let boxShadow = "inset 0 1px 2px rgba(255,255,255,0.25)";
		let indicadorPunto = "";
		let transform = "none";
		let zIndex = "1";
		if (esReyEnJaque) {
			bgColor = "#fee2e2";
			borderStyle = "2.5px solid #ef4444";
			boxShadow = "inset 0 0 8px rgba(239, 68, 68, 0.7), 0 0 12px rgba(239, 68, 68, 0.8)";
			zIndex = "4";
		} else if (esSeleccionada) {
			bgColor = "#ddd6fe";
			borderStyle = "2.5px solid #7c3aed";
			boxShadow = "0 0 14px rgba(124, 58, 237, 0.7), inset 0 0 6px rgba(124, 58, 237, 0.3)";
			transform = "scale(1.06)";
			zIndex = "5";
		} else if (esValida) {
			if (pieza) {
				bgColor = "#fecaca";
				borderStyle = "2px solid #dc2626";
				boxShadow = "0 0 10px rgba(220, 38, 38, 0.6)";
				transform = "scale(1.02)";
				zIndex = "3";
			} else {
				borderStyle = "1.5px dashed #16a34a";
				boxShadow = "inset 0 0 6px rgba(22, 163, 74, 0.25)";
				indicadorPunto = "<div class=\"punto-movimiento-valido\"></div>";
			}
		} else if (esUltimoMovimiento) {
			borderStyle = "2px solid #f59e0b";
			boxShadow = "inset 0 0 8px rgba(245, 158, 11, 0.4), 0 0 8px rgba(245, 158, 11, 0.3)";
		}
		if (tieneEscudo) {
			borderStyle = "2.5px solid #0284c7";
			boxShadow = "0 0 14px rgba(56, 189, 248, 0.9), inset 0 0 8px rgba(56, 189, 248, 0.5)";
			zIndex = "4";
		}
		casillaDiv.style.background = bgColor;
		casillaDiv.style.border = borderStyle;
		casillaDiv.style.boxShadow = boxShadow;
		casillaDiv.style.transform = transform;
		casillaDiv.style.zIndex = zIndex;
		if (pieza) {
			const spanPieza = document.createElement("span");
			spanPieza.textContent = pieza.color === "blancas" ? tema.iconosBlancos[pieza.tipo] : tema.iconosNegros[pieza.tipo];
			spanPieza.style.lineHeight = "1";
			spanPieza.style.filter = pieza.color === "blancas" ? "drop-shadow(0 2px 2px rgba(0,0,0,0.5))" : "drop-shadow(0 2px 3px rgba(0,0,0,0.4))";
			casillaDiv.appendChild(spanPieza);
		} else if (indicadorPunto) casillaDiv.innerHTML = indicadorPunto;
		casillaDiv.addEventListener("click", () => manejarClicCasilla(f, c));
		tableroVisual8x8.appendChild(casillaDiv);
	}
	if (jaqueBlancas && turnoActual === "blancas") {
		tableroMensaje.style.color = "#dc2626";
		tableroMensaje.textContent = idiomaActual === "es" ? "⚠️ ¡Jaque al Rey Blanco! Debes defenderlo." : "⚠️ Check on White King! Protect him.";
	} else if (jaqueNegras && turnoActual === "negras") {
		tableroMensaje.style.color = "#dc2626";
		tableroMensaje.textContent = idiomaActual === "es" ? "⚠️ ¡Jaque al Rey Negro!" : "⚠️ Check on Black King!";
	}
}
function manejarClicCasilla(f, c) {
	if (partidaAjedrezTerminada) return;
	if (modoJuegoActual === "bot" && turnoActual === "negras") return;
	if (tableroRetoBox.style.display === "block") return;
	const piezaEnCasilla = tablero8x8[f][c];
	if (typeof varianteAjedrezActual !== "undefined" && varianteAjedrezActual === "superpoderes" && typeof poderSeleccionado !== "undefined" && poderSeleccionado === "escudo" && piezaEnCasilla && piezaEnCasilla.color === turnoActual) {
		piezaConEscudo = {
			f,
			c
		};
		reproducirSonido("acierto");
		poderSeleccionado = null;
		seleccionOrigen = null;
		if (typeof mostrarTextoFlotante === "function") mostrarTextoFlotante("🛡️ ¡Escudo Activado!", true, "40%");
		tableroMensaje.style.color = "#16a34a";
		tableroMensaje.textContent = idiomaActual === "es" ? `🛡️ ¡Escudo aplicado en [${f},${c}]! Turno finalizado.` : `🛡️ Shield applied at [${f},${c}]! Turn ended.`;
		finalizarTurnoYCambiar();
		return;
	}
	if (!seleccionOrigen) {
		if (piezaEnCasilla && piezaEnCasilla.color === turnoActual) {
			seleccionOrigen = {
				f,
				c
			};
			reproducirSonido("click");
			renderizarTablero8x8();
		}
	} else {
		const origenF = seleccionOrigen.f;
		const origenC = seleccionOrigen.c;
		if (origenF === f && origenC === c) {
			seleccionOrigen = null;
			renderizarTablero8x8();
			return;
		}
		if (esMovimientoLegalValido(tablero8x8[origenF][origenC], origenF, origenC, f, c)) prepararRetoMatematicoCasilla(origenF, origenC, f, c);
		else {
			reproducirSonido("error");
			tableroMensaje.style.color = "#dc2626";
			tableroMensaje.textContent = idiomaActual === "es" ? "❌ ¡Movimiento ilegal para esa pieza!" : "❌ Illegal move for that piece!";
			seleccionOrigen = null;
			renderizarTablero8x8();
		}
	}
}
function esCasillaAtacada(f, c, colorAtacante) {
	for (let fil = 0; fil < 8; fil++) for (let col = 0; col < 8; col++) {
		const pieza = tablero8x8[fil][col];
		if (pieza && pieza.color === colorAtacante) {
			if (esAtaqueGeometricoValido(pieza, fil, col, f, c)) return true;
		}
	}
	return false;
}
function esAtaqueGeometricoValido(pieza, f1, c1, f2, c2) {
	const destino = tablero8x8[f2][c2];
	if (destino && destino.color === pieza.color) return false;
	const df = Math.abs(f2 - f1);
	const dc = Math.abs(c2 - c1);
	if (pieza.tipo === "peon") {
		const dir = pieza.color === "blancas" ? -1 : 1;
		return dc === 1 && f2 === f1 + dir;
	}
	if (pieza.tipo === "caballo") return df === 2 && dc === 1 || df === 1 && dc === 2;
	if (pieza.tipo === "rey") return df <= 1 && dc <= 1;
	const esRecto = f1 === f2 || c1 === c2;
	const esDiagonal = df === dc;
	if (pieza.tipo === "torre" && !esRecto) return false;
	if (pieza.tipo === "alfil" && !esDiagonal) return false;
	if (pieza.tipo === "dama" && !esRecto && !esDiagonal) return false;
	const pasoF = f1 === f2 ? 0 : f2 > f1 ? 1 : -1;
	const pasoC = c1 === c2 ? 0 : c2 > c1 ? 1 : -1;
	let casillaActualF = f1 + pasoF;
	let casillaActualC = c1 + pasoC;
	while (casillaActualF !== f2 || casillaActualC !== c2) {
		if (tablero8x8[casillaActualF][casillaActualC] !== null) return false;
		casillaActualF += pasoF;
		casillaActualC += pasoC;
	}
	return true;
}
function finalizarTurnoYCambiar() {
	turnoActual = turnoActual === "blancas" ? "negras" : "blancas";
	actualizarUITurno();
	renderizarTablero8x8();
	const enJaque = typeof elReyEstaEnJaque === "function" && elReyEstaEnJaque(turnoActual);
	if (!tieneMovimientosLegales(turnoActual)) {
		typeof vibrar === "function" && vibrar(100);
		if (enJaque) {
			reproducirSonido("jaqueMate");
			if (turnoActual === "negras") {
				victoriasAjedrez++;
				verificarInsignias();
				dispararConfetiVictoria();
				puntos += 50;
				actualizarEstadisticas();
				guardarPuntajes();
				tableroMensaje.style.color = "#15803d";
				tableroMensaje.textContent = idiomaActual === "es" ? "🏆 ¡JAQUE MATE! ¡Ganaste la partida! +50 pts ⭐" : "🏆 CHECKMATE! You won the match! +50 pts ⭐";
				if (typeof mostrarTextoFlotante === "function") mostrarTextoFlotante("🏆 ¡JAQUE MATE! +50 ⭐", true, "40%");
			} else {
				tableroMensaje.style.color = "#dc2626";
				tableroMensaje.textContent = idiomaActual === "es" ? "🏆 ¡JAQUE MATE! El Rey blanco no tiene escape. ¡Fin de la partida!" : "🏆 CHECKMATE! The White King has no escape. Game over!";
				if (typeof mostrarTextoFlotante === "function") mostrarTextoFlotante("🏆 ¡JAQUE MATE!", false, "40%");
			}
			if (turnoActual === "negras") mostrarFinPartidaAjedrez("victoria", idiomaActual === "es" ? "🏆 ¡JAQUE MATE! ¡Ganaste la partida! +50 pts ⭐" : "🏆 CHECKMATE! You won the match! +50 pts ⭐");
			else mostrarFinPartidaAjedrez("derrota", idiomaActual === "es" ? "🏆 ¡JAQUE MATE! El Rey blanco cayó." : "🏆 CHECKMATE! The White King fell.");
			return;
		} else {
			reproducirSonido("alerta");
			tableroMensaje.style.color = "#b45309";
			const msgEmpate = idiomaActual === "es" ? "🤝 ¡Tablas por Rey Ahogado! Nadie puede mover. Empate." : "🤝 Stalemate! No legal moves. Draw game.";
			tableroMensaje.textContent = msgEmpate;
			mostrarFinPartidaAjedrez("empate", msgEmpate);
			return;
		}
	}
	if (enJaque) {
		reproducirSonido("alerta");
		const textoJaque = idiomaActual === "es" ? `⚠️ ¡JAQUE! ¡El Rey ${turnoActual} está amenazado!` : `⚠️ CHECK! The ${turnoActual} King is under attack!`;
		if (typeof mostrarTextoFlotante === "function") mostrarTextoFlotante(textoJaque, true, "40%");
		tableroMensaje.style.color = "#dc2626";
		tableroMensaje.textContent = textoJaque;
	}
	if (turnoActual === "negras" && modoJuegoActual === "bot") {
		const delayBot = dificultadBotActual === "aprendiz" ? 1200 : dificultadBotActual === "maestro" ? 500 : 750;
		if (botTimeoutId) clearTimeout(botTimeoutId);
		botTimeoutId = setTimeout(() => ejecutarTurnoBot(), delayBot);
	}
}
function esMovimientoLegalValido(pieza, f1, c1, f2, c2) {
	const destino = tablero8x8[f2][c2];
	if (destino && destino.color === pieza.color) return false;
	const piezaDestinoOriginal = tablero8x8[f2][c2];
	tablero8x8[f2][c2] = pieza;
	tablero8x8[f1][c1] = null;
	const colorRival = pieza.color === "blancas" ? "negras" : "blancas";
	let reyF = -1, reyC = -1;
	for (let fil = 0; fil < 8; fil++) {
		for (let col = 0; col < 8; col++) {
			const p = tablero8x8[fil][col];
			if (p && p.tipo === "rey" && p.color === pieza.color) {
				reyF = fil;
				reyC = col;
				break;
			}
		}
		if (reyF !== -1) break;
	}
	const propioReyEnJaque = reyF !== -1 && esCasillaAtacada(reyF, reyC, colorRival);
	tablero8x8[f1][c1] = pieza;
	tablero8x8[f2][c2] = piezaDestinoOriginal;
	if (propioReyEnJaque) return false;
	if (pieza.tipo === "rey") {
		if (esCasillaAtacada(f2, c2, colorRival)) return false;
	}
	if (typeof poderSeleccionado !== "undefined" && poderSeleccionado === "teletransporte" && pieza.color === turnoActual) {
		if (destino === null) return true;
	}
	const df = Math.abs(f2 - f1);
	const dc = Math.abs(c2 - c1);
	if (pieza.tipo === "peon") {
		const dir = pieza.color === "blancas" ? -1 : 1;
		const filaInicioOriginal = pieza.color === "blancas" ? 6 : 1;
		if (c1 === c2 && f2 === f1 + dir && !destino) return true;
		if (c1 === c2 && f1 === filaInicioOriginal && f2 === f1 + dir * 2 && !destino) {
			if (!tablero8x8[f1 + dir][c1]) return true;
		}
		if (dc === 1 && f2 === f1 + dir && destino) return true;
		if (dc === 1 && f2 === f1 + dir && !destino) {
			const ultimoMov = historialMovimientos[historialMovimientos.length - 1];
			if (ultimoMov && ultimoMov.pieza.tipo === "peon" && ultimoMov.pieza.color !== pieza.color) {
				if (Math.abs(ultimoMov.f2 - ultimoMov.f1) === 2 && ultimoMov.f2 === f1 && ultimoMov.c2 === c2) return true;
			}
		}
		return false;
	}
	if (pieza.tipo === "caballo") return df === 2 && dc === 1 || df === 1 && dc === 2;
	if (pieza.tipo === "rey") {
		if (df <= 1 && dc <= 1) return true;
		if (df === 0 && dc === 2) {
			const esBlanco = pieza.color === "blancas";
			const filaRey = esBlanco ? 7 : 0;
			if (f1 !== filaRey || f1 !== f2 || c1 !== 4) return false;
			if (esCasillaAtacada(f1, c1, colorRival)) return false;
			if (c2 === 6) {
				const torre = tablero8x8[filaRey][7];
				if (!(esBlanco ? estadoJuegoAjedrez.reyBlancoMovido || estadoJuegoAjedrez.torreBlancaDerMovida : estadoJuegoAjedrez.reyNegroMovido || estadoJuegoAjedrez.torreNegraDerMovida) && torre && torre.tipo === "torre" && torre.color === pieza.color && !tablero8x8[filaRey][5] && !tablero8x8[filaRey][6] && !esCasillaAtacada(filaRey, 5, colorRival) && !esCasillaAtacada(filaRey, 6, colorRival)) return true;
			} else if (c2 === 2) {
				const torre = tablero8x8[filaRey][0];
				if (!(esBlanco ? estadoJuegoAjedrez.reyBlancoMovido || estadoJuegoAjedrez.torreBlancaIzqMovida : estadoJuegoAjedrez.reyNegroMovido || estadoJuegoAjedrez.torreNegraIzqMovida) && torre && torre.tipo === "torre" && torre.color === pieza.color && !tablero8x8[filaRey][1] && !tablero8x8[filaRey][2] && !tablero8x8[filaRey][3] && !esCasillaAtacada(filaRey, 3, colorRival) && !esCasillaAtacada(filaRey, 2, colorRival)) return true;
			}
		}
		return false;
	}
	const esRecto = f1 === f2 || c1 === c2;
	const esDiagonal = df === dc;
	if (pieza.tipo === "torre" && !esRecto) return false;
	if (pieza.tipo === "alfil" && !esDiagonal) return false;
	if (pieza.tipo === "dama" && !esRecto && !esDiagonal) return false;
	const pasoF = f1 === f2 ? 0 : f2 > f1 ? 1 : -1;
	const pasoC = c1 === c2 ? 0 : c2 > c1 ? 1 : -1;
	let casillaActualF = f1 + pasoF;
	let casillaActualC = c1 + pasoC;
	while (casillaActualF !== f2 || casillaActualC !== c2) {
		if (tablero8x8[casillaActualF][casillaActualC] !== null) return false;
		casillaActualF += pasoF;
		casillaActualC += pasoC;
	}
	return true;
}
function prepararRetoMatematicoCasilla(origenF, origenC, destinoF, destinoC) {
	seleccionOrigen = null;
	tableroRetoBox.style.display = "none";
	tableroRetoBox.innerHTML = "";
	renderizarTablero8x8();
	let num1, num2, descReto = "";
	const piezaMovida = tablero8x8[origenF] && tablero8x8[origenF][origenC];
	const piezaDestino = tablero8x8[destinoF] && tablero8x8[destinoF][destinoC];
	if (!piezaMovida) return;
	const esPiezaAvanzada = [
		"caballo",
		"alfil",
		"torre",
		"dama",
		"rey"
	].includes(piezaMovida.tipo);
	if (piezaDestino && piezaDestino.tipo === "rey") {
		num1 = 12;
		num2 = Math.floor(Math.random() * 11) + 2;
		descReto = idiomaActual === "es" ? "👑 ¡JAQUE MATE AL REY! Tabla del 12:" : "👑 KING CHECKMATE! Table 12:";
	} else if (esPiezaAvanzada) {
		num1 = Math.floor(Math.random() * 4) + 9;
		num2 = Math.floor(Math.random() * 11) + 2;
		const nombrePieza = piezaMovida.tipo.toUpperCase();
		descReto = idiomaActual === "es" ? `⚔️ Ataque con ${nombrePieza}! Tabla del ${num1}:` : `⚔️ Attack with ${nombrePieza}! Table ${num1}:`;
	} else {
		num1 = Math.floor(Math.random() * 8) + 1;
		num2 = Math.floor(Math.random() * 10) + 1;
		descReto = idiomaActual === "es" ? `👣 Avance de Peón:` : `👣 Pawn Advance:`;
	}
	const respuestaCorrecta = num1 * num2;
	movimientoPendiente = {
		origenF,
		origenC,
		destinoF,
		destinoC,
		respuesta: respuestaCorrecta
	};
	tableroRetoBox.innerHTML = `
    <div class="ajedrez-reto-dialog">
      <div class="ajedrez-reto-kicker">${descReto}</div>
      <div id="lblTableroOperacion" style="font-size: 24px; font-weight: 900; color: #4c1d95; margin-bottom: 12px; letter-spacing: 0.5px;">
        ${num1} × ${num2} = ?
      </div>
      <div id="tableroOpcionesGrid" style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px;"></div>
    </div>
  `;
	let opciones = [respuestaCorrecta];
	while (opciones.length < 4) {
		let dist = respuestaCorrecta + (Math.floor(Math.random() * 4) + 1) * (Math.random() < .5 ? 1 : -1);
		if (dist > 0 && !opciones.includes(dist) && dist <= 144) opciones.push(dist);
	}
	mezclar(opciones);
	const gridOpciones = document.getElementById("tableroOpcionesGrid");
	if (gridOpciones) {
		gridOpciones.replaceChildren();
		opciones.forEach((op) => {
			const btn = document.createElement("button");
			btn.type = "button";
			btn.className = "btn-ajedrez-opcion";
			btn.textContent = op;
			btn.addEventListener("click", () => evaluarRespuestaMovimiento(op, respuestaCorrecta));
			gridOpciones.appendChild(btn);
		});
	}
	tableroRetoBox.style.display = "block";
}
function evaluarRespuestaMovimiento(opElegida, respuestaCorrecta) {
	const t = TEMATICAS_TABLERO[tematicaActivaKey].textos[idiomaActual];
	if (opElegida === respuestaCorrecta) {
		reproducirSonido("acierto");
		tableroRetoBox.style.display = "none";
		tableroRetoBox.innerHTML = "";
		const { origenF, origenC, destinoF, destinoC } = movimientoPendiente;
		const piezaMovida = tablero8x8[origenF][origenC];
		const piezaCapturada = tablero8x8[destinoF][destinoC];
		const esJaqueMateFinal = piezaCapturada && piezaCapturada.tipo === "rey";
		if (poderSeleccionado === "teletransporte") poderSeleccionado = null;
		if (typeof piezaConEscudo !== "undefined" && piezaConEscudo && piezaConEscudo.f === origenF && piezaConEscudo.c === origenC) {
			piezaConEscudo = {
				f: destinoF,
				c: destinoC
			};
			if (typeof mostrarTextoFlotante === "function") mostrarTextoFlotante("🛡️ ¡Escudo movido con la pieza!", true, "40%");
		}
		if (piezaMovida.tipo === "peon" && origenC !== destinoC && !piezaCapturada) tablero8x8[origenF][destinoC] = null;
		if (piezaMovida.tipo === "rey" && Math.abs(destinoC - origenC) === 2) {
			const filaRey = origenF;
			if (destinoC === 6) {
				tablero8x8[filaRey][5] = tablero8x8[filaRey][7];
				tablero8x8[filaRey][7] = null;
			} else if (destinoC === 2) {
				tablero8x8[filaRey][3] = tablero8x8[filaRey][0];
				tablero8x8[filaRey][0] = null;
			}
		}
		if (piezaMovida.tipo === "rey") {
			if (piezaMovida.color === "blancas") estadoJuegoAjedrez.reyBlancoMovido = true;
			else estadoJuegoAjedrez.reyNegroMovido = true;
		}
		if (piezaMovida.tipo === "torre") {
			if (piezaMovida.color === "blancas") {
				if (origenC === 0) estadoJuegoAjedrez.torreBlancaIzqMovida = true;
				if (origenC === 7) estadoJuegoAjedrez.torreBlancaDerMovida = true;
			} else {
				if (origenC === 0) estadoJuegoAjedrez.torreNegraIzqMovida = true;
				if (origenC === 7) estadoJuegoAjedrez.torreNegraDerMovida = true;
			}
		}
		tablero8x8[destinoF][destinoC] = piezaMovida;
		tablero8x8[origenF][origenC] = null;
		if (piezaMovida.tipo === "peon" && (destinoF === 0 || destinoF === 7)) {
			piezaMovida.tipo = "dama";
			reproducirSonido("coronacion");
			mostrarTextoFlotante(idiomaActual === "es" ? "👑 ¡Coronación!" : "👑 Promotion!", true, "40%");
		}
		historialMovimientos.push({
			pieza: piezaMovida,
			f1: origenF,
			c1: origenC,
			f2: destinoF,
			c2: destinoC
		});
		ultimoMovimiento = {
			origenF,
			origenC,
			destinoF,
			destinoC
		};
		if (esJaqueMateFinal) {
			victoriasAjedrez++;
			verificarInsignias();
			reproducirSonido("jaqueMate");
			dispararConfetiVictoria();
			puntos += 50;
			actualizarEstadisticas();
			guardarPuntajes();
			tableroMensaje.style.color = "#15803d";
			const msgVic = idiomaActual === "es" ? "🏆 ¡VICTORIA! ¡Capturaste al Rey! +50 pts ⭐" : "🏆 VICTORY! You captured the King! +50 pts ⭐";
			tableroMensaje.textContent = msgVic;
			mostrarTextoFlotante("+50 pts ⭐", true, "40%");
			renderizarTablero8x8();
			mostrarFinPartidaAjedrez("victoria", msgVic);
			return;
		}
		if (piezaCapturada) {
			reproducirSonido("acierto");
			const frasesCaptura = idiomaActual === "es" ? [
				`⚔️ ¡Excelente! Capturaste el ${piezaCapturada.tipo}`,
				`💥 ¡Zas! Fuera ${piezaCapturada.tipo}`,
				`🔥 ¡Gran captura de ${piezaCapturada.tipo}!`
			] : [
				`⚔️ Great capture! Took the ${piezaCapturada.tipo}`,
				`💥 Captured the ${piezaCapturada.tipo}`,
				`🔥 Great ${piezaCapturada.tipo} capture!`
			];
			const capturaAleatoria = frasesCaptura[Math.floor(Math.random() * frasesCaptura.length)];
			if (typeof mostrarTextoFlotante === "function") mostrarTextoFlotante(capturaAleatoria, true, "40%");
			tableroMensaje.style.color = "#d97706";
			tableroMensaje.textContent = capturaAleatoria;
		} else {
			reproducirSonido("click");
			const notacionJugada = obtenerNotacionAjerez(piezaMovida, origenF, origenC, destinoF, destinoC, false);
			if (typeof mostrarTextoFlotante === "function") mostrarTextoFlotante(notacionJugada, true, "40%");
			tableroMensaje.style.color = "#15803d";
			tableroMensaje.textContent = idiomaActual === "es" ? `♟️ Jugada registrada: ${notacionJugada}` : `♟️ Move recorded: ${notacionJugada}`;
		}
		let ganoSuperpoder = false;
		if (!esJaqueMateFinal && typeof varianteAjedrezActual !== "undefined" && varianteAjedrezActual === "superpoderes") {
			if (poderSeleccionado !== null) rachaAciertosMatematicos = 0;
			else {
				typeof rachaAciertosMatematicos !== "undefined" ? rachaAciertosMatematicos++ : rachaAciertosMatematicos = 1;
				if (rachaAciertosMatematicos >= 3) {
					ganoSuperpoder = true;
					otorgarSuperpoderAleatorio();
					rachaAciertosMatematicos = 0;
				} else {
					tableroMensaje.style.color = "#16a34a";
					tableroMensaje.textContent = `🔥 ¡Buen acierto! Racha: ${rachaAciertosMatematicos}/3 para superpoder.`;
				}
			}
			actualizarUITurno();
		}
		renderizarTablero8x8();
		if (ganoSuperpoder) return;
		if (varianteAjedrezActual !== "superpoderes" || rachaAciertosMatematicos !== 0) {
			tableroMensaje.style.color = "#15803d";
			tableroMensaje.textContent = t.exitoMovimiento;
		}
		if (turnoActual === "blancas") {
			if (poderSeleccionado === "doble_turno") {
				poderSeleccionado = null;
				tableroMensaje.style.color = "#b45309";
				tableroMensaje.textContent = idiomaActual === "es" ? "💥 ¡Doble Turno! Juegas otra vez." : "💥 Double Turn! Play again.";
				if (typeof mostrarTextoFlotante === "function") mostrarTextoFlotante("💥 ¡Doble Turno!", true, "40%");
				renderizarTablero8x8();
				return;
			}
			finalizarTurnoYCambiar();
		} else finalizarTurnoYCambiar();
	} else {
		reproducirSonido("error");
		typeof vibrar === "function" && vibrar(70);
		tableroRetoBox.style.display = "none";
		tableroRetoBox.innerHTML = "";
		if (typeof varianteAjedrezActual !== "undefined" && varianteAjedrezActual === "superpoderes") rachaAciertosMatematicos = 0;
		tableroMensaje.style.color = "#dc2626";
		const chistes = t.chistesError;
		tableroMensaje.textContent = chistes[Math.floor(Math.random() * chistes.length)];
		seleccionOrigen = null;
		movimientoPendiente = null;
		actualizarUITurno();
		renderizarTablero8x8();
	}
}
function elReyEstaEnJaque(colorRey) {
	let reyF = -1, reyC = -1;
	for (let f = 0; f < 8; f++) {
		for (let c = 0; c < 8; c++) {
			const pieza = tablero8x8[f][c];
			if (pieza && pieza.tipo === "rey" && pieza.color === colorRey) {
				reyF = f;
				reyC = c;
				break;
			}
		}
		if (reyF !== -1) break;
	}
	if (reyF === -1) return false;
	const colorEnemigo = colorRey === "blancas" ? "negras" : "blancas";
	for (let f = 0; f < 8; f++) for (let c = 0; c < 8; c++) {
		const piezaEnemiga = tablero8x8[f][c];
		if (piezaEnemiga && piezaEnemiga.color === colorEnemigo) {
			if (esAtaqueGeometricoValido(piezaEnemiga, f, c, reyF, reyC)) return true;
		}
	}
	return false;
}
function tieneMovimientosLegales(colorJugador) {
	for (let f = 0; f < 8; f++) for (let c = 0; c < 8; c++) {
		const pieza = tablero8x8[f][c];
		if (pieza && pieza.color === colorJugador) for (let df = -7; df <= 7; df++) for (let dc = -7; dc <= 7; dc++) {
			if (df === 0 && dc === 0) continue;
			const destinoF = f + df;
			const destinoC = c + dc;
			if (destinoF >= 0 && destinoF < 8 && destinoC >= 0 && destinoC < 8) {
				if (esMovimientoLegalValido(pieza, f, c, destinoF, destinoC)) return true;
			}
		}
	}
	return false;
}
function ejecutarTurnoBot() {
	if (partidaAjedrezTerminada) return;
	if (turnoActual !== "negras" || modoJuegoActual !== "bot") return;
	if (modalTableroMagico && modalTableroMagico.hidden) return;
	const valoresPiezas = {
		"rey": 1e3,
		"dama": 90,
		"torre": 50,
		"alfil": 30,
		"caballo": 30,
		"peon": 10
	};
	let movimientosPosibles = [];
	for (let f = 0; f < 8; f++) for (let c = 0; c < 8; c++) {
		const pieza = tablero8x8[f][c];
		if (pieza && pieza.color === "negras") for (let df = -7; df <= 7; df++) for (let dc = -7; dc <= 7; dc++) {
			if (df === 0 && dc === 0) continue;
			const destinoF = f + df;
			const destinoC = c + dc;
			if (destinoF >= 0 && destinoF < 8 && destinoC >= 0 && destinoC < 8) {
				if (esMovimientoLegalValido(pieza, f, c, destinoF, destinoC)) {
					let puntajePrioridad = 0;
					const piezaDestino = tablero8x8[destinoF][destinoC];
					const valorPiezaPropia = valoresPiezas[pieza.tipo] || 10;
					const casillaPeligrosa = typeof esCasillaAtacada === "function" && esCasillaAtacada(destinoF, destinoC, "blancas");
					if (piezaDestino) {
						const valorPiezaEnemiga = valoresPiezas[piezaDestino.tipo] || 10;
						if (piezaDestino.tipo === "rey") puntajePrioridad += 5e4;
						else {
							const gananciaMaterial = valorPiezaEnemiga - (casillaPeligrosa ? valorPiezaPropia : 0);
							puntajePrioridad += gananciaMaterial * 10;
						}
					}
					if (casillaPeligrosa && !piezaDestino) puntajePrioridad -= valorPiezaPropia * 5;
					else if (casillaPeligrosa && piezaDestino) {
						if (valorPiezaPropia > (valoresPiezas[piezaDestino.tipo] || 10)) puntajePrioridad -= 200;
					}
					if (pieza.tipo === "peon" && destinoF === 7) puntajePrioridad += 120;
					if (dificultadBotActual === "maestro") {
						if (destinoF >= 2 && destinoF <= 5 && destinoC >= 2 && destinoC <= 5) puntajePrioridad += 8;
						const respaldo = tablero8x8[destinoF][destinoC];
						tablero8x8[destinoF][destinoC] = pieza;
						tablero8x8[f][c] = null;
						if (elReyEstaEnJaque("blancas")) puntajePrioridad += casillaPeligrosa ? 12 : 45;
						tablero8x8[f][c] = pieza;
						tablero8x8[destinoF][destinoC] = respaldo;
					}
					puntajePrioridad += destinoF;
					movimientosPosibles.push({
						origenF: f,
						origenC: c,
						destinoF,
						destinoC,
						pieza,
						piezaDestino,
						puntaje: puntajePrioridad
					});
				}
			}
		}
	}
	if (movimientosPosibles.length === 0) {
		finalizarTurnoYCambiar();
		tableroMensaje.style.color = "#4c1d95";
		tableroMensaje.textContent = idiomaActual === "es" ? "🤖 El Bot no tiene movimientos. ¡Tu turno!" : "🤖 Bot has no moves. Your turn!";
		return;
	}
	movimientosPosibles.sort((a, b) => b.puntaje - a.puntaje);
	let seleccion;
	if (dificultadBotActual === "aprendiz") {
		if (Math.random() < .35) seleccion = movimientosPosibles[Math.floor(Math.random() * movimientosPosibles.length)];
		else {
			const opcionesAprendiz = movimientosPosibles.filter((m) => m.puntaje >= movimientosPosibles[0].puntaje - 25);
			seleccion = opcionesAprendiz[Math.floor(Math.random() * opcionesAprendiz.length)];
		}
	} else if (dificultadBotActual === "maestro") seleccion = movimientosPosibles[0];
	else {
		const mejoresOpciones = movimientosPosibles.filter((m) => m.puntaje >= movimientosPosibles[0].puntaje - 15);
		seleccion = mejoresOpciones[Math.floor(Math.random() * mejoresOpciones.length)];
	}
	const { origenF, origenC, destinoF, destinoC, pieza, piezaDestino } = seleccion;
	if (typeof piezaConEscudo !== "undefined" && piezaConEscudo && piezaConEscudo.f === destinoF && piezaConEscudo.c === destinoC) {
		piezaConEscudo = null;
		reproducirSonido("error");
		const textoFlotanteEscudo = idiomaActual === "es" ? "🛡️ ¡Escudo Bloqueó el Ataque!" : "🛡️ Shield Blocked Attack!";
		if (typeof mostrarTextoFlotante === "function") mostrarTextoFlotante(textoFlotanteEscudo, true, "40%");
		tableroMensaje.style.color = "#16a34a";
		tableroMensaje.textContent = idiomaActual === "es" ? "🛡️ ¡El Bot intentó capturar tu pieza, pero el Escudo absorbió el golpe y se rompió! Tu pieza sigue a salvo." : "🛡️ The Bot attacked your piece, but the Shield absorbed the blow and broke! Your piece is safe.";
		finalizarTurnoYCambiar();
		return;
	}
	if (piezaDestino && piezaDestino.tipo === "rey") {
		reproducirSonido("jaqueMate");
		tableroMensaje.style.color = "#dc2626";
		const msgBotWin = idiomaActual === "es" ? "🤖 ¡El Bot matemático te hizo Jaque Mate! Inténtalo de nuevo." : "🤖 Math Bot checkmated you! Try again.";
		tableroMensaje.textContent = msgBotWin;
		renderizarTablero8x8();
		mostrarFinPartidaAjedrez("derrota", msgBotWin);
		return;
	}
	tablero8x8[destinoF][destinoC] = pieza;
	tablero8x8[origenF][origenC] = null;
	let huboCoronacionBot = false;
	if (pieza.tipo === "peon" && destinoF === 7) {
		pieza.tipo = "dama";
		huboCoronacionBot = true;
		reproducirSonido("coronacion");
		mostrarTextoFlotante(idiomaActual === "es" ? "👑 ¡Bot Coronó Dama!" : "👑 Bot Promoted Queen!", false, "40%");
	}
	ultimoMovimiento = {
		origenF,
		origenC,
		destinoF,
		destinoC
	};
	historialMovimientos.push({
		pieza,
		f1: origenF,
		c1: origenC,
		f2: destinoF,
		c2: destinoC
	});
	finalizarTurnoYCambiar();
	if (!elReyEstaEnJaque("blancas") && tieneMovimientosLegales("blancas")) {
		tableroMensaje.style.color = "#4c1d95";
		if (huboCoronacionBot) tableroMensaje.textContent = idiomaActual === "es" ? "👑 ¡El Bot coronó un peón a Dama! Tu turno." : "👑 The Bot promoted a pawn to Queen! Your turn.";
		else if (piezaDestino) {
			reproducirSonido("explosion");
			if (typeof mostrarTextoFlotante === "function") mostrarTextoFlotante("🤖 ¡El Bot capturó!", true, "40%");
			tableroMensaje.textContent = idiomaActual === "es" ? `🤖 ¡El Bot capturó tu ${piezaDestino.tipo}! Tu turno.` : `🤖 The Bot captured your ${piezaDestino.tipo}! Your turn.`;
		} else {
			reproducirSonido("click");
			tableroMensaje.textContent = idiomaActual === "es" ? `🤖 El Bot negro ha movido. ¡Tu turno!` : `🤖 Black Bot has moved. Your turn!`;
		}
	}
}
function obtenerNotacionAjerez(pieza, origenF, origenC, destinoF, destinoC, esCaptura) {
	const columnas = [
		"a",
		"b",
		"c",
		"d",
		"e",
		"f",
		"g",
		"h"
	];
	const filas = [
		"8",
		"7",
		"6",
		"5",
		"4",
		"3",
		"2",
		"1"
	];
	const mapaPiezas = typeof idiomaActual !== "undefined" && idiomaActual === "es" ? {
		peon: "",
		caballo: "C",
		alfil: "A",
		torre: "T",
		dama: "D",
		rey: "R"
	} : {
		peon: "",
		caballo: "N",
		alfil: "B",
		torre: "R",
		dama: "Q",
		rey: "K"
	};
	const letraPieza = mapaPiezas[pieza.tipo] !== void 0 ? mapaPiezas[pieza.tipo] : "";
	const casillaDestino = columnas[destinoC] + filas[destinoF];
	const casillaOrigenColumna = columnas[origenC];
	if (pieza.tipo === "rey" && Math.abs(destinoC - origenC) === 2) return destinoC > origenC ? "O-O" : "O-O-O";
	if (pieza.tipo === "peon" && esCaptura) return `${casillaOrigenColumna}x${casillaDestino}`;
	if (esCaptura) return `${letraPieza}x${casillaDestino}`;
	return `${letraPieza}${casillaDestino}`;
}
function otorgarSuperpoderAleatorio() {
	if (poderSeleccionado !== null) {
		tableroMensaje.style.color = "#16a34a";
		tableroMensaje.textContent = idiomaActual === "es" ? "🔥 ¡Buen acierto! (Ya tienes un superpoder activo)." : "🔥 Good hit! (You already have an active power).";
		return;
	}
	reproducirSonido("acierto");
	if (typeof mostrarTextoFlotante === "function") mostrarTextoFlotante(idiomaActual === "es" ? "⚡ ¡Racha de 3! Elige tu Superpoder" : "⚡ Streak of 3! Pick Superpower", true, "40%");
	tableroMensaje.style.color = "#7c3aed";
	tableroMensaje.textContent = idiomaActual === "es" ? "🌟 ¡Racha matemática completada! Elige un superpoder:" : "🌟 Math streak completed! Choose a superpower:";
	if (typeof tableroRetoBox !== "undefined") {
		tableroRetoBox.innerHTML = `
      <div class="ajedrez-reto-dialog" style="max-width: 310px;">
        <div class="ajedrez-reto-kicker">⚡ ¡RACHA MATEMÁTICA!</div>
        <h3 style="color: #6b21a8; margin: 4px 0 10px; font-size: 15px; font-weight: 900;">
          ${idiomaActual === "es" ? "Elige tu Superpoder Táctico" : "Choose Tactical Superpower"}
        </h3>
        <div style="display: flex; flex-direction: column; gap: 8px;">
          <button type="button" class="card-superpoder-opcion" onclick="seleccionarSuperpoder('escudo')" style="background: linear-gradient(135deg, #f0f9ff, #e0f2fe); border-color: #38bdf8; color: #0369a1;">
            <span style="font-size: 24px;">🛡️</span>
            <div>
              <div style="font-size: 12px; font-weight: 900;">${idiomaActual === "es" ? "Escudo Protector" : "Protective Shield"}</div>
              <div style="font-size: 10px; font-weight: 600; opacity: 0.85;">${idiomaActual === "es" ? "Inmune a la próxima captura" : "Immune to next capture"}</div>
            </div>
          </button>
          <button type="button" class="card-superpoder-opcion" onclick="seleccionarSuperpoder('teletransporte')" style="background: linear-gradient(135deg, #faf5ff, #f3e8ff); border-color: #c084fc; color: #6b21a8;">
            <span style="font-size: 24px;">🚀</span>
            <div>
              <div style="font-size: 12px; font-weight: 900;">${idiomaActual === "es" ? "Teletransporte" : "Teleportation"}</div>
              <div style="font-size: 10px; font-weight: 600; opacity: 0.85;">${idiomaActual === "es" ? "Mueve cualquier pieza a casilla vacía" : "Move any piece to any empty square"}</div>
            </div>
          </button>
          <button type="button" class="card-superpoder-opcion" onclick="seleccionarSuperpoder('doble_turno')" style="background: linear-gradient(135deg, #fefce8, #fef3c7); border-color: #f59e0b; color: #92400e;">
            <span style="font-size: 24px;">💥</span>
            <div>
              <div style="font-size: 12px; font-weight: 900;">${idiomaActual === "es" ? "Doble Turno" : "Double Turn"}</div>
              <div style="font-size: 10px; font-weight: 600; opacity: 0.85;">${idiomaActual === "es" ? "Juega 2 movimientos seguidos" : "Play two turns in a row"}</div>
            </div>
          </button>
        </div>
      </div>
    `;
		tableroRetoBox.style.display = "block";
	}
}
function seleccionarSuperpoder(tipoPoder) {
	poderSeleccionado = tipoPoder;
	reproducirSonido("acierto");
	tableroRetoBox.style.display = "none";
	tableroRetoBox.innerHTML = "";
	rachaAciertosMatematicos = 0;
	actualizarUITurno();
	let mensajeTexto = "";
	let mensajeFlotante = "";
	if (poderSeleccionado === "escudo") {
		mensajeTexto = idiomaActual === "es" ? "🛡️ ¡Escudo Protector activo! Toca la pieza propia que deseas proteger." : "🛡️ Shield active! Tap your own piece to protect it.";
		mensajeFlotante = "🛡️ ¡Escudo Activado!";
	} else if (poderSeleccionado === "teletransporte") {
		mensajeTexto = idiomaActual === "es" ? "🚀 ¡Teletransporte activo! Toca tu pieza y luego una casilla vacía." : "🚀 Teleport active! Tap your piece and then an empty square.";
		mensajeFlotante = "🚀 ¡Teletransporte!";
	} else {
		mensajeTexto = idiomaActual === "es" ? "💥 ¡Doble Turno activo! Tu próxima jugada repetirá turno." : "💥 Double Turn active! Your next move will repeat.";
		mensajeFlotante = "💥 ¡Doble Turno!";
	}
	if (typeof mostrarTextoFlotante === "function") mostrarTextoFlotante(mensajeFlotante, true, "40%");
	tableroMensaje.style.color = "#16a34a";
	tableroMensaje.textContent = mensajeTexto;
	seleccionOrigen = null;
	renderizarTablero8x8();
}
if (btnTableroMagico) btnTableroMagico.addEventListener("click", abrirTableroMagico);
cerrarTableroMagico.addEventListener("click", () => {
	if (botTimeoutId) {
		clearTimeout(botTimeoutId);
		botTimeoutId = null;
	}
	modalTableroMagico.hidden = true;
});
btnReiniciarTablero.addEventListener("click", reiniciarPartidaTablero);
selectTematica.addEventListener("change", (e) => {
	tematicaActivaKey = e.target.value;
	renderizarTablero8x8();
});
selectModoJuego.addEventListener("change", (e) => {
	modoJuegoActual = e.target.value;
	if (selectDificultadBot) selectDificultadBot.disabled = modoJuegoActual !== "bot";
	reiniciarPartidaTablero();
});
if (selectDificultadBot) selectDificultadBot.addEventListener("change", (e) => {
	dificultadBotActual = e.target.value;
	reproducirSonido("click");
	const etiquetaDif = {
		aprendiz: idiomaActual === "es" ? "🥉 Nivel Bot: Aprendiz" : "🥉 Bot Level: Apprentice",
		estratega: idiomaActual === "es" ? "🥈 Nivel Bot: Estratega" : "🥈 Bot Level: Strategist",
		maestro: idiomaActual === "es" ? "🥇 Nivel Bot: Gran Maestro" : "🥇 Bot Level: Grandmaster"
	};
	tableroMensaje.style.color = "#5b21b6";
	tableroMensaje.textContent = etiquetaDif[dificultadBotActual] || "";
});
var selectColorTemaTablero = document.getElementById("selectColorTemaTablero");
if (selectColorTemaTablero) selectColorTemaTablero.addEventListener("change", (e) => {
	colorTemaTableroActual = e.target.value;
	reproducirSonido("click");
	renderizarTablero8x8();
});
var selectVarianteAjedrez = document.getElementById("selectVarianteAjedrez");
if (selectVarianteAjedrez) selectVarianteAjedrez.addEventListener("change", (e) => {
	varianteAjedrezActual = e.target.value;
	rachaAciertosMatematicos = 0;
	poderSeleccionado = null;
	piezaConEscudo = null;
	reproducirSonido("click");
	tableroMensaje.style.color = "#7c3aed";
	tableroMensaje.textContent = varianteAjedrezActual === "superpoderes" ? "⚡ ¡Modo Superpoderes activado! Haz 3 aciertos seguidos para ganar superpoderes." : "♟️ Modo Clásico activado. ¡A jugar ajedrez tradicional!";
	renderizarTablero8x8();
});
var modalHubMinijuegos = document.getElementById("modalHubMinijuegos");
var btnAbrirHub = document.getElementById("btnAbrirHub");
var cerrarHubMinijuegos = document.getElementById("cerrarHubMinijuegos");
var hubFiltroActivo = "destacados";
var HUB_CATEGORIAS_CARDS = {
	destacados: [
		"cardHubEnduro51",
		"cardHubDesafio",
		"cardHubPitagoras"
	],
	accion: [
		"cardHubNitro",
		"cardHubEnduro",
		"cardHubEnduro51",
		"cardHubDino",
		"cardHubGalactica",
		"cardHubFeria",
		"cardHubLluvia",
		"cardHubCocodrilo",
		"cardHubJefeFinal"
	],
	reflejos: [
		"cardHubDesafio",
		"cardHubGlobos",
		"cardHubTopos",
		"cardHubTrampa"
	],
	estrategia: [
		"cardHubAjedrez",
		"cardHubLaberinto",
		"cardHubCaraACara",
		"cardHubPitagoras"
	]
};
function filtrarHubMinijuegos(categoria = "destacados") {
	hubFiltroActivo = HUB_CATEGORIAS_CARDS[categoria] || categoria === "todos" ? categoria : "destacados";
	document.querySelectorAll(".hub-filtro-tab").forEach((btn) => {
		const activo = btn.dataset.hubFiltro === hubFiltroActivo;
		btn.classList.toggle("activo", activo);
		btn.setAttribute("aria-selected", activo ? "true" : "false");
	});
	const accesos = document.getElementById("hubAccesosRapidos");
	if (accesos) accesos.hidden = hubFiltroActivo !== "todos";
	const listaFichas = document.getElementById("hubListaFichas");
	if (listaFichas) listaFichas.scrollTop = 0;
	const permitidas = HUB_CATEGORIAS_CARDS[hubFiltroActivo];
	document.querySelectorAll("#hubListaFichas .card-hub-juego").forEach((card) => {
		card.hidden = hubFiltroActivo !== "todos" && (!permitidas || !permitidas.includes(card.id));
	});
	const catAccion = document.getElementById("lblHubCatAccionFichas");
	const catReflejos = document.getElementById("lblHubCatReflejosFichas");
	const catEstrategia = document.getElementById("lblHubCatEstrategiaFichas");
	if (catAccion) catAccion.hidden = !(hubFiltroActivo === "todos" || hubFiltroActivo === "accion");
	if (catReflejos) catReflejos.hidden = !(hubFiltroActivo === "todos" || hubFiltroActivo === "reflejos");
	if (catEstrategia) catEstrategia.hidden = !(hubFiltroActivo === "todos" || hubFiltroActivo === "estrategia");
	const btnVerTodos = document.getElementById("btnHubVerTodos");
	if (btnVerTodos) btnVerTodos.hidden = hubFiltroActivo === "todos";
	const t = textosCentroMinijuegos[idiomaActual] || textosCentroMinijuegos.es;
	const fichasTitulo = document.getElementById("lblHubFichasTitulo");
	if (fichasTitulo) fichasTitulo.textContent = hubFiltroActivo === "destacados" ? t.fichasDestacadosTitulo || t.fichasTitulo : t.fichasTitulo;
}
document.querySelectorAll(".hub-filtro-tab").forEach((btn) => {
	btn.addEventListener("click", () => {
		reproducirSonido("click");
		filtrarHubMinijuegos(btn.dataset.hubFiltro || "destacados");
	});
});
document.getElementById("btnHubVerTodos")?.addEventListener("click", () => {
	reproducirSonido("click");
	filtrarHubMinijuegos("todos");
});
function abrirHubMinijuegosModal() {
	reproducirSonido("click");
	if (modalHistorial) modalHistorial.hidden = true;
	filtrarHubMinijuegos("destacados");
	if (typeof actualizarIdiomaCentroMinijuegos === "function") actualizarIdiomaCentroMinijuegos();
	if (modalHubMinijuegos) modalHubMinijuegos.hidden = false;
}
if (btnAbrirHub) btnAbrirHub.addEventListener("click", abrirHubMinijuegosModal);
var btnAbrirHubDock = document.getElementById("btnAbrirHubDock");
if (btnAbrirHubDock) btnAbrirHubDock.addEventListener("click", abrirHubMinijuegosModal);
var chipModoTiempoEl = document.getElementById("chipModoTiempo");
if (chipModoTiempoEl) chipModoTiempoEl.addEventListener("click", cambiarModoTiempo);
var btnGiroTurboEl = document.getElementById("btnGiroTurbo");
if (btnGiroTurboEl) btnGiroTurboEl.addEventListener("click", () => {
	reproducirSonido("click");
	giroTurboActivo = !giroTurboActivo;
	actualizarControlesRapidosRuletaUI();
	guardarPuntajes();
	mostrarTextoFlotante(giroTurboActivo ? idiomaActual === "es" ? "⚡ Giro Turbo: ACTIVADO" : "⚡ Turbo Spin: ON" : idiomaActual === "es" ? "🎡 Giro Normal" : "🎡 Normal Spin", giroTurboActivo, "24%");
});
var btnModoIncognitaEl = document.getElementById("btnModoIncognita");
if (btnModoIncognitaEl) btnModoIncognitaEl.addEventListener("click", () => {
	reproducirSonido("click");
	modoIncognitaActivo = !modoIncognitaActivo;
	actualizarControlesRapidosRuletaUI();
	guardarPuntajes();
	mostrarTextoFlotante(modoIncognitaActivo ? idiomaActual === "es" ? "🔀 Modo A × ? = C: ACTIVADO" : "🔀 Mode A × ? = C: ON" : idiomaActual === "es" ? "🔢 Modo clásico A × B = ?" : "🔢 Classic Mode A × B = ?", modoIncognitaActivo, "24%");
});
if (canvas) {
	let canvasStartX = null;
	let canvasStartY = null;
	canvas.addEventListener("pointerdown", (e) => {
		canvasStartX = e.clientX;
		canvasStartY = e.clientY;
	});
	canvas.addEventListener("pointerup", (e) => {
		if (canvasStartX === null || canvasStartY === null) return;
		canvasStartX = null;
		canvasStartY = null;
		if (!girando && !modoRepasoErrores && (!preguntaActiva || contestada)) girarRuleta();
	});
}
if (cerrarHubMinijuegos) cerrarHubMinijuegos.addEventListener("click", () => {
	modalHubMinijuegos.hidden = true;
});
function registrarLanzadorHub(ids, accion) {
	ids.forEach((id) => {
		document.getElementById(id)?.addEventListener("click", () => {
			if (modalHubMinijuegos) modalHubMinijuegos.hidden = true;
			if (typeof registrarProgresoMisionDiaria === "function") registrarProgresoMisionDiaria("arcade", 1);
			accion();
		});
	});
}
registrarLanzadorHub(["btnHubRapidoAjedrez", "cardHubAjedrez"], abrirTableroMagico);
registrarLanzadorHub(["btnHubRapidoDesafio", "cardHubDesafio"], abrirDesafioRelampago);
registrarLanzadorHub(["btnHubRapidoLaberinto", "cardHubLaberinto"], abrirLaberintoNumerico);
registrarLanzadorHub(["btnHubRapidoLluvia", "cardHubLluvia"], abrirLluviaEstrellasModal);
registrarLanzadorHub(["btnHubRapidoGlobos", "cardHubGlobos"], abrirRompeGlobos);
registrarLanzadorHub(["btnHubRapidoTopos", "cardHubTopos"], abrirMartillazoTopos);
registrarLanzadorHub(["btnHubRapidoTrampa", "cardHubTrampa"], abrirMinijuego);
registrarLanzadorHub(["btnHubRapidoCaraACara"], abrirDueloCaraACara);
registrarLanzadorHub(["btnHubRapidoNitro", "cardHubNitro"], () => {
	carreraModoActual = "nitro";
	abrirCarreraNitro();
});
registrarLanzadorHub(["btnHubRapidoEnduro", "cardHubEnduro"], () => {
	carreraModoActual = "enduro";
	abrirCarreraNitro();
});
function obtenerNombreUsuarioRuleta() {
	return (inputNombre?.value || inputNombreModal?.value || nombre || "").trim().slice(0, 24);
}
function sincronizarNombreEnduro51(nomVal) {
	const iframeE51 = document.getElementById("iframeEnduro51");
	if (iframeE51 && iframeE51.contentWindow) try {
		iframeE51.contentWindow.postMessage({
			type: "SET_PILOT_NAME",
			name: String(nomVal || "").trim().slice(0, 24)
		}, window.location.origin);
	} catch (_) {}
}
function obtenerTablaActivaEnduro51() {
	const val = selectorTabla ? selectorTabla.value : "mixto";
	const num = parseInt(val, 10);
	return val !== "mixto" && !isNaN(num) && num >= 1 && num <= 12 ? String(num) : "all";
}
function sincronizarTablaEnduro51(val) {
	const iframeE51 = document.getElementById("iframeEnduro51");
	if (iframeE51 && iframeE51.contentWindow) {
		const num = parseInt(val, 10);
		const tablaParam = val !== "mixto" && !isNaN(num) && num >= 1 && num <= 12 ? String(num) : "all";
		try {
			iframeE51.contentWindow.postMessage({
				type: "SET_TABLE",
				table: tablaParam
			}, window.location.origin);
		} catch (_) {}
	}
}
function obtenerHechosDebilesParaEnduro() {
	const conteo = {};
	(historialPartidas || []).forEach((it) => {
		if (!it) return;
		const a = Number(it.tabla), b = Number(it.factor);
		if (!Number.isInteger(a) || !Number.isInteger(b) || a < 1 || a > 12 || b < 1 || b > 12) return;
		const k = `${a}x${b}`;
		if (!conteo[k]) conteo[k] = {
			ok: 0,
			bad: 0
		};
		if (it.acertado) conteo[k].ok++;
		else conteo[k].bad++;
	});
	return Object.entries(conteo).filter(([, v]) => v.bad > v.ok).sort((x, y) => y[1].bad - y[1].ok - (x[1].bad - x[1].ok)).slice(0, 18).map(([k]) => k);
}
function abrirEnduro51Juego() {
	const modal = document.getElementById("modalEnduro51");
	const iframe = document.getElementById("iframeEnduro51");
	const titleEl = document.getElementById("lblEnduro51ModalTitulo");
	const t = i18n[idiomaActual] || i18n.es;
	if (titleEl && t.enduro51ModalTitulo) titleEl.textContent = t.enduro51ModalTitulo;
	if (!modal || !iframe) return;
	const pilotName = obtenerNombreUsuarioRuleta();
	const tablaParam = obtenerTablaActivaEnduro51();
	const weakFacts = obtenerHechosDebilesParaEnduro();
	iframe.onload = () => {
		try {
			if (iframe.contentWindow) {
				iframe.contentWindow.postMessage({
					type: "SET_LANG",
					lang: idiomaActual
				}, window.location.origin);
				iframe.contentWindow.postMessage({
					type: "SET_PILOT_NAME",
					name: obtenerNombreUsuarioRuleta()
				}, window.location.origin);
				iframe.contentWindow.postMessage({
					type: "SET_TABLE",
					table: obtenerTablaActivaEnduro51()
				}, window.location.origin);
				if (weakFacts.length) iframe.contentWindow.postMessage({
					type: "SYNC_RULETA_STATS",
					weakFacts
				}, window.location.origin);
			}
		} catch (_) {}
	};
	iframe.src = "./enduro-tablas.html?lang=" + encodeURIComponent(idiomaActual) + "&pilot=" + encodeURIComponent(pilotName) + "&table=" + encodeURIComponent(tablaParam);
	modal.hidden = false;
	if (typeof registrarProgresoMisionDiaria === "function") registrarProgresoMisionDiaria("arcade", 1);
	reproducirSonido("click");
}
function cerrarEnduro51Modal() {
	const modal = document.getElementById("modalEnduro51");
	const iframe = document.getElementById("iframeEnduro51");
	if (modal) modal.hidden = true;
	if (iframe) iframe.src = "about:blank";
}
document.getElementById("cerrarEnduro51")?.addEventListener("click", cerrarEnduro51Modal);
document.getElementById("modalEnduro51")?.addEventListener("click", (e) => {
	if (e.target && e.target.id === "modalEnduro51") cerrarEnduro51Modal();
});
window.addEventListener("message", (event) => {
	if (event.origin !== window.location.origin) return;
	const msg = event.data;
	if (!msg || typeof msg !== "object") return;
	if (msg.type === "ENDURO_TABLAS_SCORE") {
		const delta = Math.max(0, Math.min(200, Math.floor(Number(msg.deltaPts) || 0)));
		if (delta > 0) {
			puntos += delta;
			actualizarEstadisticas();
			guardarPuntajes();
		}
		return;
	}
	if (msg.type === "ENDURO_PRACTICE_EVENT") {
		const a = Number(msg.a);
		const b = Number(msg.b);
		if (!Number.isInteger(a) || !Number.isInteger(b) || a < 1 || a > 12 || b < 1 || b > 12) return;
		const correctaVal = a * b;
		const ok = Boolean(msg.ok);
		const chosenVal = Number.isFinite(Number(msg.chosen)) ? Number(msg.chosen) : ok ? correctaVal : "⏱️";
		const fechaSimple = (/* @__PURE__ */ new Date()).toLocaleDateString();
		if (ok) {
			aciertos++;
			aciertosPorTabla[a] = (aciertosPorTabla[a] || 0) + 1;
			const kComb = `${a}-${b}`;
			conteoCombinacionesExactas[kComb] = (conteoCombinacionesExactas[kComb] || 0) + 1;
		}
		historialPartidas.push({
			tabla: a,
			factor: b,
			respuestaUsuario: chosenVal,
			correcta: correctaVal,
			acertado: ok,
			fecha: fechaSimple,
			tipo: "enduro51"
		});
		if (historialPartidas.length > 250) historialPartidas = historialPartidas.slice(-250);
		actualizarSelectorTablas();
		actualizarBadgeTablaActiva();
		actualizarEstadisticas();
		guardarPuntajes();
		return;
	}
	if (msg.type === "ENDURO_PILOT_NAME") {
		const newPilot = String(msg.name || "").trim().slice(0, 15);
		if (newPilot !== nombre) {
			nombre = newPilot;
			if (inputNombre) inputNombre.value = newPilot;
			if (inputNombreModal) inputNombreModal.value = newPilot;
			guardarPuntajes();
		}
	}
});
registrarLanzadorHub(["btnHubRapidoEnduro51", "cardHubEnduro51"], abrirEnduro51Juego);
registrarLanzadorHub(["btnHubRapidoGalactica", "cardHubGalactica"], abrirDefensaGalactica);
registrarLanzadorHub(["btnHubRapidoFeria", "cardHubFeria"], abrirFeriaJuego);
registrarLanzadorHub(["btnHubRapidoDino", "cardHubDino"], abrirDinoJuego);
registrarLanzadorHub(["btnHubRapidoCocodrilo", "cardHubCocodrilo"], abrirCocodriloJuego);
registrarLanzadorHub(["btnHubRapidoJefe", "cardHubJefeFinal"], abrirJefeFinalJuego);
registrarLanzadorHub(["btnHubRapidoPitagoras", "cardHubPitagoras"], abrirTablaPitagorica);
function limpiarTemporizadoresPitagoras() {
	if (pitagorasSerieTimer) {
		clearInterval(pitagorasSerieTimer);
		pitagorasSerieTimer = null;
	}
	if (pitagorasRetoTimer) {
		clearTimeout(pitagorasRetoTimer);
		pitagorasRetoTimer = null;
	}
}
function actualizarBotonPracticarPitagoras() {
	if (!btnPitagorasPracticar) return;
	if (tablaSugeridaPitagoras >= 1 && tablaSugeridaPitagoras <= 12) {
		btnPitagorasPracticar.textContent = i18n[idiomaActual].pitagorasPracticar(tablaSugeridaPitagoras);
		btnPitagorasPracticar.hidden = false;
	} else btnPitagorasPracticar.hidden = true;
}
function obtenerMapaCalorPitagoras() {
	const mapa = {};
	if (!Array.isArray(historialPartidas)) return mapa;
	historialPartidas.forEach((item) => {
		const tf = Number(item.tabla);
		const cf = Number(item.factor);
		if (tf >= 1 && tf <= 12 && cf >= 1 && cf <= 12) {
			const key = `${tf}-${cf}`;
			if (!mapa[key]) mapa[key] = {
				ok: 0,
				err: 0
			};
			if (item.acertado) mapa[key].ok++;
			else mapa[key].err++;
		}
	});
	return mapa;
}
function generarNuevoRetoPitagoras() {
	const pendientes = [];
	for (let f = 2; f <= 12; f++) for (let c = 2; c <= 12; c++) if (!celdasResueltasReto.has(`${f}-${c}`)) pendientes.push({
		f,
		c,
		prod: f * c
	});
	const pool = pendientes.length > 0 ? pendientes : [{
		f: 7,
		c: 8,
		prod: 56
	}];
	retoPitagorasActual = pool[Math.floor(Math.random() * pool.length)];
	const esEs = idiomaActual === "es";
	lblPitagorasOperacion.textContent = esEs ? `🎯 Toca: ${retoPitagorasActual.f} × ${retoPitagorasActual.c} = ?` : `🎯 Tap: ${retoPitagorasActual.f} × ${retoPitagorasActual.c} = ?`;
	lblPitagorasAyuda.textContent = esEs ? `Racha en tabla: ${aciertosRetoPitagoras} · +5 pts por acierto` : `Grid streak: ${aciertosRetoPitagoras} · +5 pts per hit`;
	tablaSugeridaPitagoras = retoPitagorasActual.f;
	actualizarBotonPracticarPitagoras();
}
function iniciarConteoSeriePitagoras(numero, esColumna = false) {
	limpiarTemporizadoresPitagoras();
	if (modoPitagoras === "reto") {
		modoPitagoras = "normal";
		botonesModoPitagoras.forEach((b) => b.classList.toggle("activo", b.dataset.pitagorasModo === "normal"));
		renderizarTablaPitagoras();
	}
	tablaSugeridaPitagoras = numero;
	actualizarBotonPracticarPitagoras();
	const esEs = idiomaActual === "es";
	const serie = [];
	for (let i = 1; i <= 12; i++) serie.push(numero * i);
	lblPitagorasOperacion.textContent = esEs ? `🎵 Tabla del ${numero}` : `🎵 Table of ${numero}`;
	lblPitagorasAyuda.textContent = serie.slice(0, 6).join(", ") + "…";
	gridPitagoras.querySelectorAll(".celda-pitagoras").forEach((el) => {
		el.classList.remove("resaltada", "eje", "area-rect", "conmutativa", "eje-activo", "serie-pulso");
	});
	const selectorEje = esColumna ? `[data-c="${numero}"]` : `[data-f="${numero}"]`;
	gridPitagoras.querySelectorAll(`.celda-pitagoras${selectorEje}`).forEach((el) => {
		el.classList.add("eje");
	});
	hablar(esEs ? `Tabla del ${numero}: ${serie.slice(0, 6).join(", ")}` : `Table of ${numero}: ${serie.slice(0, 6).join(", ")}`);
	let paso = 1;
	const animarPaso = () => {
		gridPitagoras.querySelectorAll(".celda-pitagoras.serie-pulso").forEach((el) => {
			el.classList.remove("serie-pulso");
		});
		if (paso > 12) {
			limpiarTemporizadoresPitagoras();
			return;
		}
		const f = esColumna ? paso : numero;
		const c = esColumna ? numero : paso;
		const celda = gridPitagoras.querySelector(`.celda-pitagoras[data-f="${f}"][data-c="${c}"]`);
		if (celda) {
			if (celda.classList.contains("oculta")) {
				celda.classList.remove("oculta");
				celda.classList.add("revelada");
				celda.textContent = f * c;
			}
			celda.classList.add("serie-pulso");
		}
		tocarNotaDeslizPitagoras(f, c, f === c);
		lblPitagorasOperacion.textContent = `${f} × ${c} = ${f * c}`;
		lblPitagorasAyuda.textContent = esEs ? `Serie del ${numero}: ${serie.slice(0, paso).join(" · ")}` : `${numero}s sequence: ${serie.slice(0, paso).join(" · ")}`;
		paso++;
	};
	animarPaso();
	pitagorasSerieTimer = setInterval(animarPaso, 320);
}
function aplicarResaltadoIguales(prodBuscado) {
	productoBuscadoPitagoras = prodBuscado;
	let coincidencias = 0;
	const ejemplos = [];
	gridPitagoras.querySelectorAll(".celda-pitagoras[data-val]").forEach((el) => {
		el.classList.remove("mismo-producto", "resaltada", "eje", "area-rect", "conmutativa");
		if (Number(el.getAttribute("data-val")) === prodBuscado) {
			el.classList.add("mismo-producto");
			coincidencias++;
			const f = el.getAttribute("data-f");
			const c = el.getAttribute("data-c");
			if (ejemplos.length < 4) ejemplos.push(`${f}×${c}`);
		}
	});
	lblPitagorasOperacion.textContent = idiomaActual === "es" ? `🔍 Resultado ${prodBuscado} (${coincidencias} ${coincidencias === 1 ? "vez" : "veces"})` : `🔍 Product ${prodBuscado} (${coincidencias} ${coincidencias === 1 ? "match" : "matches"})`;
	lblPitagorasAyuda.textContent = ejemplos.join(" · ");
}
function renderizarTablaPitagoras() {
	if (!gridPitagoras) return;
	limpiarTemporizadoresPitagoras();
	gridPitagoras.replaceChildren();
	const esEs = idiomaActual === "es";
	const mapaCalor = modoPitagoras === "calor" ? obtenerMapaCalorPitagoras() : {};
	let totalRojas = 0;
	let totalVerdes = 0;
	const celdaVacia = document.createElement("div");
	celdaVacia.className = "celda-pitagoras cabecera cabecera-esquina";
	celdaVacia.textContent = "×";
	gridPitagoras.appendChild(celdaVacia);
	for (let c = 1; c <= 12; c++) {
		const colHeader = document.createElement("div");
		colHeader.className = "celda-pitagoras cabecera cabecera-col";
		colHeader.textContent = c;
		colHeader.setAttribute("data-hdr-c", c);
		colHeader.title = esEs ? `Escuchar tabla del ${c}` : `Hear table of ${c}`;
		colHeader.addEventListener("click", () => {
			if (huboDeslizEnToque) return;
			reproducirSonido("click");
			iniciarConteoSeriePitagoras(c, true);
		});
		gridPitagoras.appendChild(colHeader);
	}
	for (let f = 1; f <= 12; f++) {
		const rowHeader = document.createElement("div");
		rowHeader.className = "celda-pitagoras cabecera cabecera-fila";
		rowHeader.textContent = f;
		rowHeader.setAttribute("data-hdr-f", f);
		rowHeader.title = esEs ? `Escuchar tabla del ${f}` : `Hear table of ${f}`;
		rowHeader.addEventListener("click", () => {
			if (huboDeslizEnToque) return;
			reproducirSonido("click");
			iniciarConteoSeriePitagoras(f, false);
		});
		gridPitagoras.appendChild(rowHeader);
		for (let c = 1; c <= 12; c++) {
			const prod = f * c;
			const key = `${f}-${c}`;
			const celda = document.createElement("div");
			celda.className = "celda-pitagoras";
			celda.setAttribute("data-f", f);
			celda.setAttribute("data-c", c);
			celda.setAttribute("data-val", prod);
			if (f === c && modoPitagoras !== "calor" && modoPitagoras !== "tapar") celda.classList.add("cuadrado");
			if (modoPitagoras === "mitad" && c < f) celda.classList.add("mitad-atenuada");
			else if (modoPitagoras === "calor") {
				const st = mapaCalor[key];
				if (st) {
					if (st.err > 0 && st.err >= st.ok) {
						celda.classList.add("calor-rojo");
						totalRojas++;
					} else if (st.err > 0) celda.classList.add("calor-ambar");
					else if (st.ok > 0) {
						celda.classList.add("calor-verde");
						totalVerdes++;
					}
				}
			} else if (modoPitagoras === "tapar") {
				if (celdasReveladasTapar.has(key)) {
					celda.classList.add("revelada");
					celda.textContent = prod;
				} else {
					celda.classList.add("oculta");
					celda.textContent = "?";
				}
			} else if (modoPitagoras === "reto") {
				if (celdasResueltasReto.has(key)) {
					celda.classList.add("reto-acierto");
					celda.textContent = prod;
				} else {
					celda.classList.add("oculta");
					celda.textContent = "?";
				}
			}
			if (modoPitagoras !== "tapar" && modoPitagoras !== "reto") celda.textContent = prod;
			celda.addEventListener("click", () => {
				if (huboDeslizEnToque) return;
				seleccionarCeldaPitagoras(f, c, prod, celda);
			});
			gridPitagoras.appendChild(celda);
		}
	}
	const t = i18n[idiomaActual];
	if (modoPitagoras === "iguales") aplicarResaltadoIguales(ultimaSeleccionPitagoras ? ultimaSeleccionPitagoras.prod : productoBuscadoPitagoras);
	else if (modoPitagoras === "mitad") {
		lblPitagorasOperacion.textContent = esEs ? "🪞 Simetría Conmutativa" : "🪞 Commutative Symmetry";
		lblPitagorasAyuda.textContent = esEs ? "78 casillas únicas en lugar de 144" : "78 unique facts instead of 144";
		if (ultimaSeleccionPitagoras) resaltarAreaYConmutativa(ultimaSeleccionPitagoras.f, ultimaSeleccionPitagoras.c, ultimaSeleccionPitagoras.prod, false);
	} else if (modoPitagoras === "calor") {
		lblPitagorasOperacion.textContent = esEs ? "🔥 Mapa de Dominio Real" : "🔥 Personal Mastery Heatmap";
		if (!Array.isArray(historialPartidas) || historialPartidas.length === 0) lblPitagorasAyuda.textContent = esEs ? "Juega en la ruleta para ver tus aciertos y fallos" : "Spin the wheel to track hits & misses here";
		else lblPitagorasAyuda.textContent = esEs ? `🟢 ${totalVerdes} dominadas · 🔴 ${totalRojas} por reforzar` : `🟢 ${totalVerdes} mastered · 🔴 ${totalRojas} to practice`;
	} else if (modoPitagoras === "tapar") {
		lblPitagorasOperacion.textContent = esEs ? "🙈 Modo Autoevaluación" : "🙈 Self-Check Mode";
		lblPitagorasAyuda.textContent = esEs ? `Piensa el resultado y toca una casilla (${celdasReveladasTapar.size} vistas)` : `Think first, then tap a cell (${celdasReveladasTapar.size} revealed)`;
	} else if (modoPitagoras === "reto") generarNuevoRetoPitagoras();
	else if (ultimaSeleccionPitagoras) resaltarAreaYConmutativa(ultimaSeleccionPitagoras.f, ultimaSeleccionPitagoras.c, ultimaSeleccionPitagoras.prod, false);
	else {
		lblPitagorasOperacion.textContent = t.pitagorasToca;
		lblPitagorasAyuda.textContent = t.pitagorasAyuda;
	}
}
function resaltarAreaYConmutativa(f, c, prod, conVoz = true) {
	gridPitagoras.querySelectorAll(".celda-pitagoras").forEach((el) => {
		el.classList.remove("resaltada", "eje", "area-rect", "conmutativa", "eje-activo", "serie-pulso");
		const ef = Number(el.getAttribute("data-f"));
		const ec = Number(el.getAttribute("data-c"));
		if (ef >= 1 && ec >= 1 && ef <= f && ec <= c) el.classList.add("area-rect");
	});
	gridPitagoras.querySelectorAll(`.celda-pitagoras[data-f="${f}"], .celda-pitagoras[data-c="${c}"]`).forEach((el) => {
		el.classList.add("eje");
	});
	const hdrF = gridPitagoras.querySelector(`.celda-pitagoras[data-hdr-f="${f}"]`);
	const hdrC = gridPitagoras.querySelector(`.celda-pitagoras[data-hdr-c="${c}"]`);
	if (hdrF) hdrF.classList.add("eje-activo");
	if (hdrC) hdrC.classList.add("eje-activo");
	if (f !== c) {
		const gemela = gridPitagoras.querySelector(`.celda-pitagoras[data-f="${c}"][data-c="${f}"]`);
		if (gemela) gemela.classList.add("conmutativa");
	}
	const target = gridPitagoras.querySelector(`.celda-pitagoras[data-f="${f}"][data-c="${c}"]`);
	if (target) target.classList.add("resaltada");
	const t = i18n[idiomaActual];
	lblPitagorasOperacion.textContent = `${f} × ${c} = ${prod}`;
	lblPitagorasAyuda.textContent = f === c ? t.pitagorasCuadradoPerfecto(prod) : t.pitagorasConmutativa(c, f, prod);
	tablaSugeridaPitagoras = f;
	actualizarBotonPracticarPitagoras();
	if (conVoz) hablar(t.pitagorasHablar(f, c, prod));
}
function seleccionarCeldaPitagoras(f, c, prod, celdaEl) {
	limpiarTemporizadoresPitagoras();
	const esEs = idiomaActual === "es";
	if (modoPitagoras === "reto" && retoPitagorasActual) {
		if (f === retoPitagorasActual.f && c === retoPitagorasActual.c) {
			celdasResueltasReto.add(`${f}-${c}`);
			aciertosRetoPitagoras++;
			reproducirSonido(aciertosRetoPitagoras % 5 === 0 ? "racha" : "acierto");
			if (celdaEl) {
				celdaEl.classList.remove("oculta", "reto-error");
				celdaEl.classList.add("reto-acierto");
				celdaEl.textContent = prod;
			}
			puntos += 5;
			actualizarEstadisticas();
			guardarPuntajes();
			lblPitagorasOperacion.textContent = esEs ? `🎉 ¡Exacto! ${f} × ${c} = ${prod} (+5 pts)` : `🎉 Exact! ${f} × ${c} = ${prod} (+5 pts)`;
			lblPitagorasAyuda.textContent = esEs ? `Racha en tabla: ${aciertosRetoPitagoras}` : `Grid streak: ${aciertosRetoPitagoras}`;
			hablar(i18n[idiomaActual].pitagorasHablar(f, c, prod));
			pitagorasRetoTimer = setTimeout(() => {
				if (!modalPitagoras.hidden && modoPitagoras === "reto") generarNuevoRetoPitagoras();
			}, 900);
		} else {
			reproducirSonido("error");
			aciertosRetoPitagoras = 0;
			if (celdaEl) {
				celdaEl.classList.add("reto-error");
				setTimeout(() => celdaEl.classList.remove("reto-error"), 420);
			}
			if (f === retoPitagorasActual.c && c === retoPitagorasActual.f) lblPitagorasAyuda.textContent = esEs ? `🪞 ¡Casi! Ese es ${f}×${c}. Toca fila ${retoPitagorasActual.f}, col ${retoPitagorasActual.c}` : `🪞 Close! That's ${f}×${c}. Tap row ${retoPitagorasActual.f}, col ${retoPitagorasActual.c}`;
			else lblPitagorasAyuda.textContent = esEs ? `💡 Pista: busca fila ${retoPitagorasActual.f} y columna ${retoPitagorasActual.c}` : `💡 Hint: look at row ${retoPitagorasActual.f} and column ${retoPitagorasActual.c}`;
		}
		return;
	}
	reproducirSonido("click");
	ultimaSeleccionPitagoras = {
		f,
		c,
		prod
	};
	if (modoPitagoras === "tapar") {
		celdasReveladasTapar.add(`${f}-${c}`);
		if (celdaEl) {
			celdaEl.classList.remove("oculta");
			celdaEl.classList.add("revelada");
			celdaEl.textContent = prod;
		}
		resaltarAreaYConmutativa(f, c, prod, true);
		return;
	}
	if (modoPitagoras === "iguales") {
		aplicarResaltadoIguales(prod);
		if (celdaEl) celdaEl.classList.add("resaltada");
		tablaSugeridaPitagoras = f;
		actualizarBotonPracticarPitagoras();
		hablar(i18n[idiomaActual].pitagorasHablar(f, c, prod));
		return;
	}
	if (modoPitagoras === "calor") {
		const st = obtenerMapaCalorPitagoras()[`${f}-${c}`] || {
			ok: 0,
			err: 0
		};
		resaltarAreaYConmutativa(f, c, prod, true);
		lblPitagorasAyuda.textContent = esEs ? `Historial ${f}×${c}: ✅ ${st.ok} aciertos · ❌ ${st.err} fallos` : `History ${f}×${c}: ✅ ${st.ok} hits · ❌ ${st.err} misses`;
		return;
	}
	resaltarAreaYConmutativa(f, c, prod, true);
}
botonesModoPitagoras.forEach((btn) => {
	btn.addEventListener("click", () => {
		reproducirSonido("click");
		const nuevoModo = btn.getAttribute("data-pitagoras-modo") || "normal";
		if (nuevoModo === "tapar" && modoPitagoras === "tapar") celdasReveladasTapar.clear();
		if (nuevoModo === "reto") {
			celdasResueltasReto.clear();
			aciertosRetoPitagoras = 0;
		}
		modoPitagoras = nuevoModo;
		botonesModoPitagoras.forEach((b) => b.classList.toggle("activo", b === btn));
		renderizarTablaPitagoras();
	});
});
if (btnPitagorasPracticar) btnPitagorasPracticar.addEventListener("click", () => {
	if (!tablaSugeridaPitagoras) return;
	reproducirSonido("click");
	limpiarTemporizadoresPitagoras();
	const tablaObjetivo = String(tablaSugeridaPitagoras);
	if (selectorTabla) {
		selectorTabla.value = tablaObjetivo;
		selectorTabla.dispatchEvent(new Event("change"));
	}
	modalPitagoras.hidden = true;
	mostrarTextoFlotante(idiomaActual === "es" ? `🎡 Tabla del ${tablaObjetivo} lista para girar` : `🎡 Table of ${tablaObjetivo} ready to spin`, true, "25%");
});
function tocarNotaDeslizPitagoras(f, c, esCuadrado = false) {
	if (!sonidoActivo) return;
	const ahora = Date.now();
	if (ahora - ultimoSonidoDeslizMs < 42) return;
	ultimoSonidoDeslizMs = ahora;
	try {
		const ctxAudio = obtenerAudioContext();
		if (!ctxAudio) return;
		const tocarNota = () => {
			if (!sonidoActivo) return;
			const escala = [
				261.63,
				293.66,
				329.63,
				392,
				440,
				523.25,
				587.33,
				659.25,
				783.99,
				880,
				1046.5,
				1174.66
			];
			const freq = escala[Math.max(0, (f + c - 2) % escala.length)];
			const now = ctxAudio.currentTime;
			const osc = ctxAudio.createOscillator();
			const gain = ctxAudio.createGain();
			osc.type = esCuadrado ? "sine" : "triangle";
			osc.frequency.setValueAtTime(freq, now);
			gain.gain.setValueAtTime(.15, now);
			gain.gain.exponentialRampToValueAtTime(.001, now + (esCuadrado ? .2 : .12));
			osc.connect(gain);
			gain.connect(ctxAudio.destination);
			osc.start(now);
			osc.stop(now + (esCuadrado ? .21 : .13));
			if (esCuadrado) {
				const osc2 = ctxAudio.createOscillator();
				const gain2 = ctxAudio.createGain();
				osc2.type = "triangle";
				osc2.frequency.setValueAtTime(freq * 1.5, now + .03);
				gain2.gain.setValueAtTime(.1, now + .03);
				gain2.gain.exponentialRampToValueAtTime(.001, now + .22);
				osc2.connect(gain2);
				gain2.connect(ctxAudio.destination);
				osc2.start(now + .03);
				osc2.stop(now + .23);
			}
		};
		if (ctxAudio.state === "running") tocarNota();
		else {
			let yaTocado = false;
			const pResume = ctxAudio.resume();
			if (ctxAudio.state === "running" || esDispositivoIOS) {
				yaTocado = true;
				tocarNota();
			} else if (pResume && typeof pResume.then === "function") pResume.then(() => {
				if (!yaTocado && ctxAudio.state === "running") {
					yaTocado = true;
					tocarNota();
				}
			}).catch(() => {});
		}
	} catch (e) {}
}
function obtenerTextoMotivadorPitagoras(f, c, prod) {
	const esEs = idiomaActual === "es";
	if (f === c) return esEs ? `⭐ ¡Cuadrado perfecto! (${f}×${c} = ${prod})` : `⭐ Perfect square! (${f}×${c} = ${prod})`;
	if (f === 10 || c === 10) return esEs ? `🔟 ¡Truco del 10! Añade un 0 → ${prod}` : `🔟 10s trick! Add a 0 → ${prod}`;
	if (f === 5 || c === 5) return esEs ? `🖐️ ¡Truco del 5! Termina en ${prod % 10}` : `🖐️ 5s trick! Ends in ${prod % 10}`;
	if ((f === 9 || c === 9) && prod <= 90) {
		const sumaCifras = Math.floor(prod / 10) + prod % 10;
		return esEs ? `🪄 ¡Magia del 9! Cifras suman ${sumaCifras} · ${c}×${f}` : `🪄 9s magic! Digits sum ${sumaCifras} · ${c}×${f}`;
	}
	if ((f === 11 || c === 11) && Math.min(f, c) <= 9) return esEs ? `👯 ¡Gemelos del 11! → ${prod}` : `👯 11s twins! → ${prod}`;
	return i18n[idiomaActual].pitagorasConmutativa(c, f, prod);
}
function actualizarProgresoExploradorPitagoras(f = null, c = null) {
	let eraNueva = false;
	if (f !== null && c !== null) {
		const clave = `${f}-${c}`;
		eraNueva = !celdasExploradasPitagoras.has(clave);
		if (eraNueva) celdasExploradasPitagoras.add(clave);
	}
	const total = celdasExploradasPitagoras.size;
	const pct = Math.min(100, Math.round(total / 144 * 100));
	const esEs = idiomaActual === "es";
	let rango = esEs ? "🌱 Explorador" : "🌱 Explorer";
	if (total >= 144) rango = esEs ? "👑 ¡Maestro 100%!" : "👑 100% Master!";
	else if (total >= 108) rango = esEs ? "🌟 Genio Numérico" : "🌟 Number Genius";
	else if (total >= 72) rango = esEs ? "🚀 Piloto Pitagórico" : "🚀 Table Pilot";
	else if (total >= 36) rango = esEs ? "⚡ Dedo Veloz" : "⚡ Fast Finger";
	else if (total >= 12) rango = esEs ? "🔭 Cazador" : "🔭 Hunter";
	if (lblPitagorasExplorador) lblPitagorasExplorador.textContent = `${rango} · ${total}/144`;
	if (barPitagorasExplorador) barPitagorasExplorador.style.width = `${pct}%`;
	if (eraNueva) {
		for (const h of [
			{
				meta: 36,
				pts: 5,
				msgEs: "⚡ ¡Dedo Veloz! 36 casillas descubiertas (+5 ⭐)",
				msgEn: "⚡ Fast Finger! 36 cells discovered (+5 ⭐)",
				sfx: "racha"
			},
			{
				meta: 72,
				pts: 5,
				msgEs: "🚀 ¡Mitad de la tabla explorada! (+5 ⭐)",
				msgEn: "🚀 Half the table explored! (+5 ⭐)",
				sfx: "racha"
			},
			{
				meta: 144,
				pts: 15,
				msgEs: "👑 ¡LAS 144 CASILLAS EXPLORADAS! (+15 ⭐)",
				msgEn: "👑 ALL 144 CELLS EXPLORED! (+15 ⭐)",
				sfx: "victoria"
			}
		]) if (total === h.meta && !hitosExploracionPitagoras.has(h.meta)) {
			hitosExploracionPitagoras.add(h.meta);
			puntos += h.pts;
			actualizarEstadisticas();
			guardarPuntajes();
			reproducirSonido(h.sfx);
			vibrar(h.meta === 144 ? [
				25,
				45,
				35
			] : [18]);
			if (typeof mostrarTextoFlotante === "function") mostrarTextoFlotante(esEs ? h.msgEs : h.msgEn, true, "18%");
		}
	}
}
function resaltarEjeRapidoPitagoras(f, c, celdaEl) {
	gridPitagoras.querySelectorAll(".celda-pitagoras").forEach((el) => {
		el.classList.remove("resaltada", "eje", "area-rect", "conmutativa", "eje-activo", "serie-pulso");
		const ef = Number(el.getAttribute("data-f"));
		const ec = Number(el.getAttribute("data-c"));
		if (ef >= 1 && ec >= 1 && ef <= f && ec <= c) el.classList.add("area-rect");
	});
	gridPitagoras.querySelectorAll(`.celda-pitagoras[data-f="${f}"], .celda-pitagoras[data-c="${c}"]`).forEach((el) => {
		el.classList.add("eje");
	});
	const hdrF = gridPitagoras.querySelector(`.celda-pitagoras[data-hdr-f="${f}"]`);
	const hdrC = gridPitagoras.querySelector(`.celda-pitagoras[data-hdr-c="${c}"]`);
	if (hdrF) hdrF.classList.add("eje-activo");
	if (hdrC) hdrC.classList.add("eje-activo");
	if (celdaEl) celdaEl.classList.add("resaltada");
}
function explorarCeldaPitagorasPorDesliz(f, c, celdaEl) {
	const clave = `${f}-${c}`;
	if (ultimaCeldaDeslizKey === clave) return;
	ultimaCeldaDeslizKey = clave;
	limpiarTemporizadoresPitagoras();
	const prod = f * c;
	const esEs = idiomaActual === "es";
	actualizarProgresoExploradorPitagoras(f, c);
	tocarNotaDeslizPitagoras(f, c, f === c);
	if (modoPitagoras === "iguales") {
		aplicarResaltadoIguales(prod);
		if (celdaEl) celdaEl.classList.add("resaltada");
		tablaSugeridaPitagoras = f;
		actualizarBotonPracticarPitagoras();
		return;
	}
	if (modoPitagoras === "tapar") {
		resaltarEjeRapidoPitagoras(f, c, celdaEl);
		const yaVista = celdasReveladasTapar.has(clave);
		lblPitagorasOperacion.textContent = yaVista ? `${f} × ${c} = ${prod}` : `🙈 ${f} × ${c} = ?`;
		lblPitagorasAyuda.textContent = yaVista ? obtenerTextoMotivadorPitagoras(f, c, prod) : esEs ? "Toca o suelta para destapar este resultado" : "Tap to reveal this product";
		tablaSugeridaPitagoras = f;
		actualizarBotonPracticarPitagoras();
		return;
	}
	if (modoPitagoras === "reto") {
		resaltarEjeRapidoPitagoras(f, c, celdaEl);
		if (retoPitagorasActual) lblPitagorasAyuda.textContent = esEs ? `📍 Apuntando: fila ${f} × col ${c} · Toca para responder` : `📍 Aiming: row ${f} × col ${c} · Tap to answer`;
		return;
	}
	ultimaSeleccionPitagoras = {
		f,
		c,
		prod
	};
	resaltarAreaYConmutativa(f, c, prod, false);
	if (modoPitagoras === "calor") {
		const st = obtenerMapaCalorPitagoras()[clave] || {
			ok: 0,
			err: 0
		};
		lblPitagorasAyuda.textContent = esEs ? `Historial ${f}×${c}: ✅ ${st.ok} aciertos · ❌ ${st.err} fallos` : `History ${f}×${c}: ✅ ${st.ok} hits · ❌ ${st.err} misses`;
	} else lblPitagorasAyuda.textContent = obtenerTextoMotivadorPitagoras(f, c, prod);
}
function explorarCabeceraPitagorasPorDesliz(num, esColumna) {
	const clave = esColumna ? `hdr-c-${num}` : `hdr-f-${num}`;
	if (ultimaCeldaDeslizKey === clave) return;
	ultimaCeldaDeslizKey = clave;
	limpiarTemporizadoresPitagoras();
	tocarNotaDeslizPitagoras(num, num, false);
	gridPitagoras.querySelectorAll(".celda-pitagoras").forEach((el) => {
		el.classList.remove("resaltada", "eje", "area-rect", "conmutativa", "eje-activo", "serie-pulso");
	});
	const selectorEje = esColumna ? `[data-c="${num}"]` : `[data-f="${num}"]`;
	gridPitagoras.querySelectorAll(`.celda-pitagoras${selectorEje}`).forEach((el) => {
		el.classList.add("eje");
	});
	const hdrSelector = esColumna ? `[data-hdr-c="${num}"]` : `[data-hdr-f="${num}"]`;
	const hdrEl = gridPitagoras.querySelector(`.celda-pitagoras${hdrSelector}`);
	if (hdrEl) hdrEl.classList.add("eje-activo");
	if (modoPitagoras !== "reto") {
		lblPitagorasOperacion.textContent = idiomaActual === "es" ? `✨ Tabla del ${num}` : `✨ Table of ${num}`;
		lblPitagorasAyuda.textContent = `${num}, ${num * 2}, ${num * 3}, ${num * 4}, ${num * 5}, ${num * 6}…`;
		tablaSugeridaPitagoras = num;
		actualizarBotonPracticarPitagoras();
	}
}
function procesarPuntoDeslizPitagoras(clientX, clientY) {
	if (!gridPitagoras) return null;
	const el = document.elementFromPoint(clientX, clientY);
	const celda = el && el.closest ? el.closest(".celda-pitagoras") : null;
	if (!celda || !gridPitagoras.contains(celda)) return null;
	if (celda.hasAttribute("data-f") && celda.hasAttribute("data-c")) {
		const f = Number(celda.getAttribute("data-f"));
		const c = Number(celda.getAttribute("data-c"));
		explorarCeldaPitagorasPorDesliz(f, c, celda);
		return `${f}-${c}`;
	}
	if (celda.hasAttribute("data-hdr-c")) {
		const num = Number(celda.getAttribute("data-hdr-c"));
		explorarCabeceraPitagorasPorDesliz(num, true);
		return `hdr-c-${num}`;
	}
	if (celda.hasAttribute("data-hdr-f")) {
		const num = Number(celda.getAttribute("data-hdr-f"));
		explorarCabeceraPitagorasPorDesliz(num, false);
		return `hdr-f-${num}`;
	}
	return null;
}
if (gridPitagoras) {
	gridPitagoras.addEventListener("mousemove", (e) => {
		if (toquePitagorasActivo) return;
		procesarPuntoDeslizPitagoras(e.clientX, e.clientY);
	});
	gridPitagoras.addEventListener("mouseleave", () => {
		ultimaCeldaDeslizKey = "";
	});
	gridPitagoras.addEventListener("touchstart", (e) => {
		toquePitagorasActivo = true;
		huboDeslizEnToque = false;
		ultimaCeldaDeslizKey = "";
		const touch = e.touches && e.touches[0];
		if (touch) celdaInicioToqueKey = procesarPuntoDeslizPitagoras(touch.clientX, touch.clientY) || "";
	}, { passive: true });
	gridPitagoras.addEventListener("touchmove", (e) => {
		if (!toquePitagorasActivo) return;
		if (e.cancelable) e.preventDefault();
		const touch = e.touches && e.touches[0];
		if (!touch) return;
		const claveActual = procesarPuntoDeslizPitagoras(touch.clientX, touch.clientY);
		if (claveActual && celdaInicioToqueKey && claveActual !== celdaInicioToqueKey) huboDeslizEnToque = true;
	}, { passive: false });
	const finalizarToquePitagoras = () => {
		toquePitagorasActivo = false;
		ultimaCeldaDeslizKey = "";
		setTimeout(() => {
			huboDeslizEnToque = false;
			celdaInicioToqueKey = "";
		}, 60);
	};
	gridPitagoras.addEventListener("touchend", finalizarToquePitagoras, { passive: true });
	gridPitagoras.addEventListener("touchcancel", finalizarToquePitagoras, { passive: true });
}
function abrirTablaPitagorica() {
	reproducirSonido("click");
	modoPitagoras = "normal";
	ultimaSeleccionPitagoras = null;
	ultimaCeldaDeslizKey = "";
	tablaSugeridaPitagoras = selectorTabla && selectorTabla.value !== "mixto" ? Number(selectorTabla.value) : null;
	actualizarBotonPracticarPitagoras();
	botonesModoPitagoras.forEach((b) => b.classList.toggle("activo", b.dataset.pitagorasModo === "normal"));
	renderizarTablaPitagoras();
	modalPitagoras.hidden = false;
	if (typeof registrarProgresoMisionDiaria === "function") registrarProgresoMisionDiaria("pitagoras", 1);
}
if (btnAbrirPitagoras) btnAbrirPitagoras.addEventListener("click", abrirTablaPitagorica);
if (cerrarPitagoras) cerrarPitagoras.addEventListener("click", () => {
	limpiarTemporizadoresPitagoras();
	modalPitagoras.hidden = true;
});
if (modalPitagoras) modalPitagoras.addEventListener("click", (e) => {
	if (e.target === modalPitagoras) {
		limpiarTemporizadoresPitagoras();
		modalPitagoras.hidden = true;
	}
});
var modalDiploma = document.getElementById("modalDiploma");
var cerrarDiploma = document.getElementById("cerrarDiploma");
var btnAbrirDiploma = document.getElementById("btnAbrirDiploma");
var btnHistorialDiploma = document.getElementById("btnHistorialDiploma");
var btnCompartirDiploma = document.getElementById("btnCompartirDiploma");
var btnImprimirDiploma = document.getElementById("btnImprimirDiploma");
function abrirModalDiploma() {
	reproducirSonido("acierto");
	dispararConfetiVictoria();
	i18n[idiomaActual];
	const nombreJugador = (inputNombre?.value || inputNombreModal?.value || nombre || "").trim() || (idiomaActual === "es" ? "Campeón/a" : "Champion");
	document.getElementById("diplomaNombreEstudiante").textContent = nombreJugador;
	document.getElementById("diplomaAvatar").textContent = avatarActual;
	document.getElementById("diplomaPuntos").textContent = `${puntos} ⭐`;
	document.getElementById("diplomaAciertos").textContent = `${aciertos} ✅`;
	document.getElementById("diplomaRacha").textContent = `${maxRacha} 🔥`;
	let totalInsignias = Object.values(insigniasDesbloqueadas).filter(Boolean).length;
	document.getElementById("diplomaInsignias").textContent = `${totalInsignias}/20 🏆`;
	const fechaActualStr = (/* @__PURE__ */ new Date()).toLocaleDateString(idiomaActual === "es" ? "es-ES" : "en-US", {
		year: "numeric",
		month: "long",
		day: "numeric"
	});
	document.getElementById("diplomaFecha").textContent = (idiomaActual === "es" ? "Fecha: " : "Date: ") + fechaActualStr;
	if (idiomaActual === "en") {
		document.getElementById("lblDiplomaTitulo").textContent = "DIPLOMA OF HONOR";
		document.getElementById("lblDiplomaSub").textContent = "Proudly certified to";
		document.getElementById("lblDiplomaCuerpo").innerHTML = "Has shown outstanding mastery, speed and dedication in the <strong>Multiplication Tables 1 to 12</strong>.";
	} else {
		document.getElementById("lblDiplomaTitulo").textContent = "DIPLOMA DE HONOR";
		document.getElementById("lblDiplomaSub").textContent = "Se certifica con orgullo que";
		document.getElementById("lblDiplomaCuerpo").innerHTML = "Ha demostrado gran maestría, dedicación y agilidad en las <strong>Tablas de Multiplicar del 1 al 12</strong>.";
	}
	modalDiploma.hidden = false;
}
btnAbrirDiploma?.addEventListener("click", () => {
	modalInsignias.hidden = true;
	abrirModalDiploma();
});
btnHistorialDiploma?.addEventListener("click", () => {
	modalHistorial.hidden = true;
	abrirModalDiploma();
});
cerrarDiploma?.addEventListener("click", () => {
	modalDiploma.hidden = true;
});
btnImprimirDiploma?.addEventListener("click", () => {
	reproducirSonido("click");
	window.print();
});
document.getElementById("btnAjedrezRevanchaRapida")?.addEventListener("click", () => {
	reiniciarPartidaTablero();
});
document.getElementById("btnDescargarDiplomaPNG")?.addEventListener("click", () => {
	reproducirSonido("click");
	const esEs = idiomaActual === "es";
	const nombreJugador = (inputNombre?.value || inputNombreModal?.value || nombre || "").trim() || (esEs ? "Campeón/a" : "Champion");
	Object.values(insigniasDesbloqueadas).filter(Boolean).length;
	let totalCoronas = 0;
	for (let i = 1; i <= TOTAL; i++) if (obtenerEstadoTabla(i).clave === "dominada") totalCoronas++;
	const fechaActualStr = (/* @__PURE__ */ new Date()).toLocaleDateString(esEs ? "es-ES" : "en-US", {
		year: "numeric",
		month: "long",
		day: "numeric"
	});
	const c = document.createElement("canvas");
	c.width = 1e3;
	c.height = 680;
	const g = c.getContext("2d");
	if (!g) return;
	const grad = g.createLinearGradient(0, 0, 1e3, 680);
	grad.addColorStop(0, "#fffdf5");
	grad.addColorStop(1, "#fef3c7");
	g.fillStyle = grad;
	g.fillRect(0, 0, 1e3, 680);
	g.strokeStyle = "#d97706";
	g.lineWidth = 14;
	g.strokeRect(24, 24, 952, 632);
	g.strokeStyle = "#f59e0b";
	g.lineWidth = 4;
	g.strokeRect(42, 42, 916, 596);
	g.textAlign = "center";
	g.fillStyle = "#1e3a8a";
	g.font = "900 44px system-ui, -apple-system, sans-serif";
	g.fillText(esEs ? "DIPLOMA DE HONOR" : "DIPLOMA OF HONOR", 500, 122);
	g.font = "68px system-ui, -apple-system, sans-serif";
	g.fillText(avatarActual || "🦖", 500, 200);
	g.fillStyle = "#475569";
	g.font = "700 22px system-ui, -apple-system, sans-serif";
	g.fillText(esEs ? "Se certifica con orgullo que" : "Proudly certified to", 500, 248);
	g.fillStyle = "#0f172a";
	g.font = "900 48px system-ui, -apple-system, sans-serif";
	g.fillText(nombreJugador, 500, 314);
	g.fillStyle = "#334155";
	g.font = "600 21px system-ui, -apple-system, sans-serif";
	g.fillText(esEs ? "Ha demostrado gran maestría y agilidad en las Tablas de Multiplicar del 1 al 12." : "Has demonstrated outstanding mastery in the Multiplication Tables 1 to 12.", 500, 364);
	g.fillStyle = "#ffffff";
	g.strokeStyle = "#f59e0b";
	g.lineWidth = 3;
	g.fillRect(100, 405, 800, 118);
	g.strokeRect(100, 405, 800, 118);
	[
		{
			label: esEs ? "Puntos" : "Points",
			val: `${puntos} ⭐`,
			x: 200
		},
		{
			label: esEs ? "Aciertos" : "Hits",
			val: `${aciertos} ✅`,
			x: 400
		},
		{
			label: esEs ? "Racha Máx" : "Best Streak",
			val: `${maxRacha} 🔥`,
			x: 600
		},
		{
			label: esEs ? "Coronas / Logros" : "Crowns / Badges",
			val: `${totalCoronas}/12 👑`,
			x: 800
		}
	].forEach((m) => {
		g.fillStyle = "#64748b";
		g.font = "700 17px system-ui, -apple-system, sans-serif";
		g.fillText(m.label, m.x, 444);
		g.fillStyle = "#92400e";
		g.font = "900 28px system-ui, -apple-system, sans-serif";
		g.fillText(m.val, m.x, 488);
	});
	g.textAlign = "left";
	g.fillStyle = "#475569";
	g.font = "700 18px system-ui, -apple-system, sans-serif";
	g.fillText((esEs ? "Fecha: " : "Date: ") + fechaActualStr, 100, 580);
	g.fillStyle = "#1e3a8a";
	g.font = "900 20px system-ui, -apple-system, sans-serif";
	g.fillText(esEs ? "Academia Ruleta de Multiplicar" : "Multiplication Wheel Academy", 100, 608);
	g.beginPath();
	g.arc(840, 578, 44, 0, Math.PI * 2);
	g.fillStyle = "#d97706";
	g.fill();
	g.lineWidth = 4;
	g.strokeStyle = "#fde68a";
	g.stroke();
	g.textAlign = "center";
	g.fillStyle = "#ffffff";
	g.font = "900 14px system-ui, -apple-system, sans-serif";
	g.fillText(esEs ? "GRAN" : "GRAND", 840, 566);
	g.font = "900 20px system-ui, -apple-system, sans-serif";
	g.fillText("★", 840, 586);
	g.font = "900 12px system-ui, -apple-system, sans-serif";
	g.fillText(esEs ? "MAESTRO" : "MASTER", 840, 603);
	try {
		const dataUrl = c.toDataURL("image/png");
		const a = document.createElement("a");
		a.href = dataUrl;
		a.download = `diploma_${nombreJugador.toLowerCase().replace(/[^a-z0-9]+/gi, "_") || "campeon"}.png`;
		document.body.appendChild(a);
		a.click();
		document.body.removeChild(a);
		mostrarTextoFlotante(esEs ? "🖼️ ¡Diploma PNG guardado!" : "🖼️ PNG Diploma saved!", true, "40%");
	} catch (_) {
		window.print();
	}
});
btnCompartirDiploma?.addEventListener("click", () => {
	reproducirSonido("click");
	const esEs = idiomaActual === "es";
	const nombreJugador = (inputNombre?.value || inputNombreModal?.value || nombre || "").trim() || (esEs ? "Campeón/a" : "Champion");
	const textoDiploma = esEs ? `🎓 ¡CERTIFICADO DE HONOR! 🌟\n${nombreJugador} ha superado con éxito las Tablas de Multiplicar en la Ruleta con ${puntos} puntos ⭐ y racha récord de ${maxRacha} 🔥. ¡Todo un genio de las matemáticas! 🏆` : `🎓 CERTIFICATE OF HONOR! 🌟\n${nombreJugador} successfully mastered the Multiplication Tables with ${puntos} points ⭐ and record streak of ${maxRacha} 🔥! A true math champion! 🏆`;
	compartirTextoConRespaldo(esEs ? "Diploma de Honor" : "Diploma of Honor", textoDiploma, esEs ? "📋 ¡Texto de diploma copiado!" : "📋 Diploma text copied!", "40%");
});
window.addEventListener("keydown", (e) => {
	if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "SELECT" || e.target.tagName === "TEXTAREA" || e.target.isContentEditable)) return;
	const mNitro = document.getElementById("modalNitro");
	const mFeria = document.getElementById("modalFeria");
	const mDino = document.getElementById("modalDino");
	const mCocodrilo = document.getElementById("modalCocodrilo");
	const mJefeFinal = document.getElementById("modalJefeFinal");
	const mEnduro51 = document.getElementById("modalEnduro51");
	if (mNitro && !mNitro.hidden || mFeria && !mFeria.hidden || mDino && !mDino.hidden || mCocodrilo && !mCocodrilo.hidden || mJefeFinal && !mJefeFinal.hidden || mEnduro51 && !mEnduro51.hidden) {
		if (e.key === "Escape") {
			if (mNitro) mNitro.hidden = true;
			if (mFeria) mFeria.hidden = true;
			if (mDino) mDino.hidden = true;
			if (mCocodrilo) mCocodrilo.hidden = true;
			if (mJefeFinal) mJefeFinal.hidden = true;
			if (mEnduro51 && !mEnduro51.hidden) cerrarEnduro51Modal();
			if (typeof detenerNitroLoop === "function") detenerNitroLoop();
			if (typeof detenerFeriaLoop === "function") detenerFeriaLoop();
			if (typeof detenerDinoLoop === "function") detenerDinoLoop();
			if (typeof detenerCocodriloLoop === "function") detenerCocodriloLoop();
			if (typeof detenerJefeFinalLoop === "function") detenerJefeFinalLoop();
		}
		return;
	}
	if (e.code === "Space" || e.code === "Enter") {
		if (modalBackupRestaurar && !modalBackupRestaurar.hidden) return;
		e.preventDefault();
		const mDuelo = document.getElementById("modalCaraACara");
		if (mDuelo && !mDuelo.hidden) {
			if (!dueloActivo && !dueloEnConteo) {
				reproducirSonido("click");
				iniciarPartidaDuelo();
			}
			return;
		}
		if (!girando && !preguntaActiva && botonGirar && !botonGirar.disabled && botonGirar.style.display !== "none") girarRuleta();
		else if (botonSiguiente && !botonSiguiente.hidden) botonSiguiente.click();
	} else if (e.key === "Escape") {
		const bloqueoActivacion = modalActivacion && !modalActivacion.hidden && btnCerrarActivacion && btnCerrarActivacion.disabled && !activado;
		document.querySelectorAll(".modal-historial").forEach((m) => {
			if (m.id === "modalActivacion" && bloqueoActivacion) return;
			m.hidden = true;
		});
		if (typeof cerrarEnduro51Modal === "function") cerrarEnduro51Modal();
		if (typeof detenerLluviaLoop === "function") detenerLluviaLoop();
		if (typeof detenerGlobosLoop === "function") detenerGlobosLoop();
		if (typeof detenerToposLoop === "function") detenerToposLoop();
		if (typeof detenerNitroLoop === "function") detenerNitroLoop();
		if (typeof detenerGalacticaLoop === "function") detenerGalacticaLoop();
		if (typeof detenerFeriaLoop === "function") detenerFeriaLoop();
		if (typeof detenerDinoLoop === "function") detenerDinoLoop();
		if (typeof detenerCocodriloLoop === "function") detenerCocodriloLoop();
		if (typeof detenerJefeFinalLoop === "function") detenerJefeFinalLoop();
		if (typeof limpiarTemporizadoresPitagoras === "function") limpiarTemporizadoresPitagoras();
		if (typeof desafioActivo !== "undefined" && desafioActivo) {
			desafioActivo = false;
			if (desafioTimer) {
				clearInterval(desafioTimer);
				desafioTimer = null;
			}
		}
		if (typeof botTimeoutId !== "undefined" && botTimeoutId) {
			clearTimeout(botTimeoutId);
			botTimeoutId = null;
		}
		if ("speechSynthesis" in window) try {
			window.speechSynthesis.cancel();
		} catch (err) {}
		const mDuelo = document.getElementById("modalCaraACara");
		if (mDuelo && !mDuelo.hidden) {
			dueloActivo = false;
			if (typeof cancelarConteoIADuelo === "function") cancelarConteoIADuelo();
			if (typeof limpiarTemporizadoresIADuelo === "function") limpiarTemporizadoresIADuelo();
			mDuelo.hidden = true;
		}
		const mTema = document.getElementById("menuSelectorTema");
		if (mTema && !mTema.hidden) mTema.hidden = true;
		if (tableroRetoBox) tableroRetoBox.style.display = "none";
	} else if ([
		"1",
		"2",
		"3",
		"4"
	].includes(e.key) && preguntaActiva && !contestada) {
		const idx = parseInt(e.key) - 1;
		const btns = contenedorRespuestas?.querySelectorAll("button");
		if (btns && btns[idx] && !btns[idx].disabled) btns[idx].click();
	}
});
var modalCaraACara = document.getElementById("modalCaraACara");
var btnCaraACara = document.getElementById("btnCaraACara");
var cerrarCaraACara = document.getElementById("cerrarCaraACara");
var btnDueloStart = document.getElementById("btnDueloStart");
var btnDueloReiniciar = document.getElementById("btnDueloReiniciar");
var selectDueloJugadores = document.getElementById("selectDueloJugadores");
var selectDueloModo4P = document.getElementById("selectDueloModo4P");
var selectDueloRival = document.getElementById("selectDueloRival");
var selectDueloTabla = document.getElementById("selectDueloTabla");
var ladoJugador1 = document.getElementById("ladoJugador1");
var ladoJugador2 = document.getElementById("ladoJugador2");
var ladoJugador3 = document.getElementById("ladoJugador3");
var ladoJugador4 = document.getElementById("ladoJugador4");
var opDueloJ1 = document.getElementById("opDueloJ1");
var opDueloJ2 = document.getElementById("opDueloJ2");
var opDueloJ3 = document.getElementById("opDueloJ3");
var opDueloJ4 = document.getElementById("opDueloJ4");
var respuestasDueloJ1 = document.getElementById("respuestasDueloJ1");
var respuestasDueloJ2 = document.getElementById("respuestasDueloJ2");
var respuestasDueloJ3 = document.getElementById("respuestasDueloJ3");
var respuestasDueloJ4 = document.getElementById("respuestasDueloJ4");
var lblDueloP1Puntos = document.getElementById("lblDueloP1Puntos");
var lblDueloP2Puntos = document.getElementById("lblDueloP2Puntos");
var lblDueloP3Puntos = document.getElementById("lblDueloP3Puntos");
var lblDueloP4Puntos = document.getElementById("lblDueloP4Puntos");
var scoreCentroP1 = document.getElementById("scoreCentroP1");
var scoreCentroP2 = document.getElementById("scoreCentroP2");
var scoreCentroP3 = document.getElementById("scoreCentroP3");
var scoreCentroP4 = document.getElementById("scoreCentroP4");
var sepCentro2 = document.getElementById("sepCentro2");
var sepCentro3 = document.getElementById("sepCentro3");
function esJugadorBotDuelo(numJugador) {
	if (!dueloRivalIA) return false;
	if (dueloModoEquipos) return numJugador === 2 || numJugador === 4;
	if (dueloCantJugadores === 2) return numJugador === 2;
	return numJugador >= 2;
}
function limpiarTemporizadoresIADuelo() {
	if (Array.isArray(dueloIATimeouts)) {
		dueloIATimeouts.forEach((t) => clearTimeout(t));
		dueloIATimeouts = [];
	}
}
function programarTurnoIADuelo() {
	limpiarTemporizadoresIADuelo();
	if (!dueloActivo || dueloRondaBloqueada || !dueloRivalIA) return;
	let botsActivos = [];
	if (dueloModoEquipos) botsActivos = [2, 4];
	else if (dueloCantJugadores === 2) botsActivos = [2];
	else botsActivos = [
		2,
		3,
		4
	];
	const modoTabla = selectDueloTabla ? selectDueloTabla.value : "mixto";
	const minBase = modoTabla === "facil" ? 1200 : 1600;
	const maxBase = modoTabla === "facil" ? 2300 : 3100;
	botsActivos.forEach((botNum, idx) => {
		const delay = minBase + Math.random() * (maxBase - minBase) + idx * 280;
		const timerId = setTimeout(() => {
			ejecutarAccionBotDuelo(botNum);
		}, delay);
		dueloIATimeouts.push(timerId);
	});
}
function ejecutarAccionBotDuelo(botNum) {
	if (!dueloActivo || dueloRondaBloqueada || !dueloRivalIA) return;
	const lado = obtenerLadoDuelo(botNum);
	if (!lado || lado.classList.contains("penalizado")) return;
	const cont = obtenerContenedorRespuestasDuelo(botNum);
	if (!cont) return;
	const botones = Array.from(cont.querySelectorAll(".btn-respuesta-duelo"));
	if (!botones || botones.length === 0) return;
	const acierta = Math.random() < .82;
	let btnElegido = null;
	let valElegido = null;
	if (acierta) {
		btnElegido = botones.find((b) => Number(b.textContent) === dueloOperacionActual.res);
		valElegido = dueloOperacionActual.res;
	} else {
		const distractores = botones.filter((b) => Number(b.textContent) !== dueloOperacionActual.res);
		if (distractores.length > 0) {
			btnElegido = distractores[Math.floor(Math.random() * distractores.length)];
			valElegido = Number(btnElegido.textContent);
		} else {
			btnElegido = botones[0];
			valElegido = Number(btnElegido.textContent);
		}
	}
	if (btnElegido && valElegido !== null) {
		btnElegido.style.transform = "scale(0.92)";
		btnElegido.style.filter = "brightness(1.35)";
		setTimeout(() => {
			btnElegido.style.transform = "";
			btnElegido.style.filter = "";
		}, 180);
		manejarRespuestaDuelo(botNum, valElegido, btnElegido);
	}
}
function obtenerLadoDuelo(numJugador) {
	if (numJugador === 1) return ladoJugador1;
	if (numJugador === 2) return ladoJugador2;
	if (numJugador === 3) return ladoJugador3;
	if (numJugador === 4) return ladoJugador4;
	return null;
}
function obtenerContenedorRespuestasDuelo(numJugador) {
	if (numJugador === 1) return respuestasDueloJ1;
	if (numJugador === 2) return respuestasDueloJ2;
	if (numJugador === 3) return respuestasDueloJ3;
	if (numJugador === 4) return respuestasDueloJ4;
	return null;
}
function obtenerOpDuelo(numJugador) {
	if (numJugador === 1) return opDueloJ1;
	if (numJugador === 2) return opDueloJ2;
	if (numJugador === 3) return opDueloJ3;
	if (numJugador === 4) return opDueloJ4;
	return null;
}
function mostrarFeedbackToastDuelo(jugador, tipo, texto) {
	const lado = obtenerLadoDuelo(jugador);
	if (!lado) return;
	lado.querySelectorAll(".duelo-feedback-toast").forEach((el) => el.remove());
	const toast = document.createElement("div");
	toast.className = `duelo-feedback-toast toast-${tipo}`;
	toast.textContent = texto;
	lado.appendChild(toast);
	setTimeout(() => {
		if (toast.parentNode) toast.remove();
	}, 850);
}
function obtenerNombreJugadorDuelo(num) {
	const lbl = document.getElementById(`lblDueloP${num}Nombre`);
	if (lbl && lbl.textContent) return lbl.textContent.replace(/\s*·.*$/, "").trim();
	return idiomaActual === "es" ? `Jugador ${num}` : `Player ${num}`;
}
function abrirDueloCaraACara() {
	reproducirSonido("click");
	modalCaraACara.hidden = false;
	configurarTableroDuelo(false);
}
function cancelarConteoIADuelo() {
	if (dueloConteoInterval) {
		clearInterval(dueloConteoInterval);
		dueloConteoInterval = null;
	}
	dueloEnConteo = false;
	const overlay = document.getElementById("dueloConteoOverlay");
	if (overlay) overlay.style.display = "none";
}
function iniciarConteoIADuelo(alFinalizar) {
	cancelarConteoIADuelo();
	limpiarTemporizadoresIADuelo();
	dueloEnConteo = true;
	dueloRondaBloqueada = true;
	const overlay = document.getElementById("dueloConteoOverlay");
	const numEl = document.getElementById("dueloConteoNumero");
	const tagEl = document.getElementById("dueloConteoTag");
	const subEl = document.getElementById("dueloConteoSubtitulo");
	const tipEl = document.getElementById("dueloConteoTip");
	const esEs = idiomaActual === "es";
	const t = typeof i18n !== "undefined" && i18n[idiomaActual] ? i18n[idiomaActual] : typeof i18n !== "undefined" ? i18n.es : {};
	if (tagEl) {
		if (dueloRivalIA) {
			if (dueloModoEquipos) tagEl.textContent = t.dueloConteoTagEquipos || (esEs ? "🤝 EQUIPO HUMANO VS IA" : "🤝 HUMAN TEAM VS AI");
			else if (dueloCantJugadores === 4) tagEl.textContent = t.dueloConteoTag4p || (esEs ? "🤖 4 JUGADORES VS IA" : "🤖 4 PLAYERS VS AI");
			else tagEl.textContent = t.dueloConteoTag1v1 || (esEs ? "🤖 DUELO CONTRA IA · ¡PREPÁRATE!" : "🤖 1 VS 1 DUEL AGAINST AI");
		} else if (dueloModoEquipos) tagEl.textContent = t.dueloConteoTagHumanoEq || (esEs ? "🤝 2 VS 2 EQUIPOS · ¡PREPÁRENSE!" : "🤝 2 VS 2 TEAMS · GET READY!");
		else if (dueloCantJugadores === 4) tagEl.textContent = t.dueloConteoTagHumano4p || (esEs ? "👨‍👩‍👦‍👦 4 JUGADORES · ¡PREPÁRENSE!" : "👨‍👩‍👦‍👦 4 PLAYERS · GET READY!");
		else tagEl.textContent = t.dueloConteoTagHumano1v1 || (esEs ? "👥 DUELO 1 VS 1 · ¡PREPÁRENSE!" : "👥 1 VS 1 DUEL · GET READY!");
	}
	if (subEl) {
		if (dueloRivalIA) subEl.textContent = t.dueloConteoSub || (esEs ? "¡Pon tus dedos listos para multiplicar!" : "Get your fingers ready to multiply!");
		else subEl.textContent = t.dueloConteoSubHumano || (esEs ? "¡Pongan sus dedos listos para multiplicar!" : "Get your fingers ready to multiply!");
	}
	if (tipEl) tipEl.textContent = t.dueloConteoTip || (esEs ? "⚡ El más rápido en acertar gana el punto" : "⚡ Fastest to tap the right answer wins");
	for (let j = 1; j <= dueloCantJugadores; j++) {
		const cont = obtenerContenedorRespuestasDuelo(j);
		if (cont) cont.replaceChildren();
		const opEl = obtenerOpDuelo(j);
		if (opEl) {
			if (esJugadorBotDuelo(j)) opEl.textContent = t.dueloConteoConectandoIA || (esEs ? "🤖 Conectando IA..." : "🤖 Connecting AI...");
			else opEl.textContent = t.dueloConteoPrep || (esEs ? "⏳ ¡PREPÁRATE!" : "⏳ GET READY!");
		}
	}
	if (overlay) overlay.style.display = "flex";
	let segundosRestantes = 5;
	const animarNumero = (texto, esFinal = false) => {
		if (!numEl) return;
		numEl.classList.remove("conteo-anim", "conteo-final");
		numEl.offsetWidth;
		if (esFinal) numEl.classList.add("conteo-final");
		numEl.classList.add("conteo-anim");
		numEl.textContent = String(texto);
	};
	animarNumero(segundosRestantes, false);
	reproducirSonido("click");
	vibrar(35);
	for (let j = 1; j <= dueloCantJugadores; j++) {
		const opEl = obtenerOpDuelo(j);
		if (opEl && !esJugadorBotDuelo(j)) opEl.textContent = `⏳ ${segundosRestantes}...`;
	}
	dueloConteoInterval = setInterval(() => {
		segundosRestantes--;
		if (segundosRestantes > 0) {
			animarNumero(segundosRestantes, false);
			reproducirSonido("click");
			vibrar(35);
			for (let j = 1; j <= dueloCantJugadores; j++) {
				const opEl = obtenerOpDuelo(j);
				if (opEl && !esJugadorBotDuelo(j)) opEl.textContent = `⏳ ${segundosRestantes}...`;
			}
		} else if (segundosRestantes === 0) {
			const textoGo = t.dueloConteoGo || (esEs ? "⚔️ ¡A MULTIPLICAR!" : "⚔️ MULTIPLY!");
			animarNumero(textoGo, true);
			reproducirSonido("acierto");
			vibrar([
				40,
				30,
				70
			]);
			for (let j = 1; j <= dueloCantJugadores; j++) {
				const opEl = obtenerOpDuelo(j);
				if (opEl) opEl.textContent = textoGo;
			}
		} else {
			cancelarConteoIADuelo();
			if (typeof alFinalizar === "function" && dueloActivo) alFinalizar();
		}
	}, 1e3);
}
function configurarTableroDuelo(arrancarConteo = false) {
	cancelarConteoIADuelo();
	limpiarTemporizadoresIADuelo();
	if (selectDueloJugadores) dueloCantJugadores = Number(selectDueloJugadores.value) === 4 ? 4 : 2;
	if (selectDueloMeta) DUELO_META_PUNTOS = Number(selectDueloMeta.value) || 5;
	if (selectDueloRival) dueloRivalIA = selectDueloRival.value === "ia";
	if (modalCaraACara) modalCaraACara.classList.toggle("modo-ia", dueloRivalIA);
	if (dueloCantJugadores === 4) {
		modalCaraACara.classList.add("modo-4p");
		if (selectDueloModo4P) selectDueloModo4P.style.display = "inline-block";
		dueloModoEquipos = selectDueloModo4P && selectDueloModo4P.value === "equipos";
		if (ladoJugador3) ladoJugador3.style.display = "flex";
		if (ladoJugador4) ladoJugador4.style.display = "flex";
	} else {
		modalCaraACara.classList.remove("modo-4p");
		if (selectDueloModo4P) selectDueloModo4P.style.display = "none";
		dueloModoEquipos = false;
		if (ladoJugador3) ladoJugador3.style.display = "none";
		if (ladoJugador4) ladoJugador4.style.display = "none";
	}
	if (dueloModoEquipos) {
		modalCaraACara.classList.add("modo-equipos");
		if (scoreCentroP3) scoreCentroP3.style.display = "none";
		if (scoreCentroP4) scoreCentroP4.style.display = "none";
		if (sepCentro2) sepCentro2.style.display = "none";
		if (sepCentro3) sepCentro3.style.display = "none";
	} else {
		modalCaraACara.classList.remove("modo-equipos");
		if (dueloCantJugadores === 4) {
			if (scoreCentroP3) scoreCentroP3.style.display = "inline";
			if (scoreCentroP4) scoreCentroP4.style.display = "inline";
			if (sepCentro2) sepCentro2.style.display = "inline";
			if (sepCentro3) sepCentro3.style.display = "inline";
		} else {
			if (scoreCentroP3) scoreCentroP3.style.display = "none";
			if (scoreCentroP4) scoreCentroP4.style.display = "none";
			if (sepCentro2) sepCentro2.style.display = "none";
			if (sepCentro3) sepCentro3.style.display = "none";
		}
	}
	dueloPuntos = [
		0,
		0,
		0,
		0
	];
	dueloPuntosEquipo = [0, 0];
	dueloActivo = false;
	dueloRondaBloqueada = true;
	actualizarMarcadorDuelo();
	const esEs = idiomaActual === "es";
	const nombreP1 = inputNombre.value.trim() || (esEs ? "Jugador 1" : "Player 1");
	const t = typeof i18n !== "undefined" && i18n[idiomaActual] ? i18n[idiomaActual] : typeof i18n !== "undefined" ? i18n.es : {};
	const eq1Tag = t.dueloEq1 || "🔴 Eq. 1";
	const eq2Tag = t.dueloEq2 || "🟢 Eq. 2";
	if (dueloModoEquipos) {
		if (dueloRivalIA) {
			document.getElementById("lblDueloP1Nombre").textContent = `${avatarActual} ${nombreP1} · ${eq1Tag}`;
			document.getElementById("lblDueloP2Nombre").textContent = `🤖 ${t.dueloBot2Nombre || "Bot Alfa"} · ${eq2Tag}`;
			if (document.getElementById("lblDueloP3Nombre")) document.getElementById("lblDueloP3Nombre").textContent = `🦊 ${esEs ? "Compañero (J3)" : "Teammate (P3)"} · ${eq1Tag}`;
			if (document.getElementById("lblDueloP4Nombre")) document.getElementById("lblDueloP4Nombre").textContent = `🤖 ${t.dueloBot4Nombre || "Bot Beta"} · ${eq2Tag}`;
		} else {
			document.getElementById("lblDueloP1Nombre").textContent = `${avatarActual} ${nombreP1} · ${eq1Tag}`;
			document.getElementById("lblDueloP2Nombre").textContent = `🤖 ${esEs ? "Jugador 2" : "Player 2"} · ${eq2Tag}`;
			if (document.getElementById("lblDueloP3Nombre")) document.getElementById("lblDueloP3Nombre").textContent = `🦊 ${esEs ? "Jugador 3" : "Player 3"} · ${eq1Tag}`;
			if (document.getElementById("lblDueloP4Nombre")) document.getElementById("lblDueloP4Nombre").textContent = `🐼 ${esEs ? "Jugador 4" : "Player 4"} · ${eq2Tag}`;
		}
	} else {
		document.getElementById("lblDueloP1Nombre").textContent = `${avatarActual} ${nombreP1}`;
		if (dueloRivalIA) {
			document.getElementById("lblDueloP2Nombre").textContent = `🤖 ${t.dueloBotNombre || "Bot IA"}`;
			if (document.getElementById("lblDueloP3Nombre")) document.getElementById("lblDueloP3Nombre").textContent = `🤖 Bot 3`;
			if (document.getElementById("lblDueloP4Nombre")) document.getElementById("lblDueloP4Nombre").textContent = `🤖 Bot 4`;
		} else {
			document.getElementById("lblDueloP2Nombre").textContent = esEs ? "🤖 Jugador 2" : "🤖 Player 2";
			if (document.getElementById("lblDueloP3Nombre")) document.getElementById("lblDueloP3Nombre").textContent = esEs ? "🦊 Jugador 3" : "🦊 Player 3";
			if (document.getElementById("lblDueloP4Nombre")) document.getElementById("lblDueloP4Nombre").textContent = esEs ? "🐼 Jugador 4" : "🐼 Player 4";
		}
	}
	for (let j = 1; j <= 4; j++) {
		const lado = obtenerLadoDuelo(j);
		if (lado) lado.classList.remove("penalizado", "acierto-flash", "error-flash");
	}
	if (arrancarConteo) iniciarPartidaDuelo();
	else for (let j = 1; j <= dueloCantJugadores; j++) {
		const opEl = obtenerOpDuelo(j);
		if (opEl) opEl.textContent = t.dueloEstadoEsperando || (esEs ? "⚔️ ¡Presiona Iniciar para comenzar!" : "⚔️ Press Start to begin!");
		const cont = obtenerContenedorRespuestasDuelo(j);
		if (cont) {
			cont.replaceChildren();
			if (esJugadorBotDuelo(j)) {
				const btnBot = document.createElement("button");
				btnBot.type = "button";
				btnBot.className = "btn-respuesta-duelo";
				btnBot.disabled = true;
				btnBot.style.gridColumn = "1 / -1";
				btnBot.style.opacity = "0.75";
				btnBot.style.cursor = "default";
				btnBot.style.fontSize = dueloCantJugadores === 4 ? "11px" : "13px";
				btnBot.textContent = t.dueloBotEsperando || (esEs ? "🤖 Bot esperando inicio..." : "🤖 Bot waiting to start...");
				cont.appendChild(btnBot);
			} else {
				const btnListo = document.createElement("button");
				btnListo.type = "button";
				btnListo.className = "btn-respuesta-duelo btn-duelo-iniciar-cuadrante";
				btnListo.style.gridColumn = "1 / -1";
				btnListo.style.fontSize = dueloCantJugadores === 4 ? "12px" : "14px";
				btnListo.textContent = t.dueloBotonListo || (esEs ? "▶️ ¡Listo para Iniciar!" : "▶️ Ready to Start!");
				btnListo.addEventListener("click", () => {
					reproducirSonido("click");
					iniciarPartidaDuelo();
				});
				cont.appendChild(btnListo);
			}
		}
	}
}
function iniciarPartidaDuelo() {
	cancelarConteoIADuelo();
	limpiarTemporizadoresIADuelo();
	if (selectDueloJugadores) dueloCantJugadores = Number(selectDueloJugadores.value) === 4 ? 4 : 2;
	if (selectDueloMeta) DUELO_META_PUNTOS = Number(selectDueloMeta.value) || 5;
	if (selectDueloRival) dueloRivalIA = selectDueloRival.value === "ia";
	if (modalCaraACara) modalCaraACara.classList.toggle("modo-ia", dueloRivalIA);
	dueloPuntos = [
		0,
		0,
		0,
		0
	];
	dueloPuntosEquipo = [0, 0];
	dueloActivo = true;
	dueloRondaBloqueada = true;
	actualizarMarcadorDuelo();
	for (let j = 1; j <= 4; j++) {
		const lado = obtenerLadoDuelo(j);
		if (lado) lado.classList.remove("penalizado", "acierto-flash", "error-flash");
	}
	iniciarConteoIADuelo(() => {
		siguienteRondaDuelo();
	});
}
function actualizarMarcadorDuelo() {
	if (dueloModoEquipos) {
		const ptsEq1 = `${dueloPuntosEquipo[0]}/${DUELO_META_PUNTOS} ⭐`;
		const ptsEq2 = `${dueloPuntosEquipo[1]}/${DUELO_META_PUNTOS} ⭐`;
		if (lblDueloP1Puntos) lblDueloP1Puntos.textContent = ptsEq1;
		if (lblDueloP3Puntos) lblDueloP3Puntos.textContent = ptsEq1;
		if (lblDueloP2Puntos) lblDueloP2Puntos.textContent = ptsEq2;
		if (lblDueloP4Puntos) lblDueloP4Puntos.textContent = ptsEq2;
		const tagEq2 = dueloRivalIA ? "🤖" : "🟢";
		if (scoreCentroP1) scoreCentroP1.textContent = `🔴 ${dueloPuntosEquipo[0]}`;
		if (scoreCentroP2) scoreCentroP2.textContent = `${dueloPuntosEquipo[1]} ${tagEq2}`;
		if (scoreCentroP3) scoreCentroP3.style.display = "none";
		if (scoreCentroP4) scoreCentroP4.style.display = "none";
		if (sepCentro2) sepCentro2.style.display = "none";
		if (sepCentro3) sepCentro3.style.display = "none";
	} else {
		if (lblDueloP1Puntos) lblDueloP1Puntos.textContent = `${dueloPuntos[0]}/${DUELO_META_PUNTOS} ⭐`;
		if (lblDueloP2Puntos) lblDueloP2Puntos.textContent = `${dueloPuntos[1]}/${DUELO_META_PUNTOS} ⭐`;
		if (lblDueloP3Puntos) lblDueloP3Puntos.textContent = `${dueloPuntos[2]}/${DUELO_META_PUNTOS} ⭐`;
		if (lblDueloP4Puntos) lblDueloP4Puntos.textContent = `${dueloPuntos[3]}/${DUELO_META_PUNTOS} ⭐`;
		if (scoreCentroP1) scoreCentroP1.textContent = dueloPuntos[0];
		if (scoreCentroP2) scoreCentroP2.textContent = dueloRivalIA ? `🤖 ${dueloPuntos[1]}` : dueloPuntos[1];
		if (scoreCentroP3) scoreCentroP3.textContent = dueloPuntos[2];
		if (scoreCentroP4) scoreCentroP4.textContent = dueloPuntos[3];
	}
}
function siguienteRondaDuelo() {
	if (!dueloActivo || dueloEnConteo) return;
	limpiarTemporizadoresIADuelo();
	dueloRondaBloqueada = false;
	for (let j = 1; j <= 4; j++) {
		const lado = obtenerLadoDuelo(j);
		if (lado) lado.classList.remove("penalizado", "acierto-flash", "error-flash");
	}
	const modo = selectDueloTabla ? selectDueloTabla.value : "mixto";
	let t = 2, f = 2;
	if (modo === "facil") {
		t = Math.floor(Math.random() * 5) + 1;
		f = Math.floor(Math.random() * 10) + 1;
	} else if (modo === "reto") {
		t = Math.floor(Math.random() * 7) + 6;
		f = Math.floor(Math.random() * 12) + 1;
	} else {
		t = Math.floor(Math.random() * 12) + 1;
		f = Math.floor(Math.random() * 12) + 1;
	}
	const res = t * f;
	dueloOperacionActual = {
		t,
		f,
		res
	};
	const textoOp = `${t} × ${f} = ?`;
	for (let j = 1; j <= dueloCantJugadores; j++) {
		const opEl = obtenerOpDuelo(j);
		if (opEl) opEl.textContent = textoOp;
	}
	const opcionesBase = generarOpciones(res);
	for (let j = 1; j <= dueloCantJugadores; j++) {
		const cont = obtenerContenedorRespuestasDuelo(j);
		if (cont) renderizarBotonesDuelo(cont, mezclar([...opcionesBase]), j);
	}
	if (dueloRivalIA) programarTurnoIADuelo();
}
function renderizarBotonesDuelo(contenedor, opciones, numJugador) {
	contenedor.replaceChildren();
	const esBot = esJugadorBotDuelo(numJugador);
	opciones.forEach((val) => {
		const btn = document.createElement("button");
		btn.type = "button";
		btn.className = "btn-respuesta-duelo";
		btn.textContent = val;
		if (esBot) {
			btn.style.opacity = "0.85";
			btn.style.cursor = "default";
			btn.setAttribute("tabindex", "-1");
		}
		let procesado = false;
		btn.addEventListener("pointerdown", (e) => {
			if (esBot) return;
			if (e.button !== void 0 && e.button !== 0) return;
			procesado = true;
			manejarRespuestaDuelo(numJugador, val, btn);
		});
		btn.addEventListener("click", () => {
			if (esBot) return;
			if (!procesado) manejarRespuestaDuelo(numJugador, val, btn);
			procesado = false;
		});
		contenedor.appendChild(btn);
	});
}
function manejarRespuestaDuelo(jugador, valorElegido, btnElement) {
	if (!dueloActivo || dueloRondaBloqueada || dueloEnConteo) return;
	const lado = obtenerLadoDuelo(jugador);
	if (lado && lado.classList.contains("penalizado")) return;
	const esCorrecto = valorElegido === dueloOperacionActual.res;
	const t = typeof i18n !== "undefined" && i18n[idiomaActual] ? i18n[idiomaActual] : typeof i18n !== "undefined" ? i18n.es : {};
	const nombreGanador = obtenerNombreJugadorDuelo(jugador);
	if (dueloModoEquipos) {
		const numEquipo = jugador === 1 || jugador === 3 ? 1 : 2;
		const companeros = numEquipo === 1 ? [1, 3] : [2, 4];
		const rivales = numEquipo === 1 ? [2, 4] : [1, 3];
		if (esCorrecto) {
			dueloRondaBloqueada = true;
			limpiarTemporizadoresIADuelo();
			reproducirSonido("puntoDuelo");
			vibrar([
				50,
				40,
				70
			]);
			if (btnElement && btnElement.classList) btnElement.classList.add("btn-respuesta-acertada");
			companeros.forEach((j) => {
				const l = obtenerLadoDuelo(j);
				if (l) l.classList.add("acierto-flash");
				mostrarFeedbackToastDuelo(j, "acierto", t.dueloFeedbackToastAcierto || "⭐ +1 PUNTO");
				const op = obtenerOpDuelo(j);
				if (op) op.innerHTML = `<span style="color:#34d399; font-weight:900;">⭐ ${t.dueloFeedbackAciertoEquipo || "¡PUNTO PARA EL EQUIPO! +1 ⭐"}</span>`;
			});
			rivales.forEach((j) => {
				const op = obtenerOpDuelo(j);
				if (op) op.innerHTML = `<span style="color:#fbbf24; font-weight:800;">${typeof t.dueloFeedbackRivalAcierto === "function" ? t.dueloFeedbackRivalAcierto(nombreGanador) : `⚡ ¡${nombreGanador} acertó primero!`}</span>`;
			});
			dueloPuntosEquipo[numEquipo - 1]++;
			actualizarMarcadorDuelo();
			if (dueloPuntosEquipo[numEquipo - 1] >= DUELO_META_PUNTOS) {
				if (numEquipo === 1) {
					duelosGanados++;
					verificarInsignias();
				}
				finalizarPartidaDueloEquipo(numEquipo);
			} else setTimeout(() => {
				siguienteRondaDuelo();
			}, 900);
		} else {
			reproducirSonido("errorDuelo");
			vibrar([
				90,
				50,
				90
			]);
			if (btnElement && btnElement.classList) btnElement.classList.add("btn-respuesta-fallada");
			companeros.forEach((j) => {
				const l = obtenerLadoDuelo(j);
				if (l) l.classList.add("error-flash", "penalizado");
				mostrarFeedbackToastDuelo(j, "error", t.dueloFeedbackToastError || "❌ ¡PENALIZADO 1.2s!");
				const op = obtenerOpDuelo(j);
				if (op) op.innerHTML = `<span style="color:#f87171; font-weight:900;">${t.dueloFeedbackError || "❌ ¡INCORRECTO! ⏳ Bloqueado 1.2s"}</span>`;
			});
			setTimeout(() => {
				companeros.forEach((j) => {
					const l = obtenerLadoDuelo(j);
					if (l) l.classList.remove("error-flash");
				});
			}, 300);
			setTimeout(() => {
				if (!dueloRondaBloqueada) {
					companeros.forEach((j) => {
						const l = obtenerLadoDuelo(j);
						if (l) l.classList.remove("penalizado");
						const op = obtenerOpDuelo(j);
						if (op && dueloOperacionActual) op.textContent = `${dueloOperacionActual.t} × ${dueloOperacionActual.f} = ?`;
					});
					reproducirSonido("click");
					if (numEquipo === 2 && dueloRivalIA && !dueloRondaBloqueada) programarTurnoIADuelo();
				}
			}, 1200);
		}
		return;
	}
	if (esCorrecto) {
		dueloRondaBloqueada = true;
		limpiarTemporizadoresIADuelo();
		reproducirSonido("puntoDuelo");
		vibrar([
			50,
			40,
			70
		]);
		if (btnElement && btnElement.classList) btnElement.classList.add("btn-respuesta-acertada");
		if (lado) lado.classList.add("acierto-flash");
		mostrarFeedbackToastDuelo(jugador, "acierto", t.dueloFeedbackToastAcierto || "⭐ +1 PUNTO");
		const opWin = obtenerOpDuelo(jugador);
		if (opWin) opWin.innerHTML = `<span style="color:#34d399; font-weight:900;">⭐ ${t.dueloFeedbackAcierto || "¡CORRECTO! +1 ⭐"}</span>`;
		for (let j = 1; j <= dueloCantJugadores; j++) if (j !== jugador) {
			const opRiv = obtenerOpDuelo(j);
			if (opRiv) opRiv.innerHTML = `<span style="color:#fbbf24; font-weight:800;">${typeof t.dueloFeedbackRivalAcierto === "function" ? t.dueloFeedbackRivalAcierto(nombreGanador) : `⚡ ¡${nombreGanador} acertó primero!`}</span>`;
		}
		const idx = jugador - 1;
		if (idx >= 0 && idx < 4) dueloPuntos[idx]++;
		actualizarMarcadorDuelo();
		if (dueloPuntos[idx] >= DUELO_META_PUNTOS) {
			if (jugador === 1) {
				duelosGanados++;
				verificarInsignias();
			}
			finalizarPartidaDuelo(jugador);
		} else setTimeout(() => {
			siguienteRondaDuelo();
		}, 900);
	} else {
		reproducirSonido("errorDuelo");
		vibrar([
			90,
			50,
			90
		]);
		if (btnElement && btnElement.classList) btnElement.classList.add("btn-respuesta-fallada");
		if (lado) lado.classList.add("error-flash", "penalizado");
		mostrarFeedbackToastDuelo(jugador, "error", t.dueloFeedbackToastError || "❌ ¡PENALIZADO 1.2s!");
		const opErr = obtenerOpDuelo(jugador);
		if (opErr) opErr.innerHTML = `<span style="color:#f87171; font-weight:900;">${t.dueloFeedbackError || "❌ ¡INCORRECTO! ⏳ Bloqueado 1.2s"}</span>`;
		setTimeout(() => {
			if (lado) lado.classList.remove("error-flash");
		}, 300);
		setTimeout(() => {
			if (!dueloRondaBloqueada && lado) {
				lado.classList.remove("penalizado");
				if (opErr && dueloOperacionActual) opErr.textContent = `${dueloOperacionActual.t} × ${dueloOperacionActual.f} = ?`;
				reproducirSonido("click");
				if (esJugadorBotDuelo(jugador) && !dueloRondaBloqueada) programarTurnoIADuelo();
			}
		}, 1200);
	}
}
function finalizarPartidaDueloEquipo(numEquipo) {
	dueloActivo = false;
	limpiarTemporizadoresIADuelo();
	dispararConfetiVictoria();
	reproducirSonido("jaqueMate");
	vibrar([
		60,
		40,
		100
	]);
	const esEs = idiomaActual === "es";
	const t = typeof i18n !== "undefined" && i18n[idiomaActual] ? i18n[idiomaActual] : typeof i18n !== "undefined" ? i18n.es : {};
	const scoreResumen = `🔴 ${dueloPuntosEquipo[0]} - 🟢 ${dueloPuntosEquipo[1]}`;
	let textoGana = "";
	let msgVictoria = "";
	if (dueloRivalIA) {
		if (numEquipo === 1) {
			textoGana = t.dueloGanaEqHumano || (esEs ? "🏆 ¡GANA EQUIPO HUMANO!" : "🏆 HUMAN TEAM WINS!");
			msgVictoria = esEs ? `🏆 ¡VICTORIA! El equipo humano superó a la IA (${scoreResumen})` : `🏆 VICTORY! Human team defeated the AI (${scoreResumen})`;
		} else {
			textoGana = t.dueloGanaEqIA || (esEs ? "🤖 ¡GANA EQUIPO IA!" : "🤖 AI TEAM WINS!");
			msgVictoria = esEs ? `🤖 ¡El Equipo IA gana esta vez! (${scoreResumen})` : `🤖 AI Team wins this time! (${scoreResumen})`;
		}
	} else {
		textoGana = numEquipo === 1 ? t.dueloGanaEq1 || "🏆 ¡GANA EQUIPO 1! (J1 + J3)" : t.dueloGanaEq2 || "🏆 ¡GANA EQUIPO 2! (J2 + J4)";
		const nomGanador = numEquipo === 1 ? t.dueloEq1 || "Equipo 1" : t.dueloEq2 || "Equipo 2";
		msgVictoria = esEs ? `🏆 ¡VICTORIA! ${nomGanador} gana el Duelo en Equipo (${scoreResumen})` : `🏆 VICTORY! ${nomGanador} wins the Team Duel (${scoreResumen})`;
	}
	const ganadores = numEquipo === 1 ? [1, 3] : [2, 4];
	for (let j = 1; j <= 4; j++) {
		const opEl = obtenerOpDuelo(j);
		if (opEl) opEl.textContent = textoGana;
		const lado = obtenerLadoDuelo(j);
		if (lado) {
			if (ganadores.includes(j)) {
				lado.classList.add("acierto-flash");
				lado.classList.remove("penalizado");
			} else lado.classList.add("penalizado");
		}
	}
	for (let j = 1; j <= 4; j++) {
		const cont = obtenerContenedorRespuestasDuelo(j);
		if (!cont) continue;
		cont.replaceChildren();
		const btnRevanchaDuelo = document.createElement("button");
		btnRevanchaDuelo.type = "button";
		btnRevanchaDuelo.className = "btn-respuesta-duelo";
		btnRevanchaDuelo.style.gridColumn = "1 / -1";
		btnRevanchaDuelo.style.fontSize = "12px";
		btnRevanchaDuelo.style.pointerEvents = "auto";
		btnRevanchaDuelo.textContent = esEs ? "🔄 ¡Revancha!" : "🔄 Rematch!";
		btnRevanchaDuelo.addEventListener("click", () => {
			reproducirSonido("click");
			iniciarPartidaDuelo();
		});
		cont.appendChild(btnRevanchaDuelo);
	}
	mostrarTextoFlotante(msgVictoria, true, "50%");
}
function finalizarPartidaDuelo(ganador) {
	dueloActivo = false;
	limpiarTemporizadoresIADuelo();
	const ganoIA = Boolean(dueloRivalIA && ganador > 1);
	if (!ganoIA) dispararConfetiVictoria();
	reproducirSonido(ganoIA ? "errorDuelo" : "jaqueMate");
	vibrar([
		60,
		40,
		100
	]);
	const esEs = idiomaActual === "es";
	const t = typeof i18n !== "undefined" && i18n[idiomaActual] ? i18n[idiomaActual] : typeof i18n !== "undefined" ? i18n.es : {};
	const nombreGanador = [
		inputNombre.value.trim() || (esEs ? "Jugador 1" : "Player 1"),
		dueloRivalIA ? t.dueloBotNombre || "Bot IA" : esEs ? "Jugador 2" : "Player 2",
		dueloRivalIA ? "Bot 3" : esEs ? "Jugador 3" : "Player 3",
		dueloRivalIA ? "Bot 4" : esEs ? "Jugador 4" : "Player 4"
	][ganador - 1] || `${esEs ? "Jugador" : "Player"} ${ganador}`;
	const scoreResumen = dueloCantJugadores === 4 ? dueloPuntos.join(" - ") : `${dueloPuntos[0]} - ${dueloPuntos[1]}`;
	let msgVictoria = "";
	let textoGana = "";
	if (dueloRivalIA && ganador > 1) {
		textoGana = t.dueloGanaIA || (esEs ? "🤖 ¡GANA LA IA!" : "🤖 AI WINS!");
		msgVictoria = esEs ? `🤖 ¡Victoria de la IA! Sigue practicando (${scoreResumen})` : `🤖 AI wins! Keep practicing (${scoreResumen})`;
	} else {
		msgVictoria = esEs ? `🏆 ¡VICTORIA! ${nombreGanador} ha ganado el Duelo (${scoreResumen})` : `🏆 VICTORY! ${nombreGanador} won the Duel (${scoreResumen})`;
		textoGana = esEs ? `🏆 ¡GANA JUGADOR ${ganador}!` : `🏆 PLAYER ${ganador} WINS!`;
	}
	for (let j = 1; j <= dueloCantJugadores; j++) {
		const opEl = obtenerOpDuelo(j);
		if (opEl) opEl.textContent = textoGana;
		const lado = obtenerLadoDuelo(j);
		if (lado) {
			if (j === ganador) {
				lado.classList.add("acierto-flash");
				lado.classList.remove("penalizado");
			} else lado.classList.add("penalizado");
		}
	}
	for (let j = 1; j <= dueloCantJugadores; j++) {
		const cont = obtenerContenedorRespuestasDuelo(j);
		if (!cont) continue;
		cont.replaceChildren();
		const btnRevanchaDuelo = document.createElement("button");
		btnRevanchaDuelo.type = "button";
		btnRevanchaDuelo.className = "btn-respuesta-duelo";
		btnRevanchaDuelo.style.gridColumn = "1 / -1";
		btnRevanchaDuelo.style.fontSize = dueloCantJugadores === 4 ? "12px" : "15px";
		btnRevanchaDuelo.style.pointerEvents = "auto";
		btnRevanchaDuelo.textContent = esEs ? "🔄 ¡Revancha!" : "🔄 Rematch!";
		btnRevanchaDuelo.addEventListener("click", () => {
			reproducirSonido("click");
			iniciarPartidaDuelo();
		});
		cont.appendChild(btnRevanchaDuelo);
	}
	mostrarTextoFlotante(msgVictoria, true, "50%");
}
if (btnCaraACara) btnCaraACara.addEventListener("click", abrirDueloCaraACara);
document.getElementById("cardHubCaraACara")?.addEventListener("click", () => {
	modalHubMinijuegos.hidden = true;
	abrirDueloCaraACara();
});
if (cerrarCaraACara) cerrarCaraACara.addEventListener("click", () => {
	dueloActivo = false;
	cancelarConteoIADuelo();
	limpiarTemporizadoresIADuelo();
	modalCaraACara.hidden = true;
});
if (btnDueloStart) btnDueloStart.addEventListener("click", () => {
	reproducirSonido("click");
	iniciarPartidaDuelo();
});
if (btnDueloReiniciar) btnDueloReiniciar.addEventListener("click", () => {
	reproducirSonido("click");
	iniciarPartidaDuelo();
});
if (selectDueloJugadores) selectDueloJugadores.addEventListener("change", () => {
	reproducirSonido("click");
	dueloCantJugadores = Number(selectDueloJugadores.value) === 4 ? 4 : 2;
	configurarTableroDuelo(false);
});
if (selectDueloModo4P) selectDueloModo4P.addEventListener("change", () => {
	reproducirSonido("click");
	configurarTableroDuelo(false);
});
if (selectDueloRival) selectDueloRival.addEventListener("change", () => {
	reproducirSonido("click");
	dueloRivalIA = selectDueloRival.value === "ia";
	configurarTableroDuelo(false);
});
if (selectDueloTabla) selectDueloTabla.addEventListener("change", () => {
	reproducirSonido("click");
	configurarTableroDuelo(false);
});
if (selectDueloMeta) selectDueloMeta.addEventListener("change", () => {
	reproducirSonido("click");
	DUELO_META_PUNTOS = Number(selectDueloMeta.value) || 5;
	configurarTableroDuelo(false);
});
window.seleccionarSuperpoder = seleccionarSuperpoder;
window.manejarClicCasilla = manejarClicCasilla;
function actualizarModalPWATextos() {
	const lblPwaModalHeader = document.getElementById("lblPwaModalHeader");
	const lblPwaTitulo = document.getElementById("lblPwaTitulo");
	const lblPwaDesc = document.getElementById("lblPwaDesc");
	const boxPwaPasos = document.getElementById("boxPwaPasos");
	const esEs = idiomaActual === "es";
	if (lblPwaModalHeader) lblPwaModalHeader.textContent = esEs ? "📲 Instalar en tu Pantalla" : "📲 Install on Home Screen";
	if (lblPwaTitulo) lblPwaTitulo.textContent = esEs ? "Ruleta de Multiplicar" : "Multiplication Wheel";
	if (lblPwaDesc) lblPwaDesc.innerHTML = esEs ? "Instala la aplicación en tu iPhone, iPad o celular para jugar a pantalla completa y <strong>sin conexión a internet</strong>." : "Install the app on your iPhone, iPad or phone to play full-screen and <strong>100% offline</strong>.";
	if (boxPwaPasos) {
		if (esDispositivoIOS) boxPwaPasos.innerHTML = esEs ? `<div style="margin-bottom:6px;"><strong>1.</strong> Toca el botón <strong>Compartir</strong> <span style="font-size:14px;">📤</span> en la barra de Safari.</div>
           <div style="margin-bottom:6px;"><strong>2.</strong> Desplázate y selecciona <strong>"Añadir a pantalla de inicio"</strong> <span style="font-size:14px;">➕</span>.</div>
           <div><strong>3.</strong> ¡Listo! Se abrirá como una aplicación nativa sin internet.</div>` : `<div style="margin-bottom:6px;"><strong>1.</strong> Tap the <strong>Share</strong> <span style="font-size:14px;">📤</span> button in Safari's toolbar.</div>
           <div style="margin-bottom:6px;"><strong>2.</strong> Scroll down and tap <strong>"Add to Home Screen"</strong> <span style="font-size:14px;">➕</span>.</div>
           <div><strong>3.</strong> Done! It will launch as a native offline app.</div>`;
		else boxPwaPasos.innerHTML = esEs ? `<div style="margin-bottom:6px;"><strong>1.</strong> Toca <strong>"⚡ Instalar Ahora"</strong> abajo o abre el menú <span style="font-size:14px;">⋮</span> de tu navegador.</div>
           <div style="margin-bottom:6px;"><strong>2.</strong> Selecciona <strong>"Instalar aplicación"</strong> o <strong>"Añadir a pantalla de inicio"</strong> <span style="font-size:14px;">➕</span>.</div>
           <div><strong>3.</strong> ¡Listo! Podrás jugar incluso en modo avión.</div>` : `<div style="margin-bottom:6px;"><strong>1.</strong> Tap <strong>"⚡ Install Now"</strong> below or open your browser menu <span style="font-size:14px;">⋮</span>.</div>
           <div style="margin-bottom:6px;"><strong>2.</strong> Select <strong>"Install app"</strong> or <strong>"Add to Home screen"</strong> <span style="font-size:14px;">➕</span>.</div>
           <div><strong>3.</strong> Done! You can play even in airplane mode.</div>`;
	}
	if (btnPwaAccionInstalar) {
		btnPwaAccionInstalar.textContent = esEs ? "⚡ Instalar Ahora" : "⚡ Install Now";
		btnPwaAccionInstalar.style.display = deferredInstallPrompt ? "block" : "none";
	}
	if (btnPwaCerrarEntendido) btnPwaCerrarEntendido.textContent = esEs ? "Entendido 👍" : "Got it 👍";
}
var standaloneQueryPWA = typeof window.matchMedia === "function" ? window.matchMedia("(display-mode: standalone)") : null;
function sincronizarEstadoInstalacionPWA() {
	const estaInstalada = Boolean(standaloneQueryPWA && standaloneQueryPWA.matches || window.navigator.standalone === true);
	if (btnInstalarPWA) btnInstalarPWA.style.display = estaInstalada ? "none" : "";
}
sincronizarEstadoInstalacionPWA();
if (standaloneQueryPWA && typeof standaloneQueryPWA.addEventListener === "function") standaloneQueryPWA.addEventListener("change", sincronizarEstadoInstalacionPWA);
window.addEventListener("beforeinstallprompt", (e) => {
	e.preventDefault();
	deferredInstallPrompt = e;
	if (btnPwaAccionInstalar) btnPwaAccionInstalar.style.display = "block";
});
window.addEventListener("appinstalled", () => {
	deferredInstallPrompt = null;
	if (modalPWAInstall) modalPWAInstall.hidden = true;
	if (btnInstalarPWA) btnInstalarPWA.style.display = "none";
	mostrarTextoFlotante(idiomaActual === "es" ? "📲 ¡App instalada!" : "📲 App installed!", true, "30%");
});
if (btnInstalarPWA) btnInstalarPWA.addEventListener("click", async () => {
	reproducirSonido("click");
	if (deferredInstallPrompt) try {
		await deferredInstallPrompt.prompt();
		const { outcome } = await deferredInstallPrompt.userChoice;
		if (outcome === "accepted") {
			deferredInstallPrompt = null;
			if (btnInstalarPWA) btnInstalarPWA.style.display = "none";
			return;
		}
	} catch (err) {}
	actualizarModalPWATextos();
	if (modalPWAInstall) modalPWAInstall.hidden = false;
});
if (btnPwaAccionInstalar) btnPwaAccionInstalar.addEventListener("click", async () => {
	reproducirSonido("click");
	if (!deferredInstallPrompt) return;
	try {
		await deferredInstallPrompt.prompt();
		const { outcome } = await deferredInstallPrompt.userChoice;
		if (outcome === "accepted") {
			deferredInstallPrompt = null;
			if (modalPWAInstall) modalPWAInstall.hidden = true;
			if (btnInstalarPWA) btnInstalarPWA.style.display = "none";
		}
	} catch (err) {}
});
cerrarPWAInstall?.addEventListener("click", () => {
	if (modalPWAInstall) modalPWAInstall.hidden = true;
});
btnPwaCerrarEntendido?.addEventListener("click", () => {
	if (modalPWAInstall) modalPWAInstall.hidden = true;
});
function actualizarEstadoConexion() {
	if (!offlineBanner) return;
	offlineBanner.hidden = navigator.onLine !== false;
}
window.addEventListener("online", actualizarEstadoConexion);
window.addEventListener("offline", actualizarEstadoConexion);
actualizarEstadoConexion();
var audioDesbloqueadoIOS = false;
var vozDesbloqueadaIOS = false;
function desbloquearAudioGlobal(e) {
	const esGestoActivacionIOS = !e || e.type === "touchend" || e.type === "click" || e.type === "pointerup" || e.type === "keydown";
	if (esDispositivoIOS) {
		activarCanalMultimediaIOS();
		if (esGestoActivacionIOS) desbloquearCanalMediaIOS();
	}
	try {
		const ctx = obtenerAudioContext();
		if (ctx) {
			const noActivo = ctx.state !== "running";
			if (noActivo) try {
				const r = ctx.resume();
				if (r && typeof r.catch === "function") r.catch(() => {});
			} catch (_) {}
			if (!audioDesbloqueadoIOS || noActivo) {
				const buffer = ctx.createBuffer(1, 1, 22050);
				const source = ctx.createBufferSource();
				source.buffer = buffer;
				source.connect(ctx.destination);
				source.start(0);
			}
			if (ctx.state === "running") audioDesbloqueadoIOS = true;
		}
	} catch (err) {}
	if (esDispositivoIOS && esGestoActivacionIOS && !vozDesbloqueadaIOS && "speechSynthesis" in window) {
		vozDesbloqueadaIOS = true;
		try {
			if (window.speechSynthesis.paused) window.speechSynthesis.resume();
			const dummyUtterance = new SpeechSynthesisUtterance("");
			dummyUtterance.volume = 0;
			window.speechSynthesis.speak(dummyUtterance);
		} catch (err) {}
	}
}
[
	"touchend",
	"click",
	"pointerup",
	"touchstart",
	"pointerdown",
	"mousedown",
	"keydown"
].forEach((evt) => {
	document.addEventListener(evt, desbloquearAudioGlobal, {
		passive: true,
		capture: true
	});
});
[
	"visibilitychange",
	"pageshow",
	"focus"
].forEach((evt) => {
	window.addEventListener(evt, () => {
		if (!document.hidden && audioCtx && audioCtx.state !== "running" && sonidoActivo) {
			activarCanalMultimediaIOS();
			audioCtx.resume().catch(() => {});
		}
	});
});
appInicializada = true;
window.__ruletaBooted = true;
window.addEventListener("load", () => {
	if (typeof dibujar === "function") dibujar();
});
