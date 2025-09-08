import React from 'react';
import { Calendar, User, AlertCircle } from 'lucide-react';
import Badge from '../ui/Badge.jsx';
import { formatDate, isOverdue } from '../../utils/dateUtils.js';

const TaskBadges = ({ task }) => {
    const overdueStatus = isOverdue(task.dueDate, task.completed);

    return (
        <div className="flex flex-wrap items-center gap-2 mt-2">
            <Badge variant="priority" icon={AlertCircle}>
                {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
            </Badge>

            {task.dueDate && (
                <Badge variant={overdueStatus ? "overdue" : "date"} icon={Calendar}>
                    {formatDate(task.dueDate)}
                </Badge>
            )}

            {task.assignee && (
                <Badge variant="user" icon={User}>
                    {task.assignee}
                </Badge>
            )}
        </div>
    );
};

export default TaskBadges;