import React from "react";
import Todoitem from "./Todoitem.jsx";

export default function Todolist({ todos, setTodos }) {
  return (
    <div>
      {todos.map((item) => (
        <Todoitem
          key={item.text}
          item={item}
          todos={todos}
          setTodos={setTodos}
        />
      ))}
    </div>
  );
}
