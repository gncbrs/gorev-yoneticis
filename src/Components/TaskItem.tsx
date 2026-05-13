import React from 'react';
import type { ITask } from '../Interfaces/ITask';

interface Props {
    task: ITask;
    deleteTask: (id: number) => void;
    setEditingTask: (task: ITask) => void;
}

export const TaskItem: React.FC<Props> = ({ task, deleteTask, setEditingTask }) => {
    return (
        <div className="bg-white p-4 rounded-lg shadow mb-3 flex justify-between items-center border-l-4 border-blue-500">
            <div>
                <h3 className="text-lg font-semibold text-gray-800">{task.title}</h3>
                <p className="text-gray-600 text-sm">{task.description}</p>
            </div>
            <div className="flex gap-2">
                <button 
                    onClick={() => setEditingTask(task)} 
                    className="bg-yellow-500 hover:bg-yellow-600 text-white text-sm font-bold py-1 px-3 rounded"
                >
                    Düzenle
                </button>
                <button 
                    onClick={() => deleteTask(task.id)} 
                    className="bg-red-500 hover:bg-red-600 text-white text-sm font-bold py-1 px-3 rounded"
                >
                    Sil
                </button>
            </div>
        </div>
    );
};