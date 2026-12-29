/*
 * Business Rule | Table: u_lifecycle_request | When: after | Insert
 */
(function executeRule(current, previous) {
    var created = new LifecycleTasks().createTasks(current);
    if (created === 0) {
        gs.addErrorMessage('No active task templates found for this request type.');
    }
})(current, previous);
