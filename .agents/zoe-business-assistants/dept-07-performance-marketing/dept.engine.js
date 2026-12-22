#!/usr/bin/env node
import { runDepartmentAudit, runDepartmentWatchdog } from '../zoeEngine.service.js';

const DEPT_META = Object.freeze({
  slug: 'dept-07-performance-marketing',
  deptCode: 'DEPT-07',
  deptName: 'Partnerships, Alliances & Capital Growth',
  managerName: 'Manager Ghalia',
  skillSlug: 'zoe-sanctum-dept-07-performance-marketing',
});

export const auditDepartment = () => runDepartmentAudit(DEPT_META);
export const runSlaWatchdog = () => runDepartmentWatchdog(DEPT_META);

if (process.argv[1]?.endsWith('dept.engine.js')) {
  runSlaWatchdog().then(report => console.log(JSON.stringify(report, null, 2)));
}
