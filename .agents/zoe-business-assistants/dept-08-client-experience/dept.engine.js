#!/usr/bin/env node
import { runDepartmentAudit, runDepartmentWatchdog } from '../zoeEngine.service.js';

const DEPT_META = Object.freeze({
  slug: 'dept-08-client-experience',
  deptCode: 'DEPT-08',
  deptName: 'Media, Public Relations & Communications',
  managerName: 'Manager Shaima',
  skillSlug: 'zoe-sanctum-dept-08-client-experience',
});

export const auditDepartment = () => runDepartmentAudit(DEPT_META);
export const runSlaWatchdog = () => runDepartmentWatchdog(DEPT_META);

if (process.argv[1]?.endsWith('dept.engine.js')) {
  runSlaWatchdog().then(report => console.log(JSON.stringify(report, null, 2)));
}
