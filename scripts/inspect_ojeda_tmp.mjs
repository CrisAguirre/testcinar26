import fs from 'node:fs/promises';
import { parseDfd } from '../src/lib/dfd/parser.js';
import { generatePseudocode } from '../src/lib/dfd/pseudocode.js';
import { DfdExecutor } from '../src/lib/dfd/executor.js';

const dir = 'C:/Users/USUARIO/AppData/Local/Temp/opencode/ojeda-dfd';
const files = (await fs.readdir(dir)).sort();

for (const file of files) {
  const text = await fs.readFile(`${dir}/${file}`, 'utf8');
  const ast = parseDfd(text);
  console.log(`\n===== ${file} =====`);
  console.log('parse error:', ast.error || 'NINGUNO');
  console.log('variables:', JSON.stringify(ast.variables || []));
  console.log(generatePseudocode(ast, file));

  const outputs = [];
  const inputs = ['2', '3', '4', '6', '10'];
  let queue = [...inputs];
  const executor = new DfdExecutor(
    ast,
    async () => (queue.length ? queue.shift() : '2'),
    async (out) => { if (outputs.length < 40) outputs.push(String(out)); },
    null,
    0
  );
  try {
    await executor.execute();
    console.log('outputs:', outputs.join(' | '));
  } catch (e) {
    console.log('execute error:', e.message);
  }
}
