/**
 * 빌드: src/ → assets/
 * 1) src/main.js → assets/app.js (IIFE 단일 번들)
 *    - manseryeok(만세력 계산, MIT)을 함께 번들해서 파일 하나로도 열린다 (file:// 더블클릭 OK)
 * 2) src/lunarEntry.js → assets/lunar.js (음력 변환 전용, minify)
 *    - 기본(양력) 사용자는 내려받지 않는다. 음력 생일이 있을 때만 src/core/lunar.js가 불러온다.
 * - 빌드 결과물은 커밋되어 있어서 빌드 없이도 그대로 배포/열람 가능
 */
import { build, context } from 'esbuild';
import { execFileSync } from 'node:child_process';
import { statSync } from 'node:fs';

const common = {
  bundle: true,
  format: 'iife',
  target: ['es2019'],
  legalComments: 'none',
  logLevel: 'info',
};

const appOpts = {
  ...common,
  entryPoints: ['src/main.js'],
  outfile: 'assets/app.js',
  minify: false,
  banner: { js: '/* 오늘의 사주 — build 산출물. 원본은 src/ (npm run build로 재생성) */' },
};

const lunarOpts = {
  ...common,
  entryPoints: ['src/lunarEntry.js'],
  outfile: 'assets/lunar.js',
  minify: true,
  banner: { js: '/* 오늘의 사주 — 음력 변환(음력 생일이 있을 때만 불러옴) */' },
};

const watch = process.argv.includes('--watch');

function report(file) {
  const kb = (statSync(file).size / 1024).toFixed(1);
  console.log(`✓ build ok — ${file} (${kb} KB)`);
}

if (watch) {
  for (const opts of [appOpts, lunarOpts]) {
    const ctx = await context(opts);
    await ctx.watch();
  }
  console.log('watching src/ ...');
} else {
  await build(appOpts);
  execFileSync(process.execPath, ['--check', 'assets/app.js'], { stdio: 'inherit' });
  report('assets/app.js');
  await build(lunarOpts);
  execFileSync(process.execPath, ['--check', 'assets/lunar.js'], { stdio: 'inherit' });
  report('assets/lunar.js');
}
