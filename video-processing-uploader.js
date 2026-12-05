const fs = require('fs');
const path = require('path');
const { execFile } = require('child_process');
const COS = require('cos-nodejs-sdk-v5');
const runtimeConfig = require('./runtimeConfig');

const ffmpegPath = process.env.FFMPEG_PATH || 'ffmpeg';
const ffprobePath = process.env.FFPROBE_PATH || 'ffprobe';

const cos = new COS({
  SecretId: runtimeConfig.COS.SecretId,
  SecretKey: runtimeConfig.COS.SecretKey,
});

const bucketName = runtimeConfig.COS.Bucket;
const region = runtimeConfig.COS.Region;

// const videoFolder = './sideload/__files';
const videoFolder = './static/';

// 获取视频的长和宽
function getVideoSize(filePath) {
  return new Promise((resolve, reject) => {
    execFile(ffprobePath, ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'json', filePath], (err, stdout) => {
      if (err) return reject(err);
      const stream = JSON.parse(stdout).streams[0];
      if (!stream) return reject(new Error(`No video stream found in ${filePath}`));
      resolve({ width: stream.width, height: stream.height });
    });
  });
}

// 裁剪视频
function cropVideo(inputFile, outputFile, width, height) {
  return new Promise((resolve, reject) => {
    const filter = `crop=iw:ih-(${height}*.05)*2,scale=${width}:-1`;
    const child = execFile(ffmpegPath, ['-ss', '00:00:04.5', '-i', inputFile, '-vf', filter, '-y', outputFile], (err) => {
      if (err) return reject(err);
      resolve();
    });
    child.stderr.on('data', (data) => process.stderr.write(data));
  });
}

// 上传文件到COS
function uploadToCOS(fileName, filePath) {
  return new Promise((resolve, reject) => {
    const params = {
      Bucket: bucketName,
      Region: region,
      Key: fileName,
      Body: fs.createReadStream(filePath),
    };
    cos.putObject(params, (err, data) => {
      if (err) {
        reject(err);
      } else {
        resolve();
      }
    });
  });
}

// 删除本地文件
function deleteLocalFile(filePath) {
  return new Promise((resolve, reject) => {
    fs.rm(filePath, (err) => {
      if (err) {
        reject(err);
      } else {
        resolve();
      }
    });
  });
}

// 处理单个视频
async function processVideo(fileName) {
  const filePath = path.join(videoFolder, fileName);
  const { width, height } = await getVideoSize(filePath);

  if (width > height) {
    console.log(`Uploading '${fileName}' directly to the storage bucket.`);
    if (!fileName.match('.')) await uploadToCOS(fileName + '.mp4', filePath);
    else await uploadToCOS(fileName, filePath);
  } else {
    console.log(`Processing and uploading '${fileName}'.`);
    const tempFilePath = filePath + '.temp.mp4';
    await cropVideo(filePath, tempFilePath, width, height);
    await uploadToCOS(fileName, tempFilePath);
    await deleteLocalFile(tempFilePath);
  }

  await deleteLocalFile(filePath);
}

// 主函数
async function processVideos() {
  const videoFiles = fs.readdirSync(videoFolder).filter((file) => {
    const extname = path.extname(file).toLowerCase();
    return extname === '.mp4' || extname === '.mov' || extname == ''; // 根据需要修改支持的视频格式
  });

  for (const fileName of videoFiles) {
    await processVideo(fileName);
  }
}

processVideos()
  .then(() => {
    console.log('All videos processed and uploaded successfully.');
  })
  .catch((err) => {
    console.error('Error processing videos:', err);
  });

