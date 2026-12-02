import { existsSync, readFileSync } from 'node:fs';

// Contenido de la presentación. Lo leen Astro (index.astro) y el generador del PPT (ppt/generar.py).
// Lienzo de 1600 x 900. `step` = clic en el que aparece; `d` = retraso en ms.
// Guion local opcional (notas.json, fuera de git)
const notas = existsSync('notas.json') ? JSON.parse(readFileSync('notas.json', 'utf8')) : {};
const t = (x, y, w, text, size, o = {}) => ({ k: 'text', x, y, w, text, size, h: Math.ceil(size * 1.25 * String(text).split('\n').length), ...o });
const serif = { serif: true }, mut = { color: 'mut' }, verde = { color: 'verde' };
const titulo = (text, o = {}) => t(120, 84, 1360, text, 54, { serif: true, title: true, ...o });
const fuente = (text) => t(120, 846, 900, text, 16, mut);
const linea = (x1, y1, x2, y2, o = {}) => ({ k: 'line', x1, y1, x2, y2, w: 2, ...o });
const barra = (x, y, w, h, o = {}) => ({ k: 'rect', x, y, w, h, color: 'ink', ...o });
const punto = (cx, cy, r, o = {}) => ({ k: 'dot', cx, cy, r, ...o });
const flecha = (x1, y1, x2, y2, o = {}) => linea(x1, y1, x2, y2, { punta: true, ...o });
// Contenedor de arquitectura: `fuera` = externo (solo borde), `centro` = resaltado
const caja = (x, y, w, n, v, { step = 0, d = 0, fuera, centro, alto = 120 } = {}) => [
  barra(x, y, w, alto, { color: fuera ? 'soft' : centro ? 'verde' : 'burbuja', hueco: fuera, radio: 16, step, d }),
  t(x, y + alto / 2 - 38, w, n, 30, { ...serif, align: 'c', color: centro ? 'bg' : 'ink', step, d: d + 150 }),
  t(x, y + alto / 2 + 4, w, v, 26, { align: 'c', color: centro ? 'bg' : 'mut', step, d: d + 150 }),
];
const col = (n, f) => Array.from({ length: n }, (_, i) => f(i)).flat();

// Línea de tiempo: puntos unidos que aparecen uno por uno
const camino = (y, xs, textos, { step = 0, porClic = false, size = 36, w = 400 } = {}) => xs.flatMap((x, i) => {
  const s = porClic ? step + i : step, d = porClic ? 0 : i * 300;
  return [
    ...(i ? [linea(xs[i - 1] + 14, y, x - 14, y, { step: s, d })] : []),
    punto(x, y, 14, { step: s, d: d + 250 }),
    t(x - 14, y + 34, w, textos[i], size, { ...serif, step: s, d: d + 300 }),
  ];
});

const anchos = [['Función', 33.3], ['Cultura', 26.7], ['Datos', 20], ['Licencia', 13.3], ['Pila', 6.7]];
const pes = anchos.map(([n, p], i) => ({ n, p, x: 120 + anchos.slice(0, i).reduce((a, b) => a + b[1], 0) * 13.6 }));
const dia = (n) => 420 + n * 2.2458; // 0 = 27/08/2026, 472 = 12/12/2027
const es = (n) => String(n).replace('.', ',');

export const laminas = [
  { id: 'caratula',
    els: [
      t(120, 84, 1300, 'Taller de Desempeño Profesional · UPC', 26, mut),
      t(120, 160, 1340, 'Implementación de un motor configurable de flujos de trabajo con creación de solicitudes asistida por inteligencia artificial para reducir el tiempo de ciclo y las tareas estancadas en los procesos de aprobación de Flip Inversiones', 52, { ...serif, title: true, h: 400, d: 200 }),
      linea(120, 690, 1480, 690, { d: 500 }),
      t(120, 720, 520, 'Fabrizio Contreras Peralta\nStefanie Finizzio Aguilera', 26, { d: 700 }),
      t(680, 720, 520, 'Asesor: Ing. Alan Tito Gutiérrez Gutiérrez\n2 de diciembre de 2026', 26, { ...mut, d: 700 }),
      t(1230, 722, 250, 'Petra', 56, { ...serif, align: 'r', d: 900 }),
    ] },
  { id: 'gancho', morph: 1,
    els: [
      t(120, 144, 1200, '99,4 %', 250, { ...serif, h: 300, count: 99.4, to: { k: 1, x: 120, y: 76, s: .4 } }),
      t(120, 450, 1300, 'de las empresas del Perú son mipymes', 56, { ...serif, title: true, d: 900, to: { k: 1, x: 120, y: 200, s: .6 } }),
      t(120, 560, 1300, '89,4 % del empleo del sector privado · 193 fintech en 2023', 34, { ...mut, d: 1200, hide: 1 }),
      ...col(10, (i) => punto(138 + i * 66, 384, 18, { ...verde, step: 1, d: 400 + i * 110 })),
      t(830, 352, 640, '10 de 10 procesos', 48, { ...serif, step: 1, d: 1500 }),
      t(120, 430, 1300, 'pasan, al menos en parte, por WhatsApp, de palabra o cuaderno', 28, { ...mut, step: 1, d: 1500 }),
      t(120, 570, 1360, '¿Y si la herramienta se adapta\na cómo ya trabajamos?', 76, { ...serif, step: 2 }),
      fuente('PRODUCE, 2024 · Finnovista, 2023'),
    ] },
  { id: 'agenda',
    els: [titulo('Agenda'), ...camino(420, [134, 490, 846, 1202], ['Problema', 'Investigación', 'Propuesta', 'Gestión'], { size: 44, w: 330 }), punto(134, 420, 22, { ...verde, d: 300, go: [[490, 500, 900], [846, 500, 1600], [1202, 500, 2300]] })] },
  { id: 'antecedentes',
    els: [titulo('Antecedentes'),
      ...[['Antes de 2026', 'Gestores y consultoría'], ['Hasta mayo', 'ClickUp'], ['Desde junio', 'Petra v1']].flatMap(([f, n], i) => {
        const x = 134 + i * 520, d = i * 400;
        return [...(i ? [linea(x - 506, 430, x - 14, 430, { step: 1, d })] : []), punto(x, 430, 14, { step: 1, d: d + 250, hueco: i < 2, color: i < 2 ? 'ink' : 'verde' }),
          t(x - 14, 370, 400, f, 26, { ...mut, step: 1, d: d + 300 }), t(x - 14, 464, 500, n, 42, { ...serif, step: 1, d: d + 300 })];
      }),
      t(1160, 526, 340, 'Primera línea base', 26, { ...mut, step: 1, d: 1300 })] },
  { id: 'problema',
    els: [titulo('El problema, medido'),
      ...[[84.8, 'de las aprobaciones,\nen una persona'], [31.3, 'de las aprobaciones,\nmás de 72 h'], [6.1, 'de las tareas,\ncon fecha límite'], [66.1, 'de las abiertas, más de\n14 días sin moverse']].flatMap(([n, c], i) => {
        const x = 120 + i * 350, step = i + 1;
        return [t(x, 220, 320, `${es(n)} %`, 88, { ...serif, step }), barra(x, 360, 300, 10, { color: 'pale', step }), barra(x, 360, 3 * n, 10, { step, d: 400, anim: 'grow', color: i ? 'ink' : 'verde' }), t(x, 392, 320, c, 28, { ...mut, step })];
      }),
      // 99 aprobaciones: 84 en una persona
      ...col(99, (i) => punto(130 + (i % 33) * 42, 590 + Math.floor(i / 33) * 46, 11, { color: i < 84 ? 'verde' : 'line', step: 1, d: 600 + i * 12 })),
      t(120, 730, 900, '84 de 99 aprobaciones pasaron por la misma persona', 26, { ...mut, step: 1, d: 1900 }),
      fuente('Petra v1, jun–jul 2026')] },
  { id: 'causas',
    els: [titulo('Causas'),
      linea(120, 480, 1140, 480, { w: 4, step: 1 }),
      t(1170, 422, 320, 'Demoras y\ntareas\nestancadas', 38, { ...serif, step: 1, d: 700 }),
      ...[['Método', 'sin escalamiento', 0, 1], ['Personas', 'sin suplencia', 1, 1], ['Herramienta', 'un solo circuito', 2, 1], ['Organización', 'WhatsApp o verbal', 0, -1], ['Medición', 'sin fecha de cierre', 1, -1]].flatMap(([n, c, i, s], j) => {
        const x = 420 + i * 320, d = 600 + j * 200;
        return [linea(x - 160, 480 - s * 220, x, 480, { step: 1, d, color: 'soft' }), t(x - 290, s > 0 ? 206 : 714, 260, n, 30, { ...serif, align: 'c', step: 1, d: d + 200 }), t(x - 64, s > 0 ? 340 : 590, 220, c, 26, { ...mut, step: 1, d: d + 300 })];
      }),
      t(1170, 620, 320, '83,2 %', 88, { ...serif, ...verde, step: 2 }),
      t(1170, 738, 320, 'sin plazos, un aprobador\ny tareas estancadas', 26, { ...mut, step: 2, d: 300 })] },
  { id: 'pregunta', morph: 2,
    els: [
      t(120, 84, 1360, '¿De qué manera la implementación de un motor configurable de flujos de trabajo con creación de solicitudes asistida por inteligencia artificial puede reducir el tiempo de ciclo y las tareas estancadas en los procesos de aprobación de Flip Inversiones?', 40, { ...serif, title: true, h: 210 }),
      t(120, 324, 1300, 'Factible · Interesante · Novedosa · Ética · Relevante', 26, { ...mut, d: 400 }),
      ...[['Tiempo de ciclo', '13,1 días', '≈ 9 días'], ['Latencia', '23,2 h', '≈ 16 h'], ['Más de 72 h', '31,3 %', '≤ 10 %'], ['Estancadas', '66,1 %', '≈ 46 %']].flatMap(([n, a, b], i) => {
        const x = 120 + i * 350, d = i * 120;
        return [t(x, 450, 320, n, 26, { ...mut, step: 1, d }), t(x, 500, 320, a, 64, { ...serif, step: 1, d, to: { k: 2, x, y: 500, s: .5, color: 'mut' } }), t(x, 570, 330, b, 78, { ...serif, ...verde, step: 2, d: 500 + d })];
      }),
      fuente('Daugirdas y Šivickienė, 2026')] },
  { id: 'objetivos',
    els: [
      t(120, 84, 1360, 'Implementar un motor configurable de flujos, con IA, para reducir\nel tiempo de ciclo y las tareas estancadas en Flip Inversiones', 46, { ...serif, title: true }),
      ...['Análisis', 'Diseño', 'Desarrollo', 'Validación'].flatMap((n, i) => {
        const x = 120 + i * 350, d = i * 250;
        return [barra(x, 320, 310, 8, { color: 'verde', anim: 'grow', step: 1, d }), t(x, 350, 310, `OE${i + 1}`, 28, { ...verde, bold: true, step: 1, d: d + 200 }), t(x, 390, 330, n, 42, { ...serif, step: 1, d: d + 200 })];
      }),
      ...[['Económico', 'S/ 75 al mes'], ['Social', 'Decisiones con rastro'], ['Ambiental', 'Efecto menor']].flatMap(([n, v], i) => [
        t(120 + i * 470, 590, 440, n, 26, { ...mut, step: 2, d: i * 250 }), t(120 + i * 470, 628, 450, v, 42, { ...serif, step: 2, d: i * 250 })]),
      fuente('ODS 8, meta 8.2')] },
  { id: 'marco',
    els: [titulo('Marco teórico'),
      ...[['Definiciones', 'Motor de flujos · registro de eventos'], ['Buenas prácticas', 'ITIL'], ['Estándares', 'BPMN · ISO/IEC 25010, 27001 y 42001'], ['Frameworks', 'PMBOK + Scrum'], ['Normativa', 'Ley 29733 · DS 016-2024-JUS · CONASEV 068-2010 · DS 115-2025-PCM']].flatMap(([n, v], i) => {
        const y = 220 + i * 112, d = i * 180;
        return [linea(120, y, 1480, y, { w: 1, color: 'line', d }), t(120, y + 34, 420, n, 28, { ...mut, d: d + 150 }), t(440, y + 34, 1050, v, 29, { ...serif, d: d + 150 })];
      })] },
  { id: 'estado-del-arte',
    els: [titulo('Estado del arte'),
      t(120, 200, 300, '1 · Planificación', 26, mut), t(480, 200, 300, '2 · Conducción', 26, { ...mut, step: 1 }), t(1106, 200, 380, 'Q1–Q2 · 2025–2026', 26, { ...mut, step: 2 }),
      ...[['Adopción', 29], ['Coordinación', 553], ['IA y texto libre', 207], ['Medición', 116], ['Voz y reuniones', 501]].flatMap(([n, r], i) => {
        const y = 260 + i * 92, d = i * 150;
        return [t(120, y, 70, `P${i + 1}`, 34, { ...serif, d }), t(190, y + 6, 280, n, 26, { d }),
          barra(480, y + 8, Math.max(8, r * .75), 26, { color: 'soft', step: 1, d, anim: 'grow' }), t(492 + Math.max(8, r * .75), y + 4, 90, String(r), 26, { ...mut, step: 1, d: d + 500 }),
          ...col(8, (j) => punto(1120 + j * 48, y + 21, 13, { ...verde, step: 2, d: d + j * 50 }))];
      }),
      t(480, 722, 500, '1 406 registros', 44, { ...serif, step: 1, d: 1100 }), t(1106, 722, 380, '40 artículos', 44, { ...serif, step: 2, d: 1100 }),
      fuente('Kitchenham y Charters, 2007 · dos artículos reasignados')] },
  { id: 'hallazgos',
    els: [titulo('Estado del arte'), t(120, 200, 300, '3 · Documentación', 26, mut),
      t(120, 290, 600, 'Coinciden', 26, { ...mut, step: 1 }), t(120, 326, 640, 'Aprueba una persona', 44, { ...serif, step: 1 }),
      ...col(5, (i) => punto(136 + i * 48, 414, 13, { ...verde, step: 1, d: 300 + i * 100 })),
      t(120, 520, 600, 'Se contradicen: el tamaño', 26, { ...mut, step: 2 }),
      t(120, 556, 300, 'Kobets ↑', 44, { ...serif, step: 2, d: 200 }), t(400, 556, 360, 'Al-Hiyari ↓', 44, { ...serif, step: 2, d: 500 }),
      ...col(40, (i) => punto(920 + (i % 10) * 58, 300 + Math.floor(i / 10) * 58, 15, { hueco: true, step: 3, d: i * 35 })),
      t(905, 556, 580, 'Ninguno de los 40', 60, { ...serif, ...verde, step: 3, d: 1500 }),
      t(905, 644, 580, 'reúne los componentes en una organización\npequeña ni mide antes y después', 28, { ...mut, step: 3, d: 1700 })] },
  { id: 'paper',
    els: [titulo('Peças et al. (2026)'),
      ...['8 requisitos', 'Un sistema', 'Una empresa', 'Validación'].flatMap((n, i) => [
        t(120 + i * 350, 230, 100, String(i + 1), 96, { ...serif, ...verde, step: i + 1 }), t(120 + i * 350, 360, 330, n, 42, { ...serif, step: i + 1, d: 150 })]),
      t(120, 560, 1360, 'No avisa ni reasigna cuando vence.\nAhí entra Petra.', 64, { ...serif, step: 5 })] },
  { id: 'propuesta',
    els: [titulo('Petra'), t(1080, 100, 400, 'Ejemplo ilustrativo', 26, { ...mut, align: 'r' }),
      ...camino(250, [134, 490, 846, 1202], ['Entra', 'La IA propone', 'Una persona decide', 'El motor coordina'], { step: 1, porClic: true, size: 34, w: 340 }),
      t(120, 410, 340, 'WhatsApp · nota de voz', 26, { ...mut, step: 1, d: 300 }),
      barra(120, 456, 310, 192, { color: 'burbuja', radio: 24, step: 1, d: 400 }), t(142, 482, 280, 'Quiero que Ana\ncoordine el pago\nal proveedor y envíe\nel sustento', 28, { step: 1, d: 600 }),
      ...[['Tipo', 'Pago'], ['Sugerido', 'Ana'], ['Pide', 'Enviar sustento']].flatMap(([a, b], k) => [t(476, 410 + k * 110, 300, a, 26, { ...mut, step: 2, d: 300 + k * 400 }), t(476, 446 + k * 110, 340, b, 38, { ...serif, step: 2, d: 300 + k * 400 })]),
      punto(892, 470, 50, { ...verde, step: 3, d: 200 }), linea(870, 470, 886, 488, { color: 'bg', w: 6, step: 3, d: 600 }), linea(886, 488, 918, 450, { color: 'bg', w: 6, step: 3, d: 800 }),
      t(832, 546, 330, 'Acepta, edita\no descarta', 28, { ...mut, step: 3, d: 400 }),
      ...['Responsable', 'Plazo', 'Alterno'].flatMap((n, k) => [punto(1204, 436 + k * 78, 12, { ...verde, step: 4, d: 300 + k * 300 }), t(1236, 412 + k * 78, 250, n, 38, { ...serif, step: 4, d: 300 + k * 300 })])] },
  { id: 'escalamiento',
    els: [titulo('¿Y si vence el plazo?'),
      t(120, 330, 260, 'Aprobador', 46, serif), t(1220, 330, 260, 'Alterno', 46, { ...serif, align: 'r' }),
      linea(380, 360, 1260, 360, { color: 'soft', d: 300 }), t(690, 290, 260, 'vence el plazo', 28, { ...mut, align: 'c', step: 1 }),
      punto(380, 360, 22, { ...verde, step: 1, go: [[820, 1200, 500], [1238, 1100, 2200]] }),
      t(120, 600, 360, 'Vacío de P2', 52, { ...serif, step: 2 }), linea(410, 632, 620, 632, { ...verde, step: 2, d: 300 }),
      t(660, 600, 200, 'RF06', 52, { ...serif, step: 2, d: 700 }), linea(810, 632, 1020, 632, { ...verde, step: 2, d: 1000 }),
      t(1060, 600, 240, 'HU24', 52, { ...serif, step: 2, d: 1400 })] },
  { id: 'benchmarking',
    els: [titulo('Benchmarking'),
      ...pes.flatMap(({ n, p, x }, i) => [barra(x, 200, p * 13.6 - 6, 14, { d: i * 150, anim: 'grow', color: i < 2 ? 'verde' : 'soft' }), t(x, 226, Math.max(120, p * 13.6 - 10), `${n}\n${es(p)} %`, 26, { ...mut, d: i * 150 + 200 })]),
      ...[['Petra', 4.67], ['Flowable', 4], ['Petra v1', 3.4], ['Camunda', 3.2], ['Power Apps', 1.87]].flatMap(([n, v], i) => {
        const y = 360 + i * 88, d = i * 120;
        return [t(120, y, 260, n, 34, { ...serif, step: 1, d }), barra(400, y + 8, v * 190, 28, { color: i ? 'soft' : 'verde', step: 1, d, anim: 'grow' }), t(420 + v * 190, y, 120, es(v.toFixed(2)), 34, { ...serif, step: 1, d: d + 600 })];
      }),
      fuente('Provisional: falta la prueba de concepto')] },
  { id: 'gestion',
    els: [titulo('Gestión'),
      ...[['Inicio', 0, 81], ['Planificación', 81, 109], ['Ejecución', 130, 312], ['Cierre', 312, 473]].flatMap(([n, a, b], i) => [
        t(120, 210 + i * 78, 280, n, 32, { ...serif, step: 1, d: i * 300 }), barra(dia(a), 218 + i * 78, (b - a) * 2.2458, 28, { color: i === 1 ? 'verde' : 'soft', step: 1, d: i * 300, anim: 'grow' })]),
      linea(420, 560, 1480, 560, { step: 1, d: 900, w: 1, color: 'soft' }),
      linea(dia(97), 200, dia(97), 548, { ...verde, step: 1, d: 2200 }), t(dia(97) - 60, 160, 120, 'Hoy', 26, { ...verde, bold: true, align: 'c', step: 1, d: 2400 }),
      ...[80, 108, 185, 200, 217, 277, 472].flatMap((n, i) => [{ k: 'rombo', cx: dia(n), cy: 560, r: 11, step: 1, d: 1200 + i * 120 }, t(dia(n) - 25, 584, 50, `H${i + 1}`, 22, { ...mut, align: 'c', step: 1, d: 1200 + i * 120 })]),
      ...['65 semanas', '52 historias', 'S/ 18 900'].map((v, i) => t(120 + i * 490, 700, 450, v, 64, { ...serif, step: 2, d: i * 250 }))] },
  { id: 'conclusiones',
    els: [titulo('Conclusiones'),
      ...[['Problema medido', '84,8 %'], ['Vacío confirmado', '0 de 40'], ['Propuesta rastreable', 'RF06 → HU24'], ['Proyecto factible', '65 semanas']].flatMap(([v, c], i) => [linea(120, 230 + i * 140, 1480, 230 + i * 140, { w: 1, color: 'line', d: i * 350 }), t(120, 264 + i * 140, 800, v, 56, { ...serif, d: i * 350 + 200 }), t(980, 264 + i * 140, 500, c, 56, { ...serif, ...verde, align: 'r', d: i * 350 + 400 })])] },
  { id: 'cierre',
    els: [t(120, 270, 1360, 'Una herramienta que se adapta\na cómo trabajamos.', 92, { ...serif, title: true }), t(120, 600, 600, 'Gracias', 64, { ...serif, d: 700 })] },

  { id: 'r-preguntas', backup: true, els: [titulo('Preguntas de la revisión'),
      ...['¿Qué factores influyen en la adopción?', '¿Qué mecanismos de coordinación traen los motores?', '¿Cómo se clasifica y extrae desde texto libre con IA?', '¿Cómo se mide el ciclo con registros de eventos?', '¿Cómo se identifican tareas desde la voz?'].flatMap((v, i) => [t(120, 230 + i * 112, 80, `P${i + 1}`, 38, { ...serif, d: i * 150 }), t(220, 232 + i * 112, 1260, v, 34, { d: i * 150 })])] },
  { id: 'r-matriz', backup: true, els: [titulo('Benchmarking'),
      ...[['', 'Peso', 'Petra', 'Flowable', 'Petra v1', 'Camunda', 'Power Apps'], ['Función', '33,3 %', 4, 5, 1, 5, 3], ['Cultura', '26,7 %', 5, 2, 4, 2, 1], ['Datos', '20,0 %', 5, 5, 5, 3, 2], ['Licencia', '13,3 %', 5, 5, 5, 2, 1], ['Pila', '6,7 %', 5, 2, 5, 2, 1], ['Mantenibilidad', '0,0 %', 3, 3, 2, 2, 4], ['Total', '', '4,67', '4,00', '3,40', '3,20', '1,87']].flatMap((f, r) => [
        ...(r ? [linea(120, 206 + r * 72, 1480, 206 + r * 72, { w: r === 7 ? 2 : 1, color: r === 7 ? 'ink' : 'line', d: r * 80 })] : []),
        ...f.map((v, c) => (v === '' ? null : t(c ? 360 + (c - 1) * 187 : 120, 224 + r * 72, c ? 180 : 240, String(v), 28, { align: c ? 'c' : 'l', color: r ? 'ink' : 'mut', bold: r > 0 && (c === 2 || r === 7), d: r * 80 }))).filter(Boolean)])] },
  { id: 'r-parametros', backup: true, els: [titulo('Parámetros de medición'), ...['1', '3', '5'].map((n, i) => t([400, 750, 1140][i], 200, 300, n, 30, { ...serif, ...verde })),
      ...[['Función', 'ninguna capacidad', 'dos capacidades', 'todas nativas'], ['Cultura', 'estructura rígida', 'lenguaje técnico', 'lenguaje propio'], ['Datos', 'solo en la nube', 'interno, con condiciones', 'interno, sin restricciones'], ['Licencia', 'más de US$ 800 al mes', 'US$ 100 a 399 al mes', 'sin costo'], ['Pila', 'ecosistema cerrado', 'integración parcial', 'misma pila'], ['Mantenibilidad', 'deuda técnica alta', 'componentes adicionales', 'servicio administrado']].flatMap(([n, a, m, b], i) => {
        const y = 256 + i * 92;
        return [linea(120, y, 1480, y, { w: 1, color: 'line', d: i * 100 }), t(120, y + 28, 300, n, 32, { ...serif, d: i * 100 }), t(400, y + 32, 340, a, 26, { ...mut, d: i * 100 }), t(750, y + 32, 380, m, 26, { ...mut, d: i * 100 }), t(1140, y + 32, 345, b, 26, { d: i * 100 })];
      })] },
  { id: 'r-arquitectura', backup: true,
    els: [titulo('Arquitectura'),
      barra(380, 210, 870, 500, { color: 'pale2', radio: 24, d: 200 }), t(410, 656, 800, 'Servidor dedicado · red interna de Flip', 26, { ...mut, d: 400 }),
      ...caja(120, 270, 210, 'Equipo', 'navegador', { step: 1, fuera: true }), ...caja(120, 500, 210, 'WhatsApp', 'Meta', { step: 1, fuera: true }),
      ...caja(410, 270, 240, 'Interfaz web', 'React', { step: 1, d: 400 }), ...caja(410, 500, 240, 'Receptor', 'valida mensajes', { step: 1, d: 400 }),
      flecha(330, 330, 408, 330, { step: 1, d: 300 }), flecha(330, 560, 408, 560, { step: 1, d: 300 }),
      ...caja(695, 270, 240, 'API y motor', 'FastAPI', { step: 2, centro: true }), flecha(650, 330, 693, 330, { step: 2 }),
      linea(650, 560, 672, 560, { step: 2 }), linea(672, 560, 672, 360, { step: 2, d: 200 }), flecha(672, 360, 693, 360, { step: 2, d: 400 }),
      ...caja(980, 500, 240, 'Trabajador', 'revisa plazos', { step: 2, d: 500 }), flecha(1220, 560, 1298, 560, { step: 2, d: 800 }), ...caja(1300, 500, 180, 'Correo', 'avisos', { step: 2, d: 900, fuera: true }),
      ...caja(980, 270, 240, 'MySQL', 'estado y eventos', { step: 3 }), flecha(935, 330, 978, 330, { step: 3 }),
      ...caja(695, 500, 240, 'Documentos', 'disco', { step: 3, d: 300 }), flecha(815, 390, 815, 498, { step: 3, d: 300 }), flecha(1100, 500, 1100, 392, { step: 3, d: 500 }),
      linea(815, 270, 815, 182, { step: 4 }), linea(815, 182, 1390, 182, { step: 4, d: 300 }), flecha(1390, 182, 1390, 228, { step: 4, d: 600 }),
      ...caja(1300, 230, 180, 'IA', 'proveedor', { step: 4, d: 700, fuera: true, alto: 104 }), ...caja(1300, 366, 180, 'Voz a texto', 'proveedor', { step: 4, d: 900, fuera: true, alto: 104 }),
      linea(1275, 182, 1275, 418, { step: 4, d: 600 }), flecha(1275, 418, 1298, 418, { step: 4, d: 800 })] },
].map((s) => ({ seconds: 0, who: '', note: '', ...s, ...notas[s.id], steps: Math.max(0, ...s.els.map((e) => Math.max(e.step ?? 0, e.to?.k ?? 0, e.hide ?? 0))) }));

if (typeof process !== 'undefined' && process.argv[2] === '--json') console.log(JSON.stringify(laminas));
