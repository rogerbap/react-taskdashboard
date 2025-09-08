import React from 'react';
import { Search, Filter } from 'lucide-react';
import Button from '../ui/Button.jsx';
import Select from '../ui/Select.jsx';
import { FILTER_STATUS } from '../../utils/constants.js';

const FilterBar = ({ filters, onFilterChange, taskCount }) => {
  const handleStatusChange = (status) => {
    onFilterChange({ ...filters, status });
  };

  const handlePriorityChange = (e) => {
    onFilterChange({ ...filters, priority: e.target.value });
  };

  const handleSearchChange = (e) => {
    onFilterChange({ ...filters, search: e.target.value });
  };

  const priorityFilterOptions = [
    { value: 'all', label: 'All Priorities' },
    { value: 'high', label: 'High Priority' },
    { value: 'medium', label: 'Medium Priority' },
    { value: 'low', label: 'Low Priority' }
  ];

  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-6">
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex-1 min-w-64">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search tasks..."
              value={filters.search}
              onChange={handleSearchChange}
              className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              aria-label="Search tasks"
            />
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <Filter size={16} className="text-gray-500" />
          <span className="text-sm text-gray-600">Status:</span>
          <div className="flex space-x-1">
            {Object.values(FILTER_STATUS).map(status => (
              <Button
                key={status}
                size="sm"
                variant={filters.status === status ? 'primary' : 'secondary'}
                onClick={() => handleStatusChange(status)}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </Button>
            ))}
          </div>
        </div>

        <Select
          id="priority-filter"
          value={filters.priority}
          onChange={handlePriorityChange}
          options={priorityFilterOptions}
          className="w-40"
        />

        <div className="text-sm text-gray-500">
          {taskCount} task{taskCount !== 1 ? 's' : ''}
        </div>
      </div>
    </div>
  );
};

export default FilterBar;