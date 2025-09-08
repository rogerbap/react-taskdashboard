import React, { useState } from 'react';
import { useTasks } from './hooks/useTasks.js';
import { isOverdue } from './utils/dateUtils.js';
import Header from './components/layout/Header.jsx';
import TaskForm from './components/task/TaskForm.jsx';
import FilterBar from './components/task/FilterBar.jsx';
import TaskCard from './components/task/TaskCard.jsx';

const TaskDashboard = () => {
  const { tasks, addTask, updateTask, deleteTask, toggleComplete } = useTasks();
  const [editingTask, setEditingTask] = useState(null);
  const [filters, setFilters] = useState({
    status: 'all',
    priority: 'all',
    search: ''
  });

  const filteredTasks = tasks.filter(task => {
    const matchesStatus = filters.status === 'all' || 
      (filters.status === 'completed' && task.completed) ||
      (filters.status === 'pending' && !task.completed);

    const matchesPriority = filters.priority === 'all' || task.priority === filters.priority;

    const matchesSearch = filters.search === '' || 
      task.title.toLowerCase().includes(filters.search.toLowerCase()) ||
      (task.description && task.description.toLowerCase().includes(filters.search.toLowerCase())) ||
      (task.assignee && task.assignee.toLowerCase().includes(filters.search.toLowerCase()));

    return matchesStatus && matchesPriority && matchesSearch;
  });

  const handleSubmit = (taskData) => {
    if (editingTask) {
      updateTask(editingTask.id, taskData);
      setEditingTask(null);
    } else {
      addTask(taskData);
    }
  };

  const handleEdit = (task) => {
    setEditingTask(task);
  };

  const handleCancel = () => {
    setEditingTask(null);
  };

  const stats = {
    total: tasks.length,
    completed: tasks.filter(task => task.completed).length,
    pending: tasks.filter(task => !task.completed).length,
    overdue: tasks.filter(task => isOverdue(task.dueDate, task.completed)).length
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto p-4">
        <Header stats={stats} />

        <main>
          <TaskForm 
            onSubmit={handleSubmit}
            editingTask={editingTask}
            onCancel={handleCancel}
          />

          <FilterBar 
            filters={filters}
            onFilterChange={setFilters}
            taskCount={filteredTasks.length}
          />

          <section className="space-y-4" aria-label="Task list">
            {filteredTasks.length === 0 ? (
              <div className="bg-white rounded-lg shadow-md p-8 text-center">
                <p className="text-gray-500 text-lg">
                  {tasks.length === 0 
                    ? "No tasks yet. Create your first task above!" 
                    : "No tasks match your current filters."
                  }
                </p>
              </div>
            ) : (
              filteredTasks.map(task => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onToggleComplete={toggleComplete}
                  onEdit={handleEdit}
                  onDelete={deleteTask}
                />
              ))
            )}
          </section>
        </main>
      </div>
    </div>
  );
};

export default TaskDashboard;