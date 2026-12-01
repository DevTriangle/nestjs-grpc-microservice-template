import { ConfigObject } from '@nestjs/config'
import { DEFAULT_DB_SCHEMA } from '@common/constants/constants'

// Получение настроек сервиса из переменных окружения.
export default (): ConfigObject => ({
  service_token: process.env.SERVICE_TOKEN,
  service_name: process.env.SERVICE_NAME,
  service_token_max_time_diff_ms: Number(process.env.SERVICE_TOKEN_MAX_TIME_DIFF_MS ?? 60000),

  access_secret: process.env.ACCESS_SECRET,

  grpc_host: process.env.GRPC_HOST,
  disable_logger: process.env.DISABLE_LOGGER,

  db_host: process.env.DB_HOST,
  db_port: Number(process.env.DB_PORT ?? 5432),
  db_username: process.env.DB_USERNAME,
  db_password: process.env.DB_PASSWORD,
  db_name: process.env.DB_NAME,
  db_schema: process.env.DB_SCHEMA ?? DEFAULT_DB_SCHEMA,
})
