import { BaseQueryBuilder } from 'nestjs-typeorm-shared'
import { ObjectLiteral } from 'typeorm'

// Базовый построитель запросов для сущностей сервиса.
export class AppQueryBuilder<T extends ObjectLiteral> extends BaseQueryBuilder<T> {}
