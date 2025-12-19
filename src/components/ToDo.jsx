import React, { useState } from "react";
import Form from "./Form.jsx";
import ToDolist from "./Todolist.jsx";

export default function ToDo() {
  const [todos, setTodos] = useState([{ text: "", status: false }]);
  return (
    <div>
      <Form todos={todos} setTodos={setTodos} />
      <ToDolist todos={todos} setTodos={setTodos} />
    </div>
  );
}
