import React from 'react';
import { Edit2, Trash2 } from 'lucide-react';
import Button from '../ui/Button.jsx';

const TaskActions = ({ task, onEdit, onDelete }) => {
    return (
        <div className="flex space-x-1">
            <Button
                variant="ghost"
                size="sm"
                onClick={() => onEdit(task)}
                ariaLabel={`Edit task: ${task.title}`}
                className="p-1"
            >
                <Edit2 size={16} />
            </Button>
            <Button
                variant="ghost"
                size="sm"
                onClick={() => onDelete(task.id)}
                ariaLabel={`Delete task: ${task.title}`}
                className="p-1 hover:text-red-600"
            >
                <Trash2 size={16} />
            </Button>
        </div>
    );
};

export default TaskActions;