'use client';

import { useState, KeyboardEvent } from 'react';
import { cn } from '@/lib/utils';

interface Task {
  id: number;
  title: string;
  completed: boolean;
}

export default function Page() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [input, setInput] = useState<string>('');
  const [nextId, setNextId] = useState<number>(1);

  const addTask = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    setTasks((prev) => [...prev, { id: nextId, title: trimmed, completed: false }]);
    setNextId((n) => n + 1);
    setInput('');
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') addTask();
  };

  const toggleTask = (id: number) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const deleteTask = (id: number) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const pending = tasks.filter((t) => !t.completed).length;

  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="mx-auto max-w-lg">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Lista de Tareas</h1>
          {tasks.length > 0 && (
            <p className="mt-1 text-sm text-gray-500">
              {pending} tarea{pending !== 1 ? 's' : ''} pendiente{pending !== 1 ? 's' : ''}
            </p>
          )}
        </div>

        {/* Input + botón */}
        <div className="flex gap-2 mb-6">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Escribí una nueva tarea..."
            className="flex-1 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
          />
          <button
            onClick={addTask}
            disabled={!input.trim()}
            className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500/50 disabled:cursor-not-allowed disabled:opacity-40 transition-colors"
          >
            Agregar
          </button>
        </div>

        {/* Lista de tareas */}
        {tasks.length === 0 ? (
          <div className="rounded-lg border border-dashed border-gray-300 bg-white py-12 text-center">
            <p className="text-sm text-gray-400">No hay tareas todavía. ¡Agregá una arriba!</p>
          </div>
        ) : (
          <ul className="space-y-2">
            {tasks.map((task) => (
              <li
                key={task.id}
                className={cn(
                  'flex items-center gap-3 rounded-lg border bg-white px-4 py-3 shadow-sm transition-colors',
                  task.completed ? 'border-gray-200 bg-gray-50' : 'border-gray-200'
                )}
              >
                {/* Checkbox */}
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}
                  className="h-4 w-4 flex-shrink-0 cursor-pointer rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  aria-label={`Marcar "${task.title}" como completada`}
                />

                {/* Título */}
                <span
                  className={cn(
                    'flex-1 text-sm',
                    task.completed
                      ? 'text-gray-400 line-through'
                      : 'text-gray-800'
                  )}
                >
                  {task.title}
                </span>

                {/* Botón eliminar */}
                <button
                  onClick={() => deleteTask(task.id)}
                  aria-label={`Eliminar "${task.title}"`}
                  className="flex-shrink-0 rounded p-1 text-gray-400 hover:bg-red-50 hover:text-red-500 focus:outline-none focus:ring-2 focus:ring-red-400/50 transition-colors"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
              </li>
            ))}
          </ul>
        )}

        {/* Footer con contadores */}
        {tasks.length > 0 && (
          <div className="mt-4 flex justify-between text-xs text-gray-400">
            <span>{tasks.length} tarea{tasks.length !== 1 ? 's' : ''} en total</span>
            <span>{tasks.filter((t) => t.completed).length} completada{tasks.filter((t) => t.completed).length !== 1 ? 's' : ''}</span>
          </div>
        )}
      </div>
    </main>
  );
}
