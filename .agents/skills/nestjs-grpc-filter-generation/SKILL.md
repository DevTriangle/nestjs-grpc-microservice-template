---
name: nestjs-grpc-filter-generation
description: Создание и изменение DTO фильтрации и сортировки gRPC-модулей notifications-shared-types по filter.proto.
---

# Фильтры gRPC

- Источник полей — `src/libs/notifications-shared-types/src/proto/<snake_case>/filter.proto` и соответствующий generated-интерфейс. Не расширяй фильтрацию всеми колонками сущности автоматически.
- Файл — `src/libs/notifications-shared-types/src/classes/<kebab-case>/filters/<kebab-case>.filter.ts`.
- Создавай `<Module>SortsDto extends BaseSorts implements <Module>Sorts`, `<Module>FiltersDto extends BaseFilters implements <Module>Filters`, `<Module>FilterDto extends BaseFilter implements <Module>Filter`, когда эти сообщения предусмотрены контрактом.
- `BaseFilter`, `BaseFilters`, `BaseSorts`, `SortOrders`, `IsSortOrder`, `ValidationErrors` импортируй из `nestjs-typeorm-shared`; generated-интерфейсы — относительным путём внутри shared-библиотеки.
- Для сортировок используй `IsSortOrder()` и `SortOrders`, сохраняя соответствие proto.
- Фильтры валидируй по типам контракта: `IsString`, `IsUUID`, `IsInt`, `IsBoolean`, для массивов — `IsArray` и проверки элементов. Необязательность задавай `IsOptional` и `ApiProperty({ required: false })`.
- Сообщения валидации оформляй через `i18nValidationMessage(ValidationErrors.*)`.
- В обёртке `filter` и `sorts` используй `ValidateNested`, `Type(() => ...Dto)`, `IsOptional`, `ApiProperty`. Пагинацию наследуй от BaseFilter, если контракт не требует другого.
- Дополнительные вложенные фильтры реализуй только по сообщениям proto. Не изменяй generated-файлы вручную.
