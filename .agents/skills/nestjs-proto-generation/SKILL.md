---
name: nestjs-proto-generation
description: Создание и изменение gRPC proto-контрактов notifications-shared-types, моделей, запросов и RPC-методов notifications-service.
---

# Proto-контракты

Работай в `src/libs/notifications-shared-types/src/proto/<snake_case>/`. Источник полей — требования задачи и соответствующая сущность; при изменении учитывай существующий контракт.

- Для полноценного CRUD-модуля разделяй `manage.proto` (запросы создания, изменения и действий), `filter.proto` (фильтры, сортировка, уникальные параметры), `model.proto` (модели и ответы), `service.proto` (RPC). Не добавляй пустые файлы в существующие специализированные сервисы ради шаблона.
- Используй `syntax = "proto3";`, package по имени каталога, импорты относительно proto-root без начального `/`.
- В service импортируй необходимые `common/model.proto`, `<module>/filter.proto`, `<module>/manage.proto`, `<module>/model.proto` в этом порядке.
- Типичные имена: `Create<Entity>Request`, `Update<Entity>Request`, `<Entity>Model`, `Array<Entity>Response`, `Status<Entity>Response`, `<Entity>UniqueParams`.
- Добавляй только необходимые RPC: Create, FindAll, GetOne, Update, Delete и предметные операции. Тип уникального параметра бери из контракта модуля, а не из универсального шаблона.
- Списки возвращают `pagination` и repeated `data`; статус создания — `status` и при необходимости `data`. Форму согласуй с common-моделями и текущими потребителями.
- Номера новых полей уникальны в пределах сообщения. Сохраняй номера и wire-совместимость существующих полей; удалённые номера и имена резервируй, не используй повторно. Не перенумеровывай поля ради порядка.
- Сохраняй optional, repeated, enum и Timestamp по смыслу данных и настройкам генератора. Пиши русские комментарии к сообщениям, сервисам и RPC.
- После изменения proto обновляй TS-модели командой `npm run proto:generate` из корня сервиса. Нужны Buf CLI и зависимости proto-подмодуля; подготовка описана в README (`npm run proto:init`). Generated-файлы вручную не редактируй.
- Согласуй DTO, фильтры и контроллеры с обновлёнными generated-интерфейсами. Если генерация недоступна, сообщи причину и оставшуюся работу, не имитируй generated-код вручную.
