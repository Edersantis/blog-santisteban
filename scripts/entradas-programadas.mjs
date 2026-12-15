// Dice si alguna entrada programada llegó a su hora después de la última compilación.
// Lo usa .github/workflows/publicar-programadas.yml cada mañana.
// Uso: node scripts/entradas-programadas.mjs <fecha ISO del último commit en main>
// Escribe en la salida `due=true|false` y `urls=<URLs separadas por espacio>`.
import { readdirSync, readFileSync } from 'node:fs';

const lastBuild = new Date(process.argv[2] ?? '');
if (Number.isNaN(lastBuild.valueOf())) throw new Error('Falta la fecha del último commit en main.');
const now = Date.now();

const dir = new URL('../src/content/blog/', import.meta.url);
const due = [];
for (const file of readdirSync(dir)) {
	if (!/\.mdx?$/.test(file)) continue;
	const front = readFileSync(new URL(file, dir), 'utf8').split('---')[1] ?? '';
	const field = (name) => front.match(new RegExp(`^${name}:\\s*['"]?([^'"\\n]+)`, 'm'))?.[1]?.trim();
	if (field('draft') === 'true') continue;
	const published = new Date(field('pubDate') ?? '');
	if (Number.isNaN(published.valueOf())) continue;
	// Llegó a su hora después de la última compilación: hay que volver a compilar para que aparezca.
	if (published.valueOf() > lastBuild.valueOf() && published.valueOf() <= now) {
		due.push(`https://blog.santisteban.co/blog/${file.replace(/\.mdx?$/, '')}/`);
	}
}

console.log(`due=${due.length > 0}`);
console.log(`urls=${due.join(' ')}`);
