import React from 'react';
import Input from '../ui/Input.jsx';
import Select from '../ui/Select.jsx';
import Textarea from '../ui/TextArea.jsx';
import { PRIORITY_LEVELS } from '../../utils/constants.js';

const TaskFormFields = ({ formData, onInputChange, errors }) => {
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="Task Title"
          id="task-title"
          name="title"
          value={formData.title}
          onChange={onInputChange}
          placeholder="Enter task title"
          required
          error={errors.title}
        />

        <Input
          label="Assignee"
          id="task-assignee"
          name="assignee"
          value={formData.assignee}
          onChange={onInputChange}
          placeholder="Assign to..."
        />

        <Select
          label="Priority"
          id="task-priority"
          name="priority"
          value={formData.priority}
          onChange={onInputChange}
          options={PRIORITY_LEVELS}
        />

        <Input
          label="Due Date"
          id="task-due-date"
          name="dueDate"
          type="date"
          value={formData.dueDate}
          onChange={onInputChange}
        />
      </div>

      <Textarea
        label="Description"
        id="task-description"
        name="description"
        value={formData.description}
        onChange={onInputChange}
        rows={3}
        placeholder="Task description..."
      />
    </>
  );
};

export default TaskFormFields;