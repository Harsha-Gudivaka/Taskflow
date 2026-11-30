import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { store } from './store/store';
import { ThemeProvider } from './context/ThemeContext';
import App from './App';
import './index.css';

// Redux Provider = global DATA (tasks). ThemeProvider = lightweight UI setting.
ReactDOM.createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <ThemeProvider><App /></ThemeProvider>
  </Provider>
);
