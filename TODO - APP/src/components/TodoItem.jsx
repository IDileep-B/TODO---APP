import React, { useState } from "react";
import "../styles/Todo.css";

function TodoItem({ todo, toggleTodo, deleteTodo }) {
  const [removing, setRemoving] = useState(false);

  const handleDelete = () => {
    setRemoving(true);
    setTimeout(() => deleteTodo(todo.id), 300); // matches slideOut duration
  };

  // Color palette for words
  const wordColors = [
    "#ff4d4d", "#ff944d", "#ffd633",
    "#4dff4d", "#3399ff", "#cc66ff", "#ff66b2"
  ];

  // Split text into words and assign colors
  const coloredWords = todo.text.split(" ").map((word, index) => (
    <span
      key={index}
      style={{ color: wordColors[index % wordColors.length], marginRight: "5px" }}
    >
      {word}
    </span>
  ));

  return (
    <div
      className={`todo-item ${todo.completed ? "completed" : ""} ${removing ? "removing" : ""}`}
      style={{ backgroundColor: todo.color }}
    >
      <span onClick={() => toggleTodo(todo.id)}>{coloredWords}</span>
      <button className="delete-btn" onClick={handleDelete}>
        Delete
      </button>
    </div>
  );
}

export default TodoItem;
