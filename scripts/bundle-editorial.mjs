import { build } from 'esbuild';
await build({entryPoints:['src/editorial-motion.js'],outfile:'src/vendor/editorial-motion.js',bundle:true,minify:true,format:'esm',target:'es2020',legalComments:'eof'});
