import { useState, useEffect } from 'react';
import { Task, TaskCompletion } from '../types';
import { storage } from '../utils/storage';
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

  useEffect(() => {
    initializeTasks();
  }, []);

  const initializeTasks = () => {
    let storedTasks = storage.getTasks();
    const storedCompletions = storage.getTaskCompletions();

    // Initialize with defaults if empty
    if (storedTasks.length === 0) {
      storedTasks = getDefaultTasks();
      storage.setTasks(storedTasks);
    }

    // Reset if new day
    if (shouldResetTasks(storedCompletions)) {
      storedTasks = resetDailyTasks(storedTasks);
      storage.setTasks(storedTasks);
    }

    setTasks(storedTasks);
    setCompletions(storedCompletions);
  };

  const completeTask = (taskId: string) => {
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
  };

  const addTask = (task: Omit<Task, 'id' | 'createdAt' | 'completed'>) => {
    const newTask: Task = {
      ...task,
      id: `task-${Date.now()}`,
      createdAt: new Date().toISOString(),
      completed: false,
    };

    const updated = [...tasks, newTask];
    setTasks(updated);
    storage.setTasks(updated);
  };

  const deleteTask = (taskId: string) => {
    const updated = tasks.filter(t => t.id !== taskId);
    setTasks(updated);
    storage.setTasks(updated);
  };

  const completionPercentage = getCompletionPercentage(tasks);

  return {
    tasks,
    completions,
    completeTask,
    addTask,
    deleteTask,
    completionPercentage,
  };
}