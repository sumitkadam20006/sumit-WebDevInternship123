import { useState } from "react";
import TodoForm from "./TodoForm";
import TodoList from "./TodoList";
import { useTodos } from "../hooks/useTodos";

function TodoApp() {
  const { todos, addTodo, toggleTodo, deleteTodo } = useTodos();

  const [filter, setFilter] = useState("all");

  const visibleTodos = todos.filter((todo) =>
    filter === "active"
      ? !todo.completed
      : filter === "completed"
      ? todo.completed
      : true
  );

  return (
    <div className="container">
      <h2>Todo App</h2>

      <TodoForm addTodo={addTodo} />

      <div className="filter-buttons">
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("active")}>Active</button>
        <button onClick={() => setFilter("completed")}>Completed</button>
      </div>

      <TodoList
        todos={visibleTodos}
        toggleTodo={toggleTodo}
        deleteTodo={deleteTodo}
      />
    </div>
  );
}

export default TodoApp;