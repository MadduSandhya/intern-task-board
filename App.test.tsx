import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import TaskForm from './components/TaskForm';

// Declare Jest globals to fix TypeScript errors
declare const describe: any;
declare const test: any;
declare const expect: any;
declare const jest: any;

// Mocking needed for testing DND components usually, but here we test the isolated form
// which is a critical part of "Create Task" feature.

describe('TaskForm Component', () => {
  const mockSubmit = jest.fn();
  const mockClose = jest.fn();

  test('renders form when open', () => {
    render(
      <TaskForm
        isOpen={true}
        onClose={mockClose}
        onSubmit={mockSubmit}
      />
    );
    expect(screen.getByText('Create New Task')).toBeInTheDocument();
  });

  test('validates required title field', () => {
    render(
      <TaskForm
        isOpen={true}
        onClose={mockClose}
        onSubmit={mockSubmit}
      />
    );
    
    const submitBtn = screen.getByText('Create Task');
    fireEvent.click(submitBtn);
    
    expect(screen.getByText('Title is required')).toBeInTheDocument();
    expect(mockSubmit).not.toHaveBeenCalled();
  });

  test('submits valid data', () => {
    render(
      <TaskForm
        isOpen={true}
        onClose={mockClose}
        onSubmit={mockSubmit}
      />
    );
    
    const input = screen.getByPlaceholderText('Enter task title');
    fireEvent.change(input, { target: { value: 'New Test Task' } });
    
    const submitBtn = screen.getByText('Create Task');
    fireEvent.click(submitBtn);
    
    expect(mockSubmit).toHaveBeenCalledWith(expect.objectContaining({
      title: 'New Test Task',
      status: 'Todo'
    }));
  });
});