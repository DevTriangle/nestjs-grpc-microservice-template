import 'dotenv/config'

import { NestFactory } from '@nestjs/core'
import { AppModule } from './modules/app/app.module'
import { MicroserviceOptions, Transport } from '@nestjs/microservices'
import { BadRequestException, ConsoleLogger, ValidationError, ValidationPipe } from '@nestjs/common'
import { ReflectionService } from '@grpc/reflection'
import { AppLogger, formatErrors, getInitProtoFiles } from 'nestjs-typeorm-shared'

const logger = process.env.DISABLE_LOGGER === 'true' ? new ConsoleLogger() : new AppLogger()

// Запуск gRPC-сервера с reflection и общей валидацией запросов.
async function bootstrap(): Promise<void> {
  const { packages, protoPaths, includeDir } = getInitProtoFiles({
    dirPath: './libs/node-grpc-shared-lib-template/src/proto/',
  })

  // eslint-disable-next-line @typescript-eslint/no-unsafe-class-instance-assignment
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(AppModule, {
    logger,
    transport: Transport.GRPC,
    options: {
      package: packages,
      protoPath: protoPaths,
      url: process.env.GRPC_HOST,
      loader: {
        keepCase: true,
        longs: String,
        enums: String,
        defaults: true,
        oneofs: true,
        includeDirs: [includeDir],
      },
      onLoadPackageDefinition: (pkg, server) => {
        new ReflectionService(pkg).addToServer(server)
      },
    },
  })

  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
      whitelist: true,
      forbidUnknownValues: true,
      exceptionFactory: (validationErrors: ValidationError[] = []): BadRequestException => {
        try {
          // eslint-disable-next-line @typescript-eslint/no-unsafe-class-instance-assignment
          const formattedErrors = formatErrors(validationErrors)

          return new BadRequestException(formattedErrors, {
            description: 'errors.bad_request',
          })
        } catch (error) {
          logger.error('Validation error formatting failed', { error })

          return new BadRequestException([], {
            description: 'errors.bad_request',
          })
        }
      },
    }),
  )

  await app.listen()
}

void bootstrap().catch((error: unknown) => {
  logger.error('Service bootstrap failed', { error })
  process.exit(1)
})
