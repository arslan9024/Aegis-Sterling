#!/usr/bin/env node
import { runDepartmentAudit, runDepartmentWatchdog } from '../zoeEngine.fp.js';

const DEPT_META = Object.freeze({
  slug: 'dept-04-residential-leasing',
  deptCode: 'DEPT-04',
  deptName: 'Portfolio Management & Residential Leasing',
  managerName: 'Nadia',
  skillSlug: 'zoe-sanctum-dept-04-residential-leasing',
});

export const auditDepartment = () => runDepartmentAudit(DEPT_META);
export const runSlaWatchdog = () => runDepartmentWatchdog(DEPT_META);

if (process.argv[1]?.endsWith('dept.engine.js')) {
  runSlaWatchdog().then(report => console.log(JSON.stringify(report, null, 2)));
}
