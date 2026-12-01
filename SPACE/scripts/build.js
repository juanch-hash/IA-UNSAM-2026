const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const dist = path.join(root, 'dist');
const engine = path.join(root, 'node_modules', 'babylonjs', 'babylon.js');

if (!fs.existsSync(engine)) {
  throw new Error('No se encontró Babylon.js. Ejecutá npm install antes de compilar.');
}

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });

for (const file of ['index.html', 'README.md', '.nojekyll']) {
  fs.copyFileSync(path.join(root, file), path.join(dist, file));
}

// Publica Babylon.js junto al juego: el navegador ya no depende de un CDN externo.
fs.copyFileSync(engine, path.join(dist, 'babylon.js'));

const license = path.join(root, 'node_modules', 'babylonjs', 'LICENSE');
if (fs.existsSync(license)) {
  fs.copyFileSync(license, path.join(dist, 'BABYLON-LICENSE.txt'));
}

console.log('NEON RIFT listo en /dist con Babylon.js local.');
