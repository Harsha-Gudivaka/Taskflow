import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { fetchTasks } from './store/tasksSlice';
import { useTheme } from './context/ThemeContext';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';

export default function App() {
  const dispatch = useDispatch();
  const { dark, toggle } = useTheme();
  useEffect(() => { dispatch(fetchTasks()); }, [dispatch]);
  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-slate-100">
      <main className="mx-auto max-w-xl px-4 py-10">
        <header className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold">TaskFlow</h1>
          <button onClick={toggle} className="rounded-lg border border-slate-300 dark:border-slate-600 px-3 py-1 text-sm">
            {dark ? 'Light' : 'Dark'} mode
          </button>
        </header>
        <TaskForm />
        <TaskList />
      </main>
    </div>
  );
}
