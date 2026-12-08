export interface BiText {
	es: string;
	en: string;
}

export interface Member {
	id: 'vocals' | 'drums' | 'bass' | 'keys' | 'electronics' | 'sax';
	number: string;
	name: string;
	handle?: string;
	instagramUrl?: string;
	role: BiText;
	stagePosition: BiText;
	bio?: BiText;
	isComingSoon?: boolean;
}

export interface CollaboratorCredit {
	name: string;
	handle: string;
	url: string;
	note: BiText;
	featured?: boolean;
}

export interface MediaItem {
	id: string;
	title: string;
	subtitle: BiText;
	type: BiText;
	venue: BiText;
	credits: BiText;
	url: string;
	youtubeId: string;
	ctaLabel: BiText;
	featured?: boolean;
}

export interface Milestone {
	date: BiText;
	venue: string;
	city: string;
	circuit?: BiText;
	note: BiText;
	badge: string;
	isSoldOut?: boolean;
}

export interface PosterItem {
	id: string;
	fig: string;
	file: string;
	venue: string;
	date: BiText;
	badge: string;
	isSoldOut?: boolean;
	caption: BiText;
}

export interface RiderChannel {
	ch: number;
	nameEs: string;
	nameEn: string;
	stationId: Member['id'];
	category: 'drums' | 'rhythm' | 'harmony' | 'vocals';
	source: BiText;
}

export interface StageStation {
	id: Member['id'];
	musician: string;
	label: BiText;
	svgLabel: BiText;
	zone: BiText;
	channels: number[];
	monitor: BiText;
	power230v: boolean;
	gear: BiText;
	category: 'drums' | 'rhythm' | 'harmony' | 'vocals';
}

export const dossier = {
	meta: {
		title: 'AcidMusgø — Dossier · Press Kit',
		description:
			'Dossier de contratación y press kit oficial de AcidMusgø. Sexteto madrileño de neo-soul, acid jazz, afro-jazz contemporáneo y texturas electrónicas.',
		documentLabel: {
			es: 'Dossier de contratación',
			en: 'Booking & Press Kit',
		},
		year: '2026 / 2027',
		location: 'Madrid',
	},

	nav: [
		{ href: '#propuesta', label: { es: 'Propuesta', en: 'Sound' } },
		{ href: '#banda', label: { es: 'Tripulación', en: 'Lineup' } },
		{ href: '#directo', label: { es: 'Directo', en: 'Live' } },
		{ href: '#trayectoria', label: { es: 'Trayectoria', en: 'Track Record' } },
		{ href: '#rider', label: { es: 'Rider', en: 'Tech Rider' } },
		{ href: '#contacto', label: { es: 'Contratación', en: 'Booking' } },
	],

	hero: {
		name: 'AcidMusgø',
		slogan: 'Stay acid, stay musgo',
		genres: ['Neo-soul', 'Acid jazz', 'Afro-groove', 'Electronic textures'],
		headline: {
			es: 'El asfalto madrileño a ritmo de neo-soul, acid jazz y afro-groove.',
			en: 'Madrid street grit powered by neo-soul, acid jazz, and contemporary Afro-groove.',
		},
		subline: {
			es: 'Banda de jazz afrodiaspórico y afro-jazz contemporáneo: jazz, afrobeat, highlife, soul, funk y texturas electrónicas con el groove como brújula.',
			en: 'Contemporary Afro-diasporic jazz sextet blending jazz with Afrobeat, highlife, soul, funk, and electronic textures — driven purely by groove.',
		},
		primaryCta: { es: 'Ver directos', en: 'Watch live' },
		secondaryCta: { es: 'Contratación', en: 'Booking' },
		stats: [
			{ value: '06', label: { es: 'Músicos en escena', en: 'Piece live band' } },
			{ value: '75 MIN', label: { es: 'Show en directo', en: 'Live set length' } },
			{ value: '17 CH', label: { es: 'Rider técnico', en: 'Tech rider ready' } },
		],
		photoCaption: {
			es: 'ACID MUSGØ · MADRID · 35MM PROMO',
			en: 'ACID MUSGØ · MADRID · 35MM PROMO',
		},
	},

	ticker: [
		'STAY ACID, STAY MUSGO',
		'NEO-SOUL',
		'ACID JAZZ',
		'AFRO-GROOVE',
		'ELECTRONIC TEXTURES',
		'2/2 SOLD OUT MADRID',
		'CINE KINKI SONORO',
	],

	about: {
		sectionNumber: '01',
		sectionTitle: { es: 'La propuesta', en: 'The sound' },
		headline: {
			es: 'Una película novel madrileña de cine kinki rodada a golpe de groove.',
			en: 'The soundtrack to a low-budget cult Madrid film — raw, urban, magnetic.',
		},
		shortLabel: { es: 'Bio prensa (corta)', en: 'Short press bio' },
		copyBtn: { es: 'Copiar bio', en: 'Copy bio' },
		copiedBtn: { es: '¡Copiada!', en: 'Copied!' },
		shortBio: {
			es: 'La tripulación de Acid Musgo es un sexteto madrileño que navega libremente por las aguas del neo-soul, el acid jazz y las texturas electrónicas. Con un groove arrollador y una personalidad única, su música es el equivalente sonoro a una película de cine kinki contemporáneo: cruda, urbana y magnética. Un directo vibrante donde ecos de Hiatus Kaiyote o Ezra Collective se funden para crear un sonido irremediablemente propio.',
			en: 'Acid Musgo is a Madrid-based sextet that freely navigates the waters of neo-soul, acid jazz, and electronic textures. With an infectious groove and a unique personality, their music is the sonic equivalent of a contemporary art-house Madrid film: raw, urban, and magnetic. A vibrant live show where echoes of Hiatus Kaiyote and Ezra Collective blend to create a sound that is unmistakably their own.',
		},
		toggleOpen: { es: 'Leer bio extendida', en: 'Read full bio' },
		toggleClose: { es: 'Ocultar bio extendida', en: 'Hide full bio' },
		extendedBio: {
			es: [
				'Acid Musgo no es solo una banda, es una tripulación de exploradores sonoros. Formado por Elisa Polizzi (voz), Sara González (batería), Kimi Sierra (bajo), Carlos Aparicio (teclas) y Paolo Rizzardini (saxo), junto a sus texturas de electrónica en directo, este proyecto se embarca en un viaje sin prejuicios a través de las sonoridades del neo-soul, con fuertes toques de acid jazz y envolventes ambientes electrónicos. Lejos de atarse a las reglas de un género concreto, su brújula es el groove: tocan lo que les mueve y lo que disfrutan haciendo. Esa libertad es precisamente la que ha forjado su sello de identidad.',
				'Si hubiera que definir su propuesta visual y sonora, sería exactamente a lo que sonaría la banda sonora de una película novel madrileña de cine kinki de bajo presupuesto. Imagina una cinta de culto protagonizada por Hiatus Kaiyote y Yussef Dayes, con un guion escrito por Nubiyan Twist, efectos especiales a cargo de Kokoroko y todo ello bajo la coproducción de Ezra Collective. Ese es el ecosistema natural de Acid Musgo: una mezcla de la crudeza del asfalto con una sofisticación musical de primer nivel.',
				'Sobre el escenario, la propuesta se transforma en una experiencia inmersiva. Su directo es un espectáculo cargado de matices, donde transitan por temas propios y momentos muy dispares entre sí —desde pasajes electrónicos hipnóticos hasta explosiones de jazz bailable—. Sin embargo, gracias a la alquimia de la banda, cada nota, cada silencio y cada ritmo suenan, inconfundiblemente, a Acid Musgo.',
			],
			en: [
				'Acid Musgo isn’t just a band—it’s a crew of sonic explorers. Composed of Elisa Polizzi (vocals), Sara González (drums), Kimi Sierra (bass), Carlos Aparicio (keyboards), and Paolo Rizzardini (saxophone), alongside live electronic textures, this crew embarks on an open-minded journey through neo-soul, laced with strong acid jazz roots and immersive electronic atmospheres. Far from being bound by the rules of any single genre, their compass is the groove: they play what moves them and what they love to make. That freedom is what forged their signature identity.',
				'If you had to picture their visual and sonic world, it would sound exactly like the score to a low-budget, avant-garde Madrid cult film. Imagine a feature starring Hiatus Kaiyote and Yussef Dayes, screenplay by Nubiyan Twist, special effects by Kokoroko, and co-produced by Ezra Collective. That is Acid Musgo’s natural ecosystem: raw street grit meeting top-tier musical sophistication.',
				'On stage, the project becomes an immersive live experience rich in nuance—moving seamlessly across original compositions and unexpected turns, from hypnotic electronic passages to bursts of danceable contemporary jazz. Through the chemistry of the band, every note, silence, and pulse unmistakably sounds like Acid Musgo.',
			],
		},
	},

	band: {
		sectionNumber: '02',
		sectionTitle: { es: 'La tripulación', en: 'The crew' },
		headline: { es: 'Exploradores sonoros sobre el escenario.', en: 'Sonic explorers on stage.' },
		intro: {
			es: 'Instrumentación orgánica, sección rítmica de alto voltaje y electrónica en tiempo real. Despliega cada ficha o salta al plano para ver sus canales.',
			en: 'Organic instrumentation, a high-voltage rhythm section, and live electronics. Expand any member bio or jump to the stage plot below.',
		},
		bioToggleOpen: { es: '+ Bio', en: '+ Bio' },
		bioToggleClose: { es: '− Bio', en: '− Bio' },
		members: [
			{
				id: 'vocals',
				number: '01',
				name: 'Elisa Polizzi',
				handle: '@elisapolizzi',
				instagramUrl: 'https://www.instagram.com/elisapolizzi/',
				role: { es: 'Voz principal', en: 'Lead Vocals' },
				stagePosition: { es: 'Centro frente', en: 'Downstage Center' },
				bio: {
					es: 'Voz principal de AcidMusgø. Conduce el relato melódico y la presencia escénica de la banda, moviéndose entre el neo-soul, el fraseo urbano y la improvisación en directo.',
					en: 'Lead vocalist of AcidMusgø. Anchors the band’s melodic identity and live stage presence, moving fluidly between neo-soul, urban phrasing, and live improvisation.',
				},
			},
			{
				id: 'drums',
				number: '02',
				name: 'Sara González',
				handle: '@sanzalez',
				instagramUrl: 'https://www.instagram.com/sanzalez/',
				role: { es: 'Batería', en: 'Drums' },
				stagePosition: { es: 'Centro fondo', en: 'Upstage Center' },
				bio: {
					es: 'Motor rítmico de la tripulación. Construye el pulso en directo entre el afro-groove, las síncopas del acid jazz y la contundencia de la música de club.',
					en: 'Rhythmic engine of the crew. Drives the live pulse across Afro-groove patterns, acid jazz syncopation, and club-ready dynamics.',
				},
			},
			{
				id: 'bass',
				number: '03',
				name: 'Kimi Sierra',
				handle: '@kimisierra.musica',
				instagramUrl: 'https://www.instagram.com/kimisierra.musica/',
				role: { es: 'Bajo y coros', en: 'Bass & Backing Vocals' },
				stagePosition: { es: 'Izquierda frente', en: 'Downstage Left' },
				bio: {
					es: 'Columna vertebral del groove y soporte vocal. Enlaza la contundencia de la base rítmica con el tejido armónico y los coros en vivo.',
					en: 'Backbone of the groove and backing vocals. Bridges the rhythm section with harmonic movement and live vocal textures.',
				},
			},
			{
				id: 'keys',
				number: '04',
				name: 'Carlos Aparicio',
				handle: '@carlos_apa_teclas',
				instagramUrl: 'https://www.instagram.com/carlos_apa_teclas/',
				role: { es: 'Teclados', en: 'Keyboards' },
				stagePosition: { es: 'Izquierda fondo', en: 'Upstage Left' },
				bio: {
					es: 'Arquitecto armónico y sonoro de los teclados. Despliega capas eléctricas, acordes abiertos de neo-soul y texturas que sostienen la atmósfera de cada tema.',
					en: 'Harmonic and sonic architect on keys. Layers electric keyboards, open neo-soul voicings, and atmospheric textures throughout the set.',
				},
			},
			{
				id: 'sax',
				number: '05',
				name: 'Paolo Rizzardini',
				handle: '@paolo.rizz',
				instagramUrl: 'https://www.instagram.com/paolo.rizz/',
				role: { es: 'Saxo tenor y coros', en: 'Tenor Sax & Backing Vocals' },
				stagePosition: { es: 'Derecha frente', en: 'Downstage Right' },
				bio: {
					es: 'Saxo tenor y coros. Aporta el filo afro-jazz, los riffs melódicos y la improvisación orgánica que disparan los momentos álgidos del directo.',
					en: 'Tenor sax and backing vocals. Brings the contemporary Afro-jazz edge, horn hooks, and organic solos that lift the live peaks.',
				},
			},
			{
				id: 'electronics',
				number: '06',
				name: 'Coming soon',
				role: { es: 'Electrónica y secuencias', en: 'Electronics & Sequences' },
				stagePosition: { es: 'Derecha fondo', en: 'Upstage Right' },
				isComingSoon: true,
			},
		] as Member[],
		collaboratorsLabel: {
			es: 'Colaboraciones y familia en directo',
			en: 'Collaborations & live family',
		},
		collaborators: [
			{
				name: 'André Édipo',
				handle: '@andre_edipo',
				url: 'https://www.instagram.com/andre_edipo/',
				note: {
					es: 'Agradecimiento en producción electrónica y colaboración en directo (guitarra y electrónica)',
					en: 'Special thanks in electronic production & live collaboration (guitar & electronics)',
				},
				featured: true,
			},
			{
				name: 'David Monsalve',
				handle: '@en_finito',
				url: 'https://www.instagram.com/en_finito/',
				note: {
					es: 'Electrónica y colaboración en directo',
					en: 'Electronics & live collaboration',
				},
				featured: true,
			},
			{
				name: 'The Outsider',
				handle: '@outsiderpandora',
				url: 'https://www.instagram.com/outsiderpandora/',
				note: { es: 'Colaboración vocal / rap en directo', en: 'Live vocals / rap feature' },
			},
			{
				name: 'Marta Mansilla',
				handle: '@martamansillablanco',
				url: 'https://www.instagram.com/martamansillablanco/',
				note: { es: 'Colaboración en directo', en: 'Live guest' },
			},
			{
				name: 'Bruno Stacchiotti',
				handle: '@brunostac',
				url: 'https://www.instagram.com/brunostac/',
				note: { es: 'Colaboración en directo', en: 'Live guest' },
			},
		] as CollaboratorCredit[],
		productionCrewNote: {
			es: 'Equipo audiovisual y sonido: @beaesepica (vídeo), @panoramaestudio25 (sonido live) y Fede García Monfort (@fedegarciamonfort, sonido directo).',
			en: 'Audio & visual crew: @beaesepica (video), @panoramaestudio25 (live audio), and Fede García Monfort (@fedegarciamonfort, FOH sound).',
		},
	},

	media: {
		sectionNumber: '03',
		sectionTitle: { es: 'Directo y música', en: 'Live video & audio' },
		headline: {
			es: 'Escúchalos donde mejor funcionan: en vivo.',
			en: 'Hear them where they hit hardest: live on stage.',
		},
		intro: {
			es: 'Dos piezas grabadas íntegramente en directo en Café La Palma para sentir el pulso, la dinámica y la energía del show sin filtros.',
			en: 'Two live recordings captured straight from Café La Palma in Madrid—unfiltered groove, dynamics, and live chemistry.',
		},
		items: [
			{
				id: 'eat-the-rich',
				title: 'Eat the Rich',
				subtitle: {
					es: 'Primer single original · Live Session',
					en: 'First original single · Live Session',
				},
				type: { es: 'Single original', en: 'Original Single' },
				venue: {
					es: 'Grabado en directo en Café La Palma (Madrid)',
					en: 'Recorded live at Café La Palma (Madrid)',
				},
				credits: {
					es: 'Vídeo: @beaesepica · Sonido: @panoramaestudio25',
					en: 'Video: @beaesepica · Sound: @panoramaestudio25',
				},
				url: 'https://youtu.be/bzn9Hw1HrP0',
				youtubeId: 'bzn9Hw1HrP0',
				ctaLabel: { es: 'Abrir en YouTube', en: 'Watch on YouTube' },
				featured: true,
			},
			{
				id: 'quick',
				title: 'Quick (ft. The Outsider)',
				subtitle: {
					es: 'Versión de Tank and the Bangas · Live Session',
					en: 'Tank and the Bangas cover · Live Session',
				},
				type: { es: 'Live Cover · Feat', en: 'Live Cover · Feat' },
				venue: {
					es: 'Grabado en directo en Café La Palma (Madrid)',
					en: 'Recorded live at Café La Palma (Madrid)',
				},
				credits: {
					es: 'Feat: @outsiderpandora · Vídeo: @beaesepica · Sonido: @panoramaestudio25',
					en: 'Feat: @outsiderpandora · Video: @beaesepica · Sound: @panoramaestudio25',
				},
				url: 'https://youtu.be/aZOzlukYJhw',
				youtubeId: 'aZOzlukYJhw',
				ctaLabel: { es: 'Abrir en YouTube', en: 'Watch on YouTube' },
			},
		] as MediaItem[],
	},

	live: {
		sectionNumber: '04',
		sectionTitle: { es: 'Trayectoria y directo', en: 'Track record & show' },
		headline: {
			es: 'Escenarios y fechas en Madrid.',
			en: 'Stages and dates in Madrid.',
		},
		intro: {
			es: 'Salas y jornadas recientes en directo en Madrid.',
			en: 'Recent live venues and dates in Madrid.',
		},
		milestones: [
			{
				date: { es: '14 NOV 2026', en: '14 NOV 2026' },
				venue: 'ESLA EKO · Carabanchel',
				city: 'Madrid',
				circuit: { es: 'Eventazo por la Pública', en: 'Eventazo por la Pública Showcase' },
				note: {
					es: 'Sesión de conciertos en el sótano del EKO compartiendo cartel con Sally Brown, Kinfolks, La TrankiTensión y Las Pichonas.',
					en: 'High-energy basement club bill at ESLA EKO Carabanchel alongside Sally Brown, Kinfolks, La TrankiTensión, and Las Pichonas.',
				},
				badge: 'LIVE SHOWCASE',
			},
			{
				date: { es: '07 NOV 2026', en: '07 NOV 2026' },
				venue: 'Sala Intruso',
				city: 'Madrid',
				circuit: { es: 'Circuito Madrid en Vivo', en: 'Madrid en Vivo Circuit' },
				note: {
					es: 'Segundo concierto oficial en sala con aforo completo, colaboraciones invitadas en escena y pista llena.',
					en: 'Second official Madrid club date—packed room, guest collaborations on stage, and full-house dancefloor.',
				},
				badge: 'SOLD OUT',
				isSoldOut: true,
			},
			{
				date: { es: '29 MAY 2026', en: '29 MAY 2026' },
				venue: 'Café La Palma',
				city: 'Madrid',
				circuit: { es: 'Estreno oficial + Grabación Live', en: 'Debut Show + Live Recording' },
				note: {
					es: 'Concierto de presentación con entradas agotadas y registro multicámara de “Eat the Rich” y “Quick”.',
					en: 'Sold-out live debut and multi-camera session capturing “Eat the Rich” and “Quick”.',
				},
				badge: 'SOLD OUT',
				isSoldOut: true,
			},
		] as Milestone[],
		specsTitle: { es: 'Ficha práctica del show', en: 'Show specifications' },
		specs: [
			{
				label: { es: 'Duración show', en: 'Set length' },
				value: { es: '75 min (adaptable 45–90 min)', en: '75 min (flexible 45–90 min)' },
			},
			{
				label: { es: 'Formación', en: 'Lineup' },
				value: { es: 'Sexteto (6 músicos)', en: 'Sextet (6 musicians)' },
			},
			{
				label: { es: 'Prueba de sonido', en: 'Soundcheck' },
				value: { es: '60 min aprox.', en: 'Approx. 60 min' },
			},
			{
				label: { es: 'Encaje ideal', en: 'Best fit' },
				value: {
					es: 'Salas de club, ciclos de jazz/soul, festivales y eventos culturales',
					en: 'Live clubs, jazz/soul series, summer festivals & cultural showcases',
				},
			},
		],
		archiveTitle: { es: 'Archivo de carteles · 2026', en: 'Poster archive · 2026' },
		archiveHint: { es: 'Pulsa en cualquier cartel para ampliar', en: 'Click any poster to enlarge' },
		posters: [
			{
				id: 'intruso',
				fig: 'FIG. 02',
				file: 'cartel-intruso.jpg',
				venue: 'Sala Intruso',
				date: { es: '07 NOV 2026 · 21:00H', en: '07 NOV 2026 · 21:00' },
				badge: 'SOLD OUT',
				isSoldOut: true,
				caption: {
					es: 'Sala Intruso (Madrid) — Entradas agotadas',
					en: 'Sala Intruso (Madrid) — Sold Out',
				},
			},
			{
				id: 'la-palma',
				fig: 'FIG. 03',
				file: 'cartel-la-palma.jpg',
				venue: 'Café La Palma',
				date: { es: '29 MAY 2026 · 22:00H', en: '29 MAY 2026 · 22:00' },
				badge: 'SOLD OUT',
				isSoldOut: true,
				caption: {
					es: 'Café La Palma (Madrid) — Estreno + Live Session',
					en: 'Café La Palma (Madrid) — Debut + Live Session',
				},
			},
			{
				id: 'eko',
				fig: 'FIG. 04',
				file: 'cartel-eko.jpg',
				venue: 'ESLA EKO · Carabanchel',
				date: { es: '14 NOV 2026 · 18:00H', en: '14 NOV 2026 · 18:00' },
				badge: 'LIVE',
				caption: {
					es: 'ESLA EKO (Madrid) — Eventazo por la Pública',
					en: 'ESLA EKO (Madrid) — Eventazo por la Pública',
				},
			},
		] as PosterItem[],
	},

	rider: {
		sectionNumber: '05',
		sectionTitle: { es: 'Rider técnico interactivo', en: 'Interactive tech rider' },
		headline: {
			es: 'Plano de escenario y patch list de 17 canales.',
			en: 'Stage plot & 17-channel input list.',
		},
		intro: {
			es: 'Haz clic en cualquier músico sobre el plano o en un canal de la lista para inspeccionar conexiones, monitores y tomas de corriente 230V.',
			en: 'Click any musician on the stage plot or any row in the patch list to inspect inputs, monitor sends, and 230V power drops.',
		},
		stageViewBack: { es: 'FONDO ESCENARIO / UPSTAGE', en: 'UPSTAGE / BACK' },
		stageViewFront: { es: 'PÚBLICO / FOH (FRENTE)', en: 'AUDIENCE / FOH (FRONT)' },
		summaryChips: [
			{ value: '17', label: { es: 'Canales', en: 'Inputs' } },
			{ value: '6', label: { es: 'Monitores', en: 'Monitor sends' } },
			{ value: '3×', label: { es: 'Tomas 230V', en: '230V Power' } },
			{ value: '2×', label: { es: 'Cajas D.I.', en: 'D.I. Boxes' } },
		],
		filters: [
			{ id: 'all', label: { es: 'Todo (17)', en: 'All (17)' } },
			{ id: 'drums', label: { es: 'Batería (8)', en: 'Drums (8)' } },
			{ id: 'rhythm', label: { es: 'Bajo (2)', en: 'Bass (2)' } },
			{ id: 'harmony', label: { es: 'Teclas & Electrónica (4)', en: 'Keys & Elec. (4)' } },
			{ id: 'vocals', label: { es: 'Voz & Saxo (3)', en: 'Vox & Sax (3)' } },
		],
		toggles: {
			monitors: { es: 'Monitores (6)', en: 'Monitors (6)' },
			power: { es: 'Corriente 230V (3)', en: '230V Power (3)' },
		},
		inspectorEmpty: {
			es: 'Selecciona una posición del escenario o un canal para ver su detalle técnico.',
			en: 'Select any stage position or channel row to inspect technical details.',
		},
		copyPatchBtn: { es: 'Copiar patch list', en: 'Copy patch list' },
		copiedPatchBtn: { es: '¡Patch list copiada!', en: 'Patch list copied!' },
		downloadPdfBtn: { es: 'Descargar Rider PDF original', en: 'Download original Rider PDF' },
		stations: [
			{
				id: 'keys',
				musician: 'Carlos Aparicio',
				label: { es: 'Teclados', en: 'Keyboards' },
				svgLabel: { es: 'TECLADOS', en: 'KEYBOARDS' },
				zone: { es: 'Izquierda fondo', en: 'Upstage Left' },
				channels: [10, 11],
				monitor: { es: '1× Cuña monitor', en: '1× Floor wedge' },
				power230v: true,
				gear: { es: 'Teclado estéreo + 2× D.I. + toma 230V', en: 'Stereo keys + 2× D.I. boxes + 230V power' },
				category: 'harmony',
			},
			{
				id: 'drums',
				musician: 'Sara González',
				label: { es: 'Batería', en: 'Drums' },
				svgLabel: { es: 'BATERÍA', en: 'DRUMS' },
				zone: { es: 'Centro fondo', en: 'Upstage Center' },
				channels: [1, 2, 3, 4, 5, 6, 7, 8],
				monitor: { es: '1× Drumfill / monitor batería', en: '1× Drumfill / monitor' },
				power230v: false,
				gear: {
					es: 'Kit completo: Bombo, Caja (arriba/abajo), Charles, Tom 1, Tom base, OH L/R',
					en: 'Full kit: Kick, Snare (top/bottom), Hi-Hat, Rack Tom, Floor Tom, OH L/R',
				},
				category: 'drums',
			},
			{
				id: 'electronics',
				musician: 'Coming soon',
				label: { es: 'Electrónica', en: 'Electronics' },
				svgLabel: { es: 'ELECTRÓNICA', en: 'ELECTRONICS' },
				zone: { es: 'Derecha fondo', en: 'Upstage Right' },
				channels: [13, 14],
				monitor: { es: '1× Cuña monitor', en: '1× Floor wedge' },
				power230v: true,
				gear: { es: 'Portátil + controlador pads (estéreo L/R) + toma 230V', en: 'Laptop + pad controller (stereo L/R) + 230V power' },
				category: 'harmony',
			},
			{
				id: 'bass',
				musician: 'Kimi Sierra',
				label: { es: 'Bajo + Coros', en: 'Bass + Backing Vox' },
				svgLabel: { es: 'BAJO + COROS', en: 'BASS + VOX' },
				zone: { es: 'Izquierda frente', en: 'Downstage Left' },
				channels: [9, 15],
				monitor: { es: '1× Cuña monitor', en: '1× Floor wedge' },
				power230v: true,
				gear: { es: 'Amplificador bajo + toma 230V + micro de coro en pie', en: 'Bass amp + 230V power + backing vocal mic on stand' },
				category: 'rhythm',
			},
			{
				id: 'vocals',
				musician: 'Elisa Polizzi',
				label: { es: 'Voz principal', en: 'Lead Vocals' },
				svgLabel: { es: 'VOZ PRINCIPAL', en: 'LEAD VOCALS' },
				zone: { es: 'Centro frente', en: 'Downstage Center' },
				channels: [17],
				monitor: { es: '1× Cuña monitor', en: '1× Floor wedge' },
				power230v: false,
				gear: { es: 'Micro voz principal en pie', en: 'Lead vocal mic on stand' },
				category: 'vocals',
			},
			{
				id: 'sax',
				musician: 'Paolo Rizzardini',
				label: { es: 'Saxo Tenor + Coros', en: 'Tenor Sax + Backing Vox' },
				svgLabel: { es: 'SAXO + COROS', en: 'SAX + VOX' },
				zone: { es: 'Derecha frente', en: 'Downstage Right' },
				channels: [12, 16],
				monitor: { es: '1× Cuña monitor', en: '1× Floor wedge' },
				power230v: false,
				gear: { es: 'Micro saxo tenor + micro de coro en pie', en: 'Tenor sax mic + backing vocal mic on stand' },
				category: 'vocals',
			},
		] as StageStation[],
		channels: [
			{ ch: 1, nameEs: 'BOMBO', nameEn: 'KICK', stationId: 'drums', category: 'drums', source: { es: 'Batería', en: 'Drums' } },
			{ ch: 2, nameEs: 'CAJA ARRIBA', nameEn: 'SNARE TOP', stationId: 'drums', category: 'drums', source: { es: 'Batería', en: 'Drums' } },
			{ ch: 3, nameEs: 'CAJA ABAJO', nameEn: 'SNARE BOTTOM', stationId: 'drums', category: 'drums', source: { es: 'Batería', en: 'Drums' } },
			{ ch: 4, nameEs: 'CHARLES', nameEn: 'HI-HAT', stationId: 'drums', category: 'drums', source: { es: 'Batería', en: 'Drums' } },
			{ ch: 5, nameEs: 'TOM 1', nameEn: 'RACK TOM', stationId: 'drums', category: 'drums', source: { es: 'Batería', en: 'Drums' } },
			{ ch: 6, nameEs: 'TOM BASE', nameEn: 'FLOOR TOM', stationId: 'drums', category: 'drums', source: { es: 'Batería', en: 'Drums' } },
			{ ch: 7, nameEs: 'OH L', nameEn: 'OVERHEAD L', stationId: 'drums', category: 'drums', source: { es: 'Batería', en: 'Drums' } },
			{ ch: 8, nameEs: 'OH R', nameEn: 'OVERHEAD R', stationId: 'drums', category: 'drums', source: { es: 'Batería', en: 'Drums' } },
			{ ch: 9, nameEs: 'BAJO', nameEn: 'BASS', stationId: 'bass', category: 'rhythm', source: { es: 'Amp / Línea', en: 'Amp / Line' } },
			{ ch: 10, nameEs: 'KEY L', nameEn: 'KEYS L', stationId: 'keys', category: 'harmony', source: { es: 'D.I. Izq.', en: 'D.I. Left' } },
			{ ch: 11, nameEs: 'KEY R', nameEn: 'KEYS R', stationId: 'keys', category: 'harmony', source: { es: 'D.I. Der.', en: 'D.I. Right' } },
			{ ch: 12, nameEs: 'SAXO TENOR', nameEn: 'TENOR SAX', stationId: 'sax', category: 'vocals', source: { es: 'Viento', en: 'Horn' } },
			{ ch: 13, nameEs: 'SECUENCIAS L', nameEn: 'SEQUENCES L', stationId: 'electronics', category: 'harmony', source: { es: 'Electrónica', en: 'Electronics' } },
			{ ch: 14, nameEs: 'SECUENCIAS R', nameEn: 'SEQUENCES R', stationId: 'electronics', category: 'harmony', source: { es: 'Electrónica', en: 'Electronics' } },
			{ ch: 15, nameEs: 'VOZ CORO BAJO', nameEn: 'BASS BACKING VOX', stationId: 'bass', category: 'rhythm', source: { es: 'Coros', en: 'Backing' } },
			{ ch: 16, nameEs: 'VOZ CORO SAXO', nameEn: 'SAX BACKING VOX', stationId: 'sax', category: 'vocals', source: { es: 'Coros', en: 'Backing' } },
			{ ch: 17, nameEs: 'VOZ PRINCIPAL', nameEn: 'LEAD VOCALS', stationId: 'vocals', category: 'vocals', source: { es: 'Voz lead', en: 'Lead Vox' } },
		] as RiderChannel[],
	},

	contact: {
		sectionNumber: '06',
		sectionTitle: { es: 'Contratación y prensa', en: 'Booking & press' },
		headline: {
			es: '¿Montamos fecha? Escríbenos directo.',
			en: 'Let’s book a night. Reach out directly.',
		},
		intro: {
			es: 'Disponibles para salas, ciclos de música en vivo, festivales y eventos culturales en Madrid, España y Europa.',
			en: 'Available for live clubs, music series, festivals, and cultural events across Madrid, Spain, and Europe.',
		},
		email: 'acidmusgo@gmail.com',
		phones: [
			{ name: 'Eli (Elisa Polizzi)', display: '+34 671 96 90 78', href: 'tel:+34671969078' },
			{ name: 'Paolo (Paolo Rizzardini)', display: '+34 660 43 89 05', href: 'tel:+34660438905' },
		],
		links: [
			{
				label: 'Instagram',
				detail: '@acid_musgo',
				url: 'https://www.instagram.com/acid_musgo/',
			},
			{
				label: 'YouTube',
				detail: '@AcidMusgo',
				url: 'https://www.youtube.com/@AcidMusgo?sub_confirmation=1',
			},
			{
				label: 'Eat the Rich (Live)',
				detail: 'YouTube · Café La Palma',
				url: 'https://youtu.be/bzn9Hw1HrP0',
			},
			{
				label: { es: 'Carpeta de prensa (HD)', en: 'Press Kit Folder (Hi-Res)' },
				detail: 'Google Drive',
				url: 'https://drive.google.com/drive/folders/1cZnc8yby1ETKeWAkeGA8bvRORhCyv_ZA?usp=sharing',
			},
		],
		downloadsTitle: { es: 'Recursos rápidos para promotores', en: 'Quick promoter downloads' },
	},
};
