export interface Member {
	name: string;
	handle?: string;
	role: string;
	isPlaceholder?: boolean;
}

export interface MediaItem {
	title: string;
	subtitle: string;
	type: string;
	venue: string;
	credits: string[];
	url?: string;
	youtubeId?: string;
	ctaLabel: string;
	isPlaceholder?: boolean;
}

export interface Milestone {
	date: string;
	title: string;
	venue: string;
	note: string;
	highlight?: string;
}

export interface SpecItem {
	label: string;
	value: string;
	isPlaceholder?: boolean;
}

export interface RiderColumn {
	title: string;
	items: { text: string; isPlaceholder?: boolean }[];
}

export interface SocialLink {
	label: string;
	handle: string;
	url?: string;
	isPlaceholder?: boolean;
}

export const dossier = {
	meta: {
		title: 'AcidMusgø — Dossier de contratación',
		description:
			'Dossier de presentación y contratación de AcidMusgø. Sexteto de neo-soul, acid jazz, afro-groove y texturas electrónicas en Madrid.',
		documentLabel: 'Dossier de contratación',
		year: '2026 / 2027',
	},

	hero: {
		name: 'AcidMusgø',
		genres: ['Neo-soul', 'Acid jazz', 'Afro-groove', 'Electronic textures'],
		location: 'Madrid',
		slogan: 'Stay acid, stay musgo',
		pitch:
			'Sexteto madrileño que cruza instrumentación orgánica, groove eléctrico e improvisación contemporánea para llevar la pista de baile del club al escenario.',
		heroImageLabel: 'Foto principal de banda / directo (formato 16:9 o 4:3)',
		heroImageHint: 'Sustituir por fotografía principal en alta resolución cuando trabajemos la gráfica.',
	},

	about: {
		sectionNumber: '01',
		sectionTitle: 'La propuesta',
		headline: 'Groove orgánico, pulso urbano y texturas electrónicas en directo.',
		paragraphs: [
			'AcidMusgø es un sexteto afincado en Madrid que habita la intersección entre el neo-soul, el acid jazz, el afro-groove y la electrónica orgánica. Su sonido nace de la interacción en vivo: bases rítmicas sólidas, armonías abiertas y margen para la improvisación.',
			'Pensado para sentirse en directo, su repertorio combina composiciones propias como su primer single “Eat the Rich” con revisiones llevadas a su terreno, creando un show dinámico, bailable y con personalidad propia para salas de música en vivo, ciclos culturales y festivales.',
		],
		referencesLabel: 'Universo sonoro / Referencias',
		references: [
			'Hiatus Kaiyote',
			'Ezra Collective',
			'Tank and the Bangas',
			'Kokoroko',
			'Yussef Dayes',
		],
		referencesNote: 'Confirmar o ajustar lista de 3–5 referencias sonoras.',
		liveEnergyPoints: [
			'Directo bailable y energético con fuerte peso rítmico e improvisación.',
			'Sonido cuidado que combina instrumentos acústicos/eléctricos con capas electrónicas.',
			'Propuesta adaptable tanto a salas de club como a festivales y ciclos al aire libre.',
		],
	},

	band: {
		sectionNumber: '02',
		sectionTitle: 'La banda',
		intro:
			'Formación base de seis músicos en escena, con colaboraciones puntuales de voces, rap y vientos en directo.',
		groupPhotoLabel: 'Foto de grupo / formación completa',
		groupPhotoHint: 'Espacio reservado para retrato de los 6 integrantes o mosaico.',
		members: [
			{ name: 'Elisa', handle: '@elisapolizzi', role: 'Instrumento por confirmar', isPlaceholder: true },
			{ name: 'Sara', handle: '@sanzalez', role: 'Instrumento por confirmar', isPlaceholder: true },
			{ name: 'Kimi', handle: '@kimisierra.musica', role: 'Instrumento por confirmar', isPlaceholder: true },
			{ name: 'Carlos', handle: '@carlos_apa_teclas', role: 'Teclados' },
			{ name: 'Paolo', handle: '@paolo.rizz', role: 'Instrumento por confirmar', isPlaceholder: true },
			{ name: 'David', handle: '@en_finito', role: 'Instrumento / formato por confirmar', isPlaceholder: true },
		] as Member[],
		collaboratorsNote:
			'Colaboraciones recientes en directo: The Outsider (@outsiderpandora), Marta Mansilla (@martamansillablanco) y Bruno (@brunostac).',
	},

	media: {
		sectionNumber: '03',
		sectionTitle: 'Directo y música',
		intro:
			'Material audiovisual grabado en directo para escuchar y ver cómo suena la banda sobre el escenario.',
		items: [
			{
				title: 'Eat the Rich',
				subtitle: 'Primer single original en directo',
				type: 'Single · Live Session',
				venue: 'Grabado en directo en Café La Palma (Madrid)',
				credits: ['Vídeo: @beaesepica', 'Sonido: @panoramaestudio25'],
				url: 'https://youtu.be/aZOzlukYJhw',
				youtubeId: 'aZOzlukYJhw',
				ctaLabel: 'Ver en YouTube',
			},
			{
				title: 'Quick (ft. The Outsider)',
				subtitle: 'Versión en directo de Tank and the Bangas',
				type: 'Live Cover · Colaboración',
				venue: 'Grabado en directo en Café La Palma (Madrid)',
				credits: ['Feat: @outsiderpandora', 'Vídeo: @beaesepica', 'Sonido: @panoramaestudio25'],
				ctaLabel: 'Añadir enlace exacto de YouTube',
				isPlaceholder: true,
			},
		] as MediaItem[],
		upcomingNote:
			'Próximos lanzamientos: [Añadir si hay nuevos singles, live sessions o EP previsto para 2026/2027].',
	},

	live: {
		sectionNumber: '04',
		sectionTitle: 'Trayectoria y directo',
		intro:
			'Recorrido reciente en el circuito de salas de Madrid y especificaciones prácticas del espectáculo.',
		milestones: [
			{
				date: 'Nov 2026',
				title: 'Intruso Bar',
				venue: 'Madrid · Circuito Madrid en Vivo',
				note: 'Segundo concierto oficial de la banda con colaboraciones invitadas.',
				highlight: 'SOLD OUT',
			},
			{
				date: 'May 2026',
				title: 'Café La Palma',
				venue: 'Madrid',
				note: 'Concierto de presentación y grabación en directo de “Eat the Rich” y “Quick”.',
				highlight: 'Estreno + Live Session',
			},
			{
				date: '2026 / 2027',
				title: 'Próximas fechas y ciclos',
				venue: 'Madrid / Península',
				note: 'Añadir festivales, ciclos o fechas confirmadas conforme se cierren.',
			},
		] as Milestone[],
		showSpecs: [
			{ label: 'Duración habitual', value: '60 – 75 min (por confirmar)', isPlaceholder: true },
			{ label: 'Formación en escena', value: 'Sexteto (6 músicos)' },
			{ label: 'Repertorio', value: 'Temas propios + versiones en clave AcidMusgø' },
			{ label: 'Espacios ideales', value: 'Salas de conciertos, ciclos de jazz/soul, festivales y clubes' },
		] as SpecItem[],
		gallerySlots: [
			'Foto directo 01 — Intruso Bar (Sold Out)',
			'Foto directo 02 — Café La Palma',
			'Foto directo 03 — Detalle banda / público',
		],
	},

	rider: {
		sectionNumber: '05',
		sectionTitle: 'Rider técnico resumido',
		intro:
			'Resumen orientativo para dirección técnica y salas. El rider detallado y la lista de canales se ajustan según formato y recinto.',
		columns: [
			{
				title: 'Backline de la banda',
				items: [
					{ text: 'Instrumentos propios, pedaleras, sintetizadores y teclados.', isPlaceholder: true },
					{ text: 'Platos / caja / configuración base de batería (detallar).', isPlaceholder: true },
					{ text: 'Cableado individual de instrumentos y DIs personales si aplica.', isPlaceholder: true },
				],
			},
			{
				title: 'Necesidades de sala / PA',
				items: [
					{ text: 'Sistema de PA acorde al aforo y mesa con canales suficientes para sexteto.', isPlaceholder: true },
					{ text: 'Monitoraje en escenario (cuñas o envíos in-ear por concretar).', isPlaceholder: true },
					{ text: 'Backline de sala habitual (batería base / amplificadores si aplica).', isPlaceholder: true },
				],
			},
			{
				title: 'Equipo y logística',
				items: [
					{ text: 'Posibilidad de trabajar con técnico de sonido propio (ej. Fede García Monfort).', isPlaceholder: false },
					{ text: 'Tiempo estimado de montaje y prueba de sonido: [60–90 min].', isPlaceholder: true },
					{ text: 'Necesidades eléctricas: tomas en puntos clave de escenario.', isPlaceholder: true },
				],
			},
		] as RiderColumn[],
		stagePlotLabel: 'Plano de escenario (Stage Plot)',
		stagePlotHint:
			'Aquí añadiremos el esquema limpio de posiciones (batería, bajo, teclados, voces, vientos/guitarra y monitores) una vez confirmada la instrumentación.',
		fullRiderUrl: '',
		fullRiderLabel: 'Descargar rider técnico completo (PDF) — [Añadir enlace]',
	},

	contact: {
		sectionNumber: '06',
		sectionTitle: 'Contratación y redes',
		headline: 'Hablemos para cerrar fecha.',
		intro:
			'Disponibles para salas, ciclos de música en vivo, festivales y eventos culturales en Madrid y fuera de Madrid.',
		booking: {
			person: '[Nombre persona de contacto / Management]',
			email: '[booking@acidmusgo.com — pendiente]',
			phone: '[+34 600 000 000 — pendiente]',
			location: 'Madrid, España',
		},
		socials: [
			{
				label: 'Instagram',
				handle: '@acid_musgo',
				url: 'https://www.instagram.com/acid_musgo/',
			},
			{
				label: 'YouTube',
				handle: 'Eat the Rich (Live)',
				url: 'https://youtu.be/aZOzlukYJhw',
			},
			{
				label: 'Spotify / Streaming',
				handle: 'Por añadir',
				isPlaceholder: true,
			},
			{
				label: 'Carpeta de prensa',
				handle: 'Fotos HD + Logo PNG (por añadir)',
				isPlaceholder: true,
			},
		] as SocialLink[],
		closingTagline: 'Stay acid, stay musgo.',
	},
};
