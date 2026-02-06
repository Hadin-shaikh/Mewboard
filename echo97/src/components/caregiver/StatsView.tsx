import React from 'react';
import { useTasks } from '../../hooks/useTasks';
import { storage } from '../../utils/storage';
import { isToday } from '../../utils/timeUtils';

export const StatsView: React.FC = () => {
  const { tasks, completions, completionPercentage } = useTasks();

  // Calculate weekly completion
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - i);
    return date.toISOString().split('T')[0];
  });

  const weeklyCompletions = last7Days.map(date => {
    const dayCompletions = completions.filter(c => c.date === date);
    return {
      date,
      count: dayCompletions.length,
    };
  });

  const todayCompletions = completions.filter(c => isToday(c.date));

  return (
    <div>
      <h2 className="text-xl font-semibold text-echo-text mb-6">
        Task Statistics
      </h2>

      {/* Today's overview */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6">
        <h3 className="text-lg font-medium text-echo-text mb-4">Today</h3>
        <div className="flex items-center gap-4">
          <div className="relative w-24 h-24">
            <svg className="w-24 h-24 transform -rotate-90">
              <circle
                cx="48"
                cy="48"
                r="40"
                stroke="#e5e7eb"
                strokeWidth="8"
                fill="none"
              />
              <circle
                cx="48"
                cy="48"
                r="40"
                stroke="#4A90A4"
                strokeWidth="8"
                fill="none"
                strokeDasharray={`${(completionPercentage / 100) * 251.2} 251.2`}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-2xl font-bold text-echo-primary">
                {completionPercentage}%
              </span>
            </div>
          </div>
          <div>
            <p className="text-3xl font-bold text-echo-text">
              {todayCompletions.length} / {tasks.length}
            </p>
            <p className="text-echo-text/60">Tasks completed</p>
          </div>
        </div>
      </div>

      {/* Weekly view */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-medium text-echo-text mb-4">Last 7 Days</h3>
        <div className="space-y-2">
          {weeklyCompletions.reverse().map(day => (
            <div key={day.date} className="flex items-center gap-3">
              <span className="text-sm text-echo-text/70 w-24">
                {new Date(day.date).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                })}
              </span>
              <div className="flex-1 bg-gray-100 rounded-full h-6 overflow-hidden">
                <div
                  className="bg-echo-primary h-full rounded-full transition-all"
                  style={{
                    width: `${(day.count / tasks.length) * 100}%`,
                  }}
                />
              </div>
              <span className="text-sm font-medium text-echo-text w-12 text-right">
                {day.count}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};