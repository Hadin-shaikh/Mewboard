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

  return (
    <div className="mx-6 my-6">
      <h3 className="text-2xl font-bold text-gray-800 mb-5">
        Daily Tasks
      </h3>
      <div className="space-y-4">
        {sortedTasks.map(task => (
          <button
            key={task.id}
            onClick={() => !task.completed && onComplete(task.id)}
            disabled={task.completed}
            className={`w-full rounded-3xl p-6 transition-all duration-300 text-left border-2 hover-lift
                       ${task.completed
                ? 'bg-gradient-to-br from-green-50 to-emerald-50 border-green-200 shadow-depth-md'
                : 'bg-white border-gray-200 shadow-depth-lg hover:border-echo-primary/30'
              }`}
            style={{
              cursor: task.completed ? 'default' : 'pointer',
            }}
          >
            <div className="flex items-center gap-5">
              {/* Enhanced 3D checkmark circle */}
              <div
                className={`w-14 h-14 rounded-full border-3 flex items-center justify-center flex-shrink-0 transition-all duration-300 shadow-depth-sm
                           ${task.completed
                    ? 'bg-gradient-to-br from-green-100 to-emerald-100 border-green-400'
                    : 'border-gray-300 bg-gradient-to-br from-white to-gray-50'
                  }`}
              >
                {task.completed && (
                  <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3.5} d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </div>

              <div className="flex-1">
                <h4 className="text-lg font-bold text-gray-800">
                  {task.title}
                </h4>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};