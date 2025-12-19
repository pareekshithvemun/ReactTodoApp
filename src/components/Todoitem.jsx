import React from "react";

export default function Todoitem({ item, todos, setTodos }) {
  function deleteTodo(item) {
    setTodos(todos.filter((todo) => todo.text !== item.text));
  }
  function completeTodo(item) {
    setTodos(
      todos.map((todo) =>
        todo.text === item.text ? { ...todo, status: !todo.status } : todo
      )
    );
  }
  return (
    <div>
      <span onClick={() => completeTodo(item)}>{item.text}</span>
      <button onClick={() => deleteTodo(item)}>Delete</button>
    </div>
  );
}
