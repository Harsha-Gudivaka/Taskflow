import { useDispatch, useSelector } from 'react-redux';
import { toggleTask, removeTask } from '../store/tasksSlice';

export default function TaskList() {
  const { items, status, error } = useSelector((s) => s.tasks);
  const dispatch = useDispatch();
  if (status === 'loading') return <p className="text-slate-500">Loading…</p>;
  if (status === 'failed') return <p className="text-red-500">Could not reach backend: {error}</p>;
  if (!items.length) return <p className="text-slate-500">No tasks yet. Add one above.</p>;
  return (
    <ul className="space-y-2">
      {items.map((t) => (
        <li key={t.id} className="flex items-center gap-3 rounded-lg bg-white dark:bg-slate-800 p-3 shadow-sm">
          <input type="checkbox" checked={t.done} onChange={() => dispatch(toggleTask(t.id))} className="h-4 w-4 accent-indigo-600" />
          <span className={`flex-1 ${t.done ? 'line-through text-slate-400' : ''}`}>{t.title}</span>
          <button onClick={() => dispatch(removeTask(t.id))} className="text-sm text-red-500 hover:underline">Delete</button>
        </li>
      ))}
    </ul>
  );
}
