// GitHub Pages serves static files only. Give each app route its own
// copy of index.html so direct links (e.g. www.wearec3.com/room-tone)
// load the app. Writing room-tone.html (not room-tone/index.html) lets
// Pages serve /room-tone without redirecting to /room-tone/.
// The same shell is used as the 404 page for unknown paths.
import { copyFileSync } from 'node:fs';

const routes = ['room-tone', 'contact', 'portfolio', 'production-services'];
for (const r of routes) copyFileSync('dist/index.html', `dist/${r}.html`);
copyFileSync('dist/index.html', 'dist/404.html');
console.log(`route pages written: ${routes.join(', ')}, 404`);
