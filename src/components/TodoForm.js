import React, { useState } from 'react';

function TodoForm({ onAddTodo }) {
  const [todo, setTodo] = useState({
    title: '',
    responsible: '',
    description: '',
    priority: 'low'
  });

  function handleInput(e) {
    const { value, name } = e.target;
    setTodo({
      ...todo,
      [name]: value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    onAddTodo(todo);
    setTodo({
      title: '',
      responsible: '',
      description: '',
      priority: 'low'
    });
  }

  return (
    <div className="card">
      <form className="card-body" onSubmit={handleSubmit}>
        <div className="form-group">
          <input
            type="text"
            name="title"
            value={todo.title}
            onChange={handleInput}
            className="form-control"
            placeholder="Title"
          />
        </div>
        <div className="form-group">
          <input
            type="text"
            name="responsible"
            value={todo.responsible}
            onChange={handleInput}
            className="form-control"
            placeholder="Responsible"
          />
        </div>
        <div className="form-group">
          <input
            type="text"
            name="description"
            value={todo.description}
            onChange={handleInput}
            className="form-control"
            placeholder="Description"
          />
        </div>
        <div className="form-group">
          <select
            name="priority"
            value={todo.priority}
            onChange={handleInput}
            className="form-control"
          >
            <option>low</option>
            <option>medium</option>
            <option>high</option>
          </select>
        </div>
        <div className="form-group">
          <input
            type="submit"
            className="btn btn-primary"
            value="Save"
          />
        </div>
      </form>
    </div>
  );
}

export default TodoForm;
