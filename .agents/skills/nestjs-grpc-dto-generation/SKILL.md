---
name: nestjs-grpc-dto-generation
description: Создание и изменение валидируемых DTO notifications-shared-types по proto-запросам gRPC-модулей.
---

# DTO запросов gRPC

- Поля бери из proto целевого модуля `src/libs/notifications-shared-types/src/proto/<snake_case>/` и его generated-интерфейсов. Не добавляй поля из сущности, отсутствующие в запросе.
- DTO размещай в `src/libs/notifications-shared-types/src/classes/<kebab-case>/dto/`.
- `create.dto.ts`: `Create<Module>Dto implements Create<Module>Request`.
- `update.dto.ts`: `Update<Module>Dto extends PartialType(Create<Module>Dto) implements Update<Module>Request`, если контракт действительно частичный. Обязательный идентификатор объявляй отдельно; остальные поля повторно не объявляй без требования контракта.
- `params.dto.ts`: `<Module>UniqueParamsDto implements <Module>UniqueParams` с уникальными параметрами RPC, без HTTP route-декораторов.
- Для предметных действий используй короткие имена файлов, например `send.dto.ts`. Связанные DTO допустимы в одном DTO-файле; бизнес-логику туда не добавляй.
- Generated-интерфейсы импортируй относительным путём внутри shared-библиотеки. `ValidationErrors` бери из `nestjs-typeorm-shared`, декораторы — из реально доступных зависимостей.
- Строки валидируй `IsString`, целые числа — `IsInt`, boolean — `IsBoolean`, UUID — `IsUUID`; числовые и Timestamp-типы проверяй по фактическому generated-типу, не считай любое число int32.
- Для обязательных значений применяй подходящие проверки, для необязательных — `IsOptional`. Сообщения оформляй через `i18nValidationMessage(ValidationErrors.*)`.
- Добавляй `ApiProperty` с required и описанием массива по контракту; наличие Swagger-декоратора не превращает DTO в HTTP API.
- Для вложенных DTO используй `ValidateNested` и `Type`; преобразования `Transform` добавляй только при необходимом преобразовании входных данных.
- Проверяй согласованность имён, типов и optional с generated-интерфейсом. Для фильтров используй `nestjs-grpc-filter-generation`.
