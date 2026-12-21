// Tests de la lógica pura del desklet (sin Cinnamon). Ejecutar: ./tests/run.sh
const GLib = imports.gi.GLib;

const ROOT = GLib.path_get_dirname(GLib.path_get_dirname(imports.system.programPath ||
    GLib.canonicalize_filename(ARGV[0], GLib.get_current_dir())));
const DESKLET_DIR = `${ROOT}/ping-grid@onosenday/files/ping-grid@onosenday`;

imports.searchPath.unshift(`${ROOT}/tests/stubs`);
imports.searchPath.unshift(DESKLET_DIR);
// global.logWarning existe en Cinnamon, no en cjs
globalThis.global = {logWarning: () => {}};
const D = imports.desklet;

let failures = 0, total = 0;
function eq(name, got, want) {
    total++;
    let g = JSON.stringify(got), w = JSON.stringify(want);
    if (g !== w) {
        failures++;
        print(`FAIL ${name}: got ${g}, want ${w}`);
    }
}

// parseTarget
let t = (h, p) => {
    let r = D.parseTarget(h, p);
    return {host: r.host, port: r.port, error: r.error ? r.error() : null};
};
eq('IP sin puerto', t('192.168.1.1', 0), {host: '192.168.1.1', port: 0, error: null});
eq('IP con puerto', t('10.0.0.5', 22), {host: '10.0.0.5', port: 22, error: null});
eq('espacios', t('  example.org ', '0'), {host: 'example.org', port: 0, error: null});
eq('https sin puerto -> 443', t('https://example.org/path', 0), {host: 'example.org', port: 443, error: null});
eq('http sin puerto -> 80', t('http://example.org', 0), {host: 'example.org', port: 80, error: null});
eq('URL con puerto propio', t('https://example.org:8443/', 0), {host: 'example.org', port: 8443, error: null});
eq('columna puerto manda sobre la URL', t('https://example.org:8443/', 9000), {host: 'example.org', port: 9000, error: null});
eq('IPv6 entre corchetes', t('[::1]', 0), {host: '::1', port: 0, error: null});
eq('vacío', t('', 0).error !== null, true);
eq('puerto fuera de rango', t('example.org', 70000).error !== null, true);
eq('URL rota', t('https://', 0).error !== null, true);

// parsePo
let po = 'msgid ""\nmsgstr ""\n"Language: fr\\n"\n\nmsgid "Pending"\nmsgstr "En attente"\n\n' +
    'msgid "Long "\n"text"\nmsgstr "Texte "\n"long"\n\nmsgid "Untranslated"\nmsgstr ""\n\nmsgid "Quote \\"x\\""\nmsgstr "Guillemet \\"x\\""\n';
let cat = D.parsePo(po);
eq('po simple', cat.get('Pending'), 'En attente');
eq('po multilínea', cat.get('Long text'), 'Texte long');
eq('po sin traducir no entra', cat.has('Untranslated'), false);
eq('po cabecera no entra', cat.has(''), false);
eq('po comillas escapadas', cat.get('Quote "x"'), 'Guillemet "x"');

// loadCatalog (asíncrono) con los .po reales
function loadSync(lang) {
    let loop = new GLib.MainLoop(null, false);
    let result;
    D.loadCatalog(DESKLET_DIR, lang, null, c => {
        result = c;
        loop.quit();
    });
    if (result === undefined)
        loop.run();
    return result;
}
eq('auto = gettext del sistema', loadSync('auto'), null);
eq('inglés = catálogo vacío', loadSync('en').size, 0);
eq('idioma sin .po = gettext del sistema', loadSync('xx'), null);
for (let [lang, want] of [['es', 'Pendiente'], ['fr', 'En attente'], ['it', 'In attesa'], ['de', 'Ausstehend'], ['pt', 'Pendente']]) {
    let c = loadSync(lang);
    eq(`catálogo ${lang}`, c && c.get('Pending'), want);
    eq(`catálogo ${lang} con formato`, c && c.get('Port %s is open').includes('%s'), true);
}

print(`${total - failures}/${total} OK`);
if (failures)
    imports.system.exit(1);
