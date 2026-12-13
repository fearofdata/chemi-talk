/**
 * 빌드: src/ → assets/app.js (IIFE 단일 번들)
 * - manseryeok(만세력 계산, MIT)을 함께 번들해서 파일 하나로도 열린다 (file:// 더블클릭 OK)
 * - 빌드 결과물은 커밋되어 있어서 빌드 없이도 그대로 배포/열람 가능
 */
import { build, context } from 'esbuild';
import { execFileSync } from 'node:child_process';
import { statSync } from 'node:fs';

const opts = {
  entryPoints: ['src/main.js'],
  bundle: true,
  format: 'iife',
  target: ['es2019'],
  outfile: 'assets/app.js',
  legalComments: 'none',
  minify: false,
  logLevel: 'info',
  banner: {
    js: '/* 케미톡 MVP — build 산출물. 원본은 src/ (npm run build로 재생성) */',
  },
};

const watch = process.argv.includes('--watch');

if (watch) {
  const ctx = await context(opts);
  await ctx.watch();
  console.log('watching src/ ...');
} else {
  await build(opts);
  execFileSync(process.execPath, ['--check', 'assets/app.js'], { stdio: 'inherit' });
  const kb = (statSync('assets/app.js').size / 1024).toFixed(1);
  console.log(`✓ build ok — assets/app.js (${kb} KB)`);
}
