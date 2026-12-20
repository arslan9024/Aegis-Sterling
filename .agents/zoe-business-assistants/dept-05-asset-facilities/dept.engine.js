#!/usr/bin/env node
import { runDepartmentAudit, runDepartmentWatchdog } from '../zoeEngine.fp.js';

const DEPT_META = Object.freeze({
  slug: 'dept-05-asset-facilities',
  deptCode: 'DEPT-05',
  deptName: 'Asset Management & Facilities (DH2 Hub)',
  managerName: 'Selena',
  skillSlug: 'zoe-sanctum-dept-05-asset-facilities',
});

export const auditDepartment = () => runDepartmentAudit(DEPT_META);
export const runSlaWatchdog = () => runDepartmentWatchdog(DEPT_META);

if (process.argv[1]?.endsWith('dept.engine.js')) {
  runSlaWatchdog().then(report => console.log(JSON.stringify(report, null, 2)));
}
