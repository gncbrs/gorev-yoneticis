import React, { useState, useEffect } from 'react';
import type { ITask } from '../Interfaces/ITask';
import { TaskForm } from '../Components/TaskForm';
import { TaskItem } from '../Components/TaskItem';

export const Home: React.FC = () => {
    // State tanımlamaları ve LocalStorage'dan veri çekme
    const [tasks, setTasks] = useState<ITask[]>(() => {
        const savedTasks = localStorage.getItem('tasks');
        return savedTasks ? JSON.parse(savedTasks) : [];
    });
    const [editingTask, setEditingTask] = useState<ITask | null>(null);

    // Tasks değiştiğinde LocalStorage'a kaydet
    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }, [tasks]);

    // CRUD: Ekleme İşlemi (Create)
    const addTask = (title: string, description: string) => {
        const newTask: ITask = {
            id: Date.now(),
            title,
            description,
            isCompleted: false,
        };
        setTasks([...tasks, newTask]);
    };

    // CRUD: Güncelleme İşlemi (Update)
    const updateTask = (updatedTask: ITask) => {
        setTasks(tasks.map(task => (task.id === updatedTask.id ? updatedTask : task)));
        setEditingTask(null);
    };

    // CRUD: Silme İşlemi (Delete)
    const deleteTask = (id: number) => {
        setTasks(tasks.filter(task => task.id !== id));
    };

    return (
        <div className="max-w-3xl mx-auto py-10 px-4">
            <h1 className="text-3xl font-extrabold text-center text-gray-800 mb-8">
                Proje Yöneticisi
            </h1>
            
            <TaskForm 
                addTask={addTask} 
                updateTask={updateTask} 
                editingTask={editingTask} 
                clearEditing={() => setEditingTask(null)} 
            />

            <div className="mt-8">
                <h2 className="text-2xl font-bold mb-4 text-gray-700">Görev Listesi</h2>
                {/* CRUD: Listeleme İşlemi (Read) */}
                {tasks.length === 0 ? (
                    <p className="text-gray-500 text-center italic">Henüz bir görev eklenmedi.</p>
                ) : (
                    tasks.map(task => (
                        <TaskItem 
                            key={task.id} 
                            task={task} 
                            deleteTask={deleteTask} 
                            setEditingTask={setEditingTask} 
                        />
                    ))
                )}
            </div>
        </div>
    );
};