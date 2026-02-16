export type Priority = 'Low' | 'Medium' | 'High';

export type Status = 'Todo' | 'Doing' | 'Done';

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: Status;
  priority: Priority;
  createdAt: number;
  dueDate?: string; // ISO Date string YYYY-MM-DD
}

export interface User {
  email: string;
  name: string;
}

export interface ActivityLog {
  id: string;
  action: 'Created' | 'Edited' | 'Moved' | 'Deleted';
  taskTitle: string;
  timestamp: number;
}

export interface FilterState {
  searchQuery: string;
  priority: Priority | 'All';
  sortBy: 'createdAt' | 'dueDate';
}