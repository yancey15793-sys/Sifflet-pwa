/* Ré-enregistre les données figées des tests (npm run fixtures).
   À lancer à la main, sur une machine qui a le réseau et curl, quand ESPN ou les sources ont changé
   de format, ou pour rafraîchir les matchs. L'horloge des tests est figée à l'heure de cet enregistrement.
   Les tests tournent une fois en mode enregistrement : chaque réponse demandée par l'app est
   récupérée sur le vrai service (ESPN, Worker Cloudflare, Google Fonts) puis gardée. */
import { rmSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const HERE = dirname(fileURLToPath(import.meta.url));
const t = new Date(); t.setSeconds(0, 0);
rmSync(join(HERE, 'net'), { recursive: true, force: true });
mkdirSync(join(HERE, 'net'), { recursive: true });
writeFileSync(join(HERE, 'meta.json'), JSON.stringify({ time: t.toISOString(), note: 'Heure figée des tests : celle de l\'enregistrement des réponses (npm run fixtures).' }, null, 1) + '\n');
console.log('Enregistrement à', t.toISOString());
const r = spawnSync('npx', ['playwright', 'test', ...process.argv.slice(2)], { cwd: join(HERE, '..'), stdio: 'inherit', env: { ...process.env, FS_RECORD: '1' } });
process.exit(r.status ?? 1);
