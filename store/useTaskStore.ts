import { create } from 'zustand';
import { Task, ActivityLog, Priority, Status, FilterState } from '../types';
import { STORAGE_KEYS } from '../utils/constants';
import { getStorageItem, setStorageItem, removeStorageItem } from '../utils/storage';
import { v4 as uuidv4 } from 'uuid';

interface TaskState {
  tasks: Task[];
  activityLogs: ActivityLog[];
  filters: FilterState;
  
  // Actions
  addTask: (task: Omit<Task, 'id' | 'createdAt'>) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  moveTask: (id: string, newStatus: Status) => void;
  setFilter: (filter: Partial<FilterState>) => void;
  resetBoard: () => void;
}

const initialTasks = getStorageItem<Task[]>(STORAGE_KEYS.TASKS, []);
const initialLogs = getStorageItem<ActivityLog[]>(STORAGE_KEYS.LOGS, []);

export const useTaskStore = create<TaskState>((set, get) => ({
  tasks: initialTasks,
  activityLogs: initialLogs,
  filters: {
    searchQuery: '',
    priority: 'All',
    sortBy: 'createdAt',
  },

  addTask: (newTask) => {
    const task: Task = {
      ...newTask,
      id: uuidv4(),
      createdAt: Date.now(),
    };
    
    set((state) => {
      const updatedTasks = [...state.tasks, task];
      const newLog: ActivityLog = {
        id: uuidv4(),
        action: 'Created',
        taskTitle: task.title,
        timestamp: Date.now(),
      };
      const updatedLogs = [newLog, ...state.activityLogs].slice(0, 50); // Keep last 50
      
      setStorageItem(STORAGE_KEYS.TASKS, updatedTasks);
      setStorageItem(STORAGE_KEYS.LOGS, updatedLogs);
      
      return { tasks: updatedTasks, activityLogs: updatedLogs };
    });
  },

  updateTask: (id, updates) => {
    set((state) => {
      const taskIndex = state.tasks.findIndex((t) => t.id === id);
      if (taskIndex === -1) return state;

      const oldTask = state.tasks[taskIndex];
      const updatedTask = { ...oldTask, ...updates };
      const updatedTasks = [...state.tasks];
      updatedTasks[taskIndex] = updatedTask;

      const newLog: ActivityLog = {
        id: uuidv4(),
        action: 'Edited',
        taskTitle: updatedTask.title,
        timestamp: Date.now(),
      };
      const updatedLogs = [newLog, ...state.activityLogs].slice(0, 50);

      setStorageItem(STORAGE_KEYS.TASKS, updatedTasks);
      setStorageItem(STORAGE_KEYS.LOGS, updatedLogs);

      return { tasks: updatedTasks, activityLogs: updatedLogs };
    });
  },

  deleteTask: (id) => {
    set((state) => {
      const taskToDelete = state.tasks.find((t) => t.id === id);
      if (!taskToDelete) return state;

      const updatedTasks = state.tasks.filter((t) => t.id !== id);
      
      const newLog: ActivityLog = {
        id: uuidv4(),
        action: 'Deleted',
        taskTitle: taskToDelete.title,
        timestamp: Date.now(),
      };
      const updatedLogs = [newLog, ...state.activityLogs].slice(0, 50);

      setStorageItem(STORAGE_KEYS.TASKS, updatedTasks);
      setStorageItem(STORAGE_KEYS.LOGS, updatedLogs);

      return { tasks: updatedTasks, activityLogs: updatedLogs };
    });
  },

  moveTask: (id, newStatus) => {
    set((state) => {
      const task = state.tasks.find((t) => t.id === id);
      if (!task || task.status === newStatus) return state;

      const updatedTasks = state.tasks.map((t) => 
        t.id === id ? { ...t, status: newStatus } : t
      );

      const newLog: ActivityLog = {
        id: uuidv4(),
        action: 'Moved',
        taskTitle: task.title,
        timestamp: Date.now(),
      };
      const updatedLogs = [newLog, ...state.activityLogs].slice(0, 50);

      setStorageItem(STORAGE_KEYS.TASKS, updatedTasks);
      setStorageItem(STORAGE_KEYS.LOGS, updatedLogs);

      return { tasks: updatedTasks, activityLogs: updatedLogs };
    });
  },

  setFilter: (filterUpdates) => {
    set((state) => ({
      filters: { ...state.filters, ...filterUpdates },
    }));
  },

  resetBoard: () => {
    set({ tasks: [], activityLogs: [] });
    removeStorageItem(STORAGE_KEYS.TASKS);
    removeStorageItem(STORAGE_KEYS.LOGS);
  },
}));