import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { Plus } from 'lucide-react';
import { Task, Status } from '../types';
import TaskCard from './TaskCard';

interface TaskColumnProps {
  id: Status;
  title: string;
  tasks: Task[];
  color: string;
  onAddTask: (status: Status) => void;
  onEditTask: (task: Task) => void;
  onDeleteTask: (id: string) => void;
}

const TaskColumn: React.FC<TaskColumnProps> = ({ 
  id, 
  title, 
  tasks, 
  color,
  onAddTask,
  onEditTask,
  onDeleteTask
}) => {
  const { setNodeRef } = useDroppable({ id });

  return (
    <div className="flex flex-col h-full bg-gray-50 rounded-lg p-2 min-w-[300px]">
      <div className={`p-3 rounded-t-lg bg-white shadow-sm mb-2 border-b ${color} flex justify-between items-center`}>
        <div className="flex items-center gap-2">
          <h2 className="font-bold text-gray-700">{title}</h2>
          <span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full text-xs font-medium">
            {tasks.length}
          </span>
        </div>
        <button
          onClick={() => onAddTask(id)}
          className="p-1 hover:bg-gray-100 rounded text-gray-500 hover:text-indigo-600 transition-colors"
        >
          <Plus size={18} />
        </button>
      </div>

      <div ref={setNodeRef} className="flex-1 overflow-y-auto p-1 space-y-3 min-h-[100px]">
        <SortableContext items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={onEditTask}
              onDelete={onDeleteTask}
            />
          ))}
        </SortableContext>
        
        {tasks.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-gray-400 text-sm italic border-2 border-dashed border-gray-200 rounded-lg p-4">
            <p>No tasks yet</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskColumn;