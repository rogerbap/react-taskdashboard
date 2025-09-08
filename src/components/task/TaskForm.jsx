import React, { useState, useEffect } from 'react';
import Button from '../ui/Button.jsx';
import TaskFormFields from './TaskFormFields.jsx';

const TaskForm = ({ onSubmit, editingTask, onCancel }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium',
    dueDate: '',
    assignee: ''
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingTask) {
      setFormData({
        title: editingTask.title || '',
        description: editingTask.description || '',
        priority: editingTask.priority || 'medium',
        dueDate: editingTask.dueDate || '',
        assignee: editingTask.assignee || ''
      });
    } else {
      setFormData({
        title: '',
        description: '',
        priority: 'medium',
        dueDate: '',
        assignee: ''
      });
    }
    setErrors({});
  }, [editingTask]);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.title.trim()) {
      newErrors.title = 'Task title is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    
    onSubmit(formData);
    if (!editingTask) {
      setFormData({ title: '', description: '', priority: 'medium', dueDate: '', assignee: '' });
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6 mb-6">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">
        {editingTask ? 'Edit Task' : 'Add New Task'}
      </h2>
      
      <div className="space-y-4">
        <TaskFormFields 
          formData={formData} 
          onInputChange={handleInputChange}
          errors={errors}
        />

        <div className="flex gap-2 pt-2">
          <Button type="submit">
            {editingTask ? 'Update Task' : 'Add Task'}
          </Button>
          {editingTask && (
            <Button 
              type="button" 
              variant="secondary" 
              onClick={onCancel}
            >
              Cancel
            </Button>
          )}
        </div>
      </div>
    </form>
  );
};

export default TaskForm;