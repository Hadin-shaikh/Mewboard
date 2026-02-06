import React, { useState } from 'react';
import { useTasks } from '../../hooks/useTasks';
import { Task, TaskType } from '../../types';

export const TaskManager: React.FC = () => {
  const { tasks, addTask, deleteTask, loading, error } = useTasks();
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTask, setNewTask] = useState({
    title: '',
    type: 'routine' as TaskType,
    schedule: '',
    description: '',
  });

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.title) return;

    addTask(newTask);
    setNewTask({ title: '', type: 'routine', schedule: '', description: '' });
    setShowAddForm(false);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-echo-text">Task Management</h2>
        <button
          onClick={() => setShowAddForm(true)}
          className="bg-echo-primary text-white px-4 py-2 rounded-lg font-medium hover:bg-echo-primary/90"
          disabled={loading}
        >
          + Add Task
        </button>
      </div>

      {/* Error message */}
      {error && (
        <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg text-yellow-800 text-sm">
          {error}
        </div>
      )}

      {/* Loading indicator */}
      {loading && (
        <div className="mb-4 text-center text-echo-text/60">
          <div className="inline-block animate-spin rounded-full h-6 w-6 border-b-2 border-echo-primary"></div>
          <span className="ml-2">Loading...</span>
        </div>
      )}

      {/* Task list */}
      <div className="space-y-3">
        {tasks.map(task => (
          <div
            key={task.id}
            className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
          >
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${task.type === 'medicine'
                    ? 'bg-blue-100 text-blue-700'
                    : task.type === 'cognitive'
                      ? 'bg-purple-100 text-purple-700'
                      : 'bg-gray-100 text-gray-700'
                    }`}>
                    {task.type}
                  </span>
                  {task.completed && (
                    <span className="text-xs text-green-600">✓ Completed</span>
                  )}
                </div>
                <h3 className="font-medium text-echo-text mt-2">{task.title}</h3>
                {task.schedule && (
                  <p className="text-sm text-echo-text/60 mt-1">
                    Scheduled: {task.schedule}
                  </p>
                )}
              </div>
              <button
                onClick={() => deleteTask(task.id)}
                className="text-red-500 hover:text-red-700 p-2"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add task modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-6 z-50">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full">
            <h3 className="text-xl font-semibold text-echo-text mb-4">
              Add New Task
            </h3>
            <form onSubmit={handleAddTask} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-echo-text mb-1">
                  Task Title
                </label>
                <input
                  type="text"
                  value={newTask.title}
                  onChange={e => setNewTask({ ...newTask, title: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-echo-text mb-1">
                  Type
                </label>
                <select
                  value={newTask.type}
                  onChange={e => setNewTask({ ...newTask, type: e.target.value as TaskType })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2"
                >
                  <option value="routine">Routine</option>
                  <option value="medicine">Medicine</option>
                  <option value="cognitive">Cognitive</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-echo-text mb-1">
                  Schedule (optional)
                </label>
                <input
                  type="time"
                  value={newTask.schedule}
                  onChange={e => setNewTask({ ...newTask, schedule: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2"
                />
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="flex-1 border border-gray-300 text-echo-text rounded-lg py-2 font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-echo-primary text-white rounded-lg py-2 font-medium"
                >
                  Add Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};