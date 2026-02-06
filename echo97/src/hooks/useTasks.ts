import { useState, useEffect } from 'react';
import { Task, TaskCompletion } from '../types';
import { storage } from '../utils/storage';
import { tasksApi } from '../utils/api';
import {
  getDefaultTasks,
  shouldResetTasks,
  resetDailyTasks,
  markTaskComplete,
  getCompletionPercentage,
} from '../utils/taskLogic';
import { getCurrentDate } from '../utils/timeUtils';

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [completions, setCompletions] = useState<TaskCompletion[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    initializeTasks();
  }, []);

  const initializeTasks = async () => {
    setLoading(true);
    setError(null);

    try {
      // Try to fetch from API first
      const response = await tasksApi.getAllTasks();

      if (response.data && response.data.length > 0) {
        // Successfully fetched from API
        setTasks(response.data);
        storage.setTasks(response.data); // Sync to localStorage
      } else {
        // Fallback to localStorage
        let storedTasks = storage.getTasks();

        // Initialize with defaults if empty
        if (storedTasks.length === 0) {
          storedTasks = getDefaultTasks();
          storage.setTasks(storedTasks);

          // Try to sync defaults to server
          for (const task of storedTasks) {
            await tasksApi.createTask({
              type: task.type,
              title: task.title,
              description: task.description,
              schedule: task.schedule,
            });
          }
        }

        setTasks(storedTasks);
      }

      const storedCompletions = storage.getTaskCompletions();

      // Reset if new day
      if (shouldResetTasks(storedCompletions)) {
        const resetTasks = resetDailyTasks(tasks);
        setTasks(resetTasks);
        storage.setTasks(resetTasks);
      }

      setCompletions(storedCompletions);
    } catch (err) {
      console.error('Error initializing tasks:', err);
      // Fallback to localStorage on error
      const storedTasks = storage.getTasks();
      setTasks(storedTasks.length > 0 ? storedTasks : getDefaultTasks());
      setCompletions(storage.getTaskCompletions());
      setError('Using offline mode - could not connect to server');
    } finally {
      setLoading(false);
    }
  };

  const completeTask = async (taskId: string) => {
    // Optimistic update
    const updatedTasks = markTaskComplete(taskId, tasks);
    setTasks(updatedTasks);
    storage.setTasks(updatedTasks);

    const completion: TaskCompletion = {
      date: getCurrentDate(),
      taskId,
      completedAt: new Date().toISOString(),
    };

    const updatedCompletions = [...completions, completion];
    setCompletions(updatedCompletions);
    storage.setTaskCompletions(updatedCompletions);

    // Try to sync with API
    try {
      await tasksApi.toggleTaskCompletion(taskId);
    } catch (err) {
      console.error('Failed to sync completion to server:', err);
      setError('Task completed offline - will sync when online');
    }
  };

  const addTask = async (task: Omit<Task, 'id' | 'createdAt' | 'completed'>) => {
    setLoading(true);
    setError(null);

    try {
      // Try to create via API
      const response = await tasksApi.createTask(task);

      if (response.data) {
        // Successfully created via API
        const updated = [...tasks, response.data];
        setTasks(updated);
        storage.setTasks(updated);
      } else {
        throw new Error(response.error || 'Failed to create task');
      }
    } catch (err) {
      console.error('Failed to add task via API:', err);

      // Fallback: create locally
      const newTask: Task = {
        ...task,
        id: `task-${Date.now()}`,
        createdAt: new Date().toISOString(),
        completed: false,
      };

      const updated = [...tasks, newTask];
      setTasks(updated);
      storage.setTasks(updated);
      setError('Task created offline - will sync when online');
    } finally {
      setLoading(false);
    }
  };

  const deleteTask = async (taskId: string) => {
    setLoading(true);
    setError(null);

    // Optimistic update
    const updated = tasks.filter(t => t.id !== taskId);
    setTasks(updated);
    storage.setTasks(updated);

    try {
      // Try to delete via API
      await tasksApi.deleteTask(taskId);
    } catch (err) {
      console.error('Failed to delete task via API:', err);
      setError('Task deleted offline - will sync when online');
    } finally {
      setLoading(false);
    }
  };

  const completionPercentage = getCompletionPercentage(tasks);

  return {
    tasks,
    completions,
    completeTask,
    addTask,
    deleteTask,
    completionPercentage,
    loading,
    error,
  };
}