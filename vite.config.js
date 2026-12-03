import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { defineConfig } from 'vite';

let dirData;

const config = defineConfig({
  root: 'site',
  build: {
    outDir: 'build'
  },
  server: {
    port: 3458
  },
  plugins: [{
    // The data stays indented in the repository, for readable diffs between benchmark runs
    name: 'compact-data',
    apply: 'build',
    configResolved(configResolved) {
      dirData = resolve(configResolved.root, configResolved.build.outDir, 'data');
    },
    closeBundle() {
      for (const file of readdirSync(dirData).filter(file => file.endsWith('.json'))) {
        const path = join(dirData, file);
        writeFileSync(path, JSON.stringify(JSON.parse(readFileSync(path, 'utf8'))));
      }
    }
  }]
});

export default config;