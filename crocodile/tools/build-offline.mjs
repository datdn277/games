const result = await Bun.build({
  entrypoints: [new URL('../offline.js', import.meta.url).pathname],
  outdir: new URL('../vendor/', import.meta.url).pathname,
  minify: true,
  format: 'iife',
  naming: 'crocodile.bundle.js',
  banner: '/*! Three.js | Copyright 2010-2024 Three.js Authors | MIT */',
});
if (!result.success) throw new AggregateError(result.logs, 'Offline build failed');
