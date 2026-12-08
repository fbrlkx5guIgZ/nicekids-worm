# NiceKids Worm

历史来源、功能演进、整合基线与来源对应见 [HISTORY.md](HISTORY.md)；机器可读关系见 [history/lineage.json](history/lineage.json)。

Resource localization, maintenance, and video-processing tools recovered from the Compass Kids project history.

## Requirements

- Node.js 18 or newer
- MySQL for database-backed tasks
- Tencent COS credentials for upload tasks
- FFmpeg and FFprobe on `PATH` for `video-processing-uploader.js`

Set `FFMPEG_PATH` and `FFPROBE_PATH` when the executables are installed elsewhere.

## Install and verify

```sh
npm ci
npm run check
cp config.example.json config.json
npm run check:config
```

`config.json` is ignored. Replace its placeholders before running a task. The verification commands do not contact MySQL, COS, source websites, or FFmpeg.

Each top-level script is an operational command and may read or mutate external data. Review its inputs before invoking it. This repository does not require files from the reconstruction workspace, frozen archive, or another Compass Kids repository.
