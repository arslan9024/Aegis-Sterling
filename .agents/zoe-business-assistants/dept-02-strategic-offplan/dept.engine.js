#!/usr/bin/env node
import { runDepartmentAudit, runDepartmentWatchdog } from '../zoeEngine.fp.js';

const DEPT_META = Object.freeze({
  slug: 'dept-02-strategic-offplan',
  deptCode: 'DEPT-02',
  deptName: 'Strategic Off-Plan Developments',
  managerName: 'Zara',
  skillSlug: 'zoe-sanctum-dept-02-strategic-offplan',
});

export const auditDepartment = () => runDepartmentAudit(DEPT_META);
export const runSlaWatchdog = () => runDepartmentWatchdog(DEPT_META);

if (process.argv[1]?.endsWith('dept.engine.js')) {
  runSlaWatchdog().then(report => console.log(JSON.stringify(report, null, 2)));
}
