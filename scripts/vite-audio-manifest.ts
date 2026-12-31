import { existsSync, readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import type { Plugin } from 'vite';

const ID = 'virtual:audio-manifest';
const RESOLVED = '\0' + ID;
const EXT = /\.(mp3|m4a|ogg|wav)$/i;

function scan(dir: string, root = dir): string[] {
  if (!existsSync(dir)) return [];
  const out: string[] = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) out.push(...scan(full, root));
    else if (EXT.test(name)) out.push(relative(root, full).split(sep).join('/'));
  }
  return out.sort();
}

/**
 * Exposes `virtual:audio-manifest`: the list of recordings in public/audio/, so the app knows
 * which clips exist without probing files at runtime. Adding or removing files in dev reloads the app.
 */
export function audioManifest(): Plugin {
  let audioDir = '';
  return {
    name: 'noor-audio-manifest',
    configResolved(c) {
      audioDir = join(c.publicDir, 'audio');
    },
    resolveId: (id) => (id === ID ? RESOLVED : undefined),
    load(id) {
      if (id !== RESOLVED) return;
      return `export default ${JSON.stringify(scan(audioDir))};`;
    },
    configureServer(server) {
      const onChange = (file: string) => {
        if (!file.startsWith(audioDir) || !EXT.test(file)) return;
        const mod = server.moduleGraph.getModuleById(RESOLVED);
        if (mod) server.moduleGraph.invalidateModule(mod);
        server.ws.send({ type: 'full-reload' });
      };
      server.watcher.add(audioDir);
      server.watcher.on('add', onChange);
      server.watcher.on('unlink', onChange);
    },
  };
}
