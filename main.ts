import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const src = join(here, 'entry.png');

const { size } = statSync(src);
if (size > 1048576) console.error(`entry.png is ${size} bytes, over the 1048576-byte gate cap`);

mkdirSync(out, { recursive: true });
copyFileSync(src, join(out, 'entry.png'));
