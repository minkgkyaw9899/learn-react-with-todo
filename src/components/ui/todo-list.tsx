import { useContext } from "react";
import { EditIcon, Trash2Icon } from "lucide-react";
import { TodoContext } from "../../context/todo-context";

const TodoList = () => {
  const { todoList, deleteTodo, editTodo } = useContext(TodoContext);

  return (
    <div className="w-137.5 gap-4 flex flex-col">
      {todoList.map((t) => {
        return (
          <div
            key={t.id}
            className="bg-white border border-slate-500 py-2 px-5 rounded-lg flex items-center justify-between"
          >
            <p>{t.title}</p>
            <div className="flex items-center gap-4">
              <button onClick={() => editTodo(t.id)}>
                <EditIcon className="text-green-500" />
              </button>
              <button onClick={() => deleteTodo(t.id)}>
                <Trash2Icon className="text-red-500" />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default TodoList;
