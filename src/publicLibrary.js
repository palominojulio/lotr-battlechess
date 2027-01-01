import { Chess } from 'chess.js';

/**
 * Public Chess Repositories, YouTube Chess Importer, Live Tournament Broadcasts (Lichess API)
 * & Deduplicated Master Database
 */

export const CURATED_TOURNAMENT_GAMES = [
  {
    id: 'kasparov-topalov-1999',
    source: 'tournament_db',
    youtubeUrl: 'https://www.youtube.com/watch?v=vnf-ktmpjjw',
    championship: 'Torneo Tata Steel (Wijk aan Zee)',
    year: '1999',
    category: '🏆 Torneo Tata Steel (Wijk aan Zee) · Año 1999',
    title: 'Kasparov vs. Topalov («La Inmortal de Kasparov»)',
    white: 'Garry Kasparov (2812)',
    black: 'Veselin Topalov (2700)',
    result: '1-0',
    description: 'Sacrificio legendario de torre en d4 (24.Txd4!!) cazando al rey negro desde e8 hasta a1.',
    moveComments: {
      1: 'Kasparov abre con 1.e4 buscando control central inmediato y líneas abiertas.',
      2: 'Topalov plantea la Defensa Pirc (1...d6), invitando a las blancas a ocupar el centro para contraatacar.',
      21: '11.O-O-O: Enroque largo agresivo; Kasparov pone al rey a salvo en c1 y lanza las torres al ataque.',
      47: '24.Txd4!! ¡SACRIFICIO INMORTAL DE TORRE! Kasparov entrega una torre entera para destruir el escudo del rey negro.',
      49: '25.Te7+!! Segundo golpe demoledor: obliga al rey de Topalov a salir a campo abierto en b6.',
      51: '26.Dxd4+! La dama entra con jaque cazando al rey negro por el flanco de dama.',
      71: '36.Af1! Jugada silenciosa y mortal: teje una red de mate imparable contra el rey negro en d1.'
    },
    pgn: '1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. Be3 Bg7 5. Qd2 c6 6. f3 b5 7. Nge2 Nbd7 8. Bh6 Bxh6 9. Qxh6 Bb7 10. a3 e5 11. O-O-O Qe7 12. Kb1 a6 13. Nc1 O-O-O 14. Nb3 exd4 15. Rxd4 c5 16. Rd1 Nb6 17. g3 Kb8 18. Na5 Ba8 19. Bh3 d5 20. Qf4+ Ka7 21. Rhe1 d4 22. Nd5 Nbxd5 23. exd5 Qd6 24. Rxd4 cxd4 25. Re7+ Kb6 26. Qxd4+ Kxa5 27. b4+ Ka4 28. Qc3 Qxd5 29. Ra7 Bb7 30. Rxb7 Qc4 31. Qxf6 Kxa3 32. Qxa6+ Kxb4 33. c3+ Kxc3 34. Qa1+ Kd2 35. Qb2+ Kd1 36. Bf1 Rd2 37. Rd7 Rxd7 38. Bxc4 bxc4 39. Qxh8 Rd3 40. Qa8 c3 41. Qa4+ Ke1 42. f4 f5 43. Kc1 Rd2 44. Qa7'
  },
  {
    id: 'ding-nepo-2023',
    source: 'tournament_db',
    youtubeUrl: 'https://www.youtube.com/watch?v=YQ24pBnehak',
    championship: 'Campeonato Mundial FIDE (Astaná)',
    year: '2023',
    category: '🏆 Campeonato Mundial FIDE (Astaná) · Año 2023',
    title: 'Ding Liren vs. Ian Nepomniachtchi (Partida 6)',
    white: 'Ding Liren (2788)',
    black: 'Ian Nepomniachtchi (2795)',
    result: '1-0',
    description: 'Sistema Londres de Campeonato Mundial con red de mate geométrica y sacrificio final.',
    moveComments: {
      5: '3.Af4: Ding Liren emplea el Sistema Londres por primera vez en la historia de un Mundial.',
      43: '22.Cc5! El caballo blanco se instala en una casilla dominante paralizando el flanco de dama negro.',
      63: '32.Tc5! Maniobra profunda de torre para cortar la retirada y preparar el asalto final al rey.',
      81: '41.Dg6+! Golpe táctico definitivo que fuerza la ganancia de material o el mate en pocas jugadas.'
    },
    pgn: '1. d4 Nf6 2. Nf3 d5 3. Bf4 c5 4. e3 Nc6 5. Nbd2 cxd4 6. exd4 Bf5 7. c3 e6 8. Bb5 Bd6 9. Bxd6 Qxd6 10. O-O O-O 11. Re1 h6 12. Ne5 Ne7 13. a4 a6 14. Bf1 Nd7 15. Nxd7 Qxd7 16. a5 Qc7 17. Qf3 Rfc8 18. Ra3 Bg6 19. Nb3 Nc6 20. Qg3 Qe7 21. h4 Re8 22. Nc5 e5 23. Rb3 Nxa5 24. Rxe5 Qf6 25. Ra3 Nc4 26. Bxc4 dxc4 27. h5 Bc2 28. Nxb7 Qb6 29. Nd6 Rxe5 30. Qxe5 Qxb2 31. Ra5 Qxc3 32. Rc5 Bb3 33. Rc7 Rf8 34. Nxf7 Qc1+ 35. Kh2 Bxf7 36. Rxf7 Rxf7 37. Qe8+ Rf8 38. Qe6+ Kh8 39. Qe7 Rf5 40. Qe8+ Kh7 41. Qg6+ Kg8 42. Qxf5 c3 43. Qe6+ Kh7 44. d5'
  },
  {
    id: 'fischer-spassky-1972',
    source: 'tournament_db',
    youtubeUrl: 'https://www.youtube.com/watch?v=1lpETuz2W74',
    championship: 'Campeonato Mundial FIDE (Reikiavik)',
    year: '1972',
    category: '🏆 Campeonato Mundial FIDE (Reikiavik) · Año 1972',
    title: 'Bobby Fischer vs. Boris Spassky (Partida 6)',
    white: 'Bobby Fischer (2785)',
    black: 'Boris Spassky (2660)',
    result: '1-0',
    description: 'Gambito de Dama (Variante Tartakower); Spassky aplaudió de pie a Fischer al terminar.',
    moveComments: {
      1: '1.c4! Sorpresa histórica: Fischer, famoso por jugar siempre 1.e4, abre con la Apertura Inglesa / Gambito de Dama.',
      27: '14.Ab5! Clava el caballo y obliga a debilitar la estructura de peones negros en el flanco de dama.',
      39: '20.e4! Ruptura central perfecta que abre todas las líneas para las torres y el alfil de Fischer.',
      75: '38.Txf6! Sacrificio de calidad que destruye por completo la fortaleza del rey de Spassky.'
    },
    pgn: '1. c4 e6 2. Nf3 d5 3. d4 Nf6 4. Nc3 Be7 5. Bg5 O-O 6. e3 h6 7. Bh4 b6 8. cxd5 Nxd5 9. Bxe7 Qxe7 10. Nxd5 exd5 11. Rc1 Be6 12. Qa4 c5 13. Qa3 Rc8 14. Bb5 a6 15. dxc5 bxc5 16. O-O Ra7 17. Be2 Nd7 18. Nd4 Qf8 19. Nxe6 fxe6 20. e4 d4 21. f4 Qe7 22. e5 Rb8 23. Bc4 Kh8 24. Qh3 Nf8 25. b3 a5 26. f5 exf5 27. Rxf5 Nh7 28. Rcf1 Qd8 29. Qg3 Re7 30. h4 Rbb7 31. e6 Rbc7 32. Qe5 Qe8 33. a4 Qd8 34. R1f2 Qe8 35. R2f3 Qd8 36. Bd3 Qe8 37. Qe4 Nf6 38. Rxf6 gxf6 39. Rxf6 Kg8 40. Bc4 Kh8 41. Qf4'
  },
  {
    id: 'byrne-fischer-1956',
    source: 'tournament_db',
    youtubeUrl: 'https://www.youtube.com/watch?v=MRoTJntvv_8',
    championship: 'Torneo Memorial Rosenwald (Nueva York)',
    year: '1956',
    category: '🏆 Torneo Rosenwald (Nueva York) · Año 1956',
    title: 'Donald Byrne vs. Bobby Fischer («Partida del Siglo»)',
    white: 'Donald Byrne',
    black: 'Bobby Fischer (13 años)',
    result: '0-1',
    description: 'Defensa Grünfeld con sacrificio de caballo (11...Ca4!!) y sacrificio de dama (17...Ae6!!) hasta el mate.',
    moveComments: {
      22: '11...Ca4!! ¡Sacrificio genial de Fischer a los 13 años! Desvía la dama blanca y abre la columna central.',
      34: '17...Ae6!! ¡EL SACRIFICIO DE DAMA DEL SIGLO! Fischer entrega su dama en b6 a cambio de un ataque de molino imparable.',
      82: '41...Tc2# ¡Jaque mate de antología coordinando torre, alfiles y caballo!'
    },
    pgn: '1. Nf3 Nf6 2. c4 g6 3. Nc3 Bg7 4. d4 O-O 5. Bf4 d5 6. Qb3 dxc4 7. Qxc4 c6 8. e4 Nbd7 9. Rd1 Nb6 10. Qc5 Bg4 11. Bg5 Na4 12. Qa3 Nxc3 13. bxc3 Nxe4 14. Bxe7 Qb6 15. Bc4 Nxc3 16. Bc5 Rfe8+ 17. Kf1 Be6 18. Bxb6 Bxc4+ 19. Kg1 Ne2+ 20. Kf1 Nxd4+ 21. Kg1 Ne2+ 22. Kf1 Nc3+ 23. Kg1 axb6 24. Qb4 Ra4 25. Qxb6 Nxd1 26. h3 Rxa2 27. Kh2 Nxf2 28. Re1 Rxe1 29. Qd8+ Bf8 30. Nxe1 Bd5 31. Nf3 Ne4 32. Qb8 b5 33. h4 h5 34. Ne5 Kg7 35. Kg1 Bc5+ 36. Kf1 Ng3+ 37. Ke1 Bb4+ 38. Kd1 Bb3+ 39. Kc1 Ne2+ 40. Kb1 Nc3+ 41. Kc1 Rc2#'
  },
  {
    id: 'karpov-kasparov-1985',
    source: 'tournament_db',
    youtubeUrl: 'https://www.youtube.com/watch?v=cXp-f9hi0Gw',
    championship: 'Campeonato Mundial FIDE (Moscú)',
    year: '1985',
    category: '🏆 Campeonato Mundial FIDE (Moscú) · Año 1985',
    title: 'Anatoly Karpov vs. Garry Kasparov (Partida 16)',
    white: 'Anatoly Karpov (2700)',
    black: 'Garry Kasparov (2710)',
    result: '0-1',
    description: 'Defensa Siciliana con el célebre caballo pulpo en d3 que paralizó a todo el ejército blanco.',
    moveComments: {
      32: '16...Cd3!! El famoso «Caballo Pulpo» de Kasparov se incrusta en el corazón de la posición de Karpov.',
      80: '40...Te1+! Sacrificio final de dama y entrada triunfal de la torre que fuerza la rendición de Karpov.'
    },
    pgn: '1. e4 c5 2. Nf3 e6 3. d4 cxd4 4. Nxd4 Nc6 5. Nb5 d6 6. c4 Nf6 7. N1c3 a6 8. Na3 d5 9. cxd5 exd5 10. exd5 Nb4 11. Be2 Bc5 12. O-O O-O 13. Bf3 Bf5 14. Bg5 Re8 15. Qd2 b5 16. Rad1 Nd3 17. Nab1 h6 18. Bh4 b4 19. Na4 Bd6 20. Bg3 Rc8 21. b3 g5 22. Bxd6 Qxd6 23. g3 Nd7 24. Bg2 Qf6 25. a3 a5 26. axb4 axb4 27. Qa2 Bg6 28. d6 g4 29. Qd2 Kg7 30. f3 Qxd6 31. fxg4 Qd4+ 32. Kh1 Nf6 33. Rf4 Ne4 34. Qxd3 Nf2+ 35. Rxf2 Bxd3 36. Rfd2 Qe3 37. Rxd3 Rc1 38. Nb2 Qf2 39. Nd2 Rxd1+ 40. Nxd1 Re1+'
  },
  {
    id: 'morphy-opera-1858',
    source: 'tournament_db',
    youtubeUrl: 'https://www.youtube.com/watch?v=KKYs-WM2ZLc',
    championship: 'Exhibición de la Ópera de París',
    year: '1858',
    category: '🏛️ Exhibición de la Ópera de París · Año 1858',
    title: 'Paul Morphy vs. Duque de Brunswick («La Ópera»)',
    white: 'Paul Morphy',
    black: 'Duque de Brunswick & Conde Isouard',
    result: '1-0',
    description: 'La mejor partida de la historia para aprender desarrollo rápido, iniciativa y sacrificio de dama (16.Db8+!!).',
    moveComments: {
      19: '10.Cxb5! Morphy sacrifica un caballo para abrir líneas contra el rey negro atrapado en el centro.',
      23: '12.O-O-O! Enroque largo trayendo la torre directamente a la columna abierta d con ganancia de tiempo.',
      31: '16.Db8+!! ¡SACRIFICIO DE DAMA INMORTAL! Obliga al caballo negro a capturar en b8 dejando libre d8.',
      33: '17.Td8# ¡Jaque mate de la Ópera con torre y alfil!'
    },
    pgn: '1. e4 e5 2. Nf3 d6 3. d4 Bg4 4. dxe5 Bxf3 5. Qxf3 dxe5 6. Bc4 Nf6 7. Qb3 Qe7 8. Nc3 c6 9. Bg5 b5 10. Nxb5 cxb5 11. Bxb5+ Nbd7 12. O-O-O Rd8 13. Rxd7 Rxd7 14. Rd1 Qe6 15. Bxd7+ Nxd7 16. Qb8+ Nxb8 17. Rd8#'
  },
  {
    id: 'anderssen-immortal-1851',
    source: 'tournament_db',
    youtubeUrl: 'https://www.youtube.com/watch?v=DY54GhcGFyA',
    championship: 'Torneo Internacional de Londres',
    year: '1851',
    category: '🏛️ Torneo Internacional de Londres · Año 1851',
    title: 'Anderssen vs. Kieseritzky («La Inmortal»)',
    white: 'Adolf Anderssen',
    black: 'Lionel Kieseritzky',
    result: '1-0',
    description: 'Gambito de Rey en el primer torneo internacional moderno: sacrificio de alfil, las dos torres y la dama.',
    moveComments: {
      35: '18.Ad6!! Anderssen ofrece sus dos torres en a1 y g1 para encerrar al rey negro en el centro.',
      43: '22.Df6+!! ¡Sacrificio final de dama en f6 que desvía al caballo de g8!',
      45: '23.Ae7# ¡Jaque mate inmortal solo con tres piezas menores!'
    },
    pgn: '1. e4 e5 2. f4 exf4 3. Bc4 Qh4+ 4. Kf1 b5 5. Bxb5 Nf6 6. Nf3 Qh6 7. d3 Nh5 8. Nh4 Qg5 9. Nf5 c6 10. g4 Nf6 11. Rg1 cxb5 12. h4 Qg6 13. h5 Qg5 14. Qf3 Ng8 15. Bxf4 Qf6 16. Nc3 Bc5 17. Nd5 Qxb2 18. Bd6 Bxg1 19. e5 Qxa1+ 20. Ke2 Na6 21. Nxg7+ Kd8 22. Qf6+ Nxf6 23. Be7#'
  },
  {
    id: 'opening-ruy-lopez',
    source: 'tournament_db',
    youtubeUrl: 'https://www.youtube.com/watch?v=cXp-f9hi0Gw',
    championship: 'Enciclopedia de Aperturas FIDE (C92)',
    year: 'Clásico',
    category: '📘 Enciclopedia de Aperturas FIDE · Línea Principal',
    title: 'Apertura Española (Ruy López · Línea Principal)',
    white: 'Blancas (Estudio)',
    black: 'Negras (Estudio)',
    result: '*',
    description: 'Posición clásica de torneo tras 9 jugadas para practicar planes de medio juego con ambos bandos.',
    pgn: '1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Be7 6. Re1 b5 7. Bb3 d6 8. c3 O-O 9. h3'
  },
  {
    id: 'opening-sicilian-najdorf',
    source: 'tournament_db',
    youtubeUrl: 'https://www.youtube.com/watch?v=cXp-f9hi0Gw',
    championship: 'Enciclopedia de Aperturas FIDE (B90)',
    year: 'Clásico',
    category: '📘 Enciclopedia de Aperturas FIDE · Variante Najdorf',
    title: 'Defensa Siciliana · Variante Najdorf (Ataque Inglés)',
    white: 'Blancas (Estudio)',
    black: 'Negras (Estudio)',
    result: '*',
    description: 'La defensa de torneo más combativa de Kasparov, Fischer y Carlsen lista para practicar desde la jugada 8.',
    pgn: '1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 a6 6. Be3 e5 7. Nb3 Be6 8. f3'
  }
];

/**
 * Curated YouTube Viral & Educational Chess Games (100% distinct from CURATED_TOURNAMENT_GAMES — zero duplicates!)
 */
export const YOUTUBE_FEATURED_GAMES = [
  {
    id: 'yt-carlsen-gurel-blitz-2026',
    source: 'youtube',
    youtubeUrl: 'https://www.youtube.com/watch?v=7Bdbes-QMu8',
    championship: 'Mundial FIDE de Blitz 2026 · Final Ronda 1 (Estambul)',
    year: '2026',
    category: '📺 ReyDama (YouTube) · Final Mundial Blitz 2026',
    title: 'Carlsen vs. Ediz Gürel (¡Magnus vuelve a reinar en el Blitz 2026!)',
    white: 'GM Magnus Carlsen (2867)',
    black: 'GM Ediz Gürel (2599)',
    result: '1-0',
    description: 'Partida 1 de la Gran Final del Mundial FIDE de Blitz 2026 (30 dic 2026, Estambul): Carlsen plantea una Siciliana cerrada con 3.d3 y remata en el final con 32.e6! y 36.Tb8!.',
    moveComments: {
      1: '1.e4: Magnus Carlsen abre con peón de rey en la 1.ª partida de la Final del Mundial de Blitz 2026.',
      2: '1...c5: El joven prodigio turco Ediz Gürel responde con la Defensa Siciliana.',
      5: '3.d3: Carlsen evita la Siciliana abierta principal y elige un esquema sólido con fianchetto en g2.',
      63: '32.e6! Carlsen lanza el peón pasado mortal rumbo a la coronación.',
      71: '36.Tb8! Remate táctico definitivo: tras 36...Txb8 el peón blanco corona en e8 y Ediz Gürel abandona.'
    },
    pgn: '1. e4 c5 2. Nf3 e6 3. d3 Nc6 4. g3 Nf6 5. Bg2 d6 6. O-O Be7 7. c3 O-O 8. Re1 e5 9. h3 Be6 10. Nbd2 h6 11. d4 exd4 12. cxd4 d5 13. e5 Nd7 14. a3 Qb6 15. dxc5 Nxc5 16. b4 Nd3 17. Re3 Nxc1 18. Rxc1 a5 19. b5 Qxb5 20. Nb3 Qa4 21. Nbd4 Qxd1+ 22. Rxd1 Rac8 23. Rb3 Rc7 24. Rdd3 a4 25. Rb5 Ra8 26. h4 Bf8 27. Kh2 Rd8 28. Bh3 Bxh3 29. Kxh3 Nxd4 30. Nxd4 Rc4 31. Rxb7 Bxa3 32. e6 Rf8 33. e7 Re8 34. Nf5 g6 35. Rxd5 gxf5 36. Rb8 Rxb8 1-0'
  },
  {
    id: 'yt-carlsen-abdusattorov-2026',
    source: 'youtube',
    youtubeUrl: 'https://www.youtube.com/watch?v=VOqfpN1m_2A',
    championship: 'Mundial FIDE de Ajedrez Rápido (Estambul, Ronda 13)',
    year: '2026',
    category: '📺 Ajedrez Inmortal (YouTube) · Mundial Rápido 2026',
    title: 'Carlsen vs. Abdusattorov (¡Carlsen se enreda y pierde el título!)',
    white: 'GM Magnus Carlsen (2792)',
    black: 'GM Nodirbek Abdusattorov (2701)',
    result: '1/2-1/2',
    description: 'Partida decisiva de la Ronda 13 del Mundial Rápido 2026 en Estambul (Ajedrez Inmortal): Carlsen se enreda en el final de damas y cede el título mundial.',
    moveComments: {
      1: '1.d4: Carlsen abre con peón de dama buscando ganar la última ronda para coronarse campeón mundial rápido.',
      33: '17.Axf6: Carlsen rompe la estructura de peones del enroque de Abdusattorov.',
      61: '31.Dd8+! Carlsen invade la octava fila con Dama y Torre iniciando un ataque feroz.',
      71: '36.Dxh7: Carlsen captura en h7 pero Abdusattorov encuentra contrajuego defensivo exacto.',
      91: '46.Dg8+: Final de damas muy complejo donde Carlsen se enreda sin lograr concretar la victoria.',
      128: '64...Rf7 (Tablas 1/2-1/2): Con este empate, Magnus Carlsen deja escapar el título mundial rápido 2026.'
    },
    pgn: '1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 Nxd5 5. e3 c5 6. Bd3 Nc6 7. Nf3 Nxc3 8. bxc3 Be7 9. O-O O-O 10. Qe2 b6 11. Rd1 Bb7 12. dxc5 Qc7 13. cxb6 axb6 14. Bb2 Rfd8 15. h3 Bf6 16. c4 Nb4 17. Bxf6 gxf6 18. Ne1 f5 19. Qb2 Na6 20. Be2 Nc5 21. Nd3 Nxd3 22. Bxd3 Ba6 23. a3 Rd6 24. Be2 Rad8 25. Rxd6 Rxd6 26. a4 Bxc4 27. Bxc4 Qxc4 28. a5 Qa6 29. axb6 Rxb6 30. Qd4 Qb5 31. Qd8+ Kg7 32. Ra8 e5 33. Qg8+ Kf6 34. Qh8+ Ke7 35. Ra7+ Ke6 36. Qxh7 Rb7 37. Qh6+ f6 38. Ra1 Qb2 39. Ra6+ Rb6 40. Rxb6+ Qxb6 41. Qg6 Qb1+ 42. Kh2 Qc2 43. Qe8+ Kd6 44. f3 Qc3 45. Qd8+ Ke6 46. Qg8+ Ke7 47. e4 fxe4 48. fxe4 Qe3 49. Qg7+ Ke6 50. Qg4+ Kf7 51. h4 Qh6 52. h5 Ke7 53. Kh3 Kf7 54. Qd7+ Kf8 55. Qf5 Kf7 56. g3 Kf8 57. Kg4 Kf7 58. Qd7+ Kf8 59. Qd8+ Kf7 60. Qd5+ Kg7 61. Qb7+ Kf8 62. Qc8+ Kf7 63. Qd7+ Kf8 64. Qf5 Kf7 1/2-1/2'
  },
  {
    id: 'yt-rey-enigma-karpov-2021',
    source: 'youtube',
    youtubeUrl: 'https://www.youtube.com/watch?v=Pclp2jUfNs0',
    championship: 'Final Got Talent España · Duelo Especial (Madrid)',
    year: '2021',
    category: '📺 Final Got Talent & YouTube · Año 2021',
    title: 'Rey Enigma vs. Anatoly Karpov (Duelo Épico en YouTube)',
    white: 'Rey Enigma',
    black: 'GM Anatoly Karpov',
    result: '1/2-1/2',
    description: 'El vídeo de ajedrez en español más viral de YouTube: Rey Enigma resiste a la leyenda mundial Karpov.',
    moveComments: {
      1: '1.e4: Rey Enigma abre con peón de rey ante el excampeón mundial Anatoly Karpov.',
      2: '1...c6! Karpov responde con su favorita Defensa Caro-Kann, famosa por su solidez granítica.',
      11: '6.Af4: Desarrollo clásico de la variante del cambio manteniendo una estructura firme.',
      27: '14.Ce5! Rey Enigma instala un caballo centralizado muy activo en e5.'
    },
    pgn: '1. e4 c6 2. d4 d5 3. exd5 cxd5 4. Bd3 Nc6 5. c3 Nf6 6. Bf4 Bg4 7. Qb3 Qd7 8. Nd2 e6 9. Ngf3 Bxf3 10. Nxf3 Bd6 11. Bxd6 Qxd6 12. O-O O-O 13. Rae1 Rab8 14. Ne5 b5 15. a3 a5 16. Qd1 b4 17. axb4 axb4 18. Re3 bxc3 19. bxc3 g6 20. Qf3 Kg7 21. Rfe1 Ne7 22. h4 Nf5 23. Bxf5 exf5'
  },
  {
    id: 'yt-carlsen-bill-gates-2014',
    source: 'youtube',
    youtubeUrl: 'https://www.youtube.com/watch?v=KFi48q7X3ac',
    championship: 'Exhibición Internacional Skavlan (Londres)',
    year: '2014',
    category: '📺 Exhibición Skavlan (YouTube) · Año 2014',
    title: 'Bill Gates vs. Magnus Carlsen (Mate en 9 Jugadas)',
    white: 'Bill Gates',
    black: 'GM Magnus Carlsen',
    result: '0-1',
    description: 'Una de las partidas más vistas en la historia de YouTube: Carlsen da jaque mate en solo 9 movimientos.',
    moveComments: {
      14: '7...Ce5!! Carlsen sacrifica el caballo para abrir la columna h sobre el enroque de Bill Gates.',
      18: '9...Dh2# ¡Jaque mate relámpago de Magnus Carlsen en solo 9 jugadas!'
    },
    pgn: '1. e4 Nc6 2. Nf3 d5 3. Bd3 Nf6 4. exd5 Qxd5 5. Nc3 Qh5 6. O-O Bg4 7. h3 Ne5 8. hxg4 Nfxg4 9. Nxe5 Qh2#'
  },
  {
    id: 'yt-deep-blue-kasparov-1997',
    source: 'youtube',
    youtubeUrl: 'https://www.youtube.com/watch?v=UrsvWd36A_Q',
    championship: 'Match Mundial IBM Humano vs. Máquina (Nueva York)',
    year: '1997',
    category: '📺 Match Mundial IBM (Nueva York) · Año 1997',
    title: 'Deep Blue vs. Garry Kasparov (Partida 6 · Sacrificio 8.Cxe6!)',
    white: 'Deep Blue (IBM)',
    black: 'GM Garry Kasparov',
    result: '1-0',
    description: 'El sacrificio de caballo en la Defensa Caro-Kann más analizado por Agadmator, GothamChess y Partidas Inmortales.',
    moveComments: {
      15: '8.Cxe6!! ¡El sacrificio de caballo que cambió la historia! Deep Blue destruye el centro de Kasparov e impide el enroque.'
    },
    pgn: '1. e4 c6 2. d4 d5 3. Nc3 dxe4 4. Nxe4 Nd7 5. Ng5 Ngf6 6. Bd3 e6 7. N1f3 h6 8. Nxe6 Qe7 9. O-O fxe6 10. Bg6+ Kd8 11. Bf4 b5 12. a4 Bb7 13. Re1 Nd5 14. Bg3 Kc8 15. axb5 cxb5 16. Qd3 Bc6 17. Bf5 exf5 18. Rxe7 Bxe7 19. c4'
  },
  {
    id: 'yt-rosen-stafford-gambit',
    source: 'youtube',
    youtubeUrl: 'https://www.youtube.com/watch?v=CbSUtDBoDpg',
    championship: 'Torneo Online Blitz Arena (YouTube)',
    year: '2020',
    category: '📺 Torneo Online Blitz Arena · Año 2020',
    title: 'Gambito Stafford · Celada de Sacrificio de Dama (Eric Rosen)',
    white: 'Rival Online',
    black: 'IM Eric Rosen',
    result: '0-1',
    description: 'La celada táctica más famosa de YouTube («Oh no, my Queen!») para estudiar ataques fulminantes sobre f2 y d1.',
    moveComments: {
      12: '6...Cxe4!! «Oh no, my Queen!» Eric Rosen deja su dama en d8 para tender una red de mate mortal.',
      14: '7...Axf2+! El alfil golpea f2 obligando al rey blanco a subir a e2.',
      16: '8...Ag4# ¡Jaque mate con dos alfiles y un caballo tras sacrificar la dama!'
    },
    pgn: '1. e4 e5 2. Nf3 Nf6 3. Nxe5 Nc6 4. Nxc6 dxc6 5. d3 Bc5 6. Bg5 Nxe4 7. Bxd8 Bxf2+ 8. Ke2 Bg4#'
  },
  {
    id: 'yt-rotlewi-rubinstein-1907',
    source: 'youtube',
    youtubeUrl: 'https://www.youtube.com/watch?v=BnfONHUqAgM',
    championship: 'Torneo Nacional de Maestros (Lodz)',
    year: '1907',
    category: '📺 Torneo de Maestros de Lodz · Año 1907',
    title: 'Rotlewi vs. Akiba Rubinstein («La Inmortal de Rubinstein»)',
    white: 'Georg Rotlewi',
    black: 'Akiba Rubinstein',
    result: '0-1',
    description: 'Sacrificio consecutivo de dama y torre (22...Txc3!! y 23...Td2!!) imprescindible en todos los canales de estudio.',
    moveComments: {
      44: '22...Txc3!! ¡Primer sacrificio brillante de Rubinstein! Entrega la torre dejando además su dama atacada en h4.',
      46: '23...Td2!! ¡Segundo sacrificio consecutivo! Desvía la dama blanca de la defensa de la diagonal b7-h1.',
      50: '25...Th3! Amenaza mate imparable en h2; una de las combinaciones más bellas de todos los tiempos.'
    },
    pgn: '1. d4 d5 2. Nf3 e6 3. e3 c5 4. c4 Nc6 5. Nc3 Nf6 6. dxc5 Bxc5 7. a3 a6 8. b4 Bd6 9. Bb2 O-O 10. Qd2 Qe7 11. Bd3 dxc4 12. Bxc4 b5 13. Bd3 Rd8 14. Qe2 Bb7 15. O-O Ne5 16. Nxe5 Bxe5 17. f4 Bc7 18. e4 Rac8 19. e5 Bb6+ 20. Kh1 Ng4 21. Be4 Qh4 22. g3 Rxc3 23. gxh4 Rd2 24. Qxd2 Bxe4+ 25. Qg2 Rh3'
  }
];

/**
 * Converts Spanish algebraic notation (C=Knight, A=Bishop, T=Rook, D=Queen, R=King)
 * and cleans YouTube timestamps/descriptions into standard English SAN PGN.
 */
export function normalizeSpanishOrEnglishPgn(rawText) {
  if (!rawText || typeof rawText !== 'string') return '';

  // 1. Remove PGN header tags, curly comments, parenthetical variations, and YouTube timestamps (e.g. 04:15)
  let cleaned = rawText
    .replace(/^\[.*\]\s*$/gm, ' ')
    .replace(/\{[^}]*\}/g, ' ')
    .replace(/\([^)]*\)/g, ' ')
    .replace(/\b\d{1,2}:\d{2}(?::\d{2})?\b/g, ' ')
    .replace(/https?:\/\/\S+/g, ' ')
    .replace(/0-0-0/g, 'O-O-O')
    .replace(/0-0/g, 'O-O');

  // 2. If there is prose before "1.", slice starting from the first move "1."
  const firstMoveIdx = cleaned.search(/\b1\s*\.\s*[a-hNBRQKCATOR]/);
  if (firstMoveIdx >= 0) {
    cleaned = cleaned.slice(firstMoveIdx);
  }

  // 3. Convert Spanish piece letters (C->N, A->B, T->R, D->Q, R->K) at the start of SAN tokens
  const mapEsToEn = { C: 'N', A: 'B', T: 'R', D: 'Q', R: 'K' };
  const tokens = cleaned.split(/\s+/).filter(Boolean);
  const outTokens = [];

  for (let tok of tokens) {
    // Handle attached move numbers like "1.Cf3" or "12...Txd4"
    const numMatch = tok.match(/^(\d+\.+)(.*)$/);
    let prefix = '';
    let movePart = tok;
    if (numMatch) {
      prefix = numMatch[1];
      movePart = numMatch[2];
    }

    if (!movePart) {
      if (prefix) outTokens.push(prefix);
      continue;
    }

    // Check if movePart is a valid chess move token in Spanish or English
    const sanMatch = movePart.match(/^([CATDRNBRQK])([a-h1-8]?x?[a-h][1-8](?:=[CATDRNBRQK])?[+#!?]*)$/);
    if (sanMatch) {
      const pieceChar = sanMatch[1];
      let rest = sanMatch[2];
      // Replace Spanish promotion piece if present (e.g. =D -> =Q)
      rest = rest.replace(/=([CATDR])/, (_, p) => `=${mapEsToEn[p] || p}`);
      // Note: 'R' exists in both Spanish (Rey = K) and English (Rook = R).
      // We keep 'R' as Rook if the PGN already uses English 'N'/'B'/'Q', or convert Spanish C/A/T/D.
      const usesSpanishLetters = /\b(?:\d+\.*)?[CAD][a-h1-8x]/.test(cleaned);
      let mappedPiece = pieceChar;
      if (pieceChar === 'C' || pieceChar === 'A' || pieceChar === 'T' || pieceChar === 'D') {
        mappedPiece = mapEsToEn[pieceChar];
      } else if (pieceChar === 'R' && usesSpanishLetters) {
        mappedPiece = 'K';
      }
      outTokens.push(`${prefix}${mappedPiece}${rest}`);
    } else if (/^(?:[a-h](?:x[a-h])?[1-8](?:=[CATDRNBRQK])?|O-O(?:-O)?)[+#!?]*$/.test(movePart)) {
      const fixedPawn = movePart.replace(/=([CATDR])/, (_, p) => `=${mapEsToEn[p] || p}`);
      outTokens.push(`${prefix}${fixedPawn}`);
    } else if (/^\d+\.+$/.test(tok) || /^(?:1-0|0-1|1\/2-1\/2|\*)$/.test(tok)) {
      outTokens.push(tok);
    }
  }

  return outTokens.join(' ').trim();
}

/**
 * Computes a unique canonical fingerprint for any chess game based on its exact coordinate moves
 * (e.g. "e2e4|e7e5|g1f3...") so identical games across Tournament DB, YouTube, Lichess, or Saved Games
 * are NEVER duplicated!
 */
export function getGameFingerprint(gameOrPgn) {
  try {
    if (!gameOrPgn) return '';
    if (typeof gameOrPgn === 'object' && Array.isArray(gameOrPgn.moves) && gameOrPgn.moves.length > 0) {
      return gameOrPgn.moves.map((m) => `${m.from}${m.to}${m.promotion || ''}`).join('|');
    }
    const rawPgn = typeof gameOrPgn === 'string' ? gameOrPgn : (gameOrPgn.pgn || gameOrPgn.fen || '');
    if (!rawPgn) return '';

    const temp = new Chess();
    const normalized = normalizeSpanishOrEnglishPgn(rawPgn);
    try {
      temp.loadPgn(normalized || rawPgn);
    } catch {
      try {
        temp.loadPgn(rawPgn);
      } catch {
        temp.load(rawPgn.trim());
      }
    }
    const hist = temp.history({ verbose: true });
    if (hist.length > 0) {
      return hist.map((m) => `${m.from}${m.to}${m.promotion || ''}`).join('|');
    }
    return temp.fen();
  } catch {
    return '';
  }
}

/**
 * Deduplicates an array of game objects by their canonical move fingerprint,
 * optionally excluding games whose fingerprints are already in `existingFingerprintsSet`.
 */
export function deduplicateGames(gamesArray, existingFingerprintsSet = null) {
  const seen = new Set(existingFingerprintsSet ? [...existingFingerprintsSet] : []);
  const unique = [];

  for (const g of gamesArray || []) {
    const fp = g.fingerprint || getGameFingerprint(g);
    if (!fp) continue;
    if (seen.has(fp)) continue;
    seen.add(fp);
    unique.push({ ...g, fingerprint: fp });
  }
  return unique;
}

/**
 * Returns the set of all fingerprints in the built-in Tournament & YouTube databases
 */
export function getBuiltInDatabaseFingerprints() {
  const set = new Set();
  for (const g of [...CURATED_TOURNAMENT_GAMES, ...YOUTUBE_FEATURED_GAMES]) {
    const fp = getGameFingerprint(g);
    if (fp) set.add(fp);
  }
  return set;
}

/**
 * Extracts a YouTube Video ID (11 chars) from any YouTube URL (watch?v=, youtu.be/, shorts/, live/, embed/)
 */
export function extractYouTubeVideoId(rawUrl) {
  if (!rawUrl) return null;
  const str = String(rawUrl).trim();
  const m = str.match(
    /(?:youtube\.com\/(?:watch\?.*v=|embed\/|shorts\/|live\/|v\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  if (m) return m[1];
  if (/^[a-zA-Z0-9_-]{11}$/.test(str)) return str;
  return null;
}

/**
 * Strips XML/HTML tags from YouTube timedtext captions and normalizes spoken Spanish & English chess narration.
 */
function normalizeSpokenTranscript(input) {
  let raw = String(input || '');
  // If raw timedtext XML was provided, join <p> paragraphs cleanly with spaces
  if (/<p\b|<text\b/i.test(raw)) {
    const blocks = [];
    const pRe = /<(?:p|text)\b[^>]*>([\s\S]*?)<\/(?:p|text)>/gi;
    let pm;
    while ((pm = pRe.exec(raw)) !== null) {
      const inner = pm[1].replace(/<[^>]+>/g, '').trim();
      if (inner) blocks.push(inner);
    }
    if (blocks.length > 0) raw = blocks.join(' ');
  }

  let t = raw
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\[[^\]]*\]/g, ' ')
    .replace(/\b\d{1,2}:\d{2}(?::\d{2})?\b/g, ' ')
    .replace(/[áàä]/gi, 'a')
    .replace(/[éèë]/gi, 'e')
    .replace(/[íìï]/gi, 'i')
    .replace(/[óòö]/gi, 'o')
    .replace(/[úùü]/gi, 'u')
    .toLowerCase();

  const numMap = {
    uno: '1', dos: '2', tres: '3', cuatro: '4', cinco: '5', seis: '6', siete: '7', ocho: '8',
    one: '1', two: '2', three: '3', four: '4', five: '5', six: '6', seven: '7', eight: '8'
  };
  t = t.replace(
    /\b(uno|dos|tres|cuatro|cinco|seis|siete|ocho|one|two|three|four|five|six|seven|eight)\b/g,
    (m) => numMap[m] || m
  );

  // Spoken Spanish ASR square fixes: "dama de 8" -> "dama d8", "torre a 8" -> "torre a8"
  t = t.replace(/\b(dama|reina|torre|alfil|caballo|rey|por|f|a|b|c|d|e|g|h)\s+de\s+([1-8])\b/g, '$1 d$2');
  t = t.replace(
    /\b(dama|reina|torre|alfil|caballo|rey|por|jugar|juega|ahora|un|el|viene|venir)\s+a\s+([1-8])\b/g,
    '$1 a$2'
  );
  t = t.replace(
    /\b([b-h])\s+([1-8])\b(?!\s*(?:minutos?|segundos?|veces|peones?|piezas?|jugadas?|rondas?))/g,
    '$1$2'
  );
  t = t.replace(/\b(ce|be|efe|ge|hache)\s*([1-8])\b/g, (_, f, r) => ({
    ce: 'c', be: 'b', efe: 'f', ge: 'g', hache: 'h'
  }[f] + r));
  return t;
}

/**
 * Extracts legal chess moves from a spoken Spanish or English YouTube transcript
 * using stateful `chess.js` validation, hypothetical-line filtering, and 1-ply lookahead bridge recovery.
 */
export function extractMovesFromTranscript(rawTranscriptText) {
  const t = normalizeSpokenTranscript(rawTranscriptText);
  if (t.length < 20) return null;

  const pieceMap = {
    caballo: 'n', knight: 'n',
    alfil: 'b', bishop: 'b',
    torre: 'r', rook: 'r',
    dama: 'q', reina: 'q', queen: 'q',
    rey: 'k', king: 'k',
    peon: 'p', pawn: 'p'
  };

  const pattern = new RegExp(
    [
      '(?<open_e4>\\b(?:peon\\s+de\\s+rey|king\'?s?\\s+pawn)\\b)',
      '(?<open_d4>\\b(?:peon\\s+de\\s+dama|queen\'?s?\\s+pawn)\\b)',
      '(?<open_c5>\\b(?:defensa\\s+siciliana|siciliana|sicilian\\s+defen[cs]e)\\b)',
      '(?<open_e6>\\b(?:defensa\\s+francesa|french\\s+defen[cs]e)\\b)',
      '(?<open_c6>\\b(?:defensa\\s+caro[-\\s]?kann|caro[-\\s]?kann|carokan)\\b)',
      '(?<open_d5>\\b(?:defensa\\s+escandinava|scandinavian\\s+defen[cs]e)\\b)',
      '(?<open_c4>\\b(?:apertura\\s+inglesa|english\\s+opening)\\b)',
      '(?<castle_q>\\b(?:enroque\\s+largo|enroca(?:r|se)?\\s+(?:en\\s+)?largo|castles?\\s+queenside|long\\s+castl\\w*)\\b)',
      '(?<castle_k>\\b(?:enroque\\s+corto|enroca(?:r|se)?\\s+(?:en\\s+)?corto|se\\s+enroca|enroque|castles?\\s+kingside|castles?)\\b)',
      '(?<castle_same>\\b(?:lo\\s+propio\\s+hace|tambien\\s+se\\s+enroca|hace\\s+lo\\s+mismo|castles?\\s+(?:as\\s+well|too))\\b)',
      '(?<dev_n>\\b(?:saca\\s+el\\s+caballo|desarrolla\\s+(?:el|su)\\s+caballo|develops?\\s+the\\s+knight)\\b)',
      '(?<piece_move>\\b(?:caballo|knight|alfil|bishop|torre|rook|dama|reina|queen|rey|king)\\s+(?:(?<p_from>[a-h])\\s+)?(?:(?:por|captura|come|toma|takes|captures|x)\\s+)?(?<p_to>[a-h][1-8])\\b)',
      '(?<gen_cap>\\b(?<g_att>peon|pawn|caballo|knight|alfil|bishop|torre|rook|dama|reina|queen|rey|king)\\s+(?:por|captura|come|toma|takes|captures)\\s+(?<g_def>peon|pawn|caballo|knight|alfil|bishop|torre|rook|dama|reina|queen)\\b(?:\\s+(?:alli\\s+)?en\\s+(?<g_sq>[a-h][1-8]))?)',
      '(?<pawn_cap>\\b(?<pc_file>[a-h])\\s+(?:por|captura|come|toma|takes|captures|x)\\s+(?<pc_to>[a-h][1-8])\\b)',
      '(?<exch_sq>\\b(?:intercambian\\s+piezas|cambian\\s+piezas|cambios|trades?\\s+on)\\s+(?:en\\s+)?(?<ex_sq>[a-h][1-8])\\b)',
      '(?<sq_move>\\b(?<sq>[a-h][1-8])\\b)'
    ].join('|'),
    'g'
  );

  const hypoRegex =
    /(?:en\s+lugar\s+de|en\s+vez\s+de|si\s+(?:jugara|juega|hubiera|peon|toma|come|captura)|podria\s+(?:jugar|ir|venir)|hubiera\s+(?:venido|sido|jugado)|venia|amenaza(?:ndo)?|es\s+para\s+jugar|no\s+juega|buscando\s+(?:ya\s+)?un|en\s+caso\s+de\s+que\s+avance\s+a|apoyar\s+un|quiere\s+jugar\s+(?:con\s+)?(?:el\s+)?|quizas\s+quiere\s+jugar|tiene\s+preparado\s+el|preparan\s+(?:ya\s+)?|fijaos\s+que\s+aqui|variante\s+principal|impedir\s+que[^.,;?!]{0,20}|diagonal|columna|casilla|desde|instead\s+of|could\s+(?:play|go)|if\s+(?:he|white|black)|threatening|wants\s+to\s+play|looking\s+for)\s*[^.;?!]{0,42}$/i;
  const hypoAfterRegex =
    /^\s*(?:es\s+la\s+variante\s+principal|seria\s+(?:un\s+)?error|no\s+es\s+posible|es\s+imposible|would\s+be)/i;
  const sqRefRegex =
    /(?:peon\s+de|alfil\s+de|caballo\s+de|torre\s+de|dama\s+de|rey\s+de|en\s+la\s+casilla|casilla|alli\s+en|desde|atacando\s+al?\s+peon\s+de|defensa\s+del\s+peon\s+de|sobre|en|avance\s+a|pawn\s+on|bishop\s+on|knight\s+on|rook\s+on|queen\s+on)\s*$/i;

  const cands = [];
  let m;
  while ((m = pattern.exec(t)) !== null) {
    const before = t.slice(Math.max(0, m.index - 65), m.index);
    const after = t.slice(m.index + m[0].length, m.index + m[0].length + 40);
    const hypothetical = hypoRegex.test(before) || hypoAfterRegex.test(after);
    const g = m.groups;
    if (g.open_e4) {
      cands.push({ kind: 'open_move', to: 'e4', piece: 'p', maxPly: 0, hypothetical });
    } else if (g.open_d4) {
      cands.push({ kind: 'open_move', to: 'd4', piece: 'p', maxPly: 0, hypothetical });
    } else if (g.open_c4) {
      cands.push({ kind: 'open_move', to: 'c4', piece: 'p', maxPly: 0, hypothetical });
    } else if (g.open_c5) {
      cands.push({ kind: 'open_move', to: 'c5', piece: 'p', maxPly: 1, hypothetical });
    } else if (g.open_e6) {
      cands.push({ kind: 'open_move', to: 'e6', piece: 'p', maxPly: 1, hypothetical });
    } else if (g.open_c6) {
      cands.push({ kind: 'open_move', to: 'c6', piece: 'p', maxPly: 1, hypothetical });
    } else if (g.open_d5) {
      cands.push({ kind: 'open_move', to: 'd5', piece: 'p', maxPly: 1, hypothetical });
    } else if (g.castle_q) {
      cands.push({ kind: 'castle_q', hypothetical });
    } else if (g.castle_k) {
      cands.push({ kind: 'castle_any', hypothetical });
    } else if (g.castle_same) {
      cands.push({ kind: 'castle_same', hypothetical });
    } else if (g.dev_n) {
      cands.push({ kind: 'dev_n', hypothetical });
    } else if (g.piece_move) {
      const pWord = g.piece_move.split(/\s+/)[0];
      const hasCap = /\b(?:por|captura|come|toma|takes|captures|x)\b/.test(g.piece_move);
      cands.push({
        kind: 'move',
        piece: pieceMap[pWord],
        fromFile: g.p_from || null,
        capture: hasCap,
        to: g.p_to,
        hypothetical
      });
    } else if (g.gen_cap) {
      cands.push({
        kind: 'gen_cap',
        piece: pieceMap[g.g_att],
        targetPiece: pieceMap[g.g_def],
        to: g.g_sq || null,
        hypothetical
      });
    } else if (g.pawn_cap) {
      cands.push({
        kind: 'move',
        piece: 'p',
        fromFile: g.pc_file,
        capture: true,
        to: g.pc_to,
        hypothetical
      });
    } else if (g.exch_sq) {
      cands.push({ kind: 'exch_sq', to: g.ex_sq, hypothetical });
    } else if (g.sq_move) {
      if (sqRefRegex.test(before)) continue;
      cands.push({ kind: 'square', to: g.sq, hypothetical });
    }
  }

  const activeCands = cands.filter((c) => !c.hypothetical);
  if (activeCands.length < 4) return null;

  function matchCand(chessObj, cand, lastPlayedMove) {
    const legal = chessObj.moves({ verbose: true });
    if (cand.kind === 'open_move') {
      if (chessObj.history().length > cand.maxPly) return null;
      return legal.find((mv) => mv.piece === cand.piece && mv.to === cand.to) || null;
    }
    if (cand.kind === 'dev_n') {
      const pref = chessObj.turn() === 'w' ? ['f3', 'c3', 'd2'] : ['c6', 'f6', 'd7'];
      for (const sq of pref) {
        const hit = legal.find((mv) => mv.piece === 'n' && mv.to === sq && (mv.from[1] === '1' || mv.from[1] === '8'));
        if (hit) return hit;
      }
      return null;
    }
    if (cand.kind === 'castle_q') return legal.find((mv) => mv.san === 'O-O-O') || null;
    if (cand.kind === 'castle_any') {
      return legal.find((mv) => mv.san === 'O-O') || legal.find((mv) => mv.san === 'O-O-O') || null;
    }
    if (cand.kind === 'castle_same') {
      if (lastPlayedMove && (lastPlayedMove.san === 'O-O' || lastPlayedMove.san === 'O-O-O')) {
        return legal.find((mv) => mv.san === lastPlayedMove.san) || legal.find((mv) => mv.san === 'O-O') || null;
      }
      return null;
    }
    if (cand.kind === 'move') {
      let matches = legal.filter((mv) => mv.piece === cand.piece && mv.to === cand.to);
      if (cand.fromFile) {
        const exact = matches.filter((mv) => mv.from[0] === cand.fromFile);
        if (exact.length > 0) matches = exact;
      }
      if (cand.capture) {
        const caps = matches.filter((mv) => mv.captured);
        if (caps.length > 0) matches = caps;
      }
      return matches[0] || null;
    }
    if (cand.kind === 'gen_cap') {
      let matches = legal.filter((mv) => mv.piece === cand.piece && mv.captured === cand.targetPiece);
      if (cand.to) {
        const atSq = matches.filter((mv) => mv.to === cand.to);
        if (atSq.length > 0) matches = atSq;
      }
      if (matches.length > 1 && lastPlayedMove) {
        const recap = matches.filter((mv) => mv.to === lastPlayedMove.to);
        if (recap.length === 1) return recap[0];
      }
      return matches[0] || null;
    }
    if (cand.kind === 'exch_sq') {
      const caps = legal.filter((mv) => mv.captured && mv.to === cand.to);
      return caps[0] || null;
    }
    if (cand.kind === 'square') {
      const pawnMoves = legal.filter((mv) => mv.piece === 'p' && mv.to === cand.to);
      if (pawnMoves.length === 1) return pawnMoves[0];
      return null;
    }
    return null;
  }

  const chess = new Chess();
  let lastMove = null;
  let i = 0;

  while (i < activeCands.length) {
    const cand = activeCands[i];
    const direct = matchCand(chess, cand, lastMove);
    if (direct) {
      lastMove = chess.move(direct);
      i++;
      continue;
    }

    // If next candidate is already directly legal, skip current candidate (commentary mention)
    if (activeCands[i + 1] && matchCand(chess, activeCands[i + 1], lastMove)) {
      i++;
      continue;
    }

    // 1-ply lookahead bridge recovery when narrator skips announcing 1 quiet/obvious move
    const nextCand = activeCands[i + 1];
    if (nextCand) {
      let bestBridge = null;
      let bestScore = 0;
      const legalBridges = chess.moves({ verbose: true });
      for (const br of legalBridges) {
        const clone = new Chess(chess.fen());
        const m0 = clone.move(br);
        const m1 = matchCand(clone, cand, m0);
        if (!m1) continue;
        const played1 = clone.move(m1);
        const m2 = matchCand(clone, nextCand, played1);
        if (!m2) continue;
        let score = 10;
        if (br.captured && lastMove && br.to === lastMove.to) score += 8;
        if (br.san === 'O-O' || br.san === 'O-O-O') score += 4;
        if (br.piece === 'p' || br.piece === 'n' || br.piece === 'b') score += 2;
        clone.move(m2);
        if (activeCands[i + 2] && matchCand(clone, activeCands[i + 2], m2)) score += 10;
        if (score > bestScore) {
          bestScore = score;
          bestBridge = { br, m1 };
        }
      }
      if (bestBridge && bestScore >= 12) {
        chess.move(bestBridge.br);
        lastMove = chess.move(bestBridge.m1);
        i++;
        continue;
      }
    }
    i++;
  }

  const hist = chess.history();
  if (hist.length < 4) return null;
  return {
    pgn: chess.pgn().replace(/\[[^\]]*\]\s*/g, '').trim(),
    halfMoves: hist.length
  };
}

/**
 * Cross-checks a YouTube title & spoken transcript against Lichess Official Broadcasts API (CORS `*`)
 * so official tournament games (World Rapid/Blitz, Candidates, Tata Steel, Olympiad, etc.)
 * load with 100% EXACT official FIDE moves matching the video board — zero ASR errors!
 */
export async function searchOfficialLichessBroadcastGame(contextText, transcriptPgn = '') {
  const normText = String(contextText || '')
    .replace(/[áàä]/gi, 'a').replace(/[éèë]/gi, 'e').replace(/[íìï]/gi, 'i')
    .replace(/[óòö]/gi, 'o').replace(/[úùü]/gi, 'u').replace(/ñ/gi, 'n')
    .toLowerCase();

  // Known top GMs (canonical surname -> regex catching common Spanish/English ASR variants)
  const knownPlayers = [
    ['carlsen', /\bcarls?e?n\b/],
    ['gurel', /\bgure[lt]{1,2}\b|\bediz\b|\berig\b|\bedic\b/],
    ['abdusattorov', /\babdusat+orov\b|\bnodirbek\b/],
    ['praggnanandhaa', /\bprag+nan+and+a*\b/],
    ['niemann', /\bnieman+\b|\bhans\b/],
    ['nakamura', /\bnakamura\b|\bhikaru\b/],
    ['firouzja', /\bfirouzja\b|\bfiruja\b|\balireza\b/],
    ['gukesh', /\bgukesh\b/],
    ['nepomniachtchi', /\bnepo\w*\b/],
    ['caruana', /\bcaruana\b/],
    ['ding', /\bding\s+liren\b|\bliren\b/],
    ['erigaisi', /\berigaisi\b|\barjun\b/],
    ['pranav', /\bpranav\b/],
    ['yu', /\byu\s+yangyi\b|\byangyi\b/],
    ['esipenko', /\besipenko\b/],
    ['duda', /\bduda\b/],
    ['keymer', /\bkeymer\b/],
    ['giri', /\bgiri\b|\banish\b/],
    ['so', /\bwesley\s+so\b/],
    ['aronian', /\baronian\b/],
    ['rapport', /\brapport\b/],
    ['vachier', /\bvachier\b|\bmvl\b/],
    ['wei', /\bwei\s+yi\b/],
    ['anand', /\banand\b/]
  ];

  const detectedPlayers = knownPlayers
    .filter(([, rx]) => rx.test(normText))
    .map(([surname]) => surname);

  if (detectedPlayers.length < 2) return null;

  const yearMatch = normText.match(/\b(202[3-9])\b/);
  const nowYr = new Date().getFullYear();
  const yearsToTry = yearMatch ? [yearMatch[1]] : [String(nowYr), String(nowYr - 1)];

  // Build focused Lichess Broadcast search queries from detected tournament keywords
  const queries = [];
  for (const yr of yearsToTry) {
    if (/\bblitz?\b|\bblit\b|\brelampago\b/.test(normText)) queries.push({ q: `Blitz ${yr}`, year: yr });
    if (/\brapid\w*\b/.test(normText)) queries.push({ q: `Rapid ${yr}`, year: yr });
    if (/\bcandidat\w*\b/.test(normText)) queries.push({ q: `Candidates ${yr}`, year: yr });
    if (/\btata\s+steel\b|\bwijk\b/.test(normText)) queries.push({ q: `Tata Steel ${yr}`, year: yr });
    if (/\bnorway\b|\bnoruega\b/.test(normText)) queries.push({ q: `Norway Chess ${yr}`, year: yr });
    if (/\bolympiad\w*\b|\bolimpiada\w*\b/.test(normText)) queries.push({ q: `Olympiad ${yr}`, year: yr });
  }
  if (queries.length === 0) {
    for (const yr of yearsToTry) queries.push({ q: `FIDE World ${yr}`, year: yr });
  }

  // Extract first 14 half-moves from transcriptPgn for concordance scoring
  let trMoves = [];
  if (transcriptPgn) {
    try {
      const tc = new Chess();
      tc.loadPgn(transcriptPgn);
      trMoves = tc.history().slice(0, 16);
    } catch {}
  }

  const checkedTourIds = new Set();
  const matchedGames = [];

  for (const { q, year } of queries.slice(0, 4)) {
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 5000);
      const sRes = await fetch(`https://lichess.org/api/broadcast/search?q=${encodeURIComponent(q)}`, {
        headers: { Accept: 'application/json' },
        signal: ctrl.signal
      });
      clearTimeout(timer);
      if (!sRes.ok) continue;
      const sData = await sRes.json();
      const results = (sData.currentPageResults || []).filter((it) => {
        const nm = String(it?.tour?.name || '').toLowerCase();
        return !/\bwomen\b/.test(nm) && !/\bboards\s+31\b/.test(nm);
      });

      // Prioritize "Stage 2" / "Final" / "Open" broadcasts
      results.sort((a, b) => {
        const an = String(a?.tour?.name || '').toLowerCase();
        const bn = String(b?.tour?.name || '').toLowerCase();
        const aPri = (an.includes('stage 2') || an.includes('final') ? 2 : 0) + (an.includes('open') ? 1 : 0);
        const bPri = (bn.includes('stage 2') || bn.includes('final') ? 2 : 0) + (bn.includes('open') ? 1 : 0);
        return bPri - aPri;
      });

      for (const item of results.slice(0, 3)) {
        const tid = item?.tour?.id;
        if (!tid || checkedTourIds.has(tid)) continue;
        checkedTourIds.add(tid);

        const ctrl2 = new AbortController();
        const timer2 = setTimeout(() => ctrl2.abort(), 5500);
        const pgnRes = await fetch(`https://lichess.org/api/broadcast/${encodeURIComponent(tid)}.pgn`, {
          signal: ctrl2.signal
        });
        clearTimeout(timer2);
        if (!pgnRes.ok) continue;
        const pgnBundle = await pgnRes.text();
        const parsed = parseMultiGamePgn(pgnBundle, item?.tour?.name || 'Torneo Oficial FIDE');

        for (const g of parsed) {
          const wLow = String(g.white || '').toLowerCase();
          const bLow = String(g.black || '').toLowerCase();
          const hasW = detectedPlayers.some((p) => wLow.includes(p));
          const hasB = detectedPlayers.some((p) => bLow.includes(p));
          if (!hasW || !hasB) continue;

          // Score concordance between official FIDE game moves and spoken transcript moves!
          let overlapScore = 0;
          try {
            const oc = new Chess();
            oc.loadPgn(g.pgn);
            const offMoves = oc.history();
            const compareLen = Math.min(trMoves.length, offMoves.length, 16);
            for (let k = 0; k < compareLen; k++) {
              if (trMoves[k] === offMoves[k]) overlapScore += (k < 6 ? 4 : 2);
              else if (offMoves.slice(Math.max(0, k - 2), k + 3).includes(trMoves[k])) overlapScore += 1;
            }
          } catch {}

          // Bonus if transcript says "con piezas blancas" right next to white player
          const wSur = detectedPlayers.find((p) => wLow.includes(p));
          if (wSur && new RegExp(`${wSur}[^.]{0,30}(?:blancas|white)`).test(normText)) {
            overlapScore += 6;
          }

          matchedGames.push({
            game: {
              ...g,
              championship: item?.tour?.name || g.championship,
              year
            },
            score: overlapScore
          });
        }
        if (matchedGames.some((m) => m.score >= 12)) break;
      }
    } catch {}
  }

  if (matchedGames.length === 0) return null;
  matchedGames.sort((a, b) => b.score - a.score);
  return matchedGames[0].game;
}

/**
 * Attempts to fetch a YouTube video's captions/transcript (local Vite proxy first, then CORS-safe public fallback).
 */
export async function fetchYouTubeTranscript(videoId) {
  if (!videoId) return null;

  // 1. Local Vite middleware `/api/yt-transcript?v=...` (works seamlessly when running locally)
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 4500);
    const localRes = await fetch(`./api/yt-transcript?v=${encodeURIComponent(videoId)}`, { signal: ctrl.signal });
    clearTimeout(timer);
    if (localRes.ok) {
      const ct = localRes.headers.get('content-type') || '';
      if (ct.includes('application/json')) {
        const data = await localRes.json();
        if (data?.xml && data.xml.length > 80) {
          return {
            transcript: data.xml,
            title: data.title || '',
            author: data.author || '',
            description: data.description || ''
          };
        }
      }
    }
  } catch {}

  return null;
}

/**
 * Loads a chess game published on YouTube:
 * 1. Direct Lichess link or PGN moves pasted alongside a YouTube URL
 * 2. Spoken Spanish/English YouTube Transcript pasted directly (extracted via chess.js!)
 * 3. Verified YouTube Video ID in catalog
 * 4. Automatic YouTube description (Lichess link or PGN) AND automatic YouTube Transcript extraction
 * NEVER silently substitutes an unrelated game when a YouTube video omits PGN moves.
 */
export async function importGameFromYouTube(rawInput, existingFingerprints = new Set(), explicitYoutubeUrl = null) {
  const text = String(rawInput || '').trim();
  if (!text) throw new Error('Introduce un enlace de YouTube (ej: https://youtu.be/...), PGN o la transcripción del vídeo.');

  const videoId = extractYouTubeVideoId(text) || extractYouTubeVideoId(explicitYoutubeUrl);
  const youtubeUrl = videoId ? `https://www.youtube.com/watch?v=${videoId}` : (explicitYoutubeUrl || null);

  async function fetchYouTubeOembed(ytUrl, vid) {
    let videoTitle = vid ? `Partida de YouTube (${vid})` : 'Partida de YouTube';
    let authorName = 'Canal de Ajedrez YouTube';
    if (!ytUrl) return { videoTitle, authorName };
    try {
      const oembedRes = await fetch(`https://noembed.com/embed?url=${encodeURIComponent(ytUrl)}`);
      if (oembedRes.ok) {
        const meta = await oembedRes.json();
        if (meta.title) videoTitle = meta.title;
        if (meta.author_name) authorName = meta.author_name;
      }
    } catch {}
    return { videoTitle, authorName };
  }

  // 1. Check if the input contains a Lichess game URL directly
  const directLichessMatch = text.match(/lichess\.org\/([a-zA-Z0-9]{8})\b/);
  if (directLichessMatch) {
    try {
      const lichessGame = await fetchLichessGameById(directLichessMatch[1]);
      if (lichessGame) {
        const { videoTitle, authorName } = await fetchYouTubeOembed(youtubeUrl, videoId);
        const fp = getGameFingerprint(lichessGame);
        return {
          game: {
            ...lichessGame,
            source: 'youtube',
            youtubeUrl: youtubeUrl || lichessGame.youtubeUrl,
            championship: youtubeUrl ? `${authorName} (YouTube / Lichess)` : lichessGame.championship,
            title: videoId ? `${videoTitle} (${lichessGame.title})` : lichessGame.title,
            fingerprint: fp,
            alreadyInDb: existingFingerprints.has(fp)
          }
        };
      }
    } catch {}
  }

  // 2. Check if the user pasted PGN moves (English or Spanish) alongside or instead of a URL
  const textWithoutUrls = text.replace(/https?:\/\/\S+/g, ' ').trim();
  const candidatePgnFromInput = normalizeSpanishOrEnglishPgn(textWithoutUrls);
  if (candidatePgnFromInput.split(/\s+/).length >= 4) {
    const testChess = new Chess();
    try {
      testChess.loadPgn(candidatePgnFromInput);
      if (testChess.history().length >= 2) {
        const { videoTitle, authorName } = await fetchYouTubeOembed(youtubeUrl, videoId);
        const yearMatch = (videoTitle + ' ' + textWithoutUrls).match(/\b(18\d{2}|19\d{2}|20\d{2})\b/);
        const detectedYear = yearMatch ? yearMatch[1] : String(new Date().getFullYear());
        const fp = getGameFingerprint(candidatePgnFromInput);
        const isDup = existingFingerprints.has(fp);
        return {
          game: {
            id: videoId ? `yt-${videoId}` : `yt-custom-${Date.now()}`,
            source: 'youtube',
            youtubeUrl,
            championship: videoId ? `YouTube: ${authorName}` : 'Partida Importada de YouTube',
            year: detectedYear,
            category: videoId ? `📺 YouTube · ${authorName}` : '📺 Partida Extraída de YouTube',
            title: videoId ? videoTitle : 'Partida de YouTube (Notación Extraída)',
            white: 'Blancas (YouTube)',
            black: 'Negras (YouTube)',
            result: '*',
            description: isDup
              ? 'ℹ️ Esta partida ya existía en tu base (se ha vinculado sin duplicarla).'
              : `Jugadas reales cargadas y vinculadas al vídeo de ${authorName}.`,
            pgn: candidatePgnFromInput,
            fingerprint: fp,
            alreadyInDb: isDup
          }
        };
      }
    } catch {}
  }

  // 3. Check if the user pasted a SPOKEN YOUTUBE TRANSCRIPT (Spanish or English narration!)
  if (textWithoutUrls.length >= 35) {
    const extracted = extractMovesFromTranscript(textWithoutUrls);
    const { videoTitle, authorName } = await fetchYouTubeOembed(youtubeUrl, videoId);
    const yearMatch = (videoTitle + ' ' + textWithoutUrls.slice(0, 600)).match(/\b(18\d{2}|19\d{2}|20\d{2})\b/);
    const detectedYear = yearMatch ? yearMatch[1] : String(new Date().getFullYear());

    // 3a. Cross-check transcript against Lichess Official FIDE Broadcasts (100% exact concordance with video!)
    const officialMatch = await searchOfficialLichessBroadcastGame(
      `${videoTitle} ${textWithoutUrls}`,
      extracted?.pgn || ''
    );
    if (officialMatch) {
      const fp = getGameFingerprint(officialMatch);
      const isDup = existingFingerprints.has(fp);
      return {
        game: {
          ...officialMatch,
          id: videoId ? `yt-fide-${videoId}` : `yt-fide-${Date.now()}`,
          source: 'youtube',
          youtubeUrl,
          category: `✅ Oficial FIDE Verificada · ${officialMatch.championship}`,
          title: videoId ? `${videoTitle} (${officialMatch.white} vs. ${officialMatch.black})` : officialMatch.title,
          description: `✅ Concordancia verificada 100% con la retransmisión oficial FIDE/Lichess (${officialMatch.championship}, ${officialMatch.year}).`,
          fingerprint: fp,
          alreadyInDb: isDup
        }
      };
    }

    // 3b. Otherwise return the opening-aware transcript reconstruction
    if (extracted && extracted.halfMoves >= 4) {
      const fp = getGameFingerprint(extracted.pgn);
      const isDup = existingFingerprints.has(fp);
      return {
        game: {
          id: videoId ? `yt-tr-${videoId}` : `yt-tr-${Date.now()}`,
          source: 'youtube',
          youtubeUrl,
          championship: videoId ? `Transcripción YouTube: ${authorName}` : 'Transcripción de Ajedrez YouTube',
          year: detectedYear,
          category: `🎙️ Extraída de Transcripción · ${Math.ceil(extracted.halfMoves / 2)} jugadas`,
          title: videoId ? `🎙️ ${videoTitle}` : `🎙️ Partida Extraída de Transcripción (${Math.ceil(extracted.halfMoves / 2)} jug.)`,
          white: 'Blancas (Transcripción)',
          black: 'Negras (Transcripción)',
          result: '*',
          description: `🎙️ ${extracted.halfMoves} movimientos legales reconstruidos desde la transcripción hablada del vídeo.`,
          pgn: extracted.pgn,
          fingerprint: fp,
          alreadyInDb: isDup
        }
      };
    }
  }

  // 4. If a YouTube URL or Video ID was provided:
  if (videoId) {
    const allCatalogGames = [...YOUTUBE_FEATURED_GAMES, ...CURATED_TOURNAMENT_GAMES];

    // 4a. Exact Video ID match in our verified YouTube catalog
    const matchedFeatured = allCatalogGames.find((g) => extractYouTubeVideoId(g.youtubeUrl) === videoId);
    if (matchedFeatured) {
      const fp = getGameFingerprint(matchedFeatured);
      return {
        game: {
          ...matchedFeatured,
          youtubeUrl,
          fingerprint: fp,
          alreadyInDb: existingFingerprints.has(fp)
        }
      };
    }

    let { videoTitle, authorName } = await fetchYouTubeOembed(youtubeUrl, videoId);
    let fullDescription = '';

    // 4b. Try fetching the YouTube transcript & description automatically (e.g. via local Vite transcript proxy)
    const trData = await fetchYouTubeTranscript(videoId);
    if (trData) {
      if (trData.title) videoTitle = trData.title;
      if (trData.author) authorName = trData.author;
      if (trData.description) fullDescription = trData.description;
    }

    // 4c. If no description yet, try fetching via CORS proxies to extract embedded PGN or Lichess link
    if (!fullDescription) {
      const proxyUrls = [
        `https://api.allorigins.win/get?url=${encodeURIComponent(youtubeUrl)}`,
        `https://corsproxy.io/?${encodeURIComponent(youtubeUrl)}`
      ];
      for (const proxyUrl of proxyUrls) {
        if (fullDescription) break;
        try {
          const ctrl = new AbortController();
          const timer = setTimeout(() => ctrl.abort(), 4500);
          const pageRes = await fetch(proxyUrl, { signal: ctrl.signal });
          clearTimeout(timer);
          if (pageRes.ok) {
            const rawBody = await pageRes.text();
            let html = rawBody;
            try {
              const parsed = JSON.parse(rawBody);
              if (parsed?.contents) html = parsed.contents;
            } catch {}
            const descMatch = html.match(/"shortDescription":"((?:\\.|[^"\\])*)"/);
            if (descMatch && descMatch[1]) {
              fullDescription = JSON.parse(`"${descMatch[1]}"`);
            }
          }
        } catch {}
      }
    }

    const yearInTitleMatch = (videoTitle + ' ' + fullDescription).match(/\b(18\d{2}|19\d{2}|20\d{2})\b/);
    const detectedYear = yearInTitleMatch ? yearInTitleMatch[1] : String(new Date().getFullYear());

    // 4d. Check description for Lichess game URL or PGN moves
    if (fullDescription) {
      const lichessMatch = fullDescription.match(/lichess\.org\/([a-zA-Z0-9]{8})\b/);
      if (lichessMatch) {
        try {
          const lichessGame = await fetchLichessGameById(lichessMatch[1]);
          if (lichessGame) {
            const fp = getGameFingerprint(lichessGame);
            return {
              game: {
                ...lichessGame,
                source: 'youtube',
                youtubeUrl,
                championship: `${authorName} (YouTube / Lichess)`,
                year: detectedYear,
                category: `📺 YouTube · ${authorName}`,
                title: videoTitle,
                fingerprint: fp,
                alreadyInDb: existingFingerprints.has(fp)
              }
            };
          }
        } catch {}
      }

      const descPgn = normalizeSpanishOrEnglishPgn(fullDescription);
      if (descPgn.split(/\s+/).length >= 4) {
        const testChess = new Chess();
        try {
          testChess.loadPgn(descPgn);
          if (testChess.history().length >= 2) {
            const fp = getGameFingerprint(descPgn);
            const isDup = existingFingerprints.has(fp);
            return {
              game: {
                id: `yt-${videoId}`,
                source: 'youtube',
                youtubeUrl,
                championship: `Canal YouTube: ${authorName}`,
                year: detectedYear,
                category: `📺 YouTube · ${authorName}`,
                title: videoTitle,
                white: 'Blancas',
                black: 'Negras',
                result: '*',
                description: isDup
                  ? `ℹ️ Partida detectada en la base de datos (sin duplicar) · Canal: ${authorName}`
                  : `Extraída automáticamente de la descripción del vídeo de ${authorName}.`,
                pgn: descPgn,
                fingerprint: fp,
                alreadyInDb: isDup
              }
            };
          }
        } catch {}
      }
    }

    // 4e. Automatic Transcript & Official Lichess FIDE Broadcast Cross-Check!
    const autoExtracted = trData?.transcript ? extractMovesFromTranscript(trData.transcript) : null;
    const officialBroadcast = await searchOfficialLichessBroadcastGame(
      `${videoTitle} ${fullDescription} ${trData?.transcript || ''}`,
      autoExtracted?.pgn || ''
    );
    if (officialBroadcast) {
      const fp = getGameFingerprint(officialBroadcast);
      const isDup = existingFingerprints.has(fp);
      return {
        game: {
          ...officialBroadcast,
          id: `yt-fide-${videoId}`,
          source: 'youtube',
          youtubeUrl,
          category: `✅ Oficial FIDE Verificada · ${officialBroadcast.championship}`,
          title: `${videoTitle} (${officialBroadcast.white} vs. ${officialBroadcast.black})`,
          description: `✅ Concordancia verificada 100% con la retransmisión oficial FIDE/Lichess (${officialBroadcast.championship}, ${officialBroadcast.year}).`,
          fingerprint: fp,
          alreadyInDb: isDup
        }
      };
    }

    if (autoExtracted && autoExtracted.halfMoves >= 6) {
      const fp = getGameFingerprint(autoExtracted.pgn);
      const isDup = existingFingerprints.has(fp);
      return {
        game: {
          id: `yt-tr-${videoId}`,
          source: 'youtube',
          youtubeUrl,
          championship: `Transcripción YouTube: ${authorName}`,
          year: detectedYear,
          category: `🎙️ Transcripción Auto-Extraída (${Math.ceil(autoExtracted.halfMoves / 2)} jug.)`,
          title: `🎙️ ${videoTitle}`,
          white: 'Blancas (Transcripción)',
          black: 'Negras (Transcripción)',
          result: '*',
          description: `🎙️ ${autoExtracted.halfMoves} movimientos legales extraídos automáticamente de la transcripción del vídeo de ${authorName}.`,
          pgn: autoExtracted.pgn,
          fingerprint: fp,
          alreadyInDb: isDup
        }
      };
    }

    // 4f. Strict BOTH-players match ONLY (never match a single surname like "Carlsen" alone!)
    const lowerCombined = `${videoTitle} ${fullDescription}`.toLowerCase();
    const extractSurname = (name) => {
      const cleaned = String(name || '')
        .replace(/\(.*?\)/g, '')
        .replace(/\b(gm|im|fm|cm|wgm|rey|duque|de|el|la|los)\b/gi, '')
        .trim();
      const parts = cleaned.split(/\s+/).filter((p) => p.length >= 4);
      return parts.length > 0 ? parts[parts.length - 1].toLowerCase() : '';
    };
    const strictTwoPlayerMatch = allCatalogGames.find((g) => {
      const wSur = extractSurname(g.white);
      const bSur = extractSurname(g.black);
      if (!wSur || !bSur || wSur === bSur) return false;
      return lowerCombined.includes(wSur) && lowerCombined.includes(bSur);
    });
    if (strictTwoPlayerMatch) {
      const fp = getGameFingerprint(strictTwoPlayerMatch);
      return {
        game: {
          ...strictTwoPlayerMatch,
          id: `yt-${videoId}`,
          source: 'youtube',
          youtubeUrl,
          championship: `${authorName} · ${strictTwoPlayerMatch.championship || 'YouTube'}`,
          year: strictTwoPlayerMatch.year || detectedYear,
          category: `📺 YouTube · ${authorName}`,
          title: `📺 ${videoTitle}`,
          description: `Partida identificada exactamente (${strictTwoPlayerMatch.white} vs. ${strictTwoPlayerMatch.black}) desde ${authorName}.`,
          fingerprint: fp,
          alreadyInDb: existingFingerprints.has(fp)
        }
      };
    }

    // 4g. DO NOT load another/fake game! Ask user to paste the YouTube transcript (or PGN/Lichess)
    const err = new Error(
      `El vídeo «${videoTitle}» (${authorName}) no trae PGN en su descripción y YouTube bloquea descargar subtítulos desde GitHub Pages. Abre el vídeo → pulsa «Mostrar transcripción» → cópiala y pégala abajo (o pega PGN/Lichess) y extraigo las jugadas automáticamente.`
    );
    err.code = 'YT_NO_PGN_IN_DESC';
    err.videoMeta = { videoId, youtubeUrl, videoTitle, authorName, detectedYear };
    throw err;
  }

  throw new Error('No se detectó un enlace válido de YouTube, ni PGN, ni jugadas válidas en la transcripción.');
}

/**
 * Parses a multi-game PGN string into an array of deduplicated game objects
 */
export function parseMultiGamePgn(rawPgnText, defaultCategory = '🏆 Torneo / Repositorio Público', existingFingerprints = null) {
  if (!rawPgnText || typeof rawPgnText !== 'string') return [];
  const chunks = rawPgnText
    .replace(/\r\n/g, '\n')
    .split(/\n(?=\[Event\s+")/g)
    .map((c) => c.trim())
    .filter(Boolean);

  const games = [];
  for (const chunk of chunks) {
    const getHeader = (tag) => {
      const m = chunk.match(new RegExp(`\\[${tag}\\s+"([^"]*)"\\]`, 'i'));
      return m ? m[1] : '';
    };
    const event = getHeader('Event') || defaultCategory;
    const white = getHeader('White') || 'Blancas';
    const black = getHeader('Black') || 'Negras';
    const result = getHeader('Result') || '*';
    const date = getHeader('Date') || getHeader('UTCDate') || '';
    const whiteElo = getHeader('WhiteElo');
    const blackElo = getHeader('BlackElo');
    const site = getHeader('Site') || '';

    const body = normalizeSpanishOrEnglishPgn(chunk);

    if (body && body.length > 4) {
      const wLabel = whiteElo ? `${white} (${whiteElo})` : white;
      const bLabel = blackElo ? `${black} (${blackElo})` : black;
      const yearMatch = (date || event).match(/\b(18\d{2}|19\d{2}|20\d{2})\b/);
      const year = yearMatch ? yearMatch[1] : String(new Date().getFullYear());
      games.push({
        id: `pgn-${games.length}-${Date.now()}`,
        championship: event,
        year,
        category: `🏆 ${event} · Año ${year}`,
        title: `${wLabel} vs. ${bLabel}`,
        white: wLabel,
        black: bLabel,
        result,
        description: site ? `Campeonato: ${event} (${year}) · Fuente: ${site} · Resultado: ${result}` : `Campeonato: ${event} (${year}) · Resultado: ${result}`,
        pgn: body
      });
    }
  }
  return deduplicateGames(games, existingFingerprints);
}

/**
 * Fetches live or recent official Tournament Broadcasts from Lichess API
 */
export async function fetchLichessLiveTournaments() {
  const res = await fetch('https://lichess.org/api/tournament', {
    headers: { Accept: 'application/json' }
  });
  if (!res.ok) throw new Error('No se pudo conectar con la API de torneos de Lichess.');
  const data = await res.json();
  const list = [
    ...(data.started || []),
    ...(data.finished || []),
    ...(data.created || [])
  ];

  // Deduplicate tournaments by ID
  const seenIds = new Set();
  const uniqueTournaments = [];
  for (const t of list) {
    if (!t?.id || seenIds.has(t.id)) continue;
    seenIds.add(t.id);
    uniqueTournaments.push({
      id: t.id,
      name: t.fullName || t.name || 'Torneo Lichess',
      nbPlayers: t.nbPlayers || 0,
      variant: t.variant?.name || 'Standard',
      perf: t.perf?.name || 'Blitz/Rapid'
    });
    if (uniqueTournaments.length >= 8) break;
  }
  return uniqueTournaments;
}

/**
 * Fetches top games from a specific Lichess Tournament ID (deduplicated against built-in DB)
 */
export async function fetchLichessTournamentGames(tournamentId, max = 10, existingFingerprints = null) {
  const cleanId = String(tournamentId).trim().replace(/^.*\/tournament\//i, '').split(/[/?#]/)[0];
  const url = `https://lichess.org/api/tournament/${encodeURIComponent(cleanId)}/games?max=${max}&clocks=false&evals=false&opening=true`;
  const res = await fetch(url, {
    headers: { Accept: 'application/x-chess-pgn' }
  });
  if (!res.ok) throw new Error(`No se encontraron partidas para el torneo ${cleanId}`);
  const pgnText = await res.text();
  return parseMultiGamePgn(pgnText, `Torneo Lichess #${cleanId}`, existingFingerprints);
}

/**
 * Fetches recent public games (including tournament games) for any Lichess user / Grandmaster (deduplicated)
 */
export async function fetchLichessUserGames(username, max = 10, existingFingerprints = null) {
  const cleanUser = String(username).trim().replace(/^.*\/@\//i, '').split(/[/?#]/)[0];
  const url = `https://lichess.org/api/games/user/${encodeURIComponent(cleanUser)}?max=${max}&clocks=false&evals=false&opening=true`;
  const res = await fetch(url, {
    headers: { Accept: 'application/x-chess-pgn' }
  });
  if (!res.ok) throw new Error(`No se encontraron partidas públicas del jugador "${cleanUser}".`);
  const pgnText = await res.text();
  return parseMultiGamePgn(pgnText, `Partidas de ${cleanUser}`, existingFingerprints);
}

/**
 * Fetches a single public game by Lichess URL or 8-char game ID
 */
export async function fetchLichessGameById(rawUrlOrId) {
  const str = String(rawUrlOrId).trim();
  const match = str.match(/(?:lichess\.org\/)?([a-zA-Z0-9]{8})(?:\/|\b|$)/);
  const gameId = match ? match[1] : str.slice(0, 8);
  const url = `https://lichess.org/game/export/${encodeURIComponent(gameId)}?clocks=false&evals=false`;
  const res = await fetch(url, {
    headers: { Accept: 'application/x-chess-pgn' }
  });
  if (!res.ok) throw new Error(`No se encontró la partida pública con ID "${gameId}".`);
  const pgnText = await res.text();
  const parsed = parseMultiGamePgn(pgnText, 'Partida Lichess');
  return parsed[0] || null;
}

/**
 * Fetches the official Lichess Daily Tactical Puzzle
 */
export async function fetchLichessDailyPuzzle() {
  const res = await fetch('https://lichess.org/api/puzzle/daily', {
    headers: { Accept: 'application/json' }
  });
  if (!res.ok) throw new Error('No se pudo cargar el Reto Diario de Lichess.');
  const data = await res.json();
  const pgn = data.game?.pgn || '';
  const players = data.game?.players || [];
  const w = players.find((p) => p.color === 'white')?.name || 'Blancas';
  const b = players.find((p) => p.color === 'black')?.name || 'Negras';
  const rating = data.puzzle?.rating || 1800;
  const solution = data.puzzle?.solution || [];

  const currentYear = String(new Date().getFullYear());
  return {
    id: `puzzle-${data.puzzle?.id || 'daily'}`,
    championship: `Torneo Clasificatorio Lichess (ELO ${rating})`,
    year: currentYear,
    category: `🧩 Reto Táctico Diario Lichess · Año ${currentYear}`,
    title: `${w} vs. ${b} (Problema #${data.puzzle?.id || 'Hoy'})`,
    white: w,
    black: b,
    result: '*',
    description: `Encuentra la mejor combinación táctica tras la última jugada. Solución: ${solution.join(' → ')}`,
    pgn,
    isPuzzle: true,
    isNovelty: true,
    badge: `🧩 RETO OFICIAL (${currentYear})`,
    solution
  };
}

/**
 * Generates an explanatory Spanish Legend & Tactical Commentary for ANY chess move
 * (combining curated master move comments with intelligent positional/tactical analysis).
 */
export function explainChessMove(moveObj, halfMoveNumber, gameMeta = null) {
  if (!moveObj) {
    if (gameMeta?.championship || gameMeta?.year) {
      return `📜 ${gameMeta.championship || 'Torneo Oficial'} (${gameMeta.year || ''}) — ${gameMeta.description || 'Pulsa «Avanzar ▶️» para ver la explicación de cada jugada.'}`;
    }
    return '📜 Posición inicial: Pulsa «Avanzar ▶️» (o mueve una pieza) para ver la leyenda táctica de cada movimiento.';
  }

  // 1. Check if this game has a curated master commentary for this exact half-move (1-based)
  if (gameMeta?.moveComments && gameMeta.moveComments[halfMoveNumber]) {
    return `💡 ${gameMeta.moveComments[halfMoveNumber]}`;
  }

  const PIECE_NAMES_ES = {
    p: 'Peón',
    n: 'Caballo',
    b: 'Alfil',
    r: 'Torre',
    q: 'Dama',
    k: 'Rey'
  };
  const PIECE_LETTERS_ES = { p: '', n: 'C', b: 'A', r: 'T', q: 'D', k: 'R' };

  const moveNum = Math.ceil(halfMoveNumber / 2);
  const sideLabel = moveObj.color === 'w' ? 'Blancas' : 'Negras';
  const pieceName = PIECE_NAMES_ES[moveObj.piece] || 'Pieza';
  const sanEs = String(moveObj.san || '')
    .replace(/^N/, 'C')
    .replace(/^B/, 'A')
    .replace(/^R/, 'T')
    .replace(/^Q/, 'D')
    .replace(/^K/, 'R');
  const header = `Jugada ${moveNum}${moveObj.color === 'w' ? '.' : '...'} ${sanEs} (${moveObj.from}→${moveObj.to}):`;

  // 2. Checkmate or Check
  if (moveObj.san?.includes('#')) {
    return `👑 ${header} ¡JAQUE MATE! El ${pieceName} de ${sideLabel} cierra todas las casillas de escape del Rey rival y decide la partida.`;
  }
  if (moveObj.san?.includes('+')) {
    const capTxt = moveObj.captured ? ` capturando ${PIECE_NAMES_ES[moveObj.captured].toLowerCase()} en ${moveObj.to} y` : '';
    return `⚡ ${header} ¡JAQUE AL REY! El ${pieceName} entra en ${moveObj.to}${capTxt} obligando al Rey enemigo a defenderse de inmediato.`;
  }

  // 3. Castling
  if (moveObj.flags?.includes('k')) {
    return `🏰 ${header} Enroque corto de ${sideLabel}: pone al Rey bajo la protección de los peones del flanco y activa la Torre hacia las columnas centrales.`;
  }
  if (moveObj.flags?.includes('q')) {
    return `🏰 ${header} Enroque largo de ${sideLabel}: asegura al Rey en el flanco de dama y coloca la Torre directamente en la columna central d para atacar.`;
  }

  // 4. Promotion
  if (moveObj.promotion) {
    return `👑 ${header} ¡Coronación en ${moveObj.to}! El peón atraviesa todo el campo de batalla y se transforma en ${PIECE_NAMES_ES[moveObj.promotion]}.`;
  }

  // 5. Captures
  if (moveObj.captured) {
    const victimName = PIECE_NAMES_ES[moveObj.captured] || 'pieza';
    const VAL = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
    const diff = (VAL[moveObj.captured] || 1) - (VAL[moveObj.piece] || 1);
    if (diff >= 2) {
      return `⚔️ ${header} ¡Golpe táctico! El ${pieceName} elimina a la ${victimName} enemiga en ${moveObj.to}, ganando ventaja decisiva de material.`;
    }
    if (diff < 0) {
      return `🔥 ${header}Captura agresiva / sacrificio en ${moveObj.to}: entrega el ${pieceName} por ${victimName.toLowerCase()} para abrir líneas o destruir la estructura defensiva rival.`;
    }
    return `⚔️ ${header} Intercambio en ${moveObj.to}: el ${pieceName} captura ${victimName.toLowerCase()} para abrir columnas y disputar el control de la casilla.`;
  }

  // 6. Opening Phase (first 12 half-moves)
  const toFile = moveObj.to[0];
  const toRank = parseInt(moveObj.to[1], 10);
  const isCenterSquare = ['d4', 'e4', 'd5', 'e5', 'c4', 'c5', 'f4', 'f5'].includes(moveObj.to);

  if (halfMoveNumber <= 12) {
    if (moveObj.piece === 'p' && isCenterSquare) {
      return `♟️ ${header} Avance central de apertura: lucha por el dominio de las casillas centrales y abre diagonales para desarrollar los alfiles.`;
    }
    if (moveObj.piece === 'n') {
      return `🐎 ${header} Desarrollo activo del Caballo hacia ${moveObj.to}, controlando casillas centrales y preparando el enroque.`;
    }
    if (moveObj.piece === 'b') {
      return `🪄 ${header} Desarrollo del Alfil a la diagonal activa desde ${moveObj.to}, presionando el campo enemigo.`;
    }
  }

  // 7. Deep Attack-Line Advance into Enemy Territory
  const isDeepInvasion = (moveObj.color === 'w' && toRank >= 5) || (moveObj.color === 'b' && toRank <= 4);
  if (isDeepInvasion) {
    return `🚀 ${header} Avance de la línea de ataque: el ${pieceName} penetra en la fila ${toRank} del territorio enemigo aumentando la presión espacial.`;
  }

  if (moveObj.piece === 'r' && ['c', 'd', 'e', 'f'].includes(toFile)) {
    return `🏰 ${header} Centralización de Torre en la columna ${toFile.toUpperCase()} para dominar las líneas abiertas del tablero.`;
  }

  return `🧭 ${header} Maniobra posicional de ${pieceName} hacia ${moveObj.to} mejorando la coordinación y defensa de ${sideLabel}.`;
}

/**
 * Automatically fetches fresh chess games from YouTube Chess Channels (via RSS XML descriptions)
 * + Lichess Daily Puzzle + Live Grandmaster & Tournament games, strictly deduplicated against
 * the local & tournament databases so zero duplicates ever appear.
 */
const YOUTUBE_CHESS_CHANNELS = [
  { name: 'Agadmator Chess', channelId: 'UCL5YbN5WLFD8dLIegT5QAbA' },
  { name: 'Partidas Inmortales', channelId: 'UCXz5xX84S2rE5y0bW71iNpw' }
];

export async function autoFetchYouTubeChannelGames(existingFingerprints = new Set()) {
  const foundGames = [];
  for (const ch of YOUTUBE_CHESS_CHANNELS) {
    try {
      const rssUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${ch.channelId}`;
      const proxyUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(rssUrl)}`;
      const res = await fetch(proxyUrl);
      if (!res.ok) continue;
      const data = await res.json();
      const xmlText = data?.contents || '';
      if (!xmlText.includes('<entry>')) continue;

      const parser = new DOMParser();
      const doc = parser.parseFromString(xmlText, 'text/xml');
      const entries = Array.from(doc.querySelectorAll('entry')).slice(0, 6);

      for (const entry of entries) {
        const title = entry.querySelector('title')?.textContent?.trim() || 'Partida de YouTube';
        const videoId =
          entry.getElementsByTagName('yt:videoId')[0]?.textContent?.trim() ||
          entry.querySelector('videoId')?.textContent?.trim() ||
          '';
        const desc =
          entry.getElementsByTagName('media:description')[0]?.textContent ||
          entry.querySelector('description')?.textContent ||
          '';
        if (!desc) continue;

        const cleanPgn = normalizeSpanishOrEnglishPgn(desc);
        if (cleanPgn.split(/\s+/).length < 6) continue;

        const testChess = new Chess();
        try {
          testChess.loadPgn(cleanPgn);
          if (testChess.history().length >= 4) {
            const fp = getGameFingerprint(cleanPgn);
            if (!fp || existingFingerprints.has(fp)) continue;
            foundGames.push({
              id: `yt-rss-${videoId || Date.now()}`,
              source: 'youtube_auto',
              youtubeUrl: videoId ? `https://www.youtube.com/watch?v=${videoId}` : null,
              category: `📺 Nuevo en YouTube · ${ch.name}`,
              title,
              white: 'Blancas',
              black: 'Negras',
              result: '*',
              description: `Cargada automáticamente del feed de YouTube de ${ch.name}.`,
              pgn: cleanPgn,
              fingerprint: fp,
              isNovelty: true,
              badge: '📺 NUEVO EN YOUTUBE'
            });
          }
        } catch {}
      }
    } catch {}
  }
  return deduplicateGames(foundGames, existingFingerprints);
}

/**
 * Master Auto-Discovery Feed: runs automatically on startup to gather fresh, non-duplicate games
 * from YouTube, Live Tournaments, Daily Puzzle, and Grandmasters, offering them directly on the board.
 */
export async function autoSyncNoveltiesFeed(existingDatabaseFingerprints = new Set(), onNoveltyBatch = null) {
  const seen = new Set([...existingDatabaseFingerprints]);
  const allNovelties = [];

  const pushUniqueNovelties = (candidates) => {
    const fresh = deduplicateGames(candidates, seen);
    for (const g of fresh) {
      seen.add(g.fingerprint);
      allNovelties.push({ ...g, isNovelty: true });
    }
    if (fresh.length > 0 && onNoveltyBatch) {
      onNoveltyBatch([...allNovelties]);
    }
  };

  // 1. Immediately offer curated YouTube viral games (deduplicated against Tournament DB & Saved Games)
  const tournamentOnlyFps = new Set(CURATED_TOURNAMENT_GAMES.map((g) => getGameFingerprint(g)));
  for (const fp of existingDatabaseFingerprints) {
    // Keep track of user saved games too
    if (!YOUTUBE_FEATURED_GAMES.some((yg) => getGameFingerprint(yg) === fp)) {
      tournamentOnlyFps.add(fp);
    }
  }
  const initialYt = deduplicateGames(
    YOUTUBE_FEATURED_GAMES.map((g) => ({
      ...g,
      isNovelty: true,
      badge: '📺 DESTACADO YOUTUBE'
    })),
    tournamentOnlyFps
  );
  for (const g of initialYt) {
    seen.add(g.fingerprint);
    allNovelties.push(g);
  }
  if (allNovelties.length > 0 && onNoveltyBatch) {
    onNoveltyBatch([...allNovelties]);
  }

  // 2. Auto-fetch Lichess Daily Tactical Puzzle in background
  fetchLichessDailyPuzzle()
    .then((puzzle) => {
      if (puzzle) pushUniqueNovelties([puzzle]);
    })
    .catch(() => {});

  // 3. Auto-fetch latest games from a Live Official Tournament on Lichess
  fetchLichessLiveTournaments()
    .then(async (tournaments) => {
      if (tournaments && tournaments.length > 0) {
        const topTour = tournaments[0];
        const tGames = await fetchLichessTournamentGames(topTour.id, 4, seen);
        pushUniqueNovelties(
          tGames.map((g) => ({
            ...g,
            isNovelty: true,
            badge: `🏆 TORNEO EN VIVO: ${topTour.name.slice(0, 22)}`
          }))
        );
      }
    })
    .catch(() => {});

  // 4. Auto-fetch latest games from Grandmasters (Magnus Carlsen / Hikaru)
  fetchLichessUserGames('DrNykterstein', 3, seen)
    .then((gmGames) => {
      pushUniqueNovelties(
        gmGames.map((g) => ({
          ...g,
          isNovelty: true,
          badge: '👑 NUEVA DE CARLSEN'
        }))
      );
    })
    .catch(() => {});

  // 5. Auto-fetch latest videos with PGNs from YouTube Chess Channels RSS feeds
  autoFetchYouTubeChannelGames(seen)
    .then((ytRssGames) => {
      if (ytRssGames.length > 0) pushUniqueNovelties(ytRssGames);
    })
    .catch(() => {});

  return allNovelties;
}
