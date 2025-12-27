import React from 'react';
import { motion } from 'framer-motion';
import { useDroppable } from '@dnd-kit/core';
import { Task, TaskStatus } from '@/types/task';
import TaskCard from './TaskCard';
import { Card } from '@/components/ui/card';

interface KanbanColumnProps {
  column: { id: TaskStatus; title: string; color: string };
  tasks: Task[];
  onTaskClick: (task: Task) => void;
}

const KanbanColumn: React.FC<KanbanColumnProps> = ({ column, tasks, onTaskClick }) => {
  const { setNodeRef, isOver } = useDroppable({
    id: column.id,
  });

  const colorClasses = {
    blue: 'border-t-blue-500 bg-blue-50/50 dark:bg-blue-950/20',
    yellow: 'border-t-yellow-500 bg-yellow-50/50 dark:bg-yellow-950/20',
    green: 'border-t-green-500 bg-green-50/50 dark:bg-green-950/20',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col h-full"
    >
      <div className="mb-4">
        <h3 className="text-lg font-semibold mb-1">{column.title}</h3>
        <p className="text-sm text-muted-foreground">{tasks.length} tasks</p>
      </div>

      <Card
        ref={setNodeRef}
        className={`flex-1 p-4 border-t-4 transition-colors ${colorClasses[column.color as keyof typeof colorClasses]} ${
          isOver ? 'ring-2 ring-primary' : ''
        }`}
      >
        <div className="space-y-3 h-full overflow-y-auto">
          {tasks.map((task, index) => (
            <motion.div
              key={task.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <TaskCard task={task} onClick={() => onTaskClick(task)} />
            </motion.div>
          ))}
          {tasks.length === 0 && (
            <div className="flex items-center justify-center h-32 text-muted-foreground text-sm">
              No tasks yet
            </div>
          )}
        </div>
      </Card>
    </motion.div>
  );
};

export default KanbanColumn;