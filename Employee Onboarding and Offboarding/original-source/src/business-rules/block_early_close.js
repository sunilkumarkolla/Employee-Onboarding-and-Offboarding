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
