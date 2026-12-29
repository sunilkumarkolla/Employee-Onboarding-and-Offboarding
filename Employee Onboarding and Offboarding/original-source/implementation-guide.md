# Implementation guide: Employee Onboarding and Offboarding

Do the [common setup](../../docs/common-setup.md) first.

## Steps
1. Create the three tables (the two that extend Task inherit number, state, assignment_group)
2. Load templates from sample data
3. Create the Script Include and two Business Rules
4. Restrict the request module to an HR role you create: `u_hr_lifecycle`

## Components: where to create them
| File | Where and when it runs |
|---|---|
| [LifecycleTasks.js](src/script-includes/LifecycleTasks.js) | Script Include ; Name: LifecycleTasks |
| [create_lifecycle_tasks.js](src/business-rules/create_lifecycle_tasks.js) | Business Rule ; Table: u_lifecycle_request ; When: after ; Insert |
| [block_early_close.js](src/business-rules/block_early_close.js) | Business Rule ; Table: u_lifecycle_request ; When: before ; Update ; Condition: State changes to 3 (Closed Complete) |

## Flow Designer
Flow: trigger Record Created on u_lifecycle_request; Ask For Approval from u_manager; if approved, call the script include through a custom Action with a script step. If using the flow, deactivate the insert Business Rule.

## Security
Create role `u_hr_lifecycle`. Read, create, write on u_lifecycle_request for that role. Task teams read and write only tasks of their group.

## Error handling
Read messages shown on the form, then System Logs > System Log > All. Use Script Debugger for server scripts and the browser console for client scripts.
