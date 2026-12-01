import { Controller } from '@nestjs/common'
import { AppServiceController, AppServiceControllerMethods, ServiceStatus } from '@shared/generated/main/app'
import { RpcServiceAuth } from 'nestjs-typeorm-shared'
import { AppService } from './app.service'

@Controller()
@AppServiceControllerMethods()
export class AppController implements AppServiceController {
  constructor(private readonly appService: AppService) {}

  // Получение статуса gRPC-сервиса.
  @RpcServiceAuth({ isPublicRoute: true })
  getStatus(): ServiceStatus {
    return { status: true }
  }

  // Получение статуса готовности сервиса к работе.
  @RpcServiceAuth({ isPublicRoute: true })
  healthCheck(): Promise<ServiceStatus> {
    return this.appService.checkHealth()
  }
}
