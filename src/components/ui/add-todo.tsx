import { ArrowUpFromLineIcon, PlusIcon } from "lucide-react";
import { useContext } from "react";
import { TodoContext } from "../../context/todo-context";

const AddTodo = () => {
  const { addTodoToList, input, setInput, isUpdateId, updateTodo } =
    useContext(TodoContext);

  return (
    <div className="flex justify-center items-center gap-2">
      <input
        className="w-80 min-h-10 border px-4 rounded-lg"
        id="todo-title"
        placeholder="Add New todo"
        onChange={(e) => setInput(e.target.value)}
        value={input}
      />
      <button
        onClick={() => (isUpdateId ? updateTodo() : addTodoToList())}
        className={`${
          isUpdateId
            ? "bg-green-500 hover:bg-green-600 "
            : "bg-blue-500 hover:bg-blue-600 "
        } min-h-10 text-center text-white min-w-10 px-4 rounded-lg flex items-center gap-2`}
      >
        {isUpdateId ? (
          <>
            Update <ArrowUpFromLineIcon />
          </>
        ) : (
          <>
            Add <PlusIcon />
          </>
        )}
      </button>
    </div>
  );
};

export default AddTodo;
