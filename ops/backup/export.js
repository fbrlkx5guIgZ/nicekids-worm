#!/usr/bin/env node
'use strict';
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const argv = process.argv.slice(2);
const value = name => { const i = argv.indexOf(`--${name}`); return i < 0 ? null : argv[i + 1]; };
const outputArg = value('output');
if (!outputArg) throw new Error('Usage: export.js --output <directory> [--config <file>] [--run-records <file>]');
const output = path.resolve(outputArg);
const payload = path.join(output, 'payload');
if (fs.existsSync(output)) throw new Error(`Output already exists: ${output}`);
fs.mkdirSync(payload, { recursive: true, mode: 0o700 });
const files = [];
for (const [source, name] of [[value('config'), 'config.json'], [value('run-records'), 'run-records.jsonl']]) {
  if (!source) continue;
  const data = fs.readFileSync(source);
  fs.writeFileSync(path.join(payload, name), data, { mode: 0o600 });
  files.push({ path: `payload/${name}`, bytes: data.length, sha256: crypto.createHash('sha256').update(data).digest('hex') });
}
const manifest = { schemaVersion: 1, project: 'worm', createdAt: new Date().toISOString(), gitCommit: process.env.GIT_COMMIT || 'unknown', files };
fs.writeFileSync(path.join(output, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n', { mode: 0o600 });
fs.writeFileSync(path.join(output, 'checksums.sha256'), files.map(file => `${file.sha256}  ${file.path}`).join('\n') + (files.length ? '\n' : ''), { mode: 0o600 });
console.log(output);
