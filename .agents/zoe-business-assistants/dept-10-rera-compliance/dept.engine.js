#!/usr/bin/env node
import { runDepartmentAudit, runDepartmentWatchdog } from '../zoeEngine.fp.js';

const DEPT_META = Object.freeze({
  slug: 'dept-10-rera-compliance',
  deptCode: 'DEPT-10',
  deptName: 'Regulatory Affairs & RERA Compliance',
  managerName: 'Sofia',
  skillSlug: 'zoe-sanctum-dept-10-rera-compliance',
});

export const auditDepartment = () => runDepartmentAudit(DEPT_META);
export const runSlaWatchdog = () => runDepartmentWatchdog(DEPT_META);

if (process.argv[1]?.endsWith('dept.engine.js')) {
  runSlaWatchdog().then(report => console.log(JSON.stringify(report, null, 2)));
}
