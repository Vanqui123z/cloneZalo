import 'dotenv/config';
import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';

import * as schema from './schema/user.schema';

const pool = new Pool({
  host: 'localhost',
  port: Number(process.env.DB_PORT),
  database: process.env.DB_HOSTNAME,
  user: 'postgres',
  password: String(process.env.DATABASE_PASSWORD ),
});

export const db = drizzle(pool, { schema });
