import { readdirSync, readFileSync } from 'fs';
import { join } from 'path';
import { pool } from './pool';

async function migrate() {
  const dir = join(__dirname, 'migrations');
  const files = readdirSync(dir)
    .filter((f) => f.endsWith('.sql'))
    .sort(); 

  for (const file of files) {
    const sql = readFileSync(join(dir, file), 'utf8');
    console.log(`Applying ${file} ...`);
    await pool.query(sql);
  }

  console.log('Migrations done.');
  await pool.end();
}

migrate().catch((err) => {
  console.error('Migration failed:', err);
  process.exit(1);
});