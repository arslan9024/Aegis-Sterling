# Prisma 6.19.3 -> Prisma 7/8 Migration Readiness Checklist

> **Canonical Location**: `Aegis-Sterling/.agents/PRISMA_V7_READINESS.md` (per `TURING-ROOT-007`).  
> **Current Version**: `prisma@6.19.3` / `@prisma/client@6.19.3` (MongoDB provider).

## 1. Accelerate & Legacy Extension Audit (Completed)
- **Scan Result**: `0` references to `@prisma/extension-accelerate`, `prisma+postgres://`, or `cacheStrategy` in `White-Caves-Server/server/`, `scripts/`, or `prisma/`.
- **Status**: Clear of the Dec 8, 2026 Prisma Accelerate external-database retirement.

## 2. Single `PrismaClient` Instantiation Hygiene
- Canonical singleton lives in `White-Caves-Server/server/database.ts` (`export { prisma }`).
- Consolidated duplicate `new PrismaClient()` instantiations in core routes/services (`cobroke.routes.ts`, `sanctumMesh.ts`, `CandidateScoringService.ts`, `InterviewSchedulingService.ts`, `ResumeParserService.ts`, `leadFunnel.service.ts`).
- Remaining standalone CLI scripts (`prisma/seed*.ts`, `scripts/*.ts`) and DI-optional services (`sanctumExecutor.service.ts`, `cobroke/*`) should default to `server/database.ts` before upgrading to Prisma 7 driver adapters.

## 3. Prisma 7+ Breaking Requirements Before Upgrading
1. **`prisma.config.ts` (Mandatory)**:
   - Move `datasource.url` and `seed` script configuration out of `prisma/schema.prisma` and `package.json` into a root `prisma.config.ts` using `defineConfig` from `prisma/config`.
2. **Explicit Driver Adapters & MongoDB Compatibility**:
   - Prisma 7+ mandates explicit driver adapters (`@prisma/adapter-pg`, `@prisma/adapter-mongodb` when GA) passed to `new PrismaClient({ adapter })`.
   - **Blocker Check**: Verify official Prisma 7/8 MongoDB driver adapter parity for `@db.ObjectId`, `auto()` defaults, and composite types before bumping `prisma` past `6.19.x`.
3. **ESM & Generated Client Output Path**:
   - `White-Caves-Server` already uses `"type": "module"` (ESM).
   - Prisma 7 removes implicit `node_modules/.prisma/client` generation; specify an explicit `output = "../server/generated/prisma"` in `generator client` and update `server/database.ts` imports accordingly.
4. **Verification Gate**:
   - Run `npm run prisma:generate`, `npm run typecheck`, `npm run check:limits`, and `npm run test:fast` after any Prisma minor/major bump.
