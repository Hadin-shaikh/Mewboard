import { Task, TaskCompletion } from '../types';
import { getCurrentDate, isToday } from './timeUtils';

/**
 * Deterministic task management logic
 */

export function shouldResetTasks(completions: TaskCompletion[]): boolean {
  // Reset if no completions from today exist
  const todayCompletions = completions.filter(c => isToday(c.date));
  return todayCompletions.length === 0 && completions.length > 0;
}

export function resetDailyTasks(tasks: Task[]): Task[] {
  return tasks.map(task => ({
    ...task,
    completed: false,
  }));
}

export function markTaskComplete(taskId: string, tasks: Task[]): Task[] {
  return tasks.map(task =>
    task.id === taskId ? { ...task, completed: true } : task
  );
}

export function getCompletionPercentage(tasks: Task[]): number {
  if (tasks.length === 0) return 0;
  const completed = tasks.filter(t => t.completed).length;
  return Math.round((completed / tasks.length) * 100);
}

export function getDefaultTasks(): Task[] {
  return [
    {
      id: 'med-morning',
      type: 'medicine',
      title: 'Morning Medication',
      description: 'Take prescribed morning pills',
      schedule: '09:00',
      completed: false,
      createdAt: new Date().toISOString(),
    },
    {
      id: 'med-evening',
      type: 'medicine',
      title: 'Evening Medication',
      description: 'Take prescribed evening pills',
      schedule: '20:00',
      completed: false,
      createdAt: new Date().toISOString(),
    },
    {
      id: 'routine-breakfast',
      type: 'routine',
      title: 'Have Breakfast',
      schedule: '08:00',
      completed: false,
      createdAt: new Date().toISOString(),
    },
    {
      id: 'routine-lunch',
      type: 'routine',
      title: 'Have Lunch',
      schedule: '13:00',
      completed: false,
      createdAt: new Date().toISOString(),
    },
    {
      id: 'routine-dinner',
      type: 'routine',
      title: 'Have Dinner',
      schedule: '19:00',
      completed: false,
      createdAt: new Date().toISOString(),
    },
  ];
}