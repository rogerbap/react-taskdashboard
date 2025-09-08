import React from 'react';
import { Check } from 'lucide-react';
import TaskBadges from './TaskBadges.jsx';
import TaskActions from './TaskActions.jsx';
import { isOverdue } from '../../utils/dateUtils.js';

const TaskCard = ({ task, onToggleComplete, onEdit, onDelete }) => {
  const overdueStatus = isOverdue(task.dueDate, task.completed);
  
  const borderColor = task.completed ? 'border-green-500' : 
                     overdueStatus ? 'border-red-500' : 'border-blue-500';

  return (
    <article 
      className={`bg-white rounded-lg shadow-md p-4 border-l-4 transition-all duration-200 hover:shadow-lg ${borderColor} ${
        task.completed ? 'opacity-75' : ''
      }`}
      aria-label={`Task: ${task.title}`}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-3 flex-1">
          <button
            onClick={() => onToggleComplete(task.id)}
            className={`mt-1 w-5 h-5 rounded border-2 flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 transition-colors ${
              task.completed 
                ? 'bg-green-500 border-green-500 text-white' 
                : 'border-gray-300 hover:border-blue-500'
            }`}
            aria-label={task.completed ? 'Mark as incomplete' : 'Mark as complete'}
          >
            {task.completed && <Check size={14} />}
          </button>

          <div className="flex-1">
            <h3 className={`font-medium ${task.completed ? 'line-through text-gray-500' : 'text-gray-900'}`}>
              {task.title}
            </h3>
            
            {task.description && (
              <p className={`text-sm mt-1 ${task.completed ? 'text-gray-400' : 'text-gray-600'}`}>
                {task.description}
              </p>
            )}

            <TaskBadges task={task} />
          </div>
        </div>

        <TaskActions 
          task={task}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      </div>
    </article>
  );
};

export default TaskCard;