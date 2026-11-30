import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTask } from '../store/tasksSlice';

export default function TaskForm() {
  const [title, setTitle] = useState('');
  const dispatch = useDispatch();
  const submit = () => { if (title.trim()) { dispatch(addTask(title)); setTitle(''); } };
  return (
    <div className="flex gap-2 mb-6">
      <input value={title} onChange={(e) => setTitle(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && submit()}
        placeholder="What needs doing?"
        className="flex-1 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500" />
      <button onClick={submit} className="rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700">Add</button>
    </div>
  );
}
