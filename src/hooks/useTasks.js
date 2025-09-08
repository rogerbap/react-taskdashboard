import { useReducer, useEffect, useCallback } from 'react';
import { taskReducer } from '../reducers/taskReducer.js';
import { useLocalStorage } from './useLocalStorage.js';

export const useTasks = () => {
  const [storedTasks, setStoredTasks] = useLocalStorage('tasks', []);
  const [tasks, dispatch] = useReducer(taskReducer, storedTasks);

  // Only sync TO localStorage when tasks change
  useEffect(() => {
    setStoredTasks(tasks);
  }, [tasks, setStoredTasks]);

  const addTask = useCallback((taskData) => {
    dispatch({ type: 'ADD_TASK', payload: taskData });
  }, []);

  const updateTask = useCallback((id, updates) => {
    dispatch({ type: 'UPDATE_TASK', payload: { id, updates } });
  }, []);

  const deleteTask = useCallback((id) => {
    dispatch({ type: 'DELETE_TASK', payload: id });
  }, []);

  const toggleComplete = useCallback((id) => {
    dispatch({ type: 'TOGGLE_COMPLETE', payload: id });
  }, []);

  return { tasks, addTask, updateTask, deleteTask, toggleComplete };
};