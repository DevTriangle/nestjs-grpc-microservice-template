# Сервис TEMPLATE

Сервис ШАБЛОН, получения и хранения ШАБЛОН на gRPC с использованием NestJS и TypeORM.

## Синхронизация git submodule

```bash
git submodule sync --recursive
git submodule update --init --recursive
```

## Генерация TS-моделей из proto-файлов

Для генерации необходимы установленный [Buf CLI](https://buf.build/docs/cli/installation/) (`buf` должен быть доступен в PATH) и зависимости подмодуля `notifications-shared-types`.

```bash
npm run proto:init
```

Генерация TS-моделей:

```bash
npm run proto:generate
```

## Выполнение миграций БД

```bash
npm run build
npm run migration:run:all
```

## Запуск

Development:

```bash
npm run start:dev
```

Production:

```bash
npm run build
npm run start:prod
```
