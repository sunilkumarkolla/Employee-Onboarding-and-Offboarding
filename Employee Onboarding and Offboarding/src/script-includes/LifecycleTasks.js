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
