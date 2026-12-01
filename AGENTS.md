# NestJS gRPC microservice template agent instructions

This template uses NestJS, gRPC, TypeORM, and PostgreSQL.

## Architecture and contracts

- `src/main.ts` starts the microservice with `Transport.GRPC` and uses `GRPC_HOST` as its listen address. Add public endpoints as gRPC methods.
- Place feature modules under `src/modules/` and register them in `src/modules/app/app.module.ts`. Register each feature's controllers and providers in its own module. Export providers when other modules depend on them.
- Put shared helpers in `src/common/` and configuration in `src/config/`. Check `tsconfig.json` before using path aliases.
- Before changing or generating a contract, check which proto files the service loads in `src/main.ts` and where the scripts in `package.json` run. The current bootstrap, proto scripts, and `@shared/*` alias reference different shared packages. Configure them for the target service before relying on them.
- Change the source proto and regenerate its TypeScript models. Preserve existing field numbers, field presence, and wire compatibility. Update affected DTOs, controllers, and consumers together.
- Implement generated controller interfaces and return generated response types for public RPCs. Derive request DTOs and filters from the contract and declare fields that the validation pipe must retain.
- Preserve the global `RpcServiceTokenGuard`, `RpcExceptionsFilter`, and validation pipe. Use the existing i18n keys when adding user-facing errors or validation messages.

## Code style

- Use descriptive names and reserve `<entity>Uuid` and `<entity>_uuid` for UUID values. Follow the naming convention of the surrounding code.
- Use one statement per line and separate fields, constructors, methods, and distinct logical steps with blank lines. Write neutral comments that explain purpose in the language used by the surrounding code.
- Keep controllers focused on the RPC boundary and put business logic in services. Reuse shared helpers and place reusable declarations in dedicated files.
- Prefer interfaces for object contracts, `unknown` with narrowing for untyped values, and `const` for bindings that do not change. Use precise types and keep optional and nullable values distinct.

## Database

- Manage schema changes through migrations. Keep TypeORM schema synchronization disabled and preserve migrations that may already have been applied.
- Use the migration scripts in `package.json` to create, generate, apply, or revert migrations only when the user explicitly requests the operation. The CLI loads the compiled data source and entities from `dist/`. Request authorization if a required build has not been requested.
- Preserve transaction boundaries. Use `useTransaction` for writes that need a transaction and accept an optional `QueryRunner` when the operation can participate in a caller's transaction.

## Agent skills

Read the relevant skill before editing the corresponding code. These skills come from notifications-service. Resolve their shared-package paths and examples against the target service's actual contract layout.

- [Module structure, controller wiring, and provider registration](.agents/skills/nestjs-grpc-backend-module-style/SKILL.md)
- [Proto contracts and TypeScript generation](.agents/skills/nestjs-proto-generation/SKILL.md)
- [Request DTOs and validation](.agents/skills/nestjs-grpc-dto-generation/SKILL.md)
- [Filtering and sorting DTOs](.agents/skills/nestjs-grpc-filter-generation/SKILL.md)
- [RPC business services, transactions, and responses](.agents/skills/nestjs-rpc-service-generation/SKILL.md)
- [TypeORM entities, relations, repositories, and query builders](.agents/skills/nestjs-typeorm-entity-generation/SKILL.md)
- [Maintenance of existing local response classes](.agents/skills/nestjs-response-generation/SKILL.md)

## Verification

- Check `package.json` for available commands and dependency paths. Confirm that the local `nestjs-typeorm-shared` tarball and any required proto tooling are available before running dependent checks.
- Run only newly added tests for the change. Run builds, linting, and formatters only when explicitly requested. Report any checks that could not be completed.
