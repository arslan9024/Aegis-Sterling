# AEG-052: Entity vs. Collection Cardinality & RUP Action Binding

- **Governance Version**: AEGIS V6.0
- **Max File Lines**: 350 (`AEG-042`)
- **Shared Contract**: `shared/types/cardinality.fp.ts`

## Definitions

1. **Schema Blueprint**: Prisma Model / TS Interface (e.g., `Employee`, `Property`, `Lead`) = Table definition.
2. **Single Entity**: One hydrated instance / 1 DB row (e.g., Dina Colson as `Employee`). Singular naming.
3. **Entity Collection**: Indexed `Map<ID, Entity>` or `readonly Entity[]` / multi-row query (e.g., Zoe AICC-Sanctum Squad). Plural naming.
4. **RUP Action Cardinality**:
   - **Unit Action (`SINGLE`)**: Operates on 1 Actor/Object (e.g., `verifyPropertyDewa(property: Property)`).
   - **Batch Action (`COLLECTION`)**: Operates on a Collection via pure `*.fp.ts` transforms (e.g., `maskPublicListings(properties: readonly Property[])`) without N+1 DB calls.
