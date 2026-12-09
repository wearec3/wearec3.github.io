// GitHub Pages serves static files only. Give each app route its own
// index.html so direct links (e.g. wearec3.com/room-tone) load the app,
// and use the same shell as the 404 page for unknown paths.
import { copyFileSync, mkdirSync } from 'node:fs';

const routes = ['room-tone', 'contact', 'portfolio', 'production-services'];
for (const r of routes) {
  mkdirSync(`dist/${r}`, { recursive: true });
  copyFileSync('dist/index.html', `dist/${r}/index.html`);
}
copyFileSync('dist/index.html', 'dist/404.html');
console.log(`route pages written: ${routes.join(', ')}, 404`);
