/**
 * aegisSubagents.ts — 108 AEGIS Subagents (9 per Director, 100% male CS greats).
 */

import { AEGIS_DIRECTORS } from './aegisDirectors.ts';
import type { AegisSubagentSpec } from './aegisTeamTypes.ts';

const SUBAGENT_NAMES_BY_DEPT: Record<number, readonly [string, string][]> = {
  1: [
    ['@vonNeumann', 'Systems Architecture Verifier'],
    ['@McCarthy', 'Multi-Agent Planner'],
    ['@Minsky', 'Cognitive Mesh Strategist'],
    ['@Simon', 'Heuristic Decision Analyst'],
    ['@Newell', 'Problem Space Architect'],
    ['@Brooks', 'System Complexity Auditor'],
    ['@Parnas', 'Modular Boundary Enforcer'],
    ['@Wirth', 'Stepwise Refinement Lead'],
    ['@Backus', 'Formal Spec Translator'],
  ],
  2: [
    ['@Milner', 'Type Inference Specialist'],
    ['@Cardelli', 'Structural Typing Auditor'],
    ['@Reynolds', 'Polymorphism & Generics Lead'],
    ['@Girard', 'Linear Type Safety Analyst'],
    ['@Pierce', 'Type Systems Enforcer'],
    ['@Wadler', 'Algebraic Data Type Architect'],
    ['@Odersky', 'Strict Compiler Triage Lead'],
    ['@Stroustrup', 'Zero-Overhead Type Engineer'],
    ['@Lattner', 'AST & Diagnostics Specialist'],
  ],
  3: [
    ['@Fowler', 'Testability & Refactoring Lead'],
    ['@Feathers', 'Legacy Seam & Mock Specialist'],
    ['@Meszaros', 'xUnit Pattern Enforcer'],
    ['@North', 'BDD & Contract Spec Lead'],
    ['@Crispin', 'Regression Gate Strategist'],
    ['@Pettichord', 'Test Automation Architect'],
    ['@Bach', 'Exploratory Edge-Case Hunter'],
    ['@Kaner', 'Deterministic Assertion Lead'],
    ['@Whittaker', 'Suite Coverage Verifier'],
  ],
  4: [
    ['@Shamir', 'Cryptographic Gatekeeper'],
    ['@Rivest', 'Hash & Token Integrity Lead'],
    ['@Adleman', 'Auth & Key Rotation Auditor'],
    ['@Hellman', 'Secret Vault Enforcer'],
    ['@Merkle', 'Immutable Audit Trail Lead'],
    ['@Schneier', 'Threat Model & Surface Auditor'],
    ['@Saltzer', 'Least-Privilege RBAC Enforcer'],
    ['@Schroeder', 'Access Control Verifier'],
    ['@Anderson', 'Security Policy Compliance Lead'],
  ],
  5: [
    ['@Tarjan', 'Graph & Dependency Optimizer'],
    ['@Hopcroft', 'Dead-Code & Reachability Lead'],
    ['@Karp', 'Complexity Reduction Analyst'],
    ['@Sedgewick', 'Algorithmic Efficiency Lead'],
    ['@Bentley', 'Performance & Hot-Path Tuner'],
    ['@Cormen', 'Shared Helper Consolidator'],
    ['@Leiserson', 'Parallelism & Cache Optimizer'],
    ['@Aho', 'Pattern & AST Deduplicator'],
    ['@Ullman', 'Static Analysis Optimizer'],
  ],
  6: [
    ['@Hoare', 'Pre/Post-Condition Verifier'],
    ['@Lampson', '12-Way Barrel Architect'],
    ['@Meyer', 'Design-by-Contract Enforcer'],
    ['@Yourdon', 'Cohesion & Coupling Auditor'],
    ['@Constantine', 'Module Decomposition Lead'],
    ['@Jackson', 'Single-Purpose File Enforcer'],
    ['@Boehm', 'Spiral Refactoring Strategist'],
    ['@Booch', 'Domain Boundary Modeler'],
    ['@Jacobson', 'Use-Case Slice Architect'],
  ],
  7: [
    ['@Date', 'Relational Integrity Enforcer'],
    ['@Chamberlin', 'Query & Index Optimizer'],
    ['@Stonebraker', 'Postgres & Prisma Architect'],
    ['@Gray', 'Transaction & Idempotency Lead'],
    ['@Bernstein', 'Concurrency Control Specialist'],
    ['@Selinger', 'Query Plan Cost Analyst'],
    ['@codd-jr', 'Migration Safety Verifier'],
    ['@Wong', 'Schema Normalization Auditor'],
    ['@DeWitt', 'High-Throughput Data Lead'],
  ],
  8: [
    ['@Sutherland', 'UI Primitive & Canvas Lead'],
    ['@Ritchie', 'Interactive UX Architect'],
    ['@Nielsen', 'Usability & A11y Enforcer'],
    ['@Norman', 'Design System Consistency Lead'],
    ['@Shneiderman', 'Direct Manipulation Specialist'],
    ['@Eich', 'Client Runtime & State Lead'],
    ['@Abramov', 'React Hooks & Render Auditor'],
    ['@Crockford', 'JSON & Payload Strictness Lead'],
    ['@Resig', 'DOM & Event Efficiency Lead'],
  ],
  9: [
    ['@Cerf', 'HTTP & Edge Routing Architect'],
    ['@Kleinrock', 'Protocol & Gateway Specialist'],
    ['@Postel', 'Strict-Sender Web Enforcer'],
    ['@Mockapetris', 'DNS & Canonical URL Auditor'],
    ['@Fielding', 'REST & Cache Semantics Lead'],
    ['@Nottingham', 'HTTP Caching & Headers Lead'],
    ['@Rescorla', 'TLS & Web Security Enforcer'],
    ['@Bray', 'Structured Metadata & SEO Lead'],
    ['@Connolly', 'HTML5 & Semantic Web Lead'],
  ],
  10: [
    ['@Jobs', 'Mobile Experience & Polish Lead'],
    ['@Rubin', 'Android Runtime & Bridge Lead'],
    ['@Matias', 'Mobile Layout & Gesture Lead'],
    ['@Federighi', 'iOS Native Parity Specialist'],
    ['@Cheyer', 'Mobile Assistant & Voice Lead'],
    ['@Forstall', 'Touch & Animation Frame Lead'],
    ['@Hertzfeld', 'Mobile Memory & Battery Tuner'],
    ['@Atkinson', '2D Graphics & Asset Optimizer'],
    ['@Kare', 'Iconography & Mobile Assets Lead'],
  ],
  11: [
    ['@Bush', 'Knowledge Graph & Memex Lead'],
    ['@Nelson', 'Hypertext & Cross-Link Lead'],
    ['@Wiener', 'Feedback & Learning Loop Lead'],
    ['@Ashby', 'Cybernetic Adaptation Analyst'],
    ['@Pearl', 'Causal Pattern & RCA Analyst'],
    ['@Vapnik', 'Pattern Classification Lead'],
    ['@Schmidhuber', 'Deep Pattern Synthesizer'],
    ['@LeCun', 'Invariant Feature Extractor'],
    ['@Bengio', 'Long-Horizon Memory Lead'],
  ],
  12: [
    ['@Lynch', 'Distributed Consensus Auditor'],
    ['@Fischer', 'Async Agreement Verifier'],
    ['@Paterson', 'Cross-Repo State Synchronizer'],
    ['@Liskov-B', 'Replication & Contract Lead'],
    ['@Brewer', 'Consistency & Partition Lead'],
    ['@Gilbert', 'Sync Guarantee Verifier'],
    ['@Chandy', 'Global Snapshot & Audit Lead'],
    ['@Misra', 'Distributed Invariant Lead'],
    ['@Mattern', 'Vector Clock & Ordering Lead'],
  ],
};

export const AEGIS_SUBAGENTS: readonly AegisSubagentSpec[] = AEGIS_DIRECTORS.flatMap(director => {
  const entries = SUBAGENT_NAMES_BY_DEPT[director.departmentId] ?? [];
  return entries.map(([rawName, role], index) => {
    const cleanName = rawName.trim();
    const id = `aegis-sub-d${String(director.departmentId).padStart(2, '0')}-n${index + 1}`;
    const actionSlug = role.toUpperCase().replace(/[^A-Z0-9]+/g, '_').replace(/^_|_$/g, '');
    return {
      id,
      directorId: director.id,
      departmentId: director.departmentId,
      nodeNumber: index + 1,
      name: cleanName,
      role,
      skills: [...director.skills],
      tools: [...director.tools],
      scope: `${director.domain}: ${role}`,
      modelTier: director.modelTier,
      ontology: {
        object: `${director.domain} Artifact`,
        actor: `${id} (${cleanName})`,
        action: `EXECUTE_${actionSlug}`,
      },
      law: `AEG-109: Verify ${role} slice (<350 lines, 12-Way compliant) and hand off gate-clean artifact to ${director.name}.`,
      doneCriteria: [
        'Targeted Vitest test passes (npx vitest run <file.test.ts>).',
        'npm run typecheck passes with zero errors.',
        'aegis:gates and aegis:limits remain green.',
      ],
    };
  });
});
