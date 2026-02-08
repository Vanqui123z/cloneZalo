import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { sql } from 'drizzle-orm';
import { db } from './db/drizzle';
import 'dotenv/config';


async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: 'http://localhost:5173',
    credentials: true,
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    allowedHeaders: 'Content-Type, Authorization',
  });

  await app.listen(3000);
}
bootstrap();



async function testDb() {
  const result = await db.execute(sql`SELECT 1`);
  console.log('✅ DB connected:', result.rows);
}

testDb();