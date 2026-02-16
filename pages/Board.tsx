import React, { useState, useMemo } from 'react';
import {
  DndContext,
  DragOverlay,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragStartEvent,
  DragOverEvent,
  DragEndEvent,
} from '@dnd-kit/core';
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import { Search, Filter, ArrowUpDown } from 'lucide-react';
import { useTaskStore } from '../store/useTaskStore';
import { COLUMNS, PRIORITIES } from '../utils/constants';
import { Task, Status, Priority } from '../types';
import TaskColumn from '../components/TaskColumn';
import TaskCard from '../components/TaskCard';
import TaskForm from '../components/TaskForm';
import ActivityLog from '../components/ActivityLog';
import Navbar from '../components/Navbar';

const Board: React.FC = () => {
  const { 
    tasks, 
    activityLogs, 
    filters, 
    addTask, 
    updateTask, 
    deleteTask, 
    moveTask, 
    setFilter 
  } = useTaskStore();

  const [activeTask, setActiveTask] = useState<Task | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | undefined>(undefined);
  const [targetColumn, setTargetColumn] = useState<Status>('Todo');

  // DnD Sensors
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  // Filtering and Sorting
  const filteredTasks = useMemo(() => {
    let result = tasks;

    // Search
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      result = result.filter(t => t.title.toLowerCase().includes(query));
    }

    // Filter Priority
    if (filters.priority !== 'All') {
      result = result.filter(t => t.priority === filters.priority);
    }

    // Sort
    result = [...result].sort((a, b) => {
      if (filters.sortBy === 'dueDate') {
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
      }
      return b.createdAt - a.createdAt; // Default new to old
    });

    return result;
  }, [tasks, filters]);

  // DnD Handlers
  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const task = tasks.find(t => t.id === active.id);
    if (task) setActiveTask(task);
  };

  const handleDragOver = (event: DragOverEvent) => {
    // We just need visual feedback, standard SortableContext handles reordering within column in UI
    // But actual state update happens on DragEnd for status changes
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    
    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    // Find the task
    const task = tasks.find(t => t.id === activeId);
    if (!task) return;

    // Check if dropped on a column container directly
    const isOverColumn = COLUMNS.some(col => col.id === overId);
    
    // Check if dropped on another task
    const overTask = tasks.find(t => t.id === overId);

    let newStatus: Status | null = null;

    if (isOverColumn) {
      newStatus = overId as Status;
    } else if (overTask) {
      newStatus = overTask.status;
    }

    if (newStatus && newStatus !== task.status) {
      moveTask(activeId, newStatus);
    }

    setActiveTask(null);
  };

  // Form Handlers
  const handleAddTask = (status: Status) => {
    setTargetColumn(status);
    setEditingTask(undefined);
    setIsFormOpen(true);
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setTargetColumn(task.status);
    setIsFormOpen(true);
  };

  const handleFormSubmit = (taskData: Partial<Task>) => {
    if (editingTask) {
      updateTask(editingTask.id, taskData);
    } else {
      addTask({ ...taskData, status: targetColumn } as any);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <Navbar />
      
      <div className="flex-1 flex flex-col h-[calc(100vh-64px)] overflow-hidden">
        {/* Toolbar */}
        <div className="bg-white border-b border-gray-200 p-4">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row gap-4 justify-between items-center">
            
            <div className="relative w-full sm:w-64">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search size={16} className="text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search tasks..."
                value={filters.searchQuery}
                onChange={(e) => setFilter({ searchQuery: e.target.value })}
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
            </div>

            <div className="flex gap-2 w-full sm:w-auto">
              <div className="relative flex-1 sm:flex-none">
                <div className="absolute inset-y-0 left-0 pl-2 flex items-center pointer-events-none">
                  <Filter size={16} className="text-gray-400" />
                </div>
                <select
                  value={filters.priority}
                  onChange={(e) => setFilter({ priority: e.target.value as Priority | 'All' })}
                  className="block w-full pl-9 pr-8 py-2 border border-gray-300 rounded-md leading-5 bg-white focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm appearance-none"
                >
                  <option value="All">All Priorities</option>
                  {PRIORITIES.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>

              <div className="relative flex-1 sm:flex-none">
                <div className="absolute inset-y-0 left-0 pl-2 flex items-center pointer-events-none">
                  <ArrowUpDown size={16} className="text-gray-400" />
                </div>
                <select
                  value={filters.sortBy}
                  onChange={(e) => setFilter({ sortBy: e.target.value as any })}
                  className="block w-full pl-9 pr-8 py-2 border border-gray-300 rounded-md leading-5 bg-white focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm appearance-none"
                >
                  <option value="createdAt">Date Created</option>
                  <option value="dueDate">Due Date</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Board Content */}
        <div className="flex-1 overflow-x-auto overflow-y-hidden p-4">
          <div className="h-full max-w-7xl mx-auto flex gap-6">
            <DndContext
              sensors={sensors}
              collisionDetection={closestCorners}
              onDragStart={handleDragStart}
              onDragOver={handleDragOver}
              onDragEnd={handleDragEnd}
            >
              <div className="flex-1 flex gap-4 min-w-[900px]">
                {COLUMNS.map((col) => (
                  <div key={col.id} className="flex-1 min-w-[300px] h-full">
                    <TaskColumn
                      id={col.id}
                      title={col.title}
                      color={col.color}
                      tasks={filteredTasks.filter(t => t.status === col.id)}
                      onAddTask={handleAddTask}
                      onEditTask={handleEditTask}
                      onDeleteTask={deleteTask}
                    />
                  </div>
                ))}
              </div>

              <DragOverlay>
                {activeTask ? (
                  <TaskCard task={activeTask} onEdit={() => {}} onDelete={() => {}} />
                ) : null}
              </DragOverlay>
            </DndContext>
            
            {/* Activity Log Panel */}
            <div className="hidden xl:block w-80 h-full">
              <ActivityLog logs={activityLogs} />
            </div>
          </div>
        </div>
      </div>

      <TaskForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleFormSubmit}
        initialData={editingTask}
        defaultStatus={targetColumn}
      />
    </div>
  );
};

export default Board;