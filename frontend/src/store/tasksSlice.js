import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const API = 'http://localhost:8080/api/tasks';
const json = (r) => { if (!r.ok) throw new Error(`Request failed (${r.status})`); return r.status === 204 ? null : r.json(); };

// Async thunks call the Java backend; the slice stores the results globally.
export const fetchTasks = createAsyncThunk('tasks/fetch', () => fetch(API).then(json));
export const addTask = createAsyncThunk('tasks/add', (title) =>
  fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ title }) }).then(json));
export const toggleTask = createAsyncThunk('tasks/toggle', (id) => fetch(`${API}/${id}/toggle`, { method: 'PUT' }).then(json));
export const removeTask = createAsyncThunk('tasks/remove', (id) => fetch(`${API}/${id}`, { method: 'DELETE' }).then(() => id));

const tasksSlice = createSlice({
  name: 'tasks',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchTasks.pending, (s) => { s.status = 'loading'; })
     .addCase(fetchTasks.fulfilled, (s, a) => { s.status = 'ready'; s.items = a.payload; })
     .addCase(fetchTasks.rejected, (s, a) => { s.status = 'failed'; s.error = a.error.message; })
     .addCase(addTask.fulfilled, (s, a) => { s.items.push(a.payload); })
     .addCase(toggleTask.fulfilled, (s, a) => { s.items = s.items.map((t) => (t.id === a.payload.id ? a.payload : t)); })
     .addCase(removeTask.fulfilled, (s, a) => { s.items = s.items.filter((t) => t.id !== a.payload); });
  },
});
export default tasksSlice.reducer;
