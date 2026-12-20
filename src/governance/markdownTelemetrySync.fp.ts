import fs from 'node:fs';
import path from 'node:path';
import type { LiveMetrics } from '../telemetry/dynamicRegistryCounter.fp.ts';

const START_MARKER = '<!-- AEGIS:METRICS:START -->';
const END_MARKER = '<!-- AEGIS:METRICS:END -->';

const TARGET_REPOS = [
  'Aegis-Sterling',
  'White-Caves-Server',
  'White-Caves-Frontend',
  'White-Caves-Web',
] as const;

export function formatTelemetryBlock(metrics: LiveMetrics): string {
  return [
    START_MARKER,
    `**AEGIS V6.1 Live Telemetry** (generated \`${metrics.generatedAt}\`)`,
    `- **Symbols Indexed:** ${metrics.codebase.totalSymbols} across ${metrics.codebase.totalFiles} files`,
    `- **Architecture:** ${metrics.codebase.oopServices} OOP classes | ${metrics.codebase.fpModules} FP functions | ${metrics.codebase.reactComponents} React components | ${metrics.codebase.prismaModels} Prisma models`,
    `- **AI Actors:** ${metrics.actors.totalAiAgents} total (${metrics.actors.aegisEngineeringDirectors} Directors, ${metrics.actors.aegisEngineeringSubagents} Subagents, ${metrics.actors.zoeBusinessAssistants} Zoe Business Assistants)`,
    `- **RUP Triads:** ${metrics.rupTriads.totalActions} actions | ${metrics.rupTriads.domainObjects} domain objects | ${metrics.rupTriads.linkedSymbols} linked symbols`,
    END_MARKER,
  ].join('\n');
}

export function syncMarkdownTelemetry(workspaceRoot: string, metrics: LiveMetrics): string[] {
  const updated: string[] = [];
  const block = formatTelemetryBlock(metrics);

  for (const repo of TARGET_REPOS) {
    for (const docName of ['README.md', 'AGENTS.md']) {
      const filePath = path.join(workspaceRoot, repo, docName);
      if (!fs.existsSync(filePath)) continue;
      const content = fs.readFileSync(filePath, 'utf8');
      const startIdx = content.indexOf(START_MARKER);
      const endIdx = content.indexOf(END_MARKER);

      let nextContent: string;
      if (startIdx !== -1 && endIdx !== -1 && endIdx > startIdx) {
        nextContent =
          content.slice(0, startIdx) + block + content.slice(endIdx + END_MARKER.length);
      } else {
        nextContent = `${content.trimEnd()}\n\n${block}\n`;
      }

      if (nextContent !== content) {
        fs.writeFileSync(filePath, nextContent, 'utf8');
        updated.push(`${repo}/${docName}`);
      }
    }
  }

  return updated;
}

export interface StaleHardcodeViolation {
  file: string;
  line: number;
  match: string;
}

/**
 * AEG-059: Stale Hardcode Linter Gate
 * Flags hardcoded legacy counts outside <!-- AEGIS:METRICS:START/END --> blocks.
 */
export function checkStaleHardcodes(workspaceRoot: string): StaleHardcodeViolation[] {
  const violations: StaleHardcodeViolation[] = [];
  const stalePatterns = [
    /\b51\/51\b/,
    /\b21363\s+symbols\b/i,
  ];

  for (const repo of TARGET_REPOS) {
    for (const docName of ['README.md', 'AGENTS.md']) {
      const filePath = path.join(workspaceRoot, repo, docName);
      if (!fs.existsSync(filePath)) continue;
      const lines = fs.readFileSync(filePath, 'utf8').split(/\r?\n/);
      let insideTelemetry = false;

      lines.forEach((line, idx) => {
        if (line.includes(START_MARKER)) insideTelemetry = true;
        if (line.includes(END_MARKER)) {
          insideTelemetry = false;
          return;
        }
        if (insideTelemetry) return;

        for (const pattern of stalePatterns) {
          const m = pattern.exec(line);
          if (m) {
            violations.push({
              file: `${repo}/${docName}`,
              line: idx + 1,
              match: m[0],
            });
          }
        }
      });
    }
  }

  return violations;
}
