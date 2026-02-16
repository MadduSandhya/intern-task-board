import { Status, Priority } from '../types';

export const AUTH_CREDENTIALS = {
  email: 'intern@demo.com',
  password: 'intern123',
};

export const COLUMNS: { id: Status; title: string; color: string }[] = [
  { id: 'Todo', title: 'To Do', color: 'bg-gray-100 border-t-4 border-gray-400' },
  { id: 'Doing', title: 'In Progress', color: 'bg-blue-50 border-t-4 border-blue-400' },
  { id: 'Done', title: 'Done', color: 'bg-green-50 border-t-4 border-green-400' },
];

export const PRIORITIES: Priority[] = ['Low', 'Medium', 'High'];

export const STORAGE_KEYS = {
  AUTH: 'intern-task-board-auth',
  TASKS: 'intern-task-board-tasks',
  LOGS: 'intern-task-board-logs',
};