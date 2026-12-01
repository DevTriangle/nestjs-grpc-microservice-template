import { Module } from '@nestjs/common'
import { AppController } from './app.controller'
import { AppService } from './app.service'
import { ConfigModule, ConfigService } from '@nestjs/config'
import { I18nModule, AcceptLanguageResolver, I18nService } from 'nestjs-i18n'
import { TypeOrmModule } from '@nestjs/typeorm'
import { APP_FILTER, APP_GUARD, Reflector } from '@nestjs/core'
import { JwtModule, JwtService } from '@nestjs/jwt'
import { ScheduleModule } from '@nestjs/schedule'
import { TerminusModule } from '@nestjs/terminus'
import configuration from '@config/configuration'
import {
  RpcExceptionsFilter,
  RpcExceptionsFilterOptions,
  RpcServiceAuthGuard,
  RpcServiceAuthGuardOptions,
  RpcServiceTokenGuard,
  RpcServiceTokenGuardOptions,
} from 'nestjs-typeorm-shared'
import { DEFAULT_DB_SCHEMA } from '@common/constants/constants'

// Подключение инфраструктуры сервиса и общих обработчиков gRPC.
@Module({
  imports: [
    TerminusModule,
    ScheduleModule.forRoot(),
    I18nModule.forRoot({
      fallbackLanguage: 'ru',
      fallbacks: {
        'ru-*': 'ru',
      },
      loaderOptions: {
        path: `./dist/i18n/`,
        watch: true,
      },
      resolvers: [AcceptLanguageResolver],
    }),
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration],
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get('db_host'),
        port: config.get('db_port'),
        username: config.get('db_username'),
        password: config.get('db_password'),
        database: config.get('db_name'),
        schema: config.get('db_schema', DEFAULT_DB_SCHEMA),
        entities: ['dist/modules/**/entities/*.entity{.ts,.js}'],
        autoLoadEntities: false,
        synchronize: false,
        migrationsRun: false,
        logging: false,
      }),
    }),
    JwtModule.registerAsync({
      global: true,
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        secret: config.get('access_secret'),
      }),
    }),
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_GUARD,
      useFactory: (i18n: I18nService, config: ConfigService): RpcServiceTokenGuard => {
        return new RpcServiceTokenGuard(
          i18n,
          Object.assign(
            new RpcServiceTokenGuardOptions({
              serviceToken: config.get('service_token'),
              serviceName: config.get('service_name'),
              maxTimeDiffMs: config.get('service_token_max_time_diff_ms'),
            }),
          ),
        )
      },
      inject: [I18nService, ConfigService],
    },
    {
      provide: APP_GUARD,
      useFactory: (
        i18n: I18nService,
        config: ConfigService,
        jwtService: JwtService,
        reflector: Reflector,
      ): RpcServiceAuthGuard => {
        return new RpcServiceAuthGuard(
          i18n,
          config,
          jwtService,
          reflector,
          new RpcServiceAuthGuardOptions({ permissionDivider: '.' }),
        )
      },
      inject: [I18nService, ConfigService, JwtService, Reflector],
    },
    {
      provide: APP_FILTER,
      useFactory: (i18n: I18nService, config: ConfigService): RpcExceptionsFilter => {
        return new RpcExceptionsFilter(
          i18n,
          new RpcExceptionsFilterOptions({
            disableLogFormatting: config.get('disable_logger') === 'true',
          }),
        )
      },
      inject: [I18nService, ConfigService],
    },
  ],
})
export class AppModule {}
