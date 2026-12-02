import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { EventEmitter } from 'node:events';
import { build } from 'esbuild';
import { generateNewsIndex } from '../docker/manifest-service/generators.js';
import { calculateNewsHash } from '../docker/manifest-service/hash-utils.js';
import { NewsService } from '../electron/services/NewsService.ts';
import { ManifestService } from '../electron/services/ManifestService.ts';
import { fetchResourceIndex, resourceUrl, secureFetch } from '../electron/services/DownloadSecurity.ts';

async function withDirectory(run) {
  const directory = await fs.mkdtemp(path.join(os.tmpdir(), 'arma3-launcher-test-'));
  try {
    await run(directory);
  } finally {
    await fs.rm(directory, { recursive: true, force: true });
  }
}

test('news generator accepts the admin export and notices changes to news.json', async () => {
  await withDirectory(async directory => {
    const file = path.join(directory, 'news.json');
    const first = { id: 'one', title: 'One', content: 'Text', author: 'Admin', priority: 'critical', publishedAt: 1 };
    const second = { id: 'two', title: 'Two', content: 'Text', author: 'Admin', priority: 'low', publishedAt: 2 };
    await fs.writeFile(file, JSON.stringify({ items: [first, second] }));
    const hash = await calculateNewsHash(directory);
    const news = await generateNewsIndex(directory);
    assert.deepEqual(news.map(item => [item.id, item.priority]), [['two', 'low'], ['one', 'critical']]);
    await fs.writeFile(file, JSON.stringify({ items: [first] }));
    assert.notEqual(await calculateNewsHash(directory), hash);
  });
});

test('news uses the server, reports cached data, and fails explicitly without a cache', async () => {
  await withDirectory(async directory => {
    const originalFetch = globalThis.fetch;
    try {
      const item = { id: 'one', title: 'One', content: 'Text', author: 'Admin', priority: 'critical', type: 'info', publishedAt: 1, tags: [] };
      globalThis.fetch = async () => new Response(JSON.stringify([item]), { headers: { 'content-type': 'application/json' } });
      const service = new NewsService('http://example.test/news', directory);
      assert.deepEqual(await service.getNews(), { items: [item], cached: false });
      globalThis.fetch = async () => new Response('', { status: 503 });
      assert.deepEqual(await service.getNews(), { items: [item], cached: true });
      await fs.unlink(path.join(directory, 'news.json'));
      await assert.rejects(service.getNews(), /aucun cache local/);
    } finally {
      globalThis.fetch = originalFetch;
    }
  });
});

test('integrity verification identifies corrupted and untracked mod files', async () => {
  await withDirectory(async directory => {
    const originalFetch = globalThis.fetch;
    try {
      const addons = path.join(directory, 'addons');
      await fs.mkdir(addons);
      const hash = crypto.createHash('sha256').update('good').digest('hex');
      const file = name => ({ name, size: 4, hash, lastModified: 1 });
      const serverManifest = { files: [file('corrupted.pbo'), file('untracked.pbo')], version: '1', timestamp: 1, totalSize: 8, deltaSupport: true };
      await fs.writeFile(path.join(addons, 'corrupted.pbo'), 'evil');
      await fs.writeFile(path.join(addons, 'untracked.pbo'), 'good');
      await fs.writeFile(path.join(directory, 'manifest.json'), JSON.stringify({ ...serverManifest, files: [file('corrupted.pbo')] }));
      globalThis.fetch = async () => new Response(JSON.stringify(serverManifest), { headers: { 'content-type': 'application/json' } });
      const service = new ManifestService('https://example.test/manifest', directory);
      const delta = await service.calculateDelta(addons, true);
      assert.deepEqual(delta.toDownload.map(item => item.name), ['corrupted.pbo', 'untracked.pbo']);
    } finally {
      globalThis.fetch = originalFetch;
    }
  });
});

test('rejects unsafe remote and cached manifests before comparing or deleting files', async () => {
  await withDirectory(async directory => {
    const originalFetch = globalThis.fetch;
    const originalConsoleError = console.error;
    const valid = { name: 'good.pbo', size: 4, hash: 'a'.repeat(64), lastModified: 1 };
    const manifest = { version: '1', timestamp: 1, totalSize: 4, deltaSupport: true, files: [valid] };
    try {
      console.error = () => {};
      for (const name of ['..\\arma3battleye.exe', '../outside.pbo', 'C:outside.pbo', 'CON.pbo', 'bad.pbo.']) {
        globalThis.fetch = async () => new Response(JSON.stringify({ ...manifest, files: [{ ...valid, name }] }));
        const service = new ManifestService('https://example.test/manifest', directory);
        await assert.rejects(service.calculateDelta(directory));
      }
      globalThis.fetch = async () => new Response(JSON.stringify(manifest));
      await fs.writeFile(path.join(directory, 'manifest.json'), JSON.stringify({ ...manifest, files: [{ ...valid, name: '../outside.pbo' }] }));
      const service = new ManifestService('https://example.test/manifest', directory);
      await assert.rejects(service.calculateDelta(directory), /manifest local/i);
    } finally {
      globalThis.fetch = originalFetch;
      console.error = originalConsoleError;
    }
  });
});

test('requires HTTPS without redirects and rejects unverified resource entries', async () => {
  const originalFetch = globalThis.fetch;
  const hash = 'a'.repeat(64);
  try {
    await assert.rejects(secureFetch('http://example.test/file'), /HTTPS/);
    let options;
    globalThis.fetch = async (_url, init) => {
      options = init;
      return new Response(JSON.stringify([{ name: 'task_force_radio/plugin.ts3_plugin', hash, size: 4 }]));
    };
    assert.equal((await fetchResourceIndex('https://example.test/ressources'))[0].hash, hash);
    assert.equal(options.redirect, 'error');
    assert.equal(resourceUrl('https://example.test/ressources', 'task_force_radio/a #.dll'), 'https://example.test/ressources/task_force_radio/a%20%23.dll');
    for (const entry of [
      { name: '../plugin.ts3_plugin', hash, size: 4 },
      { name: 'plugin.ts3_plugin', size: 4 },
      { name: 'plugin.ts3_plugin', hash: 'invalid', size: 4 }
    ]) {
      globalThis.fetch = async () => new Response(JSON.stringify([entry]));
      await assert.rejects(fetchResourceIndex('https://example.test/ressources'), /invalide/);
    }
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('refresh downloads missing mods, while a normal check only reports them', async () => {
    const handlers = new Map();
    const invokeHandlers = new Map();
    const messages = [];
    const downloads = [];
    const file = { name: 'mod.pbo', size: 4, hash: 'hash', lastModified: 1 };
    const manifest = { files: [file] };
    const harness = {
      ipcMain: { on: (name, handler) => handlers.set(name, handler), handle: (name, handler) => invokeHandlers.set(name, handler) },
      config: {
        servers: [{ ip: '127.0.0.1', port: 2302, queryPort: 2303 }],
        mods: { folderName: '@mod', manifestUrl: 'https://example.test/manifest', urlMods: 'https://example.test/mods' },
        news: { url: 'http://example.test/news' },
        performance: { quickCheckSampleSize: 1 },
        maintenance: false
      },
      downloads,
      delta: { toDownload: [file], toDelete: [], totalDownloadSize: 4, serverManifest: manifest },
      fail: false,
      resourceHash: 'a'.repeat(64),
      opened: 0
    };
    globalThis.__launcherHarness = harness;
    const originalInterval = globalThis.setInterval;
    try {
      const sources = {
        electron: 'export const ipcMain = globalThis.__launcherHarness.ipcMain; export const dialog = {}; export const shell = { openPath: async () => { globalThis.__launcherHarness.opened++; return ""; } };',
        'electron-store': 'export default class Store { get(key) { return key === "arma3Path" ? "C:\\\\Arma3" : null; } set() {} }',
        winreg: 'export default class Registry {}',
        'fs-extra': 'export default { ensureDir: async () => {}, pathExists: async () => true, readdir: async () => ["plugin.ts3_plugin"] };',
        '../src/config/config': 'export const config = globalThis.__launcherHarness.config;',
        './services/ModDownloadService': 'export async function downloadFileWithResume(url) { globalThis.__launcherHarness.downloads.push(url); } export async function calculateFileSha256() { return globalThis.__launcherHarness.resourceHash; }',
        './services/DownloadSecurity': 'export async function fetchResourceIndex() { return [{ name: "task_force_radio/plugin.ts3_plugin", hash: "a".repeat(64), size: 4 }]; } export function resourceUrl() {}',
        './services/ManifestService': `export class ManifestService {
          async calculateDelta() { if (globalThis.__launcherHarness.fail) { const error = new Error("manifest indisponible"); error.stack = error.message; throw error; } return globalThis.__launcherHarness.delta; }
          async quickIntegrityCheck() { return true; }
          async saveLocalManifest() {}
        }`,
        './services/NewsService': 'export class NewsService {}',
        './services/SteamQueryService': 'export class SteamQueryService {}'
      };
      const result = await build({
        entryPoints: ['electron/ipcHandler.ts'], bundle: true, platform: 'node', format: 'esm', write: false,
        plugins: [{ name: 'mock-launcher-dependencies', setup(plugin) {
          plugin.onResolve({ filter: /.*/ }, args => sources[args.path] ? { path: args.path, namespace: 'mock' } : undefined);
          plugin.onLoad({ filter: /.*/, namespace: 'mock' }, args => ({ contents: sources[args.path], loader: 'js' }));
        } }]
      });
      const moduleUrl = `data:text/javascript;base64,${Buffer.from(result.outputFiles[0].text).toString('base64')}`;
      const { setupIpcHandlers } = await import(moduleUrl);
      globalThis.setInterval = () => 0;
      setupIpcHandlers({ webContents: { on: () => {}, send: (_channel, payload) => messages.push(payload.message) } });
      globalThis.setInterval = originalInterval;
      await handlers.get('check-mods')({}, false);
      assert.deepEqual(downloads, []);
      assert.ok(messages.includes('updateMod-needed'));
      messages.length = 0;
      await handlers.get('check-mods')({}, true);
      assert.deepEqual(downloads, ['https://example.test/mods/mod.pbo']);
      assert.ok(messages.includes('download-start'));
      assert.ok(messages.includes('download-complete'));
      downloads.length = 0;
      messages.length = 0;
      harness.delta = { toDownload: [], toDelete: [], totalDownloadSize: 0, serverManifest: manifest };
      await handlers.get('check-mods')({}, true);
      assert.deepEqual(downloads, []);
      assert.ok(messages.includes('mods-check-complete'));
      messages.length = 0;
      harness.fail = true;
      await handlers.get('check-mods')({}, true);
      assert.deepEqual(downloads, []);
      assert.ok(messages.includes('mods-check-error'));
      const originalConsoleError = console.error;
      try {
        console.error = () => {};
        harness.resourceHash = 'b'.repeat(64);
        assert.deepEqual(await invokeHandlers.get('install-tfar')(), { ok: false });
        assert.equal(harness.opened, 0);
        harness.resourceHash = 'a'.repeat(64);
        assert.deepEqual(await invokeHandlers.get('install-tfar')(), { ok: true });
        assert.equal(harness.opened, 1);
      } finally {
        console.error = originalConsoleError;
      }
    } finally {
      globalThis.setInterval = originalInterval;
      delete globalThis.__launcherHarness;
    }
  });

test('preload removes the actual registered listener', async () => {
    const emitter = new EventEmitter();
    globalThis.__preloadHarness = { emitter, exposed: null };
    try {
      const result = await build({
        entryPoints: ['electron/preload.ts'], bundle: true, platform: 'node', format: 'esm', write: false,
        plugins: [{ name: 'mock-electron', setup(plugin) {
          plugin.onResolve({ filter: /^electron$/ }, () => ({ path: 'electron', namespace: 'mock' }));
          plugin.onLoad({ filter: /.*/, namespace: 'mock' }, () => ({
            contents: 'export const ipcRenderer = globalThis.__preloadHarness.emitter; export const contextBridge = { exposeInMainWorld: (_name, value) => { globalThis.__preloadHarness.exposed = value; } };',
            loader: 'js'
          }));
        } }]
      });
      await import(`data:text/javascript;base64,${Buffer.from(result.outputFiles[0].text).toString('base64')}`);
      const { exposed } = globalThis.__preloadHarness;
      let calls = 0;
      const listener = () => { calls++; };
      exposed.on('message', listener);
      emitter.emit('message', {});
      exposed.off('message', listener);
      emitter.emit('message', {});
      assert.equal(calls, 1);
      assert.equal(emitter.listenerCount('message'), 0);
    } finally {
      delete globalThis.__preloadHarness;
    }
  });
