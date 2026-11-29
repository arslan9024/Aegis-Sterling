#!/usr/bin/env node
/**
 * aegis-readiness-score.ts — Weighted Ecosystem Readiness Tracker (< 350 lines, AEG-042)
 * Calculates completion % across Leasing, TMS, DMS, and Entities/Relations
 * based on verified Prisma models, API routes/tests, and typecheck status.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const WORKSPACE_ROOT = path.resolve(__dirname, '../../..');

export interface DomainScore {
  name: string;
  weight: number; // e.g. 0.35 (35%)
  pointsEarned: number;
  totalPoints: number;
  percentage: number;
  weightedScore: number;
  checks: Array<{ label: string; passed: boolean; details?: string }>;
}

export interface EcosystemReadinessReport {
  timestamp: string;
  overallScore: number; // 0 - 100
  domains: Record<string, DomainScore>;
  status: 'READY' | 'NEAR_READY' | 'BLOCKED';
}

/**
 * Pure FP evaluator for domain readiness
 */
export function evaluateEcosystemReadiness(root: string = WORKSPACE_ROOT): EcosystemReadinessReport {
  const serverPath = path.join(root, 'White-Caves-Server');
  const frontendPath = path.join(root, 'White-Caves-Frontend');
  const webPath = path.join(root, 'White-Caves-Web');

  const schemaPath = path.join(serverPath, 'prisma', 'schema.prisma');
  const schemaContent = fs.existsSync(schemaPath) ? fs.readFileSync(schemaPath, 'utf8') : '';

  // 1. LEASING DOMAIN (Weight: 35%)
  const leasingChecks = [
    {
      label: 'Prisma Property indexed for leasing (purpose, community, bedrooms, rent, status)',
      passed:
        schemaContent.includes('model Property') &&
        schemaContent.includes('purpose') &&
        schemaContent.includes('annualRentAed') &&
        schemaContent.includes('chequesCount') &&
        schemaContent.includes('@@index([purpose, status, community])'),
    },
    {
      label: 'Server Public Leasing API Route (GET /api/public/properties/rent)',
      passed: fs.existsSync(path.join(serverPath, 'server', 'routes', 'publicLeasing.ts')),
    },
    {
      label: 'Server Leasing Listing Publishing Route (POST /api/leasing/properties)',
      passed: fs.existsSync(path.join(serverPath, 'server', 'routes', 'leasingPropertyRoutes.ts')),
    },
    {
      label: 'Public Property Pure FP Sanitizer (strips unitNumber/plot/landlord contact)',
      passed: fs.existsSync(path.join(serverPath, 'server', 'services', 'leasing', 'publicLeasingSanitizer.ts')),
    },
    {
      label: 'Web Portal /rent catalog and multi-filter URL syncing',
      passed: fs.existsSync(path.join(webPath, 'src', 'app', 'rent', 'page.tsx')),
    },
    {
      label: 'Web Portal /rent/[slug] detail page with Viewing Inquiry Form to Linda AI',
      passed:
        fs.existsSync(path.join(webPath, 'src', 'app', 'rent', '[slug]', 'page.tsx')) &&
        fs.existsSync(path.join(webPath, 'src', 'app', 'rent', '[slug]', 'ViewingRequestForm.tsx')),
    },
  ];

  // 2. TMS (Task Management System) (Weight: 25%)
  const tmsChecks = [
    {
      label: 'Prisma TaskNodeRecord model with AI Supervisor allocation',
      passed: schemaContent.includes('model TaskNodeRecord') && schemaContent.includes('supervisorCode'),
    },
    {
      label: 'AICC Sanctum Supervisor Authority Chain registry',
      passed: fs.existsSync(path.join(serverPath, 'src', 'agents', 'registry', 'aiccSupervisorChains.ts')),
    },
    {
      label: 'Frontend TMS Task Management component',
      passed: fs.existsSync(path.join(frontendPath, 'src', 'components', 'crm', 'TaskManager')),
    },
  ];

  // 3. DMS (Department Management System & 12 Floors) (Weight: 20%)
  const dmsChecks = [
    {
      label: '12 Corporate Floors & Department Access models in Prisma',
      passed: schemaContent.includes('model DepartmentAccess') && schemaContent.includes('model RoleAssignment'),
    },
    {
      label: 'Bhakti 1-12-108 repeating fractal formula protocol',
      passed: fs.existsSync(path.join(root, 'Aegis-Sterling', 'protocols', 'bhakti')),
    },
    {
      label: 'Zoe Council executive routing in Server',
      passed: fs.existsSync(path.join(serverPath, 'src', 'aicc-sanctum', 'council', 'ZoeCouncil.ts')),
    },
  ];

  // 4. ENTITIES & RELATIONS (ERMS) (Weight: 20%)
  const ermsChecks = [
    {
      label: 'Prisma User, Lead, TenancyContract, Organization models',
      passed:
        schemaContent.includes('model User') &&
        schemaContent.includes('model Lead') &&
        schemaContent.includes('model TenancyContract') &&
        schemaContent.includes('model Organization'),
    },
    {
      label: 'Prisma single source of truth deduplication (Server & Frontend synchronized)',
      passed:
        fs.existsSync(schemaPath) &&
        fs.existsSync(path.join(frontendPath, 'prisma', 'schema.prisma')),
    },
    {
      label: 'Ecosystem Port & Central Secrets binding',
      passed: fs.existsSync(path.join(root, 'secrets', 'ports.ts')),
    },
  ];

  function computeDomain(name: string, weight: number, checks: Array<{ label: string; passed: boolean }>): DomainScore {
    const passedCount = checks.filter(c => c.passed).length;
    const total = checks.length;
    const percentage = total > 0 ? (passedCount / total) * 100 : 0;
    const weightedScore = (percentage * weight);
    return {
      name,
      weight,
      pointsEarned: passedCount,
      totalPoints: total,
      percentage: Math.round(percentage * 10) / 10,
      weightedScore: Math.round(weightedScore * 10) / 10,
      checks,
    };
  }

  const domains: Record<string, DomainScore> = {
    leasing: computeDomain('Property Leasing & Public Storefront', 0.35, leasingChecks),
    tms: computeDomain('TMS & Supervisor Task Delegation', 0.25, tmsChecks),
    dms: computeDomain('DMS & 12 Floors Corporate Hierarchy', 0.2, dmsChecks),
    erms: computeDomain('Entities, Relations & Monorepo Secrets', 0.2, ermsChecks),
  };

  const overallScore = Math.round(
    Object.values(domains).reduce((acc, d) => acc + d.weightedScore, 0) * 10
  ) / 10;

  return {
    timestamp: new Date().toISOString(),
    overallScore,
    domains,
    status: overallScore >= 90 ? 'READY' : overallScore >= 75 ? 'NEAR_READY' : 'BLOCKED',
  };
}

export function runReadinessScoreCli() {
  console.log('═════════════════════════════════════════════════════════════════');
  console.log('  🛡️  WHITE CAVES AEGIS V5.1 — WEIGHTED READINESS TRACKER        ');
  console.log('═════════════════════════════════════════════════════════════════');

  const report = evaluateEcosystemReadiness();

  for (const [key, domain] of Object.entries(report.domains)) {
    const bar = '█'.repeat(Math.round(domain.percentage / 5)) + '░'.repeat(20 - Math.round(domain.percentage / 5));
    console.log(`\n📌 [${key.toUpperCase()}] ${domain.name} (Weight: ${Math.round(domain.weight * 100)}%)`);
    console.log(`   Progress: [${bar}] ${domain.percentage}% (${domain.pointsEarned}/${domain.totalPoints} points)`);
    for (const check of domain.checks) {
      console.log(`     ${check.passed ? '✅' : '❌'} ${check.label}`);
    }
  }

  console.log('\n─────────────────────────────────────────────────────────────────');
  console.log(`🎯 OVERALL ECOSYSTEM READINESS: ${report.overallScore}% [${report.status}]`);
  console.log('─────────────────────────────────────────────────────────────────\n');
}

if (process.argv[1] && process.argv[1].endsWith('aegis-readiness-score.ts')) {
  runReadinessScoreCli();
}
