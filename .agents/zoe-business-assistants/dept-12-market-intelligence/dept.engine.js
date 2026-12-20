#!/usr/bin/env node
import { runDepartmentAudit, runDepartmentWatchdog } from '../zoeEngine.fp.js';

const DEPT_META = Object.freeze({
  slug: 'dept-12-market-intelligence',
  deptCode: 'DEPT-12',
  deptName: 'Market Intelligence & IoT Data Science',
  managerName: 'Elena',
  skillSlug: 'zoe-sanctum-dept-12-market-intelligence',
});

export const auditDepartment = () => runDepartmentAudit(DEPT_META);
export const runSlaWatchdog = () => runDepartmentWatchdog(DEPT_META);

if (process.argv[1]?.endsWith('dept.engine.js')) {
  runSlaWatchdog().then(report => console.log(JSON.stringify(report, null, 2)));
}
