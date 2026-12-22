#!/usr/bin/env node
import { runDepartmentAudit, runDepartmentWatchdog } from '../zoeEngine.service.js';

const DEPT_META = Object.freeze({
  slug: 'dept-06-revenue-finance',
  deptCode: 'DEPT-06',
  deptName: 'Inventory, Portfolio & Asset Management',
  managerName: 'Manager Siham',
  skillSlug: 'zoe-sanctum-dept-06-revenue-finance',
});

export const auditDepartment = () => runDepartmentAudit(DEPT_META);
export const runSlaWatchdog = () => runDepartmentWatchdog(DEPT_META);

if (process.argv[1]?.endsWith('dept.engine.js')) {
  runSlaWatchdog().then(report => console.log(JSON.stringify(report, null, 2)));
}
