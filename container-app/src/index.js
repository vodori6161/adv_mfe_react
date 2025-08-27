import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles.css';

const App = () => <h1>Hello from Container App!</h1>;

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
