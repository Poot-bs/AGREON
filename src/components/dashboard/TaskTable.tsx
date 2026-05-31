import React from 'react';
import { Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader } from '@/components/ui/Card';
import { mockTasks } from '@/services/mock/mockDashboard';

const statusStyles: Record<string, string> = {
  pending: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20',
  in_progress: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20',
  completed: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20',
};

const statusLabels: Record<string, string> = {
  pending: 'Pending',
  in_progress: 'In Progress',
  completed: 'Completed',
};

export const TaskTable: React.FC = () => (
  <Card className="flex flex-col h-full !p-0 overflow-hidden">
    <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
      <h3 className="text-base font-bold font-display text-slate-900 dark:text-white">Task Management</h3>
      <div className="flex items-center gap-3">
        <Button size="sm" icon={<Plus size={14} />} variant="primary" className="!rounded-lg text-xs shadow-sm">
          New Task
        </Button>
      </div>
    </div>
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm whitespace-nowrap">
        <thead className="bg-slate-50/50 dark:bg-slate-800/30 text-xs font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-100 dark:border-slate-800">
          <tr>
            <th className="px-5 py-4">Task Name</th>
            <th className="px-5 py-4">Assigned To</th>
            <th className="px-5 py-4">Due Date</th>
            <th className="px-5 py-4">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50">
          {mockTasks.map((task) => (
            <tr key={task.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-colors">
              <td className="px-5 py-4 font-semibold text-slate-900 dark:text-white">{task.name}</td>
              <td className="px-5 py-4 text-slate-600 dark:text-slate-400 font-medium">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center text-[10px] font-bold">
                    {task.assignedTo.charAt(0)}
                  </div>
                  {task.assignedTo}
                </div>
              </td>
              <td className="px-5 py-4 text-slate-500 dark:text-slate-400">
                {new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              </td>
              <td className="px-5 py-4">
                <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold ${statusStyles[task.status]}`}>
                  {statusLabels[task.status]}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </Card>
);
