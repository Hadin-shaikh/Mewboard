import { Task } from '../types';

// API base URL - configure based on environment
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export interface ApiResponse<T> {
    data?: T;
    error?: string;
}

/**
 * Tasks API service layer
 * Provides methods for CRUD operations with error handling and fallback support
 */
export const tasksApi = {
    /**
     * Fetch all tasks from the server
     */
    async getAllTasks(): Promise<ApiResponse<Task[]>> {
        try {
            const response = await fetch(`${API_BASE_URL}/api/tasks`);

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            return { data };
        } catch (error) {
            console.error('Failed to fetch tasks:', error);
            return { error: error instanceof Error ? error.message : 'Failed to fetch tasks' };
        }
    },

    /**
     * Fetch a single task by ID
     */
    async getTask(id: string): Promise<ApiResponse<Task>> {
        try {
            const response = await fetch(`${API_BASE_URL}/api/tasks/${id}`);

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            return { data };
        } catch (error) {
            console.error('Failed to fetch task:', error);
            return { error: error instanceof Error ? error.message : 'Failed to fetch task' };
        }
    },

    /**
     * Create a new task
     */
    async createTask(task: Omit<Task, 'id' | 'createdAt' | 'completed'>): Promise<ApiResponse<Task>> {
        try {
            const response = await fetch(`${API_BASE_URL}/api/tasks`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(task),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            return { data };
        } catch (error) {
            console.error('Failed to create task:', error);
            return { error: error instanceof Error ? error.message : 'Failed to create task' };
        }
    },

    /**
     * Update an existing task
     */
    async updateTask(id: string, updates: Partial<Omit<Task, 'id' | 'createdAt'>>): Promise<ApiResponse<Task>> {
        try {
            const response = await fetch(`${API_BASE_URL}/api/tasks/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(updates),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            return { data };
        } catch (error) {
            console.error('Failed to update task:', error);
            return { error: error instanceof Error ? error.message : 'Failed to update task' };
        }
    },

    /**
     * Toggle task completion status
     */
    async toggleTaskCompletion(id: string): Promise<ApiResponse<Task>> {
        try {
            const response = await fetch(`${API_BASE_URL}/api/tasks/${id}/complete`, {
                method: 'PATCH',
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            return { data };
        } catch (error) {
            console.error('Failed to toggle task completion:', error);
            return { error: error instanceof Error ? error.message : 'Failed to toggle task completion' };
        }
    },

    /**
     * Delete a task
     */
    async deleteTask(id: string): Promise<ApiResponse<void>> {
        try {
            const response = await fetch(`${API_BASE_URL}/api/tasks/${id}`, {
                method: 'DELETE',
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
            }

            return {};
        } catch (error) {
            console.error('Failed to delete task:', error);
            return { error: error instanceof Error ? error.message : 'Failed to delete task' };
        }
    },
};
