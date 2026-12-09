// Assemble le kit d'import de la Play Console : AAB, icône, bannières, captures rangées par appareil et par
// langue, textes prêts à coller, guide (store/PLAY-CONSOLE.md).
//   node store/tools/make-console-kit.mjs   →   build/HoopBounce-PlayConsole-kit.zip
// Aucun secret dans le kit : ni la clé d'import, ni son mot de passe.

import { readFileSync, writeFileSync, mkdirSync, copyFileSync, rmSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const src = readFileSync(join(ROOT, 'tools/build-release.mjs'), 'utf8');
const versionName = src.match(/VERSION_NAME = '([^']+)'/)[1];
const versionCode = src.match(/VERSION_CODE = (\d+)/)[1];
const aabName = `HoopBounce-${versionName}-${versionCode}-release.aab`;
const aab = join(ROOT, 'dist', aabName);
if (!existsSync(aab)) throw new Error(`AAB introuvable : ${aab} (lancer node tools/build-release.mjs)`);

const BUILD = join(ROOT, 'build');
const KIT = join(BUILD, 'HoopBounce-PlayConsole-kit');
rmSync(KIT, { recursive: true, force: true });
const put = (from, to) => {
  mkdirSync(dirname(join(KIT, to)), { recursive: true });
  copyFileSync(join(ROOT, from), join(KIT, to));
};
const write = (to, text) => {
  mkdirSync(dirname(join(KIT, to)), { recursive: true });
  writeFileSync(join(KIT, to), text.trim() + '\n');
};

put(`dist/${aabName}`, `aab/${aabName}`);
put('store/PLAY-CONSOLE.md', '0-LISEZMOI-PLAY-CONSOLE.md');
put('store/CHECKLIST.md', 'docs/CHECKLIST.md');
put('store/LISTING.md', 'docs/LISTING.md');
put('store/privacy-policy.html', 'docs/privacy-policy.html');
put('store/icon/icon-512-winter.png', 'graphismes/icone-512-noel.png');
put('store/icon/icon-512.png', 'graphismes/icone-512.png');

const LANGS = ['fr', 'en', 'es'];
for (const l of LANGS) {
  put(`store/feature-graphic/feature-graphic-winter-${l}.png`, `graphismes/banniere-noel-${l}.png`);
  put(`store/feature-graphic/feature-graphic-${l}.png`, `graphismes/banniere-${l}.png`);
}

// Captures : 8 au plus par type d'appareil (répartition de store/SCREENSHOTS.md)
const NAMES = {
  '01': 'gameplay', '02': 'city-a', '03': 'snow-a', '04': 'volcano-a', '05': 'forest-a', '06': 'space-a',
  '07': 'trickshot', '08': 'pass', '09': 'skins', '10': 'ghost', '11': 'chest', '12': 'achievements',
  '13': 'collection', '14': 'city-b', '15': 'snow-b', '16': 'volcano-b', '17': 'forest-b', '18': 'space-b',
};
const DEVICES = {
  '1-telephone': ['01', '02', '04', '07', '08', '03', '05', '06'],
  '2-tablette-7': ['16', '14', '09', '15', '10', '17', '11', '18'],
  '3-tablette-10': ['01', '07', '08', '09', '12', '13', '11', '10'],
};
for (const l of LANGS) {
  for (const [dev, list] of Object.entries(DEVICES)) {
    list.forEach((n, i) => put(`store/screenshots/${l}/${n}-${NAMES[n]}.jpg`, `captures/${l}/${dev}/${i + 1}-${NAMES[n]}.jpg`));
  }
}

// Textes : les 3 premiers blocs de code de chaque langue de store/LISTING.md (nom, description courte, complète)
const listing = readFileSync(join(ROOT, 'store/LISTING.md'), 'utf8');
const sections = { fr: '## Français', en: '## English', es: '## Español' };
for (const l of LANGS) {
  const start = listing.indexOf(sections[l]);
  const end = listing.indexOf('\n## ', start + 5);
  const blocks = [...listing.slice(start, end).matchAll(/```\n([\s\S]*?)\n```/g)].map((m) => m[1]);
  if (blocks.length < 3) throw new Error(`LISTING.md : textes ${l} incomplets`);
  write(`textes/${l}/1-nom.txt`, blocks[0]);
  write(`textes/${l}/2-description-courte.txt`, blocks[1]);
  write(`textes/${l}/3-description-complete.txt`, blocks[2]);
}
write('textes/notes-de-version.txt', `<fr-FR>
Première version de Hoop Bounce !
</fr-FR>
<en-US>
The first release of Hoop Bounce!
</en-US>
<es-ES>
¡La primera versión de Hoop Bounce!
</es-ES>`);

const zip = join(BUILD, 'HoopBounce-PlayConsole-kit.zip');
rmSync(zip, { force: true });
execFileSync('zip', ['-qr', '-X', zip, 'HoopBounce-PlayConsole-kit'], { cwd: BUILD });
console.log(`Kit : ${zip}`);
