// Cat + ghep phim gioi thieu: node dung-phim.js <thu muc co goc/*.mp4 va hbg/*.webm> <ffmpeg.exe>
// Canh: [file, bat dau (giay), keo cham (mac dinh 1), cat cao/thap 0-1 (mac dinh .5)]. So = ma video tren pexels.com/video/<so>; hbg/<n> = Commons "Ice and Snow World-Sculpture Festival <n>.webm".
const cp = require('child_process'), path = require('path'), fs = require('fs');
const [goc, FF] = process.argv.slice(2), RA = path.join(__dirname, '../../../public/video/ho-chieu');
const C = {
  bj: [['1193306', 6], ['32904874', 8], ['35548691', 4], ['5848631', 0, 2.9]],
  sh: [['18864455', 4], ['39423487', 6], ['32724830', 24], ['39503911', 1]],
  xa: [['35195642', 0], ['35195711', 6], ['36926079', 4], ['35195600', 1.2]],
  cd: [['33010216', 1], ['39645926', 2], ['30757215', 4, 1, .68], ['39649051', 6]],
  cq: [['36334237', 2], ['39718215', 5], ['39742350', 4], ['35693786', 4]],
  hz: [['39891266', 4], ['35214757', 8], ['40021204', 1], ['40137840', 0, 1.2]],
  gl: [['38368520', 4], ['38368353', 3], ['36932827', 4], ['40914000', 5]],
  yn: [['40323876', 8], ['40441086', 2], ['40738879', 0, 1.2], ['35410612', 18]],
  hb: [['hbg/1', 38.5], ['hbg/2', 86], ['hbg/6', 10.5], ['hbg/8', 11.5]],
  gz: [['34058573', 3], ['38582155', 4], ['39203034', 2], ['31195440', 0, 1.1]]
};
fs.mkdirSync(RA, { recursive: true });
for (const id of process.argv[4] ? process.argv[4].split(',') : Object.keys(C)) {
  const vao = [], loc = [];
  C[id].forEach(([f, s, cham = 1, doc = .5], i) => {
    vao.push('-ss', String(s), '-t', String(5.7 / cham), '-i', path.join(goc, f.includes('/') ? f + '.webm' : 'goc/' + f + '.mp4'));
    loc.push(`[${i}:v]setpts=${cham}*(PTS-STARTPTS),scale=960:540:force_original_aspect_ratio=increase:flags=lanczos,crop=960:540:(iw-960)/2:(ih-540)*${doc},fps=25,tpad=stop_mode=clone:stop_duration=3,trim=duration=${i < 3 ? 5.5 : 5.2},setpts=PTS-STARTPTS,setsar=1,format=yuv420p[c${i}]`);
  });
  loc.push('[c0][c1]xfade=transition=fade:duration=0.5:offset=5[a]', '[a][c2]xfade=transition=fade:duration=0.5:offset=10[b]', '[b][c3]xfade=transition=fade:duration=0.5:offset=15[v]');
  const ra = path.join(RA, id + '.mp4');
  cp.execFileSync(FF, ['-y', '-loglevel', 'error', ...vao, '-filter_complex', loc.join(';'), '-map', '[v]', '-an', '-c:v', 'libx264', '-profile:v', 'main', '-preset', 'slow', '-crf', '28', '-maxrate', '1000k', '-bufsize', '2000k', '-pix_fmt', 'yuv420p', '-g', '50', '-movflags', '+faststart', '-map_metadata', '-1', ra], { stdio: 'inherit' });
  console.log(id, (fs.statSync(ra).size / 1e6).toFixed(2) + ' MB');
}
