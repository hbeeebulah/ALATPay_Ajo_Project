// src/App.js
import React from 'react';
import CreateGroupForm from './components/CreateGroupForm';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>ALATPay Ajo Platform</h1>
      </header>
      <main>
        <CreateGroupForm />
      </main>
    </div>
  );
}

export default App;