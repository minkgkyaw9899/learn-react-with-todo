import { useState } from "react";
import AddTodo from "./ui/add-todo";
import TodoList from "./ui/todo-list";

export type Todo = {
  id: number;
  title: string;
};

const TodoPage = () => {
  const [input, setInput] = useState("");
  const [todoList, setTodoList] = useState<Todo[]>([]);
  const [isUpdateId, setIsUpdateId] = useState<number>();

  return (
    <div className="flex flex-col h-screen py-10 px-8 items-center gap-10">
      <AddTodo
        input={input}
        setInput={setInput}
        setTodoList={setTodoList}
        todoList={todoList}
        isUpdateId={isUpdateId}
        setIsUpdateId={setIsUpdateId}
      />
      <TodoList
        todoList={todoList}
        setTodoList={setTodoList}
        setInput={setInput}
        setIsUpdateId={setIsUpdateId}
      />
    </div>
  );
};

export default TodoPage;
