
////////////////////////////////////////////////////////////////////////////////////



import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css'; // ✅ Import Bootstrap
import './App.css';

function TodoApp() {
  const [toDos, setToDos] = useState([]);
  const [toDo, setToDo] = useState('');

  const addTask = () => {
    if (!toDo.trim()) return;
    setToDos([{ id: Date.now(), text: toDo, done: false },...toDos]);
    setToDo('');
  };

  const toggleTask = (id) =>
    setToDos(toDos.map(t => t.id === id ? { ...t, done: !t.done } : t));

  const deleteTask = (id) =>
    setToDos(toDos.filter(t => t.id !== id));

  return (
    <div className="app container mt-4">
      <h1 className="text-center mb-3">ToDo List</h1>
      <h2 className="text-center text-muted">Whoop... Add a note</h2>

      {/* Input & Add Button */}
      <div className="input d-flex justify-content-center mb-4">
        <input
          className="form-control w-50 me-2"
          value={toDo}
          onChange={(e) => setToDo(e.target.value)}
          placeholder="Add item..."
        />
        <button onClick={addTask} className="btn btn-primary">
          Add
        </button>
      </div>

      {/* Tasks */}
      <div className="todos">
        {toDos.map(({ id, text, done }) => (
          <div key={id} className="todo d-flex justify-content-between align-items-center border rounded p-2 mb-2">
            <div className="left d-flex align-items-center">
              <input
                type="checkbox"
                className="form-check-input me-2"
                checked={done}
                onChange={() => toggleTask(id)}
              />
              <p className="mb-0">
                {text}
              </p>
            </div>
            <div className="right">
              <button
                onClick={() => deleteTask(id)}
                className="btn btn-danger btn-sm"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TodoApp;

