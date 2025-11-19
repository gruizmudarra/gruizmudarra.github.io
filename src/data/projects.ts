export interface ProjectSection {
	label: string;
	body: string;
}

export interface Project {
	featured: boolean;
	title: string;
	kicker: string;
	short: string;
	desc: string;
	sections: ProjectSection[];
	tags: string[];
	links: [string, string][];
}

export const PROJECTS: Project[] = [
	{
		featured: true,
		title: "ADIR · Decisiones autónomas en cruces y rotondas",
		kicker: "Robótica · Visión · TFG",
		short: "Sistema que permite a un coche autónomo a escala 1:10 reconocer el escenario del circuito y planificar su trayectoria en tiempo real.",
		desc: "Trabajo Fin de Grado desarrollado en el Autonomous Driving Challenge (UPC · CARNET · SEAT). Dos años construyendo el stack de toma de decisiones para un vehículo autónomo a escala en un circuito urbano con intersecciones y rotondas.",
		sections: [
			{
				label: "El problema",
				body: "El coche seguía líneas pintadas en el suelo mediante visión por computador, pero carecía de lógica para actuar en intersecciones: cruces, rotondas e incorporaciones. Sin ese sistema, el vehículo se bloqueaba o tomaba rutas incorrectas.",
			},
			{
				label: "La solución",
				body: "Desarrollé un nodo ROS que clasifica el contexto del circuito combinando odometría y la geometría de las líneas detectadas. Al identificar un cruce o rotonda, activa un planificador específico que genera trayectorias suaves con curvas de Bézier y splines. Un segundo nodo sigue esa trayectoria con un controlador proporcional de orientación.",
			},
			{
				label: "Resultado",
				body: "El coche completó el circuito de forma totalmente autónoma, tomando decisiones coherentes en cada intersección. Implementado en ROS 1 y validado sobre el simulador Gazebo.",
			},
		],
		tags: ["ROS 1", "Gazebo", "Computer Vision", "C++", "Bézier / Splines", "Control proporcional"],
		links: [["GitHub", "https://github.com/grob0/adir"], ["Artículo", "https://gruizmudarra.github.io/blog/adir/"]],
	},
	{
		featured: true,
		title: "Monitorización IoT para maquinaria industrial",
		kicker: "IoT · Rust · MQTT",
		short: "Dispositivo embebido con firmware en Rust que recoge datos de sensores industriales y los publica en la nube vía MQTT con latencia inferior a 50 ms.",
		desc: "Sistema completo de monitorización para maquinaria industrial: desde el firmware del dispositivo hasta el dashboard en la nube. El objetivo era dar visibilidad en tiempo real de variables críticas (temperatura, vibración, presión) en máquinas que hasta entonces eran completamente opacas.",
		sections: [
			{
				label: "El problema",
				body: "Las máquinas del cliente carecen de cualquier tipo de conectividad. Los operarios detectan fallos únicamente cuando la máquina ya ha parado, lo que genera paradas no planificadas costosas. No existe historial de datos ni forma de correlacionar variables de proceso con averías.",
			},
			{
				label: "La solución",
				body: "Diseñé un dispositivo basado en ARM Cortex-M con firmware escrito en Rust. El firmware lee sensores vía SPI/I2C, aplica un filtro de media móvil para suavizar ruido y publica los datos en un broker MQTT sobre WiFi. En la nube, un pipeline Node-RED almacena en InfluxDB y sirve dashboards en Grafana con alertas configurables por umbral.",
			},
			{
				label: "Resultado",
				body: "Latencia end-to-end inferior a 50 ms. El equipo de mantenimiento detectó dos anomalías de temperatura antes de que derivaran en avería, ahorrando tiempos de parada estimados en varias horas de producción.",
			},
		],
		tags: ["Rust", "MQTT", "ARM Cortex-M", "InfluxDB", "Grafana", "Node-RED"],
		links: [],
	},
	{
		featured: true,
		title: "Detección de defectos en línea de producción",
		kicker: "Visión · Python · ML",
		short: "Pipeline de inspección visual automática que clasifica piezas defectuosas en menos de 80 ms por fotograma, integrado directamente en el PLC de la línea.",
		desc: "Sistema de inspección automática para una línea de fabricación de componentes mecánicos. La inspección manual era el cuello de botella del proceso: lenta, subjetiva y con una tasa de falsos negativos inaceptable para el cliente.",
		sections: [
			{
				label: "El problema",
				body: "Los operarios inspeccionaban manualmente cada pieza buscando rayaduras, rebabas y defectos dimensionales. El proceso era lento (un operario cada 3–5 segundos por pieza), cansado y generaba inconsistencias entre turnos. El rechazo de piezas defectuosas llegaba tarde al proceso, encareciendo las reposiciones.",
			},
			{
				label: "La solución",
				body: "Developé un pipeline con OpenCV para segmentación y extracción de características geométricas, complementado con un clasificador entrenado con PyTorch sobre un dataset sintético aumentado con albumentations. La inferencia corre en una NVIDIA Jetson conectada vía Modbus TCP al PLC de la línea, que activa el rechazo automático de la pieza.",
			},
			{
				label: "Resultado",
				body: "Tiempo de inspección de 80 ms por pieza. Precisión del 97,3 % sobre el conjunto de validación. El sistema opera en turno continuo sin intervención humana en la inspección.",
			},
		],
		tags: ["Python", "OpenCV", "PyTorch", "NVIDIA Jetson", "Modbus TCP", "albumentations"],
		links: [],
	},
	{
		featured: false,
		title: "Driver MODBUS para sensor de presión",
		kicker: "Embebido · C · RTOS",
		short: "Firmware bare-metal en C con RTOS para sensor de presión piezoeléctrico, con driver MODBUS RTU propio sobre RS-485 y calibración automática al arranque.",
		desc: "El hardware de un cliente utilizaba un sensor de presión piezoeléctrico con un microcontrolador ARM Cortex-M0 propio. Los drivers genéricos disponibles tenían problemas de timing con el hardware específico y no soportaban la rutina de calibración requerida. El proyecto fue desarrollar el stack completo desde el driver ADC hasta la capa MODBUS.",
		sections: [
			{
				label: "El problema",
				body: "El driver comercial fallaba esporádicamente en lecturas rápidas (≥10 Hz) por un problema de timing entre la conversión ADC y la transmisión RS-485 en half-duplex. Además, el sensor requiere una secuencia de calibración al arranque que el driver genérico no implementaba.",
			},
			{
				label: "La solución",
				body: "Reescribí el driver en C puro bajo FreeRTOS. Implementé el control de dirección RS-485 mediante un GPIO sincronizado con interrupciones DMA, eliminando el race condition. La calibración automática aplica una regresión lineal sobre 16 puntos de referencia almacenados en flash.",
			},
			{
				label: "Resultado",
				body: "Cero fallos de comunicación en pruebas de 72 h continuas a 20 Hz. El tiempo de arranque con calibración completa es de 1,8 s. El código fue integrado en el producto final del cliente.",
			},
		],
		tags: ["C", "FreeRTOS", "MODBUS RTU", "RS-485", "DMA", "ARM Cortex-M0"],
		links: [],
	},
	{
		featured: false,
		title: "Análisis de series temporales de sensores",
		kicker: "Datos · Python · Visualización",
		short: "Pipeline de ingesta, limpieza y visualización de datos de sensores industriales, con detección automática de anomalías basada en z-score adaptativo.",
		desc: "Herramienta interna desarrollada para el equipo de mantenimiento de una planta. Los ingenieros tenían acceso a logs en CSV sin ninguna forma de visualizarlos ni correlacionarlos entre si. El objetivo era pasar de datos en bruto a insights accionables en el menor tiempo posible.",
		sections: [
			{
				label: "El problema",
				body: "Los datos de sensores se exportaban manualmente a CSV cada día y se analizaban en hojas de cálculo. El proceso tardaba horas, no permitía correlacionar más de dos variables a la vez y no detectaba anomalías de forma automática.",
			},
			{
				label: "La solución",
				body: "Pipeline en Python con Pandas para ingesta y normalización de los CSV, detección de anomalías con z-score adaptativo (ventana deslizante de 30 minutos) y exportación a InfluxDB. Los dashboards en Grafana permiten al equipo comparar variables de distintas máquinas y hacer zoom hasta el nivel de milisegundos.",
			},
			{
				label: "Resultado",
				body: "El tiempo de análisis diario pasó de ~3 horas a menos de 10 minutos. La detección de anomalías automática identificó un patrón de vibración recurrente que correlacionaba con fallos de rodamientos, permitiendo sustituirlos de forma preventiva.",
			},
		],
		tags: ["Python", "Pandas", "InfluxDB", "Grafana", "Z-score", "TimeSeries"],
		links: [],
	},
	{
		featured: false,
		title: "Simulador de red CAN para banco de pruebas",
		kicker: "Embebido · C · CAN Bus",
		short: "Herramienta de simulación de mensajes CAN para validar ECUs sin hardware real.",
		desc: "Placeholder — reemplaza con tu proyecto real.",
		sections: [],
		tags: ["C", "CAN Bus", "CAPL", "Vector CANoe"],
		links: [],
	},
	{
		featured: false,
		title: "Control PID de temperatura para horno industrial",
		kicker: "Control · C++ · PLC",
		short: "Controlador PID auto-ajustable para horno industrial con supervisión remota vía OPC-UA.",
		desc: "Placeholder — reemplaza con tu proyecto real.",
		sections: [],
		tags: ["C++", "PLC", "OPC-UA", "PID"],
		links: [],
	},
	{
		featured: false,
		title: "Odometría visual monocular en dron",
		kicker: "Robótica · Python · OpenCV",
		short: "Estimación de posición relativa en vuelo usando una única cámara y detección de features.",
		desc: "Placeholder — reemplaza con tu proyecto real.",
		sections: [],
		tags: ["Python", "OpenCV", "ORB-SLAM", "ROS 2"],
		links: [],
	},
	{
		featured: false,
		title: "Gateway Modbus → MQTT para instalaciones legacy",
		kicker: "IoT · Rust · Protocolo",
		short: "Dispositivo de borde que traduce Modbus RTU a MQTT, conectando PLCs antiguos a la nube sin modificarlos.",
		desc: "Placeholder — reemplaza con tu proyecto real.",
		sections: [],
		tags: ["Rust", "Modbus RTU", "MQTT", "Linux embebido"],
		links: [],
	},
	{
		featured: false,
		title: "Reconocimiento de gestos para interfaz HMI",
		kicker: "Visión · MediaPipe · Python",
		short: "HMI sin contacto para entornos industriales: controla maquinaria con gestos de la mano detectados por cámara.",
		desc: "Placeholder — reemplaza con tu proyecto real.",
		sections: [],
		tags: ["Python", "MediaPipe", "WebSocket", "HMI"],
		links: [],
	},
	{
		featured: false,
		title: "Calibración automática de sensor de fuerza 6-DOF",
		kicker: "Robótica · Python · NumPy",
		short: "Rutina de calibración automática para sensores de fuerza/par en robots colaborativos, reduciendo el error RMS un 40 %.",
		desc: "Placeholder — reemplaza con tu proyecto real.",
		sections: [],
		tags: ["Python", "NumPy", "ROS 2", "UR10"],
		links: [],
	},
];
