import React, { useState } from 'react';
import logo from './logo.svg';
import './App.css';
import todosData from './todos.json';
import TodoForm from './components/TodoForm'

function App() {
  const [todos, setTodos] = useState(todosData.todos);

  function handleAddTodo(todo) {
    setTodos([...todos, todo]);
  }

  function removeTodo(index) {
    if (window.confirm('Are you sure you want to delete it?')) {
      setTodos(todos.filter((_, i) => i !== index));
    }
  }

  const todoList = todos.map((todo, i) => {
    return (
      <div className="col-md-4" key={i}>
        <div className="card mt-4">
          <div className="card-header">
            <h3>{todo.title}</h3>
            <span className="badge badge-pill badge-danger ml-2">
              {todo.priority}
            </span>
          </div>
          <div className="card-body">
            <p>{todo.description}</p>
            <p><mark>{todo.responsible}</mark></p>
          </div>
          <div className="card-footer">
            <button className="btn btn-danger" onClick={() => removeTodo(i)}>Delete</button>
          </div>
        </div>
      </div>
    );
  });

  return (
    <div className="App">
      <nav className="navbar navbar-dark bg-dark">
        <a href="/" className="text-white">
          Tasks
          <span className="badge badge-pill badge-light ml-2">{todos.length}</span>
        </a>
      </nav>
      <img src={logo} className="App-logo" alt="logo" />
      <div className="container">
        <div className="row mt-4">
          <div className="col-md-4">
            <TodoForm onAddTodo={handleAddTodo} />
          </div>
          {todoList}
        </div>
      </div>
    </div>
  );
}

export default App;
