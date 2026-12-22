#!/usr/bin/env node
import { runDepartmentAudit, runDepartmentWatchdog } from '../zoeEngine.service.js';

const DEPT_META = Object.freeze({
  slug: 'dept-03-commercial-investment',
  deptCode: 'DEPT-03',
  deptName: 'Human Resources, Performance & Recruiting',
  managerName: 'Manager Olivia',
  skillSlug: 'zoe-sanctum-dept-03-commercial-investment',
});

export const auditDepartment = () => runDepartmentAudit(DEPT_META);
export const runSlaWatchdog = () => runDepartmentWatchdog(DEPT_META);

if (process.argv[1]?.endsWith('dept.engine.js')) {
  runSlaWatchdog().then(report => console.log(JSON.stringify(report, null, 2)));
}
