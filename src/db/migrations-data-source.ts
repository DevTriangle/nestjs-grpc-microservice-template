import { config as dotenvConfig } from 'dotenv'
import { DataSource } from 'typeorm'
import { DEFAULT_DB_SCHEMA, MIGRATIONS_TABLE_NAME } from '../common/constants/constants'

dotenvConfig({ path: '.env' })

export const DB_SCHEMA = process.env.DB_SCHEMA ?? DEFAULT_DB_SCHEMA

// Настройка подключения CLI TypeORM к той же схеме, что использует приложение.
export const MigrationsDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT ?? 5432),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  schema: DB_SCHEMA,
  entities: ['dist/modules/**/entities/*.entity{.ts,.js}'],
  migrations: ['dist/db/migrations/*{.ts,.js}'],
  migrationsTableName: MIGRATIONS_TABLE_NAME,
  synchronize: false,
})
