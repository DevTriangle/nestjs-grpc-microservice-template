import { DB_SCHEMA, MigrationsDataSource } from './migrations-data-source'

async function runMigrations(): Promise<void> {
  await MigrationsDataSource.initialize()

  console.log('Executing migrations')
  await MigrationsDataSource.query(`CREATE SCHEMA IF NOT EXISTS "${DB_SCHEMA}"`) // Создание схемы app, если ее еще нет
  const migrations = await MigrationsDataSource.runMigrations({ transaction: 'all' }) // Выполнение невыполненных миграций

  console.log('Execution finished')

  await MigrationsDataSource.destroy()

  console.log(
    'Migrations executed successfully:',
    migrations.map((m) => m.name),
  )
}

void runMigrations()
