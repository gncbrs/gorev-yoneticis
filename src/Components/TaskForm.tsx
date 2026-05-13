import React, { useState, useEffect } from 'react';
import type { ITask } from '../Interfaces/ITask';

interface Props {
    addTask: (title: string, description: string) => void;
    updateTask: (task: ITask) => void;
    editingTask: ITask | null;
    clearEditing: () => void;
}

export const TaskForm: React.FC<Props> = ({ addTask, updateTask, editingTask, clearEditing }) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');

    useEffect(() => {
        if (editingTask) {
            setTitle(editingTask.title);
            setDescription(editingTask.description);
        } else {
            setTitle('');
            setDescription('');
        }
    }, [editingTask]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim()) return alert("Görev başlığı boş olamaz!");

        if (editingTask) {
            updateTask({ ...editingTask, title, description });
        } else {
            addTask(title, description);
        }
        setTitle('');
        setDescription('');
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md mb-6">
            <h2 className="text-xl font-bold mb-4">{editingTask ? 'Görevi Güncelle' : 'Yeni Görev Ekle'}</h2>
            <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2">Başlık</label>
                <input 
                    type="text" 
                    value={title} 
                    onChange={(e) => setTitle(e.target.value)} 
                    className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Örn: Vize Haftası Hazırlığı"
                />
            </div>
            <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2">Açıklama</label>
                <textarea 
                    value={description} 
                    onChange={(e) => setDescription(e.target.value)} 
                    className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Görev detayları..."
                    rows={3}
                />
            </div>
            <div className="flex gap-2">
                <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded transition duration-200">
                    {editingTask ? 'Güncelle' : 'Ekle'}
                </button>
                {editingTask && (
                    <button type="button" onClick={clearEditing} className="bg-gray-400 hover:bg-gray-500 text-white font-bold py-2 px-4 rounded transition duration-200">
                        İptal
                    </button>
                )}
            </div>
        </form>
    );
};