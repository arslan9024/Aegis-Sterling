import fs from 'node:fs';
import path from 'node:path';
import { ZOE_ENGINE_CONFIG } from './zoeEngine.constants.js';

const AEGIS_ROOT = path.resolve(import.meta.dirname, '..', '..');

async function fetchJsonWithTimeout(endpoint) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ZOE_ENGINE_CONFIG.apiTimeoutMs);
  try {
    const headers = { Accept: 'application/json' };
    if (process.env.WHITE_CAVES_SERVICE_TOKEN) {
      headers.Authorization = `Bearer ${process.env.WHITE_CAVES_SERVICE_TOKEN}`;
    }
    const res = await fetch(`${ZOE_ENGINE_CONFIG.serverBaseUrl}${endpoint}`, {
      headers,
      signal: controller.signal,
    });
    const data = res.ok ? await res.json().catch(() => null) : null;
    return { ok: res.ok, status: res.status, data };
  } catch (err) {
    return { ok: false, status: 0, error: err instanceof Error ? err.message : String(err) };
  } finally {
    clearTimeout(timer);
  }
}

export async function runDepartmentAudit({ slug, deptCode, managerName, skillSlug }) {
  const skillPath = path.join(AEGIS_ROOT, '.agents', 'skills', skillSlug, 'SKILL.md');
  const hasSkill = fs.existsSync(skillPath);
  const deptQuery = `?departmentCode=${encodeURIComponent(deptCode)}`;

  const [health, tasksRes, leadsRes] = await Promise.all([
    fetchJsonWithTimeout(ZOE_ENGINE_CONFIG.routes.healthLive),
    fetchJsonWithTimeout(`${ZOE_ENGINE_CONFIG.routes.tmsTasks}${deptQuery}`),
    fetchJsonWithTimeout(`${ZOE_ENGINE_CONFIG.routes.leads}${deptQuery}`),
  ]);

  const liveTasksCount = Array.isArray(tasksRes.data?.data) ? tasksRes.data.data.length : 0;
  const liveLeadsCount = Array.isArray(leadsRes.data?.data) ? leadsRes.data.data.length : 0;

  return {
    department: slug,
    departmentCode: deptCode,
    manager: managerName,
    team: ZOE_ENGINE_CONFIG.teamTag,
    skillVerified: hasSkill,
    serverReachable: health.ok,
    serverUrl: ZOE_ENGINE_CONFIG.serverBaseUrl,
    liveTasksCount,
    liveLeadsCount,
    status: hasSkill && health.ok
      ? ZOE_ENGINE_CONFIG.status.live
      : hasSkill
        ? ZOE_ENGINE_CONFIG.status.offline
        : ZOE_ENGINE_CONFIG.status.warn,
  };
}

export async function runDepartmentWatchdog(meta) {
  const audit = await runDepartmentAudit(meta);
  return {
    departmentCode: meta.deptCode,
    slaCeilingMinutes: ZOE_ENGINE_CONFIG.slaCeilingMinutes,
    serverReachable: audit.serverReachable,
    liveTasksTracked: audit.liveTasksCount,
    liveLeadsTracked: audit.liveLeadsCount,
    status: audit.status,
  };
}
