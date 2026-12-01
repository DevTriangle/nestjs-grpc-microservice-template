---
name: nestjs-grpc-backend-module-style
description: Создание и изменение модулей notifications-service, регистрация зависимостей и согласование gRPC-контрактов с реализацией.
---

# Модули gRPC

- При изменении публичного контракта сначала обнови соответствующий модуль в `src/libs/notifications-shared-types/src/`, затем backend в `src/modules/`.
- Proto находятся в `src/proto/<snake_case>/`, DTO и фильтры — в `src/classes/<kebab-case>/`, сгенерированные модели — в `src/generated/<snake_case>/` относительно shared-библиотеки.
- Для proto используй skill `nestjs-proto-generation`, для DTO — `nestjs-grpc-dto-generation`, для фильтров — `nestjs-grpc-filter-generation`.
- В backend импортируй DTO через `@shared/classes/...`, модели и интерфейсы сервисов — через `@shared/generated/...`. Ответы RPC берутся из generated; новые `response/` для RPC не создавай.
- Контроллер реализует сгенерированный интерфейс `<Entity>ServiceController` и получает декоратор `<Entity>ServiceControllerMethods()`. Используй `@RpcServiceAuth`, `@Payload()`, а при необходимости metadata и авторизации — `@Ctx()` и `@RpcAuth()` по образцу `channel.controller.ts`. Сохраняй проверки прав каждого метода.
- Сервис и сущности оформляй по skills `nestjs-rpc-service-generation` и `nestjs-typeorm-entity-generation`.
- Для сущности добавляй типизированный query builder в `query-builders/`. Репозиторий и сервис регистрируй в `providers` модуля; сервис экспортируй при использовании другими модулями. Подключай модуль в нужный родительский модуль.
- Сверяй импорты и зависимости с текущим кодом; не переноси REST-контроллеры, HTTP-кеширование и access-data из AZD_backend.
- Миграции регулируются корневым AGENTS.md; создание модуля само по себе не разрешает создавать миграции.
