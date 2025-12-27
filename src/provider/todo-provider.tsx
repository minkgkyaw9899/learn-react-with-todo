import { useState, type PropsWithChildren } from "react";
import { TodoContext } from "../context/todo-context";
import type { Todo } from "../components/todo-page";

export const TodoProvider = ({ children }: PropsWithChildren) => {
  const [todoList, setTodoList] = useState<Todo[]>([]);
  const [input, setInput] = useState("");

  const [isUpdateId, setIsUpdateId] = useState<number>();

  const addTodoToList = () => {
    if (input.trim() === "") return;
    const newTodo: Todo = {
      id: todoList.length + 1,
      title: input,
    };

    const newTodoList = [...todoList, newTodo];

    setTodoList(newTodoList);

    setInput("");
  };

  const deleteTodo = (id: number) => {
    const newTodoList = todoList.filter((todo) => todo.id !== id);
    setTodoList(newTodoList);
  };

  const editTodo = (id: number) => {
    const todo = todoList.find((i) => i.id === id);

    if (!todo) return;

    setInput(todo?.title);

    setIsUpdateId(todo.id);
  };

  const updateTodo = () => {
    if (input.trim() === "") return;

    console.log("updated Todo", isUpdateId);
    const updatedTodoList = todoList.map((todo) =>
      todo.id === isUpdateId ? { ...todo, title: input } : todo
    );

    setTodoList(updatedTodoList);
    setIsUpdateId(undefined);
    setInput("");
  };

  return (
    <TodoContext.Provider
      value={{
        todoList,
        addTodoToList,
        deleteTodo,
        editTodo,
        input,
        setInput,
        isUpdateId,
        updateTodo,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
};
