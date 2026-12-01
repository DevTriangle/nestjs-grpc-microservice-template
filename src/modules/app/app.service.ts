import { Injectable, ServiceUnavailableException } from '@nestjs/common'
import { HealthCheckService, HealthIndicatorResult, TypeOrmHealthIndicator } from '@nestjs/terminus'
import type { ServiceStatus } from '@shared/generated/main/app'

@Injectable()
export class AppService {
  constructor(
    private readonly health: HealthCheckService,
    private readonly db: TypeOrmHealthIndicator,
  ) {}

  // Проверка доступности через индикаторы Terminus.
  async checkHealth(): Promise<ServiceStatus> {
    try {
      const result = await this.health.check([(): Promise<HealthIndicatorResult> => this.db.pingCheck('database')])

      return { status: result.status === 'ok' }
    } catch (error) {
      if (error instanceof ServiceUnavailableException) {
        return { status: false }
      }

      throw error
    }
  }
}
