import { spawnSync } from 'node:child_process';
import { mkdirSync, readdirSync, writeFileSync } from 'node:fs';

// Keep local game builds available while both public Pages hosts are parked.
if (process.env.CF_PAGES !== '1' && process.env.GITHUB_ACTIONS !== 'true') {
  const result = spawnSync(process.execPath, [process.env.npm_execpath, 'run', 'build:game'], {
    stdio: 'inherit',
  });
  if (result.error) throw result.error;
  process.exit(result.status ?? 1);
}

const page = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Ore Frontier · Archived</title>
<style>
body{display:grid;place-items:center;min-height:100svh;margin:0;background:#111b26;color:#faf4e9;font:1.1rem/1.6 system-ui,sans-serif}
main{padding:2rem;max-width:31rem}
strong{color:#ffb079;letter-spacing:.16em;font-size:.8rem}
h1{font-size:clamp(2rem,8vw,4rem);line-height:1.1;margin:.5em 0;letter-spacing:-.04em}
p{color:#c6d5e0}
</style>
</head>
<body><main>
<strong>ARCHIVED</strong>
<h1>Ore Frontier</h1>
<p>The game is offline. Thank you for playing.</p>
<p>If you have a local save, keep this browser’s site data. Clearing it can erase your progress.</p>
</main></body>
</html>\n`;

mkdirSync('dist', { recursive: true });
const files = ['index', 'play', 'game', 'market', 'teaser', '404'].map((name) => name + '.html');
if (readdirSync('dist').some((name) => !files.includes(name))) {
  throw new Error('Use a clean checkout so old game assets cannot be published.');
}
for (const file of files) writeFileSync('dist/' + file, page);
