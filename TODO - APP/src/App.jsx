import React, { useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import "./styles/App.css";

function App() {
  const [todos, setTodos] = useState([]);

  // Add a new task with a random pastel color
  const addTodo = (text) => {
    const randomColor = `hsl(${Math.floor(Math.random() * 360)}, 70%, 85%)`;
    setTodos([
      ...todos,
      { id: Date.now(), text, completed: false, color: randomColor }
    ]);
  };

  // Toggle completion
  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // Delete a single task
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  // Delete all tasks
  const deleteAll = () => {
    setTodos([]);
  };

  return (
    <div className="app-container">
      {/* Rainbow heading */}
      <h1 className="app-title">
        <span className="letter red">T</span>
        <span className="letter orange">O</span>
        <span className="letter yellow">D</span>
        <span className="letter green">O</span>
        <span className="letter blue"> </span>
        <span className="letter indigo">A</span>
        <span className="letter violet">P</span>
        <span className="letter pink">P</span>
      </h1>

      {/* Input form */}
      <TodoForm addTodo={addTodo} />

      {/* Task list */}
      <TodoList todos={todos} toggleTodo={toggleTodo} deleteTodo={deleteTodo} />

      {/* Delete All button BELOW tasks */}
      {todos.length > 0 && (
        <button className="delete-btn main-delete" onClick={deleteAll}>
          Delete All
        </button>
      )}
    </div>
  );
}

export default App;
