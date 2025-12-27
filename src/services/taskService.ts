import { Task, TaskStatus } from '@/types/task';
import { v4 as uuidv4 } from 'uuid';

const STORAGE_KEY = 'taskflow-tasks';

export const taskService = {
  getTasks: (): Task[] => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (!stored) {
        const initialTasks = getInitialTasks();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(initialTasks));
        return initialTasks;
      }
      return JSON.parse(stored);
    } catch (error) {
      console.error('Error loading tasks:', error);
      return getInitialTasks();
    }
  },

  saveTasks: (tasks: Task[]): void => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
      console.error('Error saving tasks:', error);
    }
  },

  addTask: (task: Omit<Task, 'id' | 'createdAt'>): Task => {
    const tasks = taskService.getTasks();
    const newTask: Task = {
      ...task,
      id: uuidv4(),
      createdAt: new Date().toISOString(),
    };
    tasks.push(newTask);
    taskService.saveTasks(tasks);
    return newTask;
  },

  updateTask: (id: string, updates: Partial<Task>): Task | null => {
    const tasks = taskService.getTasks();
    const index = tasks.findIndex(t => t.id === id);
    if (index === -1) return null;
    
    tasks[index] = { ...tasks[index], ...updates };
    taskService.saveTasks(tasks);
    return tasks[index];
  },

  deleteTask: (id: string): boolean => {
    const tasks = taskService.getTasks();
    const filtered = tasks.filter(t => t.id !== id);
    if (filtered.length === tasks.length) return false;
    
    taskService.saveTasks(filtered);
    return true;
  },

  moveTask: (taskId: string, newStatus: TaskStatus): Task | null => {
    return taskService.updateTask(taskId, { status: newStatus });
  },
};

function getInitialTasks(): Task[] {
  return [
    {
      id: uuidv4(),
      title: 'Design new landing page',
      description: 'Create mockups for the new landing page with modern design',
      status: 'todo',
      priority: 'high',
      dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date().toISOString(),
      tags: ['design', 'ui'],
    },
    {
      id: uuidv4(),
      title: 'Implement authentication',
      description: 'Add user authentication with JWT tokens',
      status: 'in-progress',
      priority: 'high',
      dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date().toISOString(),
      tags: ['backend', 'security'],
    },
    {
      id: uuidv4(),
      title: 'Write documentation',
      description: 'Document API endpoints and usage examples',
      status: 'todo',
      priority: 'medium',
      createdAt: new Date().toISOString(),
      tags: ['docs'],
    },
    {
      id: uuidv4(),
      title: 'Setup CI/CD pipeline',
      description: 'Configure automated testing and deployment',
      status: 'done',
      priority: 'medium',
      dueDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
      tags: ['devops'],
    },
    {
      id: uuidv4(),
      title: 'Fix mobile responsiveness',
      description: 'Ensure all pages work well on mobile devices',
      status: 'in-progress',
      priority: 'high',
      createdAt: new Date().toISOString(),
      tags: ['frontend', 'mobile'],
    },
  ];
}