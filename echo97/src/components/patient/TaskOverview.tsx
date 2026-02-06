import React from 'react';
import { Task } from '../../types';

interface TaskOverviewProps {
  tasks: Task[];
  onComplete: (taskId: string) => void;
}

export const TaskOverview: React.FC<TaskOverviewProps> = ({ tasks, onComplete }) => {
  const sortedTasks = [...tasks].sort((a, b) => {
    if (a.schedule && b.schedule) return a.schedule.localeCompare(b.schedule);
    return 0;
  });

  const getTaskIcon = (type: Task['type']) => {
    switch (type) {
      case 'medicine':
        return '💊';
      case 'routine':
        return '✓';
      case 'cognitive':
        return '🧩';
      default:
        return '•';
    }
  };

  // Convert time to natural language
  const getTimeLabel = (schedule: string | undefined) => {
    if (!schedule) return '';
    const hour = parseInt(schedule.split(':')[0]);
    if (hour < 12) return 'Morning';
    if (hour < 17) return 'Afternoon';
    return 'Evening';
  };

  return (
    <div className="mx-6 my-6">
      <h3 className="text-2xl font-semibold text-echo-text mb-6">
        Today's Tasks
      </h3>
      <div className="space-y-4">
        {sortedTasks.map(task => (
          <button
            key={task.id}
            onClick={() => !task.completed && onComplete(task.id)}
            disabled={task.completed}
            className={`w-full bg-white rounded-2xl p-6 border-2 transition-all duration-400
                       ${task.completed
                ? 'border-echo-success bg-echo-successLight'
                : 'border-gray-200 hover:border-echo-primary/50 active:scale-[0.98]'
              }
                       ${task.completed ? 'animate-bounce-gentle' : ''}`}
            style={{
              textAlign: 'left',
              cursor: task.completed ? 'default' : 'pointer',
            }}
          >
            <div className="flex items-center gap-5">
              {/* Large checkbox - 48px minimum for motor control */}
              <div
                className={`min-w-touch min-h-touch w-12 h-12 rounded-full border-3 
                           flex items-center justify-center flex-shrink-0 transition-all duration-300
                           ${task.completed
                    ? 'bg-echo-success border-echo-success'
                    : 'border-gray-300 bg-white'
                  }`}
              >
                {task.completed && (
                  <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3.5} d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </div>

              <div className="flex-1">
                <div className="flex items-center gap-3 mb-1">
                  <span className="text-2xl">{getTaskIcon(task.type)}</span>
                  <h4 className="text-xl font-semibold text-echo-text leading-snug">
                    {task.title}
                  </h4>
                </div>
                {task.schedule && (
                  <p className="text-lg text-echo-textMuted font-medium mt-1">
                    {getTimeLabel(task.schedule)}
                  </p>
                )}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};