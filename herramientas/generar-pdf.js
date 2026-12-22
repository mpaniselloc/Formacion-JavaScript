// Genera un PDF a partir de los Markdown del curso.
// Uso (desde la raíz del repo):
//   node herramientas/generar-pdf.js NF1_fundamentos_js                     → junta los README.md de cada lección
//   node herramientas/generar-pdf.js actividades_propuestas           → junta los .md de la carpeta
//   node herramientas/generar-pdf.js repaso/resumenes/resumen_NF1.md → PDF de un solo archivo
//   node herramientas/generar-pdf.js NF1_fundamentos_js/RA2_sintaxis_del_lenguaje → PDF de un RA
//   node herramientas/generar-pdf.js todo                                   → genera todos los PDF del curso
// Necesita Node y Microsoft Edge (o Chrome). No usa librerías externas.

const fs = require("fs");
const path = require("path");
const os = require("os");
const { execFileSync } = require("child_process");

const TITULOS = {
  NF1_fundamentos_js: "NF1 · Fundamentos de JavaScript",
  NF2_arrays_funciones_poo: "NF2 · Arrays, funciones y POO",
  NF3_eventos_dom_regex: "NF3 · Eventos, DOM y expresiones regulares",
  NF4_asincronia_ajax: "NF4 · Asincronía, AJAX y Fetch",
  actividades_propuestas: "Actividades propuestas (UF1–UF4)",
};

const raiz = path.resolve(__dirname, "..");
const objetivo = process.argv[2];

if (objetivo === "todo") {
  const lista = [
    "NF1_fundamentos_js", "NF2_arrays_funciones_poo", "NF3_eventos_dom_regex", "NF4_asincronia_ajax",
    "actividades_propuestas",
  ];
  // Preguntas de repaso: un PDF por archivo (un archivo por RA)
  for (const carpeta of ["repaso/preguntas", "repaso/mas_preguntas"]) {
    const base = path.join(raiz, carpeta);
    if (!fs.existsSync(base)) continue;
    for (const nf of fs.readdirSync(base).filter((d) => /^NF\d/.test(d)).sort()) {
      for (const f of fs.readdirSync(path.join(base, nf)).filter((f) => f.endsWith(".md")).sort()) lista.push(`${carpeta}/${nf}/${f}`);
    }
  }
  const resumenes = path.join(raiz, "repaso", "resumenes");
  if (fs.existsSync(resumenes)) {
    for (const f of fs.readdirSync(resumenes).filter((f) => f.endsWith(".md")).sort()) lista.push(`repaso/resumenes/${f}`);
  }
  // Cada módulo genera también un PDF por cada carpeta RA (RA1_..., RA2_...)
  for (const nf of lista.slice(0, 4).filter((o) => fs.existsSync(path.join(raiz, o)))) {
    for (const d of fs.readdirSync(path.join(raiz, nf), { withFileTypes: true })) {
      if (d.isDirectory() && /^RA\d/.test(d.name)) lista.push(`${nf}/${d.name}`);
    }
  }
  for (const o of lista.filter((o) => fs.existsSync(path.join(raiz, o)))) {
    execFileSync(process.execPath, [__filename, o], { stdio: "inherit" });
  }
  process.exit(0);
}

if (!objetivo || !fs.existsSync(path.join(raiz, objetivo))) {
  console.error("Uso: node herramientas/generar-pdf.js <carpeta | archivo.md | todo>");
  process.exit(1);
}
const rutaObjetivo = path.join(raiz, objetivo);
const esArchivo = fs.statSync(rutaObjetivo).isFile();
const nf = path.basename(objetivo, ".md");

// ---------- Markdown → HTML (solo lo que usan nuestros README) ----------

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Colorea comentarios, textos, números, palabras clave y (en HTML) etiquetas
const PALABRAS = "var|let|const|function|return|if|else|switch|case|default|break|continue|for|while|do|in|of|new|typeof|instanceof|try|catch|finally|throw|class|extends|constructor|this|super|static|async|await|true|false|null|undefined|NaN";
function colorear(codigo, lenguaje) {
  if (lenguaje !== "js" && lenguaje !== "html") return esc(codigo);
  const etiqueta = lenguaje === "html" ? "<\\/?[a-zA-Z][\\w-]*|\\/?>" : "(?!)";
  const re = new RegExp(
    "(<!--[\\s\\S]*?-->|\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/)" +
    "|(\"(?:\\\\.|[^\"\\\\\\n])*\"|'(?:\\\\.|[^'\\\\\\n])*'|`(?:\\\\.|[^`\\\\])*`)" +
    `|(${etiqueta})|\\b(${PALABRAS})\\b|\\b(\\d+(?:\\.\\d+)?)\\b`, "g");
  const clases = ["com", "txt", "etq", "pal", "num"];
  let html = "", ultimo = 0;
  for (const m of codigo.matchAll(re)) {
    const tipo = clases[m.slice(1, 6).findIndex((g) => g !== undefined)];
    html += esc(codigo.slice(ultimo, m.index)) + `<span class="${tipo}">${esc(m[0])}</span>`;
    ultimo = m.index + m[0].length;
  }
  return html + esc(codigo.slice(ultimo));
}

// Recuadros: 📒 apunta · ✍️ tu turno · ⚠️ ojo · el resto, nota
function claseRecuadro(texto) {
  if (texto.startsWith("📒")) return "apuntar";
  if (texto.startsWith("✍")) return "turno";
  if (texto.startsWith("⚠")) return "ojo";
  return "nota";
}

function inline(text) {
  const guardados = [];
  const guardar = (html) => `\u0000${guardados.push(html) - 1}\u0000`;
  text = text.replace(/\\\|/g, "|");
  text = text.replace(/(`+)(.+?)\1/g, (_, __, code) => guardar(`<code>${esc(code.trim())}</code>`));
  text = esc(text);
  text = text.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1">');
  text = text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
  text = text.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  text = text.replace(/(^|[^*\w])\*([^*\s](?:[^*]*?[^*\s])?)\*(?!\w)/g, "$1<em>$2</em>");
  // El emoji 📒 no se imprime en el PDF: lo cambiamos por una etiqueta
  text = text.replace(/📒\s*/g, '<span class="chip">APUNTA</span> ');
  text = text.replace(/✍️?\s*<strong>(Tu turno \d+)<\/strong>/g, '<span class="chip">$1</span>');
  return text.replace(/\u0000(\d+)\u0000/g, (_, n) => guardados[n]);
}

const RE_LISTA = /^(\s*)([-*]|\d+\.)\s+(.*)$/;
const esInicioBloque = (l) =>
  /^#{1,6}\s/.test(l) || /^\s*```/.test(l) || /^>/.test(l) || /^\|/.test(l) || RE_LISTA.test(l) || /^---+\s*$/.test(l);

function celdas(linea) {
  return linea.replace(/\\\|/g, "\u0001").trim().replace(/^\||\|$/g, "").split("|").map((c) => c.replace(/\u0001/g, "\\|").trim());
}

function render(lines) {
  let html = "";
  let i = 0;
  while (i < lines.length) {
    const l = lines[i];
    if (!l.trim()) { i++; continue; }

    // Bloque de código
    const fence = l.match(/^(\s*)```(\w*)/);
    if (fence) {
      const sangria = fence[1].length;
      const codigo = [];
      i++;
      while (i < lines.length && !/^\s*```/.test(lines[i])) codigo.push(lines[i++].slice(sangria));
      i++;
      html += `<pre${codigo.length > 8 ? "" : ' class="corto"'}><code>${colorear(codigo.join("\n"), fence[2])}</code></pre>\n`;
      continue;
    }

    const h = l.match(/^(#{1,6})\s+(.*)$/);
    if (h) {
      const n = h[1].length;
      // "NF1 · RA1 · Parte 01 — Título": lo de antes de la raya va encima, en pequeño
      const parte = n === 1 && h[2].match(/^(.*Parte \d+) — (.*)$/);
      if (parte) {
        html += `<h1 class="parte"><span class="antetitulo">${inline(parte[1])}</span>${inline(parte[2])}</h1>\n`;
        i++;
        continue;
      }
      html += `<h${n}>${inline(h[2])}</h${n}>\n`;
      i++;
      continue;
    }

    if (/^---+\s*$/.test(l)) { html += "<hr>\n"; i++; continue; }

    if (/^>/.test(l)) {
      const dentro = [];
      while (i < lines.length && /^>/.test(lines[i])) dentro.push(lines[i++].replace(/^> ?/, ""));
      html += `<blockquote class="${claseRecuadro(dentro[0])}">${render(dentro)}</blockquote>\n`;
      continue;
    }

    if (/^\|/.test(l) && i + 1 < lines.length && /^\|[\s:|-]+\|?\s*$/.test(lines[i + 1])) {
      const cab = celdas(l);
      i += 2;
      let filas = "";
      while (i < lines.length && /^\|/.test(lines[i])) {
        filas += "<tr>" + celdas(lines[i++]).map((c) => `<td>${inline(c)}</td>`).join("") + "</tr>\n";
      }
      html += `<table><thead><tr>${cab.map((c) => `<th>${inline(c)}</th>`).join("")}</tr></thead><tbody>${filas}</tbody></table>\n`;
      continue;
    }

    const li = l.match(RE_LISTA);
    if (li) {
      const base = li[1].length;
      const ordenada = /\d/.test(li[2]);
      let items = "";
      while (i < lines.length) {
        const m = lines[i].match(RE_LISTA);
        if (!m || m[1].length !== base) break;
        const ancho = m[1].length + m[2].length + 1;
        const contenido = [m[3]];
        i++;
        while (i < lines.length) {
          const sig = lines[i];
          const sangria = sig.match(/^\s*/)[0].length;
          if (sig.trim() && sangria > base) { contenido.push(sig.slice(Math.min(ancho, sangria))); i++; continue; }
          if (!sig.trim() && i + 1 < lines.length && lines[i + 1].trim() && lines[i + 1].match(/^\s*/)[0].length > base) {
            contenido.push(""); i++; continue;
          }
          break;
        }
        let interior = render(contenido);
        const parrafos = interior.match(/<p[ >]/g) || [];
        if (parrafos.length === 1 && interior.startsWith("<p")) interior = interior.replace(/^<p[^>]*>|<\/p>\n/g, "");
        items += `<li>${interior}</li>\n`;
      }
      html += ordenada ? `<ol>${items}</ol>\n` : `<ul>${items}</ul>\n`;
      continue;
    }

    const parrafo = [];
    while (i < lines.length && lines[i].trim() && !esInicioBloque(lines[i])) parrafo.push(lines[i++].trim());
    if (!parrafo.length) parrafo.push(lines[i++].trim());
    // Una entradilla ("Ejercicio 2.", "Por ejemplo:") no se separa de lo que presenta
    const texto = parrafo.join(" ");
    const entradilla = /:$/.test(texto) || /^\*\*[^*]+\*\*$/.test(texto);
    const clase = entradilla ? "entradilla" : texto.length > 600 ? "largo" : "";
    html += `<p${clase && ` class="${clase}"`}>${inline(texto)}</p>\n`;
  }
  return html;
}

// ---------- Juntar las partes ----------

// Cada parte: { archivo, etiqueta, grupo }. Casos: un .md suelto, carpeta de lecciones
// (subcarpetas con README.md), carpeta agrupada por RA (RAx/NN_leccion/README.md, con un
// README.md opcional en la carpeta del RA que hace de portada) o carpeta con .md sueltos.
const subcarpetas = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
const tieneReadme = (dir) => fs.existsSync(path.join(dir, "README.md"));

let partes = [];
if (esArchivo) {
  partes = [{ archivo: rutaObjetivo, etiqueta: path.basename(rutaObjetivo) }];
} else {
  const bloques = [];   // { clave, partes[] } ordenados por el número de la primera lección
  for (const nombre of subcarpetas(rutaObjetivo)) {
    const dir = path.join(rutaObjetivo, nombre);
    const lecciones = subcarpetas(dir).filter((s) => tieneReadme(path.join(dir, s))).sort();
    if (lecciones.length) {
      const grupo = [];
      if (tieneReadme(dir)) grupo.push({ archivo: path.join(dir, "README.md"), etiqueta: nombre + "/", grupo: true });
      for (const l of lecciones) grupo.push({ archivo: path.join(dir, l, "README.md"), etiqueta: `${nombre}/${l}/` });
      bloques.push({ clave: lecciones[0], partes: grupo });
    } else if (tieneReadme(dir)) {
      bloques.push({ clave: nombre, partes: [{ archivo: path.join(dir, "README.md"), etiqueta: nombre + "/" }] });
    }
  }
  bloques.sort((a, b) => a.clave.localeCompare(b.clave));
  partes = bloques.flatMap((b) => b.partes);
  if (!partes.length) {
    partes = fs.readdirSync(rutaObjetivo)
      .filter((f) => f.endsWith(".md") && f !== "README.md")
      .sort()
      .map((f) => ({ archivo: path.join(rutaObjetivo, f), etiqueta: f }));
  }
}

if (!partes.length) {
  console.error("No hay ningún Markdown en " + objetivo);
  process.exit(1);
}

// Enlaces: a otra lección del PDF → salto interno; a un archivo del repo → solo texto
const ancla = (archivo) => "p-" + path.basename(path.dirname(archivo));
const anclas = new Set(esArchivo ? [] : partes.filter((p) => p.archivo.endsWith("README.md")).map((p) => ancla(p.archivo)));
function arreglarEnlaces(html, carpeta) {
  return html
    .replace(/<img src="([^":]+)"/g, (_, src) => `<img src="file:///${path.join(carpeta, src).replace(/\\/g, "/")}"`)
    .replace(/<a href="([^"]+)">([\s\S]*?)<\/a>/g, (todo, href, texto) => {
      if (/^https?:/.test(href)) return todo;
      const destino = "p-" + path.basename(href);
      return anclas.has(destino) ? `<a href="#${destino}">${texto}</a>` : texto;
    });
}

// El README de un RA tiene al final la lista de lecciones y cómo generar el PDF: aquí sobran
const leer = (archivo) => fs.readFileSync(archivo, "utf8").replace(/\r/g, "");
const introRA = (archivo) => leer(archivo).split(/^## Lecciones/m)[0];

const indice = [];
const cuerpo = partes
  .map(({ archivo, etiqueta, grupo }) => {
    const md = grupo ? introRA(archivo) : leer(archivo);
    const id = anclas.has(ancla(archivo)) ? ancla(archivo) : "p-" + path.basename(archivo, ".md");
    const tituloParte = (md.match(/^#\s+(.*)$/m) || [, etiqueta])[1];
    const [, numero = "", nombre = tituloParte] = tituloParte.match(/Parte (\d+) — (.*)$/) || [];
    indice.push(`<li${grupo ? ' class="grupo"' : ""}><a href="#${id}">${numero ? `<b>${numero}</b>` : ""}${inline(nombre)}</a></li>`);
    return `<section id="${id}">${arreglarEnlaces(render((partes.length === 1 ? md.replace(/^#\s.*$/m, "") : md).split("\n")), path.dirname(archivo))}</section>`;
  })
  .join("\n");

// En el PDF de un RA, la presentación del RA va en la propia portada
const presentacion = !esArchivo && /^RA\d/.test(nf) && tieneReadme(rutaObjetivo)
  ? arreglarEnlaces(render(introRA(path.join(rutaObjetivo, "README.md")).replace(/^#\s.*$/m, "").split("\n")), rutaObjetivo)
  : "";

// Un documento de una sola parte no lleva portada: su título va en una cabecera y el texto sigue debajo
const compacto = partes.length === 1;

const titulo = compacto
  ? (leer(partes[0].archivo).match(/^#\s+(.*)$/m) || [, nf])[1]
  : TITULOS[nf] || (tieneReadme(rutaObjetivo)
      ? (fs.readFileSync(path.join(rutaObjetivo, "README.md"), "utf8").match(/^#\s+(.*)$/m) || [, nf])[1]
      : nf);
const fecha = new Date().toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" });

// Los emojis a color se incrustan como fuente Type3 y algunos visores (el de Antigravity) no pintan el texto que
// va detrás (páginas "vacías"). Por eso se cambian por símbolos normales o se quitan.
function sinEmojis(html) {
  return html
    .replace(/(<h[1-6][^>]*>)([\s\S]*?)(?=<\/h[1-6]>)/g, (_, etiqueta, texto) => etiqueta + texto.replace(/\p{Emoji_Presentation}\s*|[⚠✍]\uFE0F?\s*/gu, ""))
    .replace(/✅/g, '<span class="si">✓</span>')
    .replace(/❌/g, '<span class="no">✗</span>')
    .replace(/⚠\uFE0F?/g, '<span class="chip aviso">Ojo</span>')
    .replace(/(?:\p{Emoji_Presentation}|✍)\uFE0F?\s*|\uFE0F/gu, "");
}

const pagina = sinEmojis(`<!DOCTYPE html>
<html lang="es"><head><meta charset="UTF-8"><title>${esc(titulo)}</title>
<style>
  @page {
    size: A4; margin: 17mm 17mm 19mm;
    @bottom-left { content: "${titulo.replace(/["\\]/g, "")}"; font: 8pt "Segoe UI", Arial, sans-serif; color: #6b7280; }
    @bottom-right { content: counter(page); font: 8pt "Segoe UI", Arial, sans-serif; color: #6b7280; }
  }
  ${compacto ? "" : "@page :first { margin: 0; @bottom-left { content: none; } @bottom-right { content: none; } }"}
  * { box-sizing: border-box; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  body { margin: 0; font-family: "Segoe UI", "Segoe UI Symbol", Arial, sans-serif; font-size: 10.5pt; line-height: 1.5; color: #1f2328; }

  .portada header { background: #1e293b; color: #fff; padding: 30mm 17mm 14mm; border-bottom: 3mm solid #f7df1e; }
  .portada header h1 { font-size: 27pt; line-height: 1.2; color: #fff; margin: 0 0 5mm; padding: 0; border: none; background: none; }
  .portada header p { color: #cbd5e1; margin: 0; }
  .portada main { padding: 8mm 17mm 0; }
  .portada h2 { margin-top: 7mm; }
  .portada td { padding-top: 1mm; padding-bottom: 1mm; }
  .indice { list-style: none; margin: 0; padding: 0; line-height: 1.9; }
  .indice.dos { columns: 2; column-gap: 8mm; line-height: 1.6; }
  .indice a { color: inherit; text-decoration: none; }
  .indice b { display: inline-block; width: 10mm; color: #1d4ed8; }
  .indice .grupo { margin-top: 3mm; font-weight: 700; color: #1d4ed8; }

  /* Las lecciones van seguidas: solo la primera salta de página (después de la portada) */
  .portada + section { break-before: page; }
  .compacta + section { break-before: auto; }
  .compacta header { padding: 9mm 8mm 7mm; border-radius: 5px 5px 0 0; margin-bottom: 6mm; }
  .compacta header h1 { font-size: 21pt; margin-bottom: 3mm; }
  section + section { margin-top: 14mm; }
  h1, h2, h3, h4 { break-after: avoid; break-inside: avoid; line-height: 1.3; }
  h1 { font-size: 16pt; margin: 10mm 0 4mm; padding: 2mm 4mm; background: #eff6ff; border-left: 1.5mm solid #1d4ed8; }
  section > h1:first-child { font-size: 22pt; margin: 0 0 5mm; padding: 0 0 3mm; background: none; border: none; border-bottom: 1mm solid #f7df1e; }
  .antetitulo { display: block; font-size: 10pt; font-weight: 600; color: #1d4ed8; margin-bottom: 1mm; }
  h2 { font-size: 13.5pt; margin: 7mm 0 2.5mm; }
  h3 { font-size: 11.5pt; margin: 5mm 0 2mm; }
  p { margin: 2.5mm 0; }
  p, li { orphans: 2; widows: 2; break-inside: avoid; }
  p.largo, li:has(pre, ul, ol, table, blockquote) { break-inside: auto; }
  .entradilla { break-after: avoid; }
  ul, ol { margin: 2.5mm 0; padding-left: 7mm; }
  li { margin: 0.8mm 0; }
  li:first-child:not(:last-child), li:nth-last-child(2) { break-after: avoid; }
  hr { display: none; }
  a { color: #1d4ed8; text-decoration: none; }
  img { display: block; width: 100%; margin: 4mm 0; break-inside: avoid; }

  code { font-family: Consolas, "Segoe UI Symbol", "Courier New", monospace; font-size: 0.92em; background: #eef1f5; padding: 0.2mm 1mm; border-radius: 3px; }
  pre { margin: 3mm 0; background: #f8fafc; border: 1px solid #d5dbe3; border-radius: 5px; padding: 2.5mm 3mm; line-height: 1.45; white-space: pre-wrap; overflow-wrap: anywhere; orphans: 3; widows: 3; -webkit-box-decoration-break: clone; box-decoration-break: clone; }
  pre.corto { break-inside: avoid; }
  pre code { font-size: 8.6pt; background: none; padding: 0; }
  .com { color: #4d7c3a; } .txt { color: #b42318; } .etq { color: #1d4ed8; } .pal { color: #7c3aed; } .num { color: #0f766e; }

  table { border-collapse: collapse; margin: 3mm 0; width: 100%; font-size: 9.8pt; }
  /* Las tablas se parten entre filas (la cabecera se repite) */
  tr { break-inside: avoid; }
  thead { break-after: avoid; }
  th, td { border: 1px solid #d5dbe3; padding: 1.4mm 2.5mm; text-align: left; vertical-align: top; }
  th { background: #1e293b; color: #fff; border-color: #1e293b; }
  th code { background: none; }

  blockquote { --c: #64748b; --f: #f5f7fa; margin: 4mm 0; padding: 2mm 4mm; background: var(--f); border-left: 1.2mm solid var(--c); border-radius: 4px; -webkit-box-decoration-break: clone; box-decoration-break: clone; }
  blockquote.apuntar > p:first-child:not(:last-child) { break-after: avoid; }
  blockquote.apuntar { --c: #d99a00; --f: #fff8e1; }
  blockquote.turno { --c: #15803d; --f: #effaf2; }
  blockquote.ojo { --c: #c2410c; --f: #fff4ed; }
  blockquote li { break-inside: auto; }
  blockquote p, blockquote ul, blockquote ol { margin: 1.5mm 0; }
  .chip { display: inline-block; background: #8a6100; color: #fff; font-size: 8pt; font-weight: 700; line-height: 1.5; padding: 0.2mm 2mm; border-radius: 3px; text-transform: uppercase; }
  .turno .chip { background: #15803d; }
  .chip.aviso { background: #c2410c; }
  .si, .no { font-family: "Segoe UI Symbol"; font-weight: 400; color: #15803d; }
  .no { color: #b91c1c; }
</style></head><body>
<div class="portada${compacto ? " compacta" : ""}">
  <header>
    <h1>${esc(titulo)}</h1>
    <p>Formación JavaScript · Desarrollo web en entorno cliente</p>
    <p>Apuntes generados el ${fecha}</p>
  </header>
  ${compacto ? "" : `<main>
    ${presentacion}
    <h2>Contenido</h2><ul class="indice${presentacion && indice.length > 6 ? " dos" : ""}">${indice.join("\n")}</ul>
  </main>`}
</div>
${cuerpo}
</body></html>`);

// ---------- HTML → PDF con el navegador ----------

const navegadores = [
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
];
const navegador = navegadores.find((n) => fs.existsSync(n));
if (!navegador) {
  console.error("No encuentro Edge ni Chrome.");
  process.exit(1);
}

const htmlTemp = path.join(os.tmpdir(), `${nf}_apuntes.html`);
fs.writeFileSync(htmlTemp, pagina, "utf8");
const pdf = esArchivo ? rutaObjetivo.replace(/\.md$/, ".pdf") : path.join(rutaObjetivo, `${nf}_apuntes.pdf`);
const pdfTemp = path.join(os.tmpdir(), `${nf}_apuntes.pdf`);
fs.rmSync(pdfTemp, { force: true });
const perfil = fs.mkdtempSync(path.join(os.tmpdir(), "pdf-perfil-"));

execFileSync(navegador, [
  "--headless",
  "--disable-gpu",
  "--no-pdf-header-footer",
  `--user-data-dir=${perfil}`,
  `--print-to-pdf=${pdfTemp}`,
  "file:///" + htmlTemp.replace(/\\/g, "/"),
], { stdio: "ignore" });

// Edge devuelve el control antes de acabar: esperamos a que el PDF esté completo (máx. 60 s)
const completo = () => fs.existsSync(pdfTemp) && fs.readFileSync(pdfTemp).subarray(-16).includes("%%EOF");
for (let i = 0; i < 300 && !completo(); i++) Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 200);
if (!completo()) {
  console.error("El navegador no ha generado " + path.basename(pdf));
  process.exit(1);
}

// Si el PDF está abierto en un visor, Windows no deja sustituirlo
try {
  fs.copyFileSync(pdfTemp, pdf);
} catch (e) {
  console.error("NO ACTUALIZADO (" + e.code + "): cierra " + path.basename(pdf) + " y vuelve a generarlo.");
  process.exit(0);
}
if (fs.readFileSync(pdf).includes("/Type3")) {
  console.error("AVISO: " + path.basename(pdf) + " lleva una fuente Type3 (¿un emoji a color?): algunos visores dejan el texto sin pintar.");
}
console.log("PDF creado: " + path.relative(raiz, pdf));
