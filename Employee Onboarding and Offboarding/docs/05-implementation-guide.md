# Step-by-step configuration

Do this in **your** Personal Developer Instance. These steps expand the original implementation guide. They do not prove the application works until you test it.

## Common setup
1. Request a free PDI at https://developer.servicenow.com and sign in as admin.
2. Note your release name. State values and plugin availability can differ by release.
3. These materials use global scope and `u_` names, as the source does.
4. Create update set `STU_04` and make it current before you build.
5. ACL edits need the elevated `security_admin` role.
6. Export your update set often. PDIs hibernate.

## Original implementation guide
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


## Copy-paste script examples
Paste each script into the record type named in its header. After pasting, save the record and run the test cases. If your release rejects a field name or state value, record the difference. Do not invent a passing result.

### `src/business-rules/block_early_close.js`

Copy this source into the ServiceNow record named in the file header. Syntax was checked. It has not been run in a ServiceNow instance.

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

### `src/business-rules/create_lifecycle_tasks.js`

Copy this source into the ServiceNow record named in the file header. Syntax was checked. It has not been run in a ServiceNow instance.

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

### `src/script-includes/LifecycleTasks.js`

Copy this source into the ServiceNow record named in the file header. Syntax was checked. It has not been run in a ServiceNow instance.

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


## Sample data
Load sample files only after the referenced groups, users or CIs exist in your instance. The sample files use fictitious values.

## What you must do yourself
- Create the records in the instance
- Confirm each positive and negative test
- Capture screenshots
- Write what failed and what you changed
