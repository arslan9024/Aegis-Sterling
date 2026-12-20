#!/usr/bin/env node
import { runDepartmentAudit, runDepartmentWatchdog } from '../zoeEngine.fp.js';

const DEPT_META = Object.freeze({
  slug: 'dept-11-conveyancing-transactions',
  deptCode: 'DEPT-11',
  deptName: 'Conveyancing & Transaction Management',
  managerName: 'Evangeline',
  skillSlug: 'zoe-sanctum-dept-11-conveyancing-transactions',
});

export const auditDepartment = () => runDepartmentAudit(DEPT_META);
export const runSlaWatchdog = () => runDepartmentWatchdog(DEPT_META);

if (process.argv[1]?.endsWith('dept.engine.js')) {
  runSlaWatchdog().then(report => console.log(JSON.stringify(report, null, 2)));
}
