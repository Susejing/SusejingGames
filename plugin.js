// SusejingGames — la biblia de juegos de Susejing dentro de Kino.
// Repositorio: https://github.com/Susejing/SusejingGames
// v1.0.0 «LA PRIMERA PARTIDA»: catálogo estático de «Mis Juegos By Susej»
// (TeraBox): carpetas por consola, juegos de PC con portada y ficha, y
// cada descarga abre TeraBox en el navegador. Sin red, sin candados:
// el catálogo viaja entero dentro del plugin y abre instantáneo.
// v1.0.1 «LA BARRA LIMPIA»: el AppBar propio se retira de todas las
// pantallas — Kino ya pone su barra nativa con el nombre del plugin y
// la nuestra quedaba repetida encima (la «doble barra» del teléfono).
// v1.1.0 «EL MULTIVERSO»: el catálogo de PC crece a 70 juegos con los
// 47 enlaces directos del canal de Telegram Susejing Multiverse; la
// vista de PC gana filtros por categoría (chips) para no pasarse del
// tope de nodos de una pantalla de Kino.

const TERABOX = 'https://1024terabox.com/s/19N2hFG0wVYUKYO2vQ0-PyQ';
const KOFI = 'https://ko-fi.com/susejlegend';
const VERSIÓN = '1.1.0 «El Multiverso»';

/* Portada vertical (2:3) de Steam por appid; los juegos sin appid
 * usan el respaldo del Image (nada se rompe si Steam no responde). */
const portadaSteam = function (appid) {
  return 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/' + appid + '/library_600x900.jpg';
};

/* Las carpetas de la raíz de «Mis Juegos By Susej» (la biblia por
 * consola). En v1.1 todas abren la raíz de TeraBox; los enlaces
 * directos por carpeta llegan cuando Susejing comparta cada sublink. */
const SISTEMAS = [
  { key: 'batoceraPs4', titulo: 'Batocera PS4', icon: 'tv', desc: 'Batocera, el sistema retro todo-en-uno, preparado para PS4.' },
  { key: 'batoceraPc', titulo: 'Batocera PC · Steam Deck', icon: 'tv', desc: 'Batocera listo para PC y Steam Deck.' },
  { key: 'winlator', titulo: 'Juegos Winlator', icon: 'sports', desc: 'Juegos para Winlator: Windows corriendo dentro de tu Android.' },
  { key: 'psvita', titulo: 'PSVita', icon: 'sports', desc: 'La portátil de Sony: juegos de PS Vita.' },
  { key: 'popcap', titulo: 'PopCap Games', icon: 'star', desc: 'Los clásicos adictivos de PopCap: torres, joyas y bolas.' },
  { key: 'apk', titulo: 'Juegos APK', icon: 'download', desc: 'Juegos Android en APK directo para instalar.' },
  { key: 'n64', titulo: 'Juegos N64', icon: 'sports', desc: 'La Nintendo 64: saltos, kart y ocarinas.' },
  { key: 'virtualboy', titulo: 'Virtual Boy', icon: 'sports', desc: 'La rara portátil 3D de Nintendo: colección completa.' },
  { key: 'snes', titulo: 'Juegos SNES', icon: 'sports', desc: 'La Super Nintendo: la era dorada de los 16 bits.' },
  { key: 'dreamcast', titulo: 'Dreamcast', icon: 'sports', desc: 'La 128 bits de Sega: puro arcade en casa.' },
  { key: 'mame', titulo: 'MAME 0.262', icon: 'bolt', desc: 'El multiarcade: miles de recreativas en un solo pack.' },
  { key: 'grafica', titulo: 'Mejor Gráfica y FPS', icon: 'magic', desc: 'Los juegos con el mejor apartado visual y fluidez.' },
  { key: 'nes', titulo: 'Juegos NES en Español', icon: 'sports', desc: 'La NES de 8 bits, con títulos en español.' },
  { key: 'retro', titulo: 'Juegos Retro', icon: 'bookmark', desc: 'Surtido retro de varias consolas clásicas.' },
  { key: 'ds', titulo: 'Juegos DS', icon: 'sports', desc: 'La doble pantalla de Nintendo: catálogo de DS.' },
  { key: 'multi', titulo: 'Multi Consolas Coins', icon: 'list', desc: 'Paquetes multi consola: varias máquinas en un solo bulto.' },
  { key: 'ps4', titulo: 'Juegos PS4', icon: 'sports', desc: 'PlayStation 4: el catálogo de la generación pasada de Sony.' },
  { key: 'xbox360', titulo: 'Juegos Xbox 360', icon: 'sports', desc: 'La Xbox 360 y sus clásicos.' },
  { key: 'hAndroid', titulo: 'Juegos H Android', icon: 'lock', desc: 'Colección +18 para Android.' },
  { key: 'ps3', titulo: 'Juegos PS3', icon: 'sports', desc: 'PlayStation 3: el catálogo de la séptima generación.' },
  { key: 'n3ds', titulo: 'Juegos 3DS', icon: 'sports', desc: 'La portátil 3D de Nintendo: catálogo de 3DS.' },
  { key: 'emuAndroid', titulo: 'Emuladores Android', icon: 'settings', desc: 'Emuladores para convertir tu Android en cualquier consola.' },
  { key: 'emuPc', titulo: 'Emuladores PC', icon: 'settings', desc: 'Emuladores de PC para jugar todo lo retro en tu compu.' },
  { key: 'xboxClasico', titulo: 'Juegos Xbox Clásico', icon: 'sports', desc: 'La Xbox original y su catálogo.' },
  { key: 'pspVita', titulo: 'Juegos PSP · Vita', icon: 'sports', desc: 'Las portátiles de Sony: PSP y Vita juntas.' },
  { key: 'psp', titulo: 'Juegos PSP', icon: 'sports', desc: 'La PSP: juegos de la portátil clásica de Sony.' },
  { key: 'ps2', titulo: 'Juegos PS2', icon: 'sports', desc: 'La bestia de la sexta generación: el catálogo de PS2.' },
  { key: 'switch', titulo: 'Juegos Switch', icon: 'sports', desc: 'La Nintendo Switch: el catálogo híbrido.' },
  { key: 'ps1', titulo: 'Juegos PS1', icon: 'sports', desc: 'La 32 bits de Sony: el catálogo clásico de PlayStation.' },
  { key: 'ps1Auto', titulo: '60 Juegos PS1 Autoejecutables', icon: 'play', desc: 'Sesenta juegos de PS1 que se ejecutan solos, sin instalar nada.' },
  { key: 'wii', titulo: 'Juegos Wii', icon: 'sports', desc: 'La Wii y sus wiimotos: el catálogo de Nintendo.' },
  { key: 'sueltos', titulo: 'Extras y Sueltos', icon: 'more_vert', desc: 'Archivos de la raíz: Nintendo NES 3D, Naomi y el «Leeme» de apoyo.' }
];

/* El catálogo de PC: la carpeta «Juegos Pc By SusejLegend» de TeraBox
 * (carpeta: el nombre exacto adentro; sin link hasta que llegue su
 * sublink) + los juegos con enlace directo del canal Susejing
 * Multiverse (link). cat: la categoría de los filtros de la vista PC. */
const JUEGOS_PC = [
  /* — de la carpeta TeraBox (y 6 que ya tienen su enlace del canal) — */
  { id: 'tombraider', titulo: 'Tomb Raider: Legend', carpeta: 'Tomb Raider Legend', appid: 7000, cat: 'accion', genero: 'Acción y aventura', anio: 2006, desc: 'Lara Croft en su regreso de 2006: acrobacias, pistolas dobles y tumbas por medio mundo, de Bolivia a Nepal.' },
  { id: 'sonicunleashed', titulo: 'Sonic Unleashed', carpeta: 'Sonic Unleashed', appid: null, cat: 'clasico', genero: 'Plataformas', anio: 2008, desc: 'Sonic a toda velocidad de día y puños de Werehog de noche: la entrega clásica de la era de consolas.' },
  { id: 'gtasaga', titulo: 'Grand Theft Auto: La Saga', carpeta: 'Grand Theft Auto Saga', appid: 1547000, cat: 'accion', genero: 'Mundo abierto', anio: 2021, link: 'https://www.1024tera.com/spanish/sharing/link?surl=XqvJx0UapFKb4fPPwIEJnQ', desc: 'La trilogía que definió el crimen, actualizada: GTA III, Vice City y San Andreas con nueva iluminación y controles estilo GTA V.' },
  { id: 'acvalhalla', titulo: "Assassin's Creed Valhalla", carpeta: 'Assassins Creed Valhalla Complete Edition 1.7.0', appid: 2208920, cat: 'accion', genero: 'Mundo abierto', anio: 2020, desc: 'Eivor, vikingo en la Inglaterra anglosajona: asentamientos, incursiones y la Hermandad Oculta. Edición completa 1.7.0.' },
  { id: 'dworigins', titulo: 'Dynasty Warriors: Origins', carpeta: 'Dynasty Warriors Origins', appid: 2384580, cat: 'accion', genero: 'Acción musou', anio: 2025, desc: 'Un soldado sin nombre en plena caída de los Han: pelea contra miles con un sistema de combate renovado.' },
  { id: 'judgment', titulo: 'Judgment', carpeta: 'Judgment', appid: 2058180, cat: 'accion', genero: 'Acción y detectives', anio: 2022, desc: 'El thriller judicial de los creadores de Yakuza: el abogado Takayuki Yagami investiga asesinatos en serie en Kamurocho.' },
  { id: 'soniccollection', titulo: 'Sonic Collection', carpeta: 'Sonic collection', appid: 1794960, cat: 'clasico', genero: 'Plataformas', anio: 2022, desc: 'Colección de Sonic: los clásicos del erizo reunidos en un solo bulto.' },
  { id: 'deathnote', titulo: 'DEATH NOTE Killer Within', carpeta: 'DEATH NOTE Killer Within', appid: 2213190, cat: 'combate', genero: 'Deducción social', anio: 2024, desc: 'Kira contra los investigadores en partidas de deducción por equipos, al estilo de Dead by Daylight.' },
  { id: 'rdr', titulo: 'Red Dead Redemption', carpeta: 'Red Dead Redemption', appid: 2668510, cat: 'accion', genero: 'Mundo abierto', anio: 2010, link: 'https://terabox.com/s/1AlOX7H4vR4kBr_qGpLk9bQ', desc: 'John Marston contra el declive del salvaje Oeste: cazar animales, jugar al póker, robar bancos y duelos al amanecer.' },
  { id: 'greyhill', titulo: 'Greyhill Incident', carpeta: 'Greyhill Incident v1.0.6', appid: 1905020, cat: 'terror', genero: 'Terror', anio: 2023, link: 'https://terabox.com/s/1lmj8uwirtu3OwhTAZfUn0g', desc: 'Greyhill, principios de los 90: Ryan Baker con un bate de béisbol y pocas balas contra una invasión de ovnis y grises.' },
  { id: 'metaphor', titulo: 'Metaphor: ReFantazio', carpeta: 'Metaphor ReFantazio', appid: 2679460, cat: 'rpg', genero: 'RPG japonés', anio: 2024, desc: 'La fábula política de los creadores de Persona: un reino donde el miedo se convierte en monstruo.' },
  { id: 'horizonfw', titulo: 'Horizon Forbidden West', carpeta: 'Horizon Forbidden West Complete Edition', appid: 2420110, cat: 'accion', genero: 'Mundo abierto', anio: 2024, desc: 'Aloy persigue una plaga roja al oeste post-apocalíptico: máquinas colosales y tribus nuevas. Edición completa para PC.' },
  { id: 'gowragnarok', titulo: 'God of War Ragnarök', carpeta: 'God of War Ragnarok', appid: 2322010, cat: 'accion', genero: 'Acción y aventura', anio: 2024, link: 'https://terabox.com/s/1DRkkM-U5PQTPlHzSI59APA', desc: 'Kratos y Atreus recorren los Nueve Reinos mientras las fuerzas de Asgard preparan la batalla profetizada del fin del mundo.' },
  { id: 'silenthill2', titulo: 'Silent Hill 2', carpeta: 'Silent Hill 2 2024 Remake', appid: 2124490, cat: 'terror', genero: 'Terror psicológico', anio: 2024, link: 'https://terabox.com/s/1RXBFYY4jXSwWBVTZzZohIA', desc: 'La búsqueda incansable de James Sunderland en una ciudad sumida en la niebla: el clásico rehecho desde cero con tecnología de vanguardia.' },
  { id: 'untildawn', titulo: 'Until Dawn', carpeta: 'Until Dawn', appid: 2172010, cat: 'terror', genero: 'Terror interactivo', anio: 2024, desc: 'Ocho amigos, una montaña y un acosador con sierra: cada decisión decide quién vive. El remaster para PC.' },
  { id: 'sparkingzero', titulo: 'Dragon Ball: Sparking! ZERO', carpeta: 'Dragon Ball Sparking ZERO Ultimate Edition', appid: 1790600, cat: 'combate', genero: 'Combate', anio: 2024, link: 'https://terabox.com/s/1rkafqEzwlqKC2bKS_sNK2Q', desc: 'El estilo Budokai Tenkaichi a otro nivel: más de 180 combatientes de DBZ, Super, GT y las películas, con poderes que hacen temblar la tierra.' },
  { id: 'tekken8', titulo: 'TEKKEN 8', carpeta: 'TEKKEN 8', appid: 1778820, cat: 'combate', genero: 'Combate', anio: 2024, desc: 'La saga del Puño de Hierro: Jin contra Kazuya, con el nuevo sistema Heat y escenarios destructibles.' },
  { id: 'terror4k', titulo: 'Juegos Terror Portable 4K', carpeta: 'Juegos Terror Portable 4k', appid: null, cat: 'terror', genero: 'Colección de terror', anio: 2024, desc: 'Colección de terror seleccionada para correr en 4K en equipos portátiles.' },
  { id: 'sietedias', titulo: '7 Days to Die', carpeta: '7 Days to Die v1.0.b333', appid: 251570, cat: 'terror', genero: 'Supervivencia', anio: 2024, desc: 'Zombis, mundo abierto y construcción: cada siete días llega una horda a derribar tu base. Versión 1.0 b333.' },
  { id: 'bg3', titulo: "Baldur's Gate 3", carpeta: 'Baldurs.Gate.3.Deluxe.Edition.v4.1.1.4763283', appid: 1086940, cat: 'rpg', genero: 'RPG', anio: 2023, desc: 'El RPG de Larian en los Reinos Olvidados: dados, romance y un vampiro en el campamento. Edición Deluxe v4.1.1.' },
  { id: 'beyond', titulo: 'Beyond: Two Souls', carpeta: 'Beyond.Two.Souls', appid: 960990, cat: 'clasico', genero: 'Cine interactivo', anio: 2013, desc: 'La vida de Jodie Holmes y su espíritu Aiden, contada fuera de orden: el drama interactivo de Quantic Dream.' },
  { id: 'bodycam', titulo: 'Bodycam', carpeta: 'Bodycam', appid: 2406770, cat: 'shooter', genero: 'Shooter', anio: 2024, desc: 'Shooter ultra realista con imagen de cámara corporal: partidas crudas, lentas y sin piedad.' },
  { id: 'eldenring', titulo: 'Elden Ring', carpeta: 'Elden Ring Deluxe Edition v1.12.0', appid: 1245620, cat: 'rpg', genero: 'RPG de acción', anio: 2022, desc: 'El mundo abierto de FromSoftware y George R. R. Martin: el Interearth busca un Señor Elden y tú, Sinluz, tienes caballo. Edición Deluxe v1.12.' },
  { id: 'tsushima', titulo: 'Ghost of Tsushima', carpeta: 'Ghost.of.Tsushima.Directors.Cut', appid: 2215430, cat: 'accion', genero: 'Mundo abierto', anio: 2024, desc: 'Jin Sakai contra la invasión mongola de 1274: kenjutsu, sigilo y viento. Director\u2019s Cut para PC.' },
  { id: 'nightofdead', titulo: 'Night of the Dead', carpeta: 'Night of the Dead', appid: 1377380, cat: 'terror', genero: 'Supervivencia', anio: 2022, desc: 'Construye de día, sobrevive de noche: la horda no negocia con tus muros.' },
  { id: 'dyinglight2', titulo: 'Dying Light 2: Stay Human', carpeta: 'Dying.Light.2.Stay.Human.Ultimate.Edition.v1.15.1.elamigos', appid: 534380, cat: 'accion', genero: 'Mundo abierto zombi', anio: 2022, desc: 'Parkour y zombis en Villedor, donde tus decisiones remodelan la ciudad. Ultimate Edition v1.15.1.' },
  { id: 'pes', titulo: 'PES', carpeta: 'PES', appid: 1665460, cat: 'combate', genero: 'Fútbol', anio: 2021, desc: 'La colección de fútbol de Susejing: del PES clásico a eFootball.' },
  { id: 'hellblade2', titulo: "Senua's Saga: Hellblade II", carpeta: "Senua's Saga Hellblade II", appid: 2461850, cat: 'accion', genero: 'Acción y aventura', anio: 2024, desc: 'La peregrinación de Senua contra la esclavitud en Islandia: sonido binaural y una psicosis contada con respeto.' },
  { id: 'fifa', titulo: 'FIFA', carpeta: 'Fifa', appid: 3405690, cat: 'combate', genero: 'Fútbol', anio: 2026, desc: 'La colección FIFA de Susejing, del clásico de siempre al actual EA Sports FC.' },
  /* — nuevos, con su enlace directo del canal Susejing Multiverse — */
  { id: 'gtav', titulo: 'Grand Theft Auto V', appid: 3240220, cat: 'accion', genero: 'Mundo abierto', anio: 2013, link: 'https://teraboxapp.com/s/1puEGMXCT6GXwk-cnMy96fg', desc: 'Franklin, Michael y Trevor en Los Santos: el sandbox de Rockstar con los movimientos de Red Dead y el bullet time de Max Payne 3.' },
  { id: 'l4d1', titulo: 'Left 4 Dead', appid: 500, cat: 'shooter', genero: 'Cooperativo', anio: 2008, link: 'https://teraboxapp.com/s/1kM4bDMv0wLUauZWcuBK9cw', desc: 'Cuatro supervivientes, cuatro «películas» del apocalipsis zombi: el cooperativo que lo empezó todo.' },
  { id: 'l4d2', titulo: 'Left 4 Dead 2', appid: 550, cat: 'shooter', genero: 'Cooperativo', anio: 2009, link: 'https://teraboxapp.com/s/1qonSD95ZWjg4UPPTQm41jg', desc: 'De Savannah a Nueva Orleans: el cooperativo del año con sierras de cadena, hachas y la mortífera sartén.' },
  { id: 'mgrr', titulo: 'Metal Gear Rising: Revengeance', appid: 235460, cat: 'accion', genero: 'Acción', anio: 2014, link: 'https://teraboxapp.com/s/12yB_RIPS5vDRiUMlk3_xAw', desc: 'Raiden, ninja mitad humano y mitad cyborg, corta todo a su paso con su katana de alta frecuencia. Versión PC con los tres DLC.' },
  { id: 'payday2', titulo: 'PAYDAY 2', appid: 218620, cat: 'shooter', genero: 'FPS cooperativo', anio: 2013, link: 'https://teraboxapp.com/s/1Nqh4SwhMobv7h9RFOC0HqQ', desc: 'Criminales profesionales, robos de alta intensidad y el «gran golpe»: coopera o cae. ¡Ha llegado el día de paga!' },
  { id: 'payday1', titulo: 'PAYDAY: The Heist', appid: 24240, cat: 'shooter', genero: 'FPS cooperativo', anio: 2011, link: 'https://teraboxapp.com/s/1kUsF9BtVSWyylS7kk-XFYg', desc: 'Atracos rápidos, robos planificados y misiones mafiosas mientras la policía aprieta: el heredero del heist original.' },
  { id: 'deadtland', titulo: 'Dead Island GOTY', appid: 9130, cat: 'terror', genero: 'Terror cooperativo', anio: 2011, link: 'https://www.1024tera.com/spanish/sharing/link?surl=iso0o12KqMtw3CFNypwrQw', desc: 'Game of the Year: el survival horror cooperativo original con el modo Bloodbath Arena, la misión Ryder White y «El Destripador».' },
  { id: 'prototype', titulo: 'Prototype', appid: 10150, cat: 'accion', genero: 'Acción', anio: 2009, link: 'https://teraboxapp.com/s/13NJ5jBuemYeB3xZpQmUsfA', desc: 'Eres el Prototipo: Alex Mercer, sin recuerdos y con poderes de transformación. Garras, hojas, látigos… y consume a cualquiera para tomar su apariencia.' },
  { id: 'prototype2', titulo: 'Prototype 2', appid: 115320, cat: 'accion', genero: 'Acción', anio: 2012, link: 'https://teraboxapp.com/s/1LoacJJ2hkU7dWf6_VSeT5Q', desc: 'James Heller, el nuevo Prototipo: cambia de forma, inyecta el virus Blacklight y convierte enemigos en biobombas.' },
  { id: 'tlou1', titulo: 'The Last of Us Part I', appid: 1888930, cat: 'accion', genero: 'Acción y aventura', anio: 2023, link: 'https://teraboxapp.com/s/1bI6sI2xm-gXPSmQTX7EszA', desc: 'Joel recibe el encargo de sacar en secreto a Ellie, de 14 años, de una zona de cuarentena. El galardonado juego de PlayStation llega a PC.' },
  { id: 'watchdogs', titulo: 'Watch Dogs', appid: null, cat: 'accion', genero: 'Mundo abierto', anio: 2014, link: 'https://teraboxapp.com/s/1ec-oT68XktKz_RSR5wUJQQ', desc: 'Chicago, un futuro no muy lejano: hacker de mundo abierto en tercera persona, con toda la ciudad conectada al ctOS.' },
  { id: 'watchdogs2', titulo: 'Watch Dogs 2', appid: null, cat: 'accion', genero: 'Mundo abierto', anio: 2016, link: 'https://teraboxapp.com/s/1voNFlRIIPaX9LD5sV9bF-A', desc: 'Marcus Holloway se une a los hacktivistas en San Francisco para desenmascarar el ctOS. Sigilo y disparos en mundo abierto.' },
  { id: 're4', titulo: 'Resident Evil 4', appid: 2050650, cat: 'terror', genero: 'Survival horror', anio: 2023, link: 'https://teraboxapp.com/s/10VhhY4rfgFF2ZPoPKt7T_w', desc: 'Seis años tras Raccoon City: Leon S. Kennedy rescata a la hija del presidente. El survival horror de Capcom rehecho, en español.' },
  { id: 're0', titulo: 'Resident Evil 0', appid: 339340, cat: 'terror', genero: 'Survival horror', anio: 2016, link: 'https://teraboxapp.com/s/1CU13vaDlNjKfjsy6lLweXg', desc: 'La primera pesadilla, restaurada en HD: el precursor del Resident Evil original con control modernizado y sonido mejorado.' },
  { id: 're1', titulo: 'Resident Evil (HD)', appid: 304240, cat: 'terror', genero: 'Survival horror', anio: 2015, link: 'https://teraboxapp.com/s/1Q4_DtYoY_M6o2r4WHudNAA', desc: '1998: un escuadrón especial investiga extrañas muertes y termina en una mansión donde el olor de la muerte persiste. El clásico en HD.' },
  { id: 're2', titulo: 'Resident Evil 2', appid: 883710, cat: 'terror', genero: 'Survival horror', anio: 2019, link: 'https://teraboxapp.com/s/1ag3P_UT6BbV3L1Icz1YzQA', desc: 'Reconstruido con el RE Engine: Leon Kennedy y Claire Redfield en el brote de Raccoon City, cada uno con su campaña jugable.' },
  { id: 're3', titulo: 'Resident Evil 3', appid: 952060, cat: 'terror', genero: 'Survival horror', anio: 2020, link: 'https://teraboxapp.com/s/14joqq-VyKad166S7ZYSu9g', desc: 'Jill Valentine contra la verdad de Umbrella en una Raccoon City donde la policía está comprada y los informes, desestimados.' },
  { id: 're5', titulo: 'Resident Evil 5', appid: 21690, cat: 'terror', genero: 'Acción y terror', anio: 2009, link: 'https://teraboxapp.com/s/1WaKlLPFy4LVz334WfS17MQ', desc: 'Chris Redfield y Sheva Alomar en África contra un agente biológico que convierte a los habitantes en monstruos agresivos.' },
  { id: 're6', titulo: 'Resident Evil 6', appid: 221040, cat: 'terror', genero: 'Acción y terror', anio: 2013, link: 'https://teraboxapp.com/s/1aGS8uZlZGopgmFSKaDJbFg', desc: 'Cuatro hilos argumentales entrelazados: Leon, Chris, Ada y Jake contra el virus C, en solitario o cooperativo.' },
  { id: 're8', titulo: 'Resident Evil Village', appid: 1196590, cat: 'terror', genero: 'Survival horror', anio: 2021, link: 'https://teraboxapp.com/s/1OdyyE_LslNMv8VeKHBAk1w', desc: 'Ethan y Mia Winters creían haber dejado las pesadillas atrás: el octavo Resident Evil arranca cuando la nueva vida se derrumba.' },
  { id: 'sleepingdogs', titulo: 'Sleeping Dogs: Definitive Edition', appid: 202170, cat: 'accion', genero: 'Mundo abierto', anio: 2014, link: 'https://teraboxapp.com/s/1Skh77aXTokG2LDOU0fJcOg', desc: 'El policía Wei Shen en el Hong Kong de las triadas: artes marciales brutales y carreras ilegales. Con los 24 DLC.' },
  { id: 'uncharted', titulo: 'UNCHARTED: Legado de Ladrones', appid: 1659420, cat: 'accion', genero: 'Aventura', anio: 2022, link: 'https://teraboxapp.com/s/1UaPU-Sr3J3B2ar2TQZIWqw', desc: 'A Thief\u2019s End y The Lost Legacy renovados: Nathan Drake y Chloe Frazer en la narración más cinematográfica de Naughty Dog.' },
  { id: 'condemned', titulo: 'Condemned: Criminal Origins', appid: 4720, cat: 'terror', genero: 'Terror psicológico', anio: 2006, link: 'https://teraboxapp.com/s/1dtB0rocUdgxzVtEq1kzH4w', desc: 'El agente Ethan Thomas, de la Unidad de Crímenes en Serie, persigue lo peor de la sociedad con un índice de soluciones demasiado alto.' },
  { id: 'spiderman', titulo: "Marvel's Spider-Man Remastered", appid: 1817070, cat: 'accion', genero: 'Mundo abierto', anio: 2022, link: 'https://teraboxapp.com/s/1jnNBhVVoLMZiLb-94XroCA', desc: 'Peter Parker reparte puños en la Nueva York de Marvel mientras ordena su caótica vida personal y profesional. Optimizado para PC.' },
  { id: 'spidermanmm', titulo: "Marvel's Spider-Man: Miles Morales", appid: 1817190, cat: 'accion', genero: 'Mundo abierto', anio: 2022, link: 'https://teraboxapp.com/s/1IyPHHlv1W_0Ey7DqortoBA', desc: 'Miles Morales toma el manto de Spider-Man: veneno bioeléctrico, camuflaje y acrobacias para salvar su nuevo hogar.' },
  { id: 'sonsforest', titulo: 'Sons of the Forest', appid: 1326470, cat: 'terror', genero: 'Supervivencia y terror', anio: 2023, link: 'https://teraboxapp.com/s/1vXxtexW4FoUmOVjYNXlf1w', desc: 'Una isla infestada de caníbales y un multimillonario que encontrar: crea, construye y sobrevive, solo o con amigos.' },
  { id: 'pzomboid', titulo: 'Project Zomboid', appid: 108600, cat: 'terror', genero: 'Supervivencia', anio: 2013, link: 'https://teraboxapp.com/s/1Tqru_9MwmvEM0dreOCdE3w', desc: '¿Cómo vas a morir? El sandbox zombi hardcore: saquea, construye defensas y retrasa lo inevitable en Muldraugh y West Point.' },
  { id: 'persona4g', titulo: 'Persona 4 Golden', appid: 1113000, cat: 'rpg', genero: 'RPG japonés', anio: 2020, link: 'https://teraboxapp.com/s/1KJ1A48BTbbbKRA8kFVTmNA', desc: 'Una narrativa de madurez con asesinatos en serie y amistades auténticas: 93 en Metacritic y una de las mejores historias de rol.' },
  { id: 'persona5s', titulo: 'Persona 5 Strikers', appid: 1382330, cat: 'rpg', genero: 'RPG de acción', anio: 2021, link: 'https://teraboxapp.com/s/1YlDoNZDQ_EH5BY2dyJJdyw', desc: 'Únete a los Ladrones Fantasma en una road trip por Japón contra la corrupción: combate de acción explosiva y corazones por redimir.' },
  { id: 'dantes', titulo: "Dante's Inferno", appid: null, cat: 'accion', genero: 'Acción', anio: 2010, link: 'https://teraboxapp.com/s/1JQAyT4sm_0ZHzk_oeYoO4g', desc: 'Dante desciende a los nueve anillos del infierno para liberar a su amada Beatrice de las garras del mismísimo diablo.' },
  { id: 'halflife1', titulo: 'Half-Life', appid: 70, cat: 'shooter', genero: 'Shooter', anio: 1998, link: 'https://teraboxapp.com/s/1bp1iOJHwZ_WLi2-HXMEDGQ', desc: 'El primer lanzamiento de Valve, Juego del Año en más de 50 revistas: piensa para sobrevivir en un entorno aterradoramente realista.' },
  { id: 'halflife2', titulo: 'Half-Life 2', appid: 220, cat: 'shooter', genero: 'Shooter', anio: 2004, link: 'https://teraboxapp.com/s/1dZaog8hnGysRLF0cpbt7sQ', desc: 'El «mejor juego de PC de la historia» según PC Gamer: la presencia del jugador afecta a todo, del entorno físico a los enemigos.' },
  { id: 'asterigos', titulo: 'Asterigos: Curse of the Stars', appid: 1731070, cat: 'rpg', genero: 'RPG de acción', anio: 2022, link: 'https://teraboxapp.com/s/1n6SsP0F1M8Zhuhao8dLt2A', desc: 'Aventura inspirada en la Grecia clásica: Hilda, guerrera valerosa, descubre la maldición de la ciudad de Aphes. Tus decisiones importan.' },
  { id: 'farcry3', titulo: 'Far Cry 3', appid: 220240, cat: 'accion', genero: 'FPS de mundo abierto', anio: 2012, link: 'https://teraboxapp.com/s/1pN7-MX5ja6YuP3i_T_Jnag', desc: 'Una isla de señores de la guerra y esclavitud: la única forma de salir de esta oscuridad es abrazarla.' },
  { id: 'farcry4', titulo: 'Far Cry 4', appid: 298110, cat: 'accion', genero: 'FPS de mundo abierto', anio: 2014, link: 'https://teraboxapp.com/s/14p4rDZI6YNVHfwfzfW-JXQ', desc: 'Kyrat, escondido en el Himalaya: Ajay Ghale llega a cumplir el último deseo de su madre y se envuelve en la guerra civil contra Pagan Min.' },
  { id: 'farcry5', titulo: 'Far Cry 5', appid: 552520, cat: 'accion', genero: 'FPS de mundo abierto', anio: 2018, link: 'https://teraboxapp.com/s/1JFiAJI5S0hsg1lGSFIUY5w', desc: 'El condado de Hope, Montana, bajo la secta apocalíptica de Eden\u2019s Gate: Joseph Seed y sus heraldos contra la resistencia.' },
  { id: 'manhunt', titulo: 'Manhunt', appid: 12130, cat: 'terror', genero: 'Sigilo', anio: 2003, link: 'https://teraboxapp.com/s/1dZwxV7srBqTSfKBzwg1zig', desc: 'James Earl Cash despierta en Carcer City: correr, esconderse y luchar para sobrevivir al terrible deporte de sangre.' },
  { id: 'manhunt2', titulo: 'Manhunt 2', appid: null, cat: 'terror', genero: 'Sigilo y terror', anio: 2009, link: 'https://teraboxapp.com/s/1eRuCxadnTHldtFL_FpND0g', desc: 'Daniel Lamb, enfermo con amnesia, descubre su identidad con el psicótico Leo Kasper al lado: el sigilo de Rockstar.' },
  { id: 'starfield', titulo: 'Starfield', appid: 1716740, cat: 'rpg', genero: 'RPG de ciencia ficción', anio: 2023, link: 'https://teraboxapp.com/s/1SVlxrdjeIZIuecKbf4glRQ', desc: 'La nueva gran saga de Bethesda: explora planetas y sistemas solares en un RPG de ciencia ficción, en español.' },
  { id: 'daymare', titulo: 'Daymare: 1998', appid: 842100, cat: 'terror', genero: 'Survival horror', anio: 2019, link: 'https://teraboxapp.com/s/1nrgmcB0lu5oKT7GDUJ_GgQ', desc: 'Keen Sight, 1994: un arma química sale mal y tres personajes jugables investigan el brote. Culto a los survival de los 90.' },
  { id: 'gow2018', titulo: 'God of War', appid: 1593500, cat: 'accion', genero: 'Acción y aventura', anio: 2022, link: 'https://terabox.com/s/1jTn4sNDKV4Vy8VPmxPiMVg', desc: 'Kratos deja Grecia por la mitología nórdica: una historia de padre e hijo con Atreus que le devuelve humanidad al espartano.' }
];

/* Las categorías de la vista de PC (los chips del filtro). */
const CATS = [
  { value: 'todas', label: 'Todas', labelEn: 'All' },
  { value: 'accion', label: 'Acción y mundo abierto', labelEn: 'Action & open world' },
  { value: 'terror', label: 'Terror y supervivencia', labelEn: 'Horror & survival' },
  { value: 'rpg', label: 'RPG', labelEn: 'RPG' },
  { value: 'shooter', label: 'Shooter y coop', labelEn: 'Shooter & co-op' },
  { value: 'combate', label: 'Combate y deportes', labelEn: 'Fighting & sports' },
  { value: 'clasico', label: 'Clásicos y otros', labelEn: 'Classics & more' }
];

const juegoPorId = function (id) {
  const k = String(id || '');
  for (let i = 0; i < JUEGOS_PC.length; i++) { if (JUEGOS_PC[i].id === k) return JUEGOS_PC[i]; }
  return null;
};

/* El enlace de descarga de un juego: el directo del canal si lo hay,
 * si no, la raíz de TeraBox. */
const enlaceJuego = function (j) {
  return typeof j.link === 'string' && j.link ? j.link : TERABOX;
};

/* El respaldo de una portada: lo que se dibuja si Steam no responde. */
const respaldoJuego = function (j) {
  return {
    type: 'Column', gap: 4, padding: 12, mainAxisAlignment: 'center', crossAxisAlignment: 'center',
    children: [
      { type: 'Icon', name: 'sports' },
      { type: 'Text', text: j.titulo, textEn: j.titulo, style: 'label', bold: true, maxLines: 4 }
    ]
  };
};

/* Una ficha del mosaico de PC: portada + título; el toque abre la ficha. */
const fichaJuego = function (j) {
  const img = { type: 'Image', key: 'img_' + j.id, aspect: '2:3', fit: 'cover', fallback: respaldoJuego(j) };
  if (j.appid) img.url = portadaSteam(j.appid);
  return {
    type: 'Card', key: 'juego_' + j.id, flush: true, onTap: { event: 'abrirJuego', arg: j.id },
    children: [
      {
        type: 'Column',
        children: [
          img,
          { type: 'Text', text: j.titulo, textEn: j.titulo, style: 'label', bold: true, maxLines: 2, padding: { x: 8, y: 8 } }
        ]
      }
    ]
  };
};

/* Una tarjeta de sistema: icono + título + descripción; el toque abre TeraBox. */
const fichaSistema = function (s) {
  return {
    type: 'Card', key: 'sis_' + s.key, onTap: { go: { url: { href: TERABOX, title: s.titulo + ' — Mis Juegos By Susej' } } },
    children: [
      {
        type: 'Column', gap: 8, padding: 12, crossAxisAlignment: 'stretch',
        children: [
          { type: 'Icon', name: s.icon },
          { type: 'Text', text: s.titulo, textEn: s.titulo, style: 'label', bold: true, maxLines: 2 },
          { type: 'Text', text: s.desc, textEn: s.desc, style: 'caption', maxLines: 3 }
        ]
      }
    ]
  };
};

/* La pantalla de Inicio: vitrina, consolas y la puerta al catálogo PC. */
const arbolInicio = function () {
  const cuerpo = [];
  const conLink = JUEGOS_PC.filter(function (j) { return typeof j.link === 'string' && j.link; }).length;
  cuerpo.push({
    type: 'heroCard', key: 'hero',
    title: 'SusejingGames',
    text: 'La biblia de juegos de Susejing: decenas de sistemas y ' + JUEGOS_PC.length + ' juegos de PC con portada, ficha y descarga desde TeraBox.',
    image: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1245620/capsule_616x353.jpg',
    height: { compact: 240, medium: 300, expanded: 340 },
    buttons: [
      { type: 'ElevatedButton', icon: 'link', labelText: 'Abrir TeraBox', labelTextEn: 'Open TeraBox', onPressed: { go: { url: { href: TERABOX, title: 'Mis Juegos By Susej — TeraBox' } } } },
      { type: 'TextButton', labelText: 'Donar', labelTextEn: 'Donate', onPressed: { go: { url: { href: KOFI, title: 'Apoyar a Susejing en Ko-fi' } } } }
    ]
  });
  cuerpo.push({ type: 'Text', text: 'Consolas y sistemas', textEn: 'Consoles and systems', style: 'h2', bold: true });
  cuerpo.push({ type: 'Text', text: 'Toca un sistema para abrir «Mis Juegos By Susej» en TeraBox. Los enlaces directos a cada carpeta llegan en la próxima versión.', textEn: 'Tap a system to open "Mis Juegos By Susej" on TeraBox. Direct links per folder arrive in the next version.', style: 'caption' });
  cuerpo.push({ type: 'GridView', key: 'sistemas', columns: { compact: 2, medium: 3, expanded: 6 }, gap: 8, children: SISTEMAS.map(fichaSistema) });
  cuerpo.push({ type: 'Text', text: 'Juegos de PC', textEn: 'PC games', style: 'h2', bold: true });
  cuerpo.push({
    type: 'Card', key: 'puertaPc', onTap: { event: 'abrirPc' },
    children: [
      {
        type: 'Column', gap: 8, padding: 16, crossAxisAlignment: 'stretch',
        children: [
          { type: 'Icon', name: 'sports' },
          { type: 'Text', text: 'Ver el catálogo de PC (' + JUEGOS_PC.length + ' juegos)', textEn: 'See the PC catalog (' + JUEGOS_PC.length + ' games)', style: 'h3', bold: true, maxLines: 2 },
          { type: 'Text', text: 'Portadas, fichas y ' + conLink + ' enlaces directos del canal Susejing Multiverse. Toca para explorar.', textEn: 'Covers, cards and ' + conLink + ' direct links from the Susejing Multiverse channel. Tap to explore.', style: 'caption', maxLines: 3 }
        ]
      }
    ]
  });
  cuerpo.push({ type: 'Text', text: 'SusejingGames v' + VERSIÓN + ' · Los juegos no se alojan aquí: la descarga vive en «Mis Juegos By Susej» de Susejing en TeraBox y en el canal Susejing Multiverse.', textEn: 'SusejingGames · Games are not hosted here: downloads live in Susejing\u2019s TeraBox and Telegram channel.', style: 'caption' });
  return {
    type: 'Scaffold',
    body: {
      type: 'SingleChildScrollView', flex: 1,
      children: [{ type: 'Column', gap: 16, padding: { compact: 12, medium: 16, expanded: 24 }, children: cuerpo }]
    }
  };
};

/* La vista del catálogo de PC: chips de categoría + mosaico filtrado. */
const arbolPc = function (state) {
  const filtro = state && typeof state.filtro === 'string' && CATS.some(function (c) { return c.value === state.filtro; }) ? state.filtro : 'todas';
  const lista = filtro === 'todas' ? JUEGOS_PC : JUEGOS_PC.filter(function (j) { return j.cat === filtro; });
  const cuerpo = [
    { type: 'Text', text: 'Juegos de PC', textEn: 'PC games', style: 'h2', bold: true },
    { type: 'Text', text: lista.length + ' de ' + JUEGOS_PC.length + ' juegos. Toca una portada para ver su ficha y descargar.', textEn: lista.length + ' of ' + JUEGOS_PC.length + ' games. Tap a cover to see its card and download.', style: 'caption' },
    { type: 'Chips', key: 'chipsPc', options: CATS, value: filtro, onChanged: 'filtroPc' },
    { type: 'GridView', key: 'juegosPc', columns: { compact: 2, medium: 3, expanded: 6 }, gap: 8, children: lista.map(fichaJuego) }
  ];
  return {
    type: 'Scaffold',
    body: {
      type: 'SingleChildScrollView', flex: 1,
      children: [{ type: 'Column', gap: 16, padding: { compact: 12, medium: 16, expanded: 24 }, children: cuerpo }]
    }
  };
};

/* La ficha de un juego: portada grande, descripción y el botón de descarga. */
const arbolJuego = function (j) {
  const img = { type: 'Image', key: 'portada', aspect: '2:3', fit: 'cover', width: 240, borderRadius: 'medium', alignSelf: 'center', fallback: respaldoJuego(j) };
  if (j.appid) img.url = portadaSteam(j.appid);
  const nota = typeof j.link === 'string' && j.link
    ? { type: 'Text', text: 'La descarga abre este juego directo en TeraBox (enlace del canal Susejing Multiverse). Si la app pide iniciar sesión, es cosa de TeraBox.', textEn: 'The download opens this game directly on TeraBox. If the app asks you to sign in, that is TeraBox\u2019s doing.', style: 'caption' }
    : { type: 'Text', text: 'La descarga abre TeraBox en tu navegador. Dentro de la carpeta «Juegos Pc By SusejLegend» busca «' + j.carpeta + '».', textEn: 'The download opens TeraBox in your browser. Inside "Juegos Pc By SusejLegend" look for "' + j.carpeta + '".', style: 'caption' };
  const cuerpo = [
    img,
    { type: 'Text', text: j.titulo, textEn: j.titulo, style: 'h2', bold: true },
    { type: 'Text', text: j.genero + ' · ' + j.anio, textEn: j.genero + ' · ' + j.anio, style: 'caption' },
    { type: 'Text', text: j.desc, textEn: j.desc, style: 'p' },
    nota,
    {
      type: 'Row', gap: 12, children: [
        { type: 'ElevatedButton', icon: 'download', labelText: 'Descargar', labelTextEn: 'Download', onPressed: { go: { url: { href: enlaceJuego(j), title: 'Descargar ' + j.titulo + ' — TeraBox' } } } },
        { type: 'TextButton', labelText: 'Donar', labelTextEn: 'Donate', onPressed: { go: { url: { href: KOFI, title: 'Apoyar a Susejing en Ko-fi' } } } }
      ]
    },
    { type: 'Button', key: 'volverBtn', variant: 'text', labelText: '← Volver', labelTextEn: '← Back', onPressed: 'volver', alignSelf: 'center' }
  ];
  return {
    type: 'Scaffold',
    body: {
      type: 'SingleChildScrollView', flex: 1,
      children: [{ type: 'Column', gap: 16, padding: { compact: 12, medium: 16, expanded: 24 }, children: cuerpo }]
    }
  };
};

/* La pantalla que no existe: honesta y con la vuelta al Inicio. */
const arbolPerdido = function () {
  return {
    type: 'Scaffold',
    body: {
      type: 'Column', mainAxisAlignment: 'center', children: [
        { type: 'errorState', title: 'Ese juego no está en el catálogo', text: 'Puede que la carpeta de TeraBox haya cambiado. Vuelve al Inicio y elige otro.', icon: 'sports' },
        { type: 'Button', key: 'volverBtn', labelText: 'Volver al Inicio', labelTextEn: 'Back to Home', onPressed: 'volver', alignSelf: 'center' }
      ]
    }
  };
};

async function screen(arg) {
  const a = arg || {};
  const state = a.state && typeof a.state === 'object' ? a.state : {};
  const route = a.route && typeof a.route === 'object' ? a.route : { name: 'main', params: {} };
  const nombre = String(route.name || 'main');
  if (nombre === 'juego') {
    const j = juegoPorId(route.params && route.params.id);
    return j ? arbolJuego(j) : arbolPerdido();
  }
  if (nombre === 'pc') return arbolPc(state);
  return arbolInicio();
}

async function screenEvent(e) {
  const ev = e || {};
  const nombre = String(ev.name || '');
  if (nombre === 'abrirJuego') {
    const id = String(ev.arg || '');
    if (!juegoPorId(id)) return { toast: 'Ese juego no está en el catálogo.' };
    return { route: { push: 'juego', params: { id } } };
  }
  if (nombre === 'abrirPc') return { route: { push: 'pc' } };
  if (nombre === 'filtroPc') {
    const v = String(ev.value || 'todas');
    const ok = CATS.some(function (c) { return c.value === v; });
    return { state: { filtro: ok ? v : 'todas' } };
  }
  if (nombre === 'volver') return { route: { pop: true } };
  return null;
}

export { screen, screenEvent };
