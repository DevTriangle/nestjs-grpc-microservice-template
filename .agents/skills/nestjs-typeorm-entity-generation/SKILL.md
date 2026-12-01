---
name: nestjs-typeorm-entity-generation
description: Создание и изменение TypeORM-сущностей notifications-service, их связей, репозиториев и типизированных query builders.
---

# Сущности и репозитории

- Сущности размещай в `src/modules/<module>/entities/`, наследуй от `BaseModel` из `nestjs-typeorm-shared`.
- Указывай `Entity({ name: '<plural_snake_case>' })` и явные декораторы колонок, первичных ключей и связей. Сохраняй существующие имена таблиц и ключей при локальных изменениях.
- Для новых справочников с числовым ключом используй increment; для новых обычных сущностей — UUID v7 с принятой в проекте функцией. Предметные строковые ключи сохраняй, если они заданы контрактом, как у channel.
- FK-колонку и объектную связь описывай согласованно: nullable, тип, JoinColumn с name, referencedColumnName, foreignKeyConstraintName. Имя ограничения задавай в поддерживаемом TypeORM декораторе связи/JoinColumn, а не в произвольных параметрах Column.
- Политики onUpdate/onDelete выбирай по предметной связи; не копируй CASCADE или SET NULL без проверки nullable и последствий.
- Добавляй `<Entity>QueryBuilder extends AppQueryBuilder<Entity>` в `query-builders/<entity>.qb.ts`. Текущий импорт AppQueryBuilder — `@common/classes/base-query-builder`.
- Репозиторий помечай Injectable, наследуй от Repository<Entity>, передавай в super сущность и `dataSource.createEntityManager()`.
- Переопределяй `createQueryBuilder(alias?: string, queryRunner?: QueryRunner)` с возвратом типизированного query builder через обёртку результата super.
- Новые репозитории и вспомогательные классы размещай в отдельных файлах; существующие сущности с репозиторием в одном файле не разделяй попутно без запроса на рефакторинг.
- Регистрируй репозиторий в модуле. Соблюдай правила миграций корневого AGENTS.md.
