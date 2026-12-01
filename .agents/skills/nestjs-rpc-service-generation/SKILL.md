---
name: nestjs-rpc-service-generation
description: Создание и изменение бизнес-сервисов notifications-service с gRPC-ответами, транзакциями TypeORM, фильтрацией и RPC-авторизацией.
---

# Бизнес-сервисы RPC

- Используй `Injectable`; внедряй репозиторий, затем I18nService и DataSource, когда они нужны. Не добавляй неиспользуемые зависимости.
- DTO и фильтры импортируй через `@shared/classes/...`, модели и ответы — через `@shared/generated/...`; новые классы response для RPC не создавай.
- Create, update и delete выполняй через `useTransaction(this.dataSource, qRunner, async (queryRunner) => ...)` из `nestjs-typeorm-shared`. Передавай общий QueryRunner во вложенные операции.
- Для insert/update/delete используй типизированный `createQueryBuilder()`, `setQueryRunner(queryRunner)` и транзакцию по образцу целевого сервиса. Для insert получай нужные поля через `returning`, возвращай предусмотренные контрактом `status` и `data`.
- Статус update/delete определяй по `(result.affected ?? 0) > 0`; softDelete используй, когда это соответствует модели удаления.
- Для списков используй `formatEntityFilters({ filter })`, фильтры и сортировку с пагинацией, `getManyAndCount` либо `findAndCount` по потребностям запроса. Возвращай `{ pagination: { count: total }, data: rows }` при таком RPC-контракте.
- Проверки существования выполняй через query builder и getExists, если нужны только сведения о наличии.
- Для получения одной записи используй helper `findOne` с id, select и relations по существующему модулю. Отсутствие записи обрабатывай `HttpException` с `HttpStatus.NOT_FOUND` и i18n-ключом; транспортную обработку оставляй глобальному RpcExceptionsFilter.
- RpcAuthData и проверки прав передавай и применяй там, где они нужны; сохраняй ограничения по пользователю и разрешениям. Не копируй предметные permission-фильтры из чужих модулей.
- BulkCreate и дополнительные CRUD-методы добавляй только по задаче. Интерфейсы параметров и вспомогательные классы размещай отдельно от бизнес-логики.
- DTO и фильтры оформляй по `nestjs-grpc-dto-generation` и `nestjs-grpc-filter-generation`; фактические импорты сверяй с кодом сервиса.
