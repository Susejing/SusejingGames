// SusejingGames — la biblia de juegos de Susejing dentro de Kino.
// Repositorio: https://github.com/Susejing/SusejingGames
// v1.0.0 «LA PRIMERA PARTIDA»: catálogo estático de «Mis Juegos By Susej»
// (TeraBox): carpetas por consola, juegos de PC con portada y ficha, y
// cada descarga abre TeraBox en el navegador. Sin red, sin candados:
// el catálogo viaja entero dentro del plugin y abre instantáneo.

const TERABOX = 'https://1024terabox.com/s/19N2hFG0wVYUKYO2vQ0-PyQ';
const KOFI = 'https://ko-fi.com/susejlegend';
const VERSIÓN = '1.0.0 «La Primera Partida»';

/* Portada vertical (2:3) de Steam por appid; los juegos sin appid
 * (Sonic Unleashed, Terror Portable 4K) usan el respaldo del Image. */
const portadaSteam = function (appid) {
  return 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/' + appid + '/library_600x900.jpg';
};

/* Las carpetas de la raíz de «Mis Juegos By Susej» (la biblia por
 * consola). En v1.0.0 todas abren la raíz de TeraBox; los enlaces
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

/* El catálogo de «Juegos Pc By SusejLegend», juego por juego, tal como
 * vive en la carpeta. appid: portada real de Steam; sin appid, respaldo.
 * carpeta: el nombre EXACTO de la carpeta en TeraBox. */
const JUEGOS_PC = [
  { id: 'tombraider', titulo: 'Tomb Raider: Legend', carpeta: 'Tomb Raider Legend', appid: 7000, genero: 'Acción y aventura', anio: 2006, desc: 'Lara Croft en su regreso de 2006: acrobacias, pistolas dobles y tumbas por medio mundo, de Bolivia a Nepal.' },
  { id: 'sonicunleashed', titulo: 'Sonic Unleashed', carpeta: 'Sonic Unleashed', appid: null, genero: 'Plataformas', anio: 2008, desc: 'Sonic a toda velocidad de día y puños de Werehog de noche: la entrega clásica de la era de consolas.' },
  { id: 'gtasaga', titulo: 'Grand Theft Auto: La Saga', carpeta: 'Grand Theft Auto Saga', appid: 1547000, genero: 'Mundo abierto', anio: 2001, desc: 'La trilogía del crimen: de Liberty City a Vice City y San Andreas, la saga que definió el mundo abierto.' },
  { id: 'acvalhalla', titulo: "Assassin's Creed Valhalla", carpeta: 'Assassins Creed Valhalla Complete Edition 1.7.0', appid: 2208920, genero: 'Mundo abierto', anio: 2020, desc: 'Eivor, vikingo en la Inglaterra anglosajona: asentamientos, incursiones y la Hermandad Oculta. Edición completa 1.7.0.' },
  { id: 'dworigins', titulo: 'Dynasty Warriors: Origins', carpeta: 'Dynasty Warriors Origins', appid: 2384580, genero: 'Acción musou', anio: 2025, desc: 'Un soldado sin nombre en plena caída de los Han: pelea contra miles con un sistema de combate renovado.' },
  { id: 'judgment', titulo: 'Judgment', carpeta: 'Judgment', appid: 2058180, genero: 'Acción y detectives', anio: 2022, desc: 'El thriller judicial de los creadores de Yakuza: el abogado Takayuki Yagami investiga asesinatos en serie en Kamurocho.' },
  { id: 'soniccollection', titulo: 'Sonic Collection', carpeta: 'Sonic collection', appid: 1794960, genero: 'Plataformas', anio: 2022, desc: 'Colección de Sonic: los clásicos del erizo reunidos en un solo bulto.' },
  { id: 'deathnote', titulo: 'DEATH NOTE Killer Within', carpeta: 'DEATH NOTE Killer Within', appid: 2213190, genero: 'Deducción social', anio: 2024, desc: 'Kira contra los investigadores en partidas de deducción por equipos, al estilo de Dead by Daylight.' },
  { id: 'rdr', titulo: 'Red Dead Redemption', carpeta: 'Red Dead Redemption', appid: 2668510, genero: 'Mundo abierto', anio: 2010, desc: 'John Marston contra el declive del salvaje Oeste: la historia clásica de Rockstar, ahora en PC.' },
  { id: 'greyhill', titulo: 'Greyhill Incident', carpeta: 'Greyhill Incident v1.0.6', appid: 1905020, genero: 'Terror', anio: 2023, desc: 'Un barrio americano invadido por extraterrestres: sobrevive con linterna, bates y vecinos que no entienden nada.' },
  { id: 'metaphor', titulo: 'Metaphor: ReFantazio', carpeta: 'Metaphor ReFantazio', appid: 2679460, genero: 'RPG japonés', anio: 2024, desc: 'La fábula política de los creadores de Persona: un reino donde el miedo se convierte en monstruo.' },
  { id: 'horizonfw', titulo: 'Horizon Forbidden West', carpeta: 'Horizon Forbidden West Complete Edition', appid: 2420110, genero: 'Mundo abierto', anio: 2024, desc: 'Aloy persigue una plaga roja al oeste post-apocalíptico: máquinas colosales y tribus nuevas. Edición completa para PC.' },
  { id: 'gowragnarok', titulo: 'God of War Ragnarök', carpeta: 'God of War Ragnarok', appid: 2322010, genero: 'Acción y aventura', anio: 2024, desc: 'Kratos y Atreus enfrentan el fin de los nueve reinos: el Fimbulwinter llega y la profecía llama a la guerra.' },
  { id: 'silenthill2', titulo: 'Silent Hill 2', carpeta: 'Silent Hill 2 2024 Remake', appid: 2124490, genero: 'Terror psicológico', anio: 2024, desc: 'El remake del clásico: James Sunderland llega a Silent Hill buscando a su esposa muerta, y la niebla trae verdades incómodas.' },
  { id: 'untildawn', titulo: 'Until Dawn', carpeta: 'Until Dawn', appid: 2172010, genero: 'Terror interactivo', anio: 2024, desc: 'Ocho amigos, una montaña y un acosador con sierra: cada decisión decide quién vive. El remaster para PC.' },
  { id: 'sparkingzero', titulo: 'Dragon Ball: Sparking! ZERO', carpeta: 'Dragon Ball Sparking ZERO Ultimate Edition', appid: 1790600, genero: 'Combate', anio: 2024, desc: 'La secuela espiritual de Budokai Tenkaichi: más de 180 guerreros y destructores de planetas. Edición Ultimate.' },
  { id: 'tekken8', titulo: 'TEKKEN 8', carpeta: 'TEKKEN 8', appid: 1778820, genero: 'Combate', anio: 2024, desc: 'La saga del Puño de Hierro: Jin contra Kazuya, con el nuevo sistema Heat y escenarios destructibles.' },
  { id: 'terror4k', titulo: 'Juegos Terror Portable 4K', carpeta: 'Juegos Terror Portable 4k', appid: null, genero: 'Colección de terror', anio: 2024, desc: 'Colección de terror seleccionada para correr en 4K en equipos portátiles.' },
  { id: 'sietedias', titulo: '7 Days to Die', carpeta: '7 Days to Die v1.0.b333', appid: 251570, genero: 'Supervivencia', anio: 2024, desc: 'Zombis, mundo abierto y construcción: cada siete días llega una horda a derribar tu base. Versión 1.0 b333.' },
  { id: 'bg3', titulo: "Baldur's Gate 3", carpeta: 'Baldurs.Gate.3.Deluxe.Edition.v4.1.1.4763283', appid: 1086940, genero: 'RPG', anio: 2023, desc: 'El RPG de Larian en los Reinos Olvidados: dados, romance y un vampiro en el campamento. Edición Deluxe v4.1.1.' },
  { id: 'beyond', titulo: 'Beyond: Two Souls', carpeta: 'Beyond.Two.Souls', appid: 960990, genero: 'Cine interactivo', anio: 2013, desc: 'La vida de Jodie Holmes y su espíritu Aiden, contada fuera de orden: el drama interactivo de Quantic Dream.' },
  { id: 'bodycam', titulo: 'Bodycam', carpeta: 'Bodycam', appid: 2406770, genero: 'Shooter', anio: 2024, desc: 'Shooter ultra realista con imagen de cámara corporal: partidas crudas, lentas y sin piedad.' },
  { id: 'eldenring', titulo: 'Elden Ring', carpeta: 'Elden Ring Deluxe Edition v1.12.0', appid: 1245620, genero: 'RPG de acción', anio: 2022, desc: 'El mundo abierto de FromSoftware y George R. R. Martin: el Interearth busca un Señor Elden y tú, Sinluz, tienes caballo. Edición Deluxe v1.12.' },
  { id: 'tsushima', titulo: 'Ghost of Tsushima', carpeta: 'Ghost.of.Tsushima.Directors.Cut', appid: 2215430, genero: 'Mundo abierto', anio: 2024, desc: 'Jin Sakai contra la invasión mongola de 1274: kenjutsu, sigilo y viento. Director\u2019s Cut para PC.' },
  { id: 'nightofdead', titulo: 'Night of the Dead', carpeta: 'Night of the Dead', appid: 1377380, genero: 'Supervivencia', anio: 2022, desc: 'Construye de día, sobrevive de noche: la horda no negocia con tus muros.' },
  { id: 'dyinglight2', titulo: 'Dying Light 2: Stay Human', carpeta: 'Dying.Light.2.Stay.Human.Ultimate.Edition.v1.15.1.elamigos', appid: 534380, genero: 'Mundo abierto zombi', anio: 2022, desc: 'Parkour y zombis en Villedor, donde tus decisiones remodelan la ciudad. Ultimate Edition v1.15.1.' },
  { id: 'pes', titulo: 'PES', carpeta: 'PES', appid: 1665460, genero: 'Fútbol', anio: 2021, desc: 'La colección de fútbol de Susejing: del PES clásico a eFootball.' },
  { id: 'hellblade2', titulo: "Senua's Saga: Hellblade II", carpeta: "Senua's Saga Hellblade II", appid: 2461850, genero: 'Acción y aventura', anio: 2024, desc: 'La peregrinación de Senua contra la esclavitud en Islandia: sonido binaural y una psicosis contada con respeto.' },
  { id: 'fifa', titulo: 'FIFA', carpeta: 'Fifa', appid: 3405690, genero: 'Fútbol', anio: 2026, desc: 'La colección FIFA de Susejing, del clásico de siempre al actual EA Sports FC.' }
];

const juegoPorId = function (id) {
  const k = String(id || '');
  for (let i = 0; i < JUEGOS_PC.length; i++) { if (JUEGOS_PC[i].id === k) return JUEGOS_PC[i]; }
  return null;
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

/* La pantalla de Inicio: vitrina, consolas y el mosaico de PC. */
const arbolInicio = function () {
  const cuerpo = [];
  cuerpo.push({
    type: 'heroCard', key: 'hero',
    title: 'SusejingGames',
    text: 'La biblia de juegos de Susejing: decenas de sistemas y juegos de PC con portada, ficha y descarga desde TeraBox.',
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
  cuerpo.push({ type: 'Text', text: 'El catálogo de «Juegos Pc By SusejLegend», juego por juego. Toca una portada para ver su ficha y descargar.', textEn: 'The "Juegos Pc By SusejLegend" catalog, game by game. Tap a cover to see its card and download.', style: 'caption' });
  cuerpo.push({ type: 'GridView', key: 'juegosPc', columns: { compact: 2, medium: 3, expanded: 6 }, gap: 8, children: JUEGOS_PC.map(fichaJuego) });
  cuerpo.push({ type: 'Text', text: 'SusejingGames v' + VERSIÓN + ' · Los juegos no se alojan aquí: la descarga vive en «Mis Juegos By Susej» de Susejing en TeraBox.', textEn: 'SusejingGames · Games are not hosted here: downloads live in Susejing\u2019s TeraBox.', style: 'caption' });
  return {
    type: 'Scaffold',
    appBar: {
      type: 'AppBar', mergeWithKinoBar: true, dense: true,
      title: 'SusejingGames', titleEn: 'SusejingGames',
      leading: { type: 'IconButton', icon: 'close', labelText: 'Cerrar', labelTextEn: 'Close', onPressed: { close: true } },
      actions: [
        { type: 'IconButton', icon: 'open_in_new', labelText: 'Abrir TeraBox', labelTextEn: 'Open TeraBox', onPressed: { go: { url: { href: TERABOX, title: 'Mis Juegos By Susej — TeraBox' } } } },
        { type: 'IconButton', icon: 'heart', labelText: 'Donar', labelTextEn: 'Donate', onPressed: { go: { url: { href: KOFI, title: 'Apoyar a Susejing en Ko-fi' } } } }
      ]
    },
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
  const cuerpo = [
    img,
    { type: 'Text', text: j.titulo, textEn: j.titulo, style: 'h2', bold: true },
    { type: 'Text', text: j.genero + ' · ' + j.anio, textEn: j.genero + ' · ' + j.anio, style: 'caption' },
    { type: 'Text', text: j.desc, textEn: j.desc, style: 'p' },
    { type: 'Text', text: 'La descarga abre TeraBox en tu navegador. Dentro de la carpeta «Juegos Pc By SusejLegend» busca «' + j.carpeta + '».', textEn: 'The download opens TeraBox in your browser. Inside "Juegos Pc By SusejLegend" look for "' + j.carpeta + '".', style: 'caption' },
    {
      type: 'Row', gap: 12, children: [
        { type: 'ElevatedButton', icon: 'download', labelText: 'Descargar', labelTextEn: 'Download', onPressed: { go: { url: { href: TERABOX, title: 'Descargar ' + j.titulo + ' — TeraBox' } } } },
        { type: 'TextButton', labelText: 'Donar', labelTextEn: 'Donate', onPressed: { go: { url: { href: KOFI, title: 'Apoyar a Susejing en Ko-fi' } } } }
      ]
    },
    { type: 'Text', text: '¿El juego que buscas no está? La carpeta completa de PC vive en «Mis Juegos By Susej».', textEn: 'Looking for another game? The full PC folder lives in "Mis Juegos By Susej".', style: 'caption' }
  ];
  return {
    type: 'Scaffold',
    appBar: {
      type: 'AppBar', mergeWithKinoBar: true, dense: true,
      title: j.titulo, titleEn: j.titulo,
      leading: { type: 'IconButton', icon: 'arrow_back', labelText: 'Volver', labelTextEn: 'Back', onPressed: 'volver' }
    },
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
    appBar: {
      type: 'AppBar', mergeWithKinoBar: true, dense: true,
      title: 'SusejingGames', titleEn: 'SusejingGames',
      leading: { type: 'IconButton', icon: 'arrow_back', labelText: 'Volver', labelTextEn: 'Back', onPressed: 'volver' }
    },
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
  const route = a.route && typeof a.route === 'object' ? a.route : { name: 'main', params: {} };
  const nombre = String(route.name || 'main');
  if (nombre === 'juego') {
    const j = juegoPorId(route.params && route.params.id);
    return j ? arbolJuego(j) : arbolPerdido();
  }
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
  if (nombre === 'volver') return { route: { pop: true } };
  return null;
}

export { screen, screenEvent };
