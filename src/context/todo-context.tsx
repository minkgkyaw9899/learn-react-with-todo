import { createContext, type Dispatch, type SetStateAction } from "react";
import type { Todo } from "../components/todo-page";

type State = {
  todoList: Todo[];
  addTodoToList: () => void;
  deleteTodo: (id: number) => void;
  editTodo: (id: number) => void;
  input: string;
  setInput: Dispatch<SetStateAction<string>>;
  isUpdateId?: number;
  updateTodo: () => void;
};

const initialState: State = {
  todoList: [],
  input: "",
  addTodoToList: () => {},
  deleteTodo: () => {},
  editTodo: () => {},
  setInput: () => {},
  updateTodo: () => {},
};

export const TodoContext = createContext(initialState);
