<p align="center"><img src="https://pawan9-sudo.github.io/servicenow-student-project-hub/readmes/project-04/images/banner.png" alt="Employee Onboarding and Offboarding" width="900"></p>

# Employee Onboarding and Offboarding

![ServiceNow](https://img.shields.io/badge/Platform-ServiceNow-0b1f3a) ![Platform](https://img.shields.io/badge/Category-Platform-e87722) ![Intermediate](https://img.shields.io/badge/Level-Intermediate-1c3d66)

> **Status:** Starter project. The scripts are syntax-checked examples and have not yet been verified in a ServiceNow instance. Update this line after testing.

## Contents

- [Overview](#overview)
- [Business problem](#business-problem)
- [Features](#features)
- [Technologies](#technologies)
- [Architecture](#architecture)
- [Data model](#data-model)
- [Setup and installation](#setup-and-installation)
- [Implementation](#implementation)
- [Security](#security)
- [Sample data](#sample-data)
- [Testing and results](#testing-and-results)
- [Screenshots](#screenshots)
- [Issues and troubleshooting](#issues-and-troubleshooting)
- [Project tasks](#project-tasks)
- [Deployment](#deployment)
- [Demonstration](#demonstration)
- [Limitations and future work](#limitations-and-future-work)
- [Disclaimer](#disclaimer)

## Overview

An employee lifecycle solution that coordinates HR, IT and Facilities when someone joins or leaves. HR raises a request with the employee, request type, date and manager, and tasks are generated from templates for that type. The request can close only after all tasks are closed, and offboarding never deletes user records.

| Item | Details |
|---|---|
| Project | 04: Employee Onboarding and Offboarding |
| Category | Platform |
| Level | Intermediate |
| Platform | ServiceNow Personal Developer Instance (PDI) |
| Author | YOUR NAME |
| ServiceNow release | YOUR RELEASE |
| Repository | `servicenow-project-04-employee-onboarding` |

## Business problem

HR, IT and Facilities need coordinated tasks when an employee joins or leaves.

### Objective

Custom lifecycle request table; a script creates tasks from templates for Join or Leave.

## Features

1. HR raises a request with employee, type, date and manager
2. Tasks are generated per type
3. Request closes only when all tasks are closed
4. Offboarding never deletes user records

## Technologies

**ServiceNow areas:** Custom applications, Task, Roles

**Skills and tools:** Custom tables, Task extension, Script Includes, Business Rules, Roles, ServiceNow Personal Developer Instance, JavaScript, Mermaid, Git and GitHub

**Capability notes:** A (Flow Designer, sc_task) + B (custom tables). C: HR Service Delivery is a licensed product and is not used.

_A = native platform, B = custom development, C = licensed product, D = external system._

## Architecture

### System architecture

<p align="center"><img src="https://pawan9-sudo.github.io/servicenow-student-project-hub/readmes/project-04/images/system.png" alt="System architecture" width="849"></p>

### Workflow

<p align="center"><img src="https://pawan9-sudo.github.io/servicenow-student-project-hub/readmes/project-04/images/workflow.png" alt="Workflow" width="253"></p>

### Data flow

<p align="center"><img src="https://pawan9-sudo.github.io/servicenow-student-project-hub/readmes/project-04/images/data-flow.png" alt="Data flow" width="900"></p>

## Data model

| Table | Type | Fields |
|---|---|---|
| `u_lifecycle_request` | Custom, extends task | u_employee (Reference sys_user), u_type (Choice: join, leave), u_effective_date (Date), u_manager (Reference sys_user) |
| `u_lifecycle_template` | Custom | u_type (Choice), u_title (String), u_group (Reference sys_user_group), u_active (True/False) |
| `u_lifecycle_task` | Custom, extends task | parent (Reference task) |

### Relationships

<p align="center"><img src="https://pawan9-sudo.github.io/servicenow-student-project-hub/readmes/project-04/images/tables.png" alt="Table relationships" width="503"></p>

## Setup and installation

### Prerequisites

- A ServiceNow PDI from https://developer.servicenow.com with admin access
- The elevated `security_admin` role for any ACL changes
- A GitHub account

### Prepare the instance

1. Sign in to the PDI and note the release name. State values and plugin availability can differ by release.
2. Go to **System Update Sets > Local Update Sets** and create update set `STU_04`.
3. Make `STU_04` the current update set before building. The project uses global scope and `u_` names.

### Build steps

1. Create the three tables (the two that extend Task inherit number, state, assignment_group)
2. Load templates from sample data
3. Create the Script Include and two Business Rules
4. Restrict the request module to an HR role you create: `u_hr_lifecycle`

## Implementation

### Components

| File | Where and when it runs |
|---|---|
| `src/script-includes/LifecycleTasks.js` | Script Include · Name: LifecycleTasks |
| `src/business-rules/create_lifecycle_tasks.js` | Business Rule · Table: u_lifecycle_request · When: after · Insert |
| `src/business-rules/block_early_close.js` | Business Rule · Table: u_lifecycle_request · When: before · Update · Condition: State changes to 3 (Closed Complete) |

### Flow Designer

Flow: trigger Record Created on u_lifecycle_request; Ask For Approval from u_manager; if approved, call the script include through a custom Action with a script step. If using the flow, deactivate the insert Business Rule.

### Source code

<details>
<summary><b>src/business-rules/block_early_close.js</b></summary>

```javascript
/*
 * Business Rule | Table: u_lifecycle_request | When: before | Update | Condition: State changes to 3 (Closed Complete)
 */
(function executeRule(current, previous) {
    var task = new GlideRecord('u_lifecycle_task');
    task.addQuery('parent', current.getUniqueValue());
    task.addActiveQuery();
    task.setLimit(1);
    task.query();
    if (task.hasNext()) {
        gs.addErrorMessage('Close all lifecycle tasks first.');
        current.setAbortAction(true);
    }
})(current, previous);
```

</details>

<details>
<summary><b>src/business-rules/create_lifecycle_tasks.js</b></summary>

```javascript
/*
 * Business Rule | Table: u_lifecycle_request | When: after | Insert
 */
(function executeRule(current, previous) {
    var created = new LifecycleTasks().createTasks(current);
    if (created === 0) {
        gs.addErrorMessage('No active task templates found for this request type.');
    }
})(current, previous);
```

</details>

<details>
<summary><b>src/script-includes/LifecycleTasks.js</b></summary>

```javascript
/*
 * Script Include | Name: LifecycleTasks
 */
var LifecycleTasks = Class.create();
LifecycleTasks.prototype = {
    initialize: function() {},

    createTasks: function(request) {
        var count = 0;
        var tpl = new GlideRecord('u_lifecycle_template');
        tpl.addQuery('u_type', request.getValue('u_type'));
        tpl.addQuery('u_active', true);
        tpl.query();
        while (tpl.next()) {
            var task = new GlideRecord('u_lifecycle_task');
            task.initialize();
            task.setValue('parent', request.getUniqueValue());
            task.setValue('short_description', tpl.getValue('u_title') + ': ' + request.u_employee.getDisplayValue());
            task.setValue('assignment_group', tpl.getValue('u_group'));
            task.setValue('due_date', request.getValue('u_effective_date'));
            if (task.insert()) {
                count++;
            }
        }
        return count;
    },

    type: 'LifecycleTasks'
};
```

</details>

## Security

Create role `u_hr_lifecycle`. Read, create, write on u_lifecycle_request for that role. Task teams read and write only tasks of their group.

## Sample data

Fictitious data. Create any referenced users, groups or CIs before loading it.

`sample-data/templates.csv`

| u_type | u_title | u_group | u_active |
|---|---|---|---|
| join | Create accounts | Service Desk | true |
| join | Issue laptop | Hardware | true |
| leave | Disable accounts | Service Desk | true |
| leave | Recover assets | Hardware | true |

## Testing and results

The expected results describe the intended behaviour. Fill in the actual result and status after running each test in the PDI.

| ID | Type | Test steps | Expected result | Actual result | Status |
|---|---|---|---|---|---|
| TC01 | Positive | Submit a join request | One task per join template | _To be filled after testing_ | Not run |
| TC02 | Positive | Close all tasks, then request | Request closes | _To be filled after testing_ | Not run |
| TC03 | Negative | Close request with open task | Blocked | _To be filled after testing_ | Not run |
| TC04 | Negative | User without HR role opens the table | No records visible | _To be filled after testing_ | Not run |

### Results summary

| Total tests | Passed | Failed | Not run |
|---|---|---|---|
| 4 | 0 | 0 | 4 |

### Expected outcome

When all tests pass, the solution should meet these goals:

- HR raises a request with employee, type, date and manager
- Tasks are generated per type
- Request closes only when all tasks are closed
- Offboarding never deletes user records

**My observed outcome:** _Write two or three lines about what you saw in your instance._

## Screenshots

Save your own screenshots in the `screenshots` folder with these file names, then remove the `<!--` and `-->` around each image line.

### Update set

_Add `screenshots/01-update-set.png`_

<!-- ![Update set](screenshots/01-update-set.png) -->

### Table or form configuration

_Add `screenshots/02-configuration.png`_

<!-- ![Table or form configuration](screenshots/02-configuration.png) -->

### Script record

_Add `screenshots/03-script.png`_

<!-- ![Script record](screenshots/03-script.png) -->

### Security configuration

_Add `screenshots/04-security.png`_

<!-- ![Security configuration](screenshots/04-security.png) -->

### Positive test result

_Add `screenshots/05-positive-test.png`_

<!-- ![Positive test result](screenshots/05-positive-test.png) -->

### Negative test result

_Add `screenshots/06-negative-test.png`_

<!-- ![Negative test result](screenshots/06-negative-test.png) -->

## Issues and troubleshooting

### Common issues and fixes

| Issue | Likely cause | Fix |
|---|---|---|
| A script does not run | Wrong table, condition or trigger, or the record is inactive | Compare the record with the Components table and check that Active is ticked |
| A field or table is not found | A custom name differs from the data model | Match names exactly, including the `u_` prefix |
| A Script Include is undefined | The name or scope does not match | Use the exact name in the file header and the same scope |
| A reference field is empty | The user, group or CI does not exist | Create the referenced record first |
| A user cannot see or edit a record | Missing role or an ACL blocks access | Impersonate the user and check roles and ACLs |
| Changes are missing from the update set | `STU_04` was not current | Make it current and move or redo the changes |

### Where to look

Read messages shown on the form, then System Logs > System Log > All. Use Script Debugger for server scripts and the browser console for client scripts.

### Issues I faced

| # | Problem | Cause | Solution |
|---|---|---|---|
| 1 | _Add your issue_ | _Add the cause_ | _Add your fix_ |

## Project tasks

These tasks can also be created as GitHub Issues.

- [ ] Set up the PDI and update set
- [ ] Create the three tables (the two that extend Task inherit number, state, assignment_group)
- [ ] Load templates from sample data
- [ ] Create the Script Include and two Business Rules
- [ ] Restrict the request module to an HR role you create: `u_hr_lifecycle`
- [ ] Run all test cases and record results
- [ ] Add screenshots and finalise the README

## Deployment

1. System Update Sets > Local Update Sets: create `STU_04` and make it current **before** building.
2. Build. Scripts and tables are captured; test data, users and groups generally are not.
3. Mark Complete, then Export to XML.
4. Review the XML for secrets or personal data before committing it here.

## Demonstration

1. State the business problem.
2. Show the data model.
3. Run one positive test: Submit a join request.
4. Run one negative test: Close request with open task.
5. Explain one script and one limitation.

## Limitations and future work

- Does not create real accounts in a directory
- No scheduling by effective date in the MVP

### Future work

Start only after all MVP tests pass. Add one improvement that addresses a limitation below.

## Disclaimer

This is an academic learning project built from course starter material in a ServiceNow PDI. It is not a production or client deployment. ServiceNow is a trademark of ServiceNow, Inc.
