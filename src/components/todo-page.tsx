import { TodoProvider } from "../provider/todo-provider";
import AddTodo from "./ui/add-todo";
import TodoList from "./ui/todo-list";

export type Todo = {
  id: number;
  title: string;
};

const TodoPage = () => {
  return (
    <div className="flex flex-col h-screen py-10 px-8 items-center gap-10">
      <TodoProvider>
        <AddTodo />
        <TodoList />
        {/* 10 */}
      </TodoProvider>
    </div>
  );
};

export default TodoPage;
