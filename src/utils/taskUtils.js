import { PRIORITY_CONFIGS } from './constants.js';

export const getPriorityConfig = (priority) => {
  return PRIORITY_CONFIGS[priority] || PRIORITY_CONFIGS.medium;
};

export const generateTaskId = () => {
  return Date.now() + Math.random().toString(36).substr(2, 9);
};