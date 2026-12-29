/**
 * Carreras O-Pie: registro de actividad de la web.
 * Va dentro de la hoja de Google (Extensiones > Apps Script).
 * Solo añade filas a la pestaña "Registro": no devuelve ningún dato.
 */
const ZONA = 'Europe/Madrid';
const ACCIONES = ['Entrada', 'Cambio en marcas', 'Nombre'];
const MAX_FILAS = 20000;     // al llegar aquí deja de anotar
const MAX_POR_MINUTO = 60;   // freno por si alguien abusa

// Recorta y evita que un texto se convierta en fórmula de la hoja.
function limpio_(t, n) {
  const s = String(t == null ? '' : t).replace(/[\u0000-\u001f]+/g, ' ').trim().slice(0, n);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function salida_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  let b;
  try { b = JSON.parse(e.postData.contents); } catch (_) { return salida_({ error: 'peticion' }); }
  if (!b || ACCIONES.indexOf(b.accion) < 0) return salida_({ error: 'accion' });

  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return salida_({ error: 'ocupado' });
  try {
    const cache = CacheService.getScriptCache();
    const k = 'n' + Math.floor(Date.now() / 60000);
    const n = Number(cache.get(k)) || 0;
    if (n >= MAX_POR_MINUTO) return salida_({ error: 'limite' });
    cache.put(k, String(n + 1), 120);

    const ss = SpreadsheetApp.getActive();
    let sh = ss.getSheetByName('Registro');
    if (!sh) {
      sh = ss.insertSheet('Registro');
      sh.appendRow(['Fecha y hora', 'Quién', 'Acción', 'Detalle', 'Desde dónde', 'Dispositivo']);
      sh.setFrozenRows(1);
    }
    if (sh.getLastRow() >= MAX_FILAS) return salida_({ error: 'lleno' });
    sh.appendRow([
      Utilities.formatDate(new Date(), ZONA, 'dd/MM/yyyy HH:mm:ss'),
      limpio_(b.quien, 60) || 'Sin nombre',
      b.accion,
      limpio_(b.detalle, 200),
      limpio_(b.donde, 100),
      limpio_(b.disp, 40)
    ]);
    return salida_({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return salida_({ ok: true, mensaje: 'Registro de Carreras O-Pie funcionando.' });
}
