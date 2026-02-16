import React from 'react';
import { ActivityLog as LogType } from '../types';
import { Activity, Clock } from 'lucide-react';

interface ActivityLogProps {
  logs: LogType[];
}

const ActivityLog: React.FC<ActivityLogProps> = ({ logs }) => {
  const getActionColor = (action: string) => {
    switch (action) {
      case 'Created': return 'text-green-600';
      case 'Moved': return 'text-blue-600';
      case 'Deleted': return 'text-red-600';
      case 'Edited': return 'text-orange-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 h-full overflow-hidden flex flex-col">
      <div className="p-4 border-b border-gray-100 flex items-center gap-2 bg-gray-50">
        <Activity size={18} className="text-gray-500" />
        <h3 className="font-semibold text-gray-700">Activity Log</h3>
      </div>
      
      <div className="overflow-y-auto flex-1 p-4">
        {logs.length === 0 ? (
          <div className="text-center text-gray-400 text-sm py-8">
            No recent activity
          </div>
        ) : (
          <ul className="space-y-4">
            {logs.map((log) => (
              <li key={log.id} className="relative pl-4 border-l-2 border-gray-100">
                <div className="flex flex-col">
                  <span className="text-sm text-gray-800">
                    <span className={`font-medium ${getActionColor(log.action)}`}>{log.action}</span>
                    {' task '}
                    <span className="font-medium">"{log.taskTitle}"</span>
                  </span>
                  <div className="flex items-center gap-1 mt-1 text-xs text-gray-400">
                    <Clock size={10} />
                    <span>{new Date(log.timestamp).toLocaleString()}</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default ActivityLog;