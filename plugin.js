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
// v1.2.0 «LA VITRINA»: cada sección estrena su portada de colección
// (33 portadas dibujadas para el plugin, incrustadas como data URI:
// abre sin red y sin depender de nadie) y el catálogo de PC ya no es
// una franja aparte: «Juegos PC» es una tarjeta más del mosaico, igual
// que las consolas. Tocar una consola abre su vitrina propia con la
// portada grande, su descripción y el botón de TeraBox.

const TERABOX = 'https://1024terabox.com/s/19N2hFG0wVYUKYO2vQ0-PyQ';
const KOFI = 'https://ko-fi.com/susejlegend';
const VERSIÓN = '1.2.0 «La Vitrina»';

/* Las portadas de colección de cada sección (data URIs JPEG 400x225,
 * cada una dentro del tope de 200000 caracteres de Kino). Se generaron
 * con la tubería de imgtool.mjs y se inyectan al construir el plugin. */
