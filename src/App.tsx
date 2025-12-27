import { useState } from "react";
import SignInForm from "./components/sign-in-form";
import TodoPage from "./components/todo-page";

function App() {
  const getLocalStorageData = localStorage.getItem("isAuth");
  const [isAuth, setIsAuth] = useState(!!getLocalStorageData);
  return <>{isAuth ? <TodoPage /> : <SignInForm setIsAuth={setIsAuth} />}</>;
}

export default App;
