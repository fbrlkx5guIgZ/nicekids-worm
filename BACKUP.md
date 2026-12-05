# Backup and recovery

NiceKids Worm is an operational toolset and should remain stateless. Its source and dependencies are recovered from Git.

## What must be retained

- `config.json` values in the password manager under a stable Worm entry.
- Per-run parameters: script, source prefix, destination prefix, database scope, dry-run/staging result, and Git commit.
- For destructive or rewriting tasks, the Server database backup identifier and object-storage versioning/snapshot reference taken before the run.

Do not back up `node_modules`, downloaded caches, temporary media, FFmpeg output, or embedded long-lived credentials. Recreate FFmpeg/FFprobe from the operating system package and record only a non-default executable path when required.

## Recovery check

1. Clean clone and `npm ci`.
2. Restore `config.json` from password-manager fields into the ignored local file.
3. Run `npm run check` and `npm run check:config`.
4. Execute a small staging batch and compare database/object counts before enabling a production write task.

## Automation interface

Create a snapshot with `node ops/backup/export.js --output <new-directory> --config <private-config> --run-records <jsonl-file>` and validate it with `node ops/backup/verify.js --input <snapshot>`. Inputs are explicit and optional; caches and media are never scanned automatically. When a config is present, verification also requires valid JSON.

`node ops/backup/restore.js --input <snapshot> --output <new-directory>` restores the verified files without running a Worm task or contacting MySQL, COS or FFmpeg.
