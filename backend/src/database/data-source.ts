import { DataSource } from 'typeorm';
import * as path from 'path';

export const AppDataSource = new DataSource({
  type: 'postgres',
  url: process.env.DATABASE_URL,
  entities: [path.join(__dirname, '../modules/**/entities/*.entity.ts')],
  migrations: [path.join(__dirname, './migrations/*.ts')],
  synchronize: false,
  logging: process.env.NODE_ENV === 'development',
});
