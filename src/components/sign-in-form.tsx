import { useState, type Dispatch, type SetStateAction } from "react";
import Field from "./ui/field";
import Button from "./ui/button";

type Props = {
  setIsAuth: Dispatch<SetStateAction<boolean>>;
};

const SignInForm = ({ setIsAuth }: Props) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState<string | undefined>(undefined);

  const onSubmitHandler = async () => {
    if (!email) {
      setError("Please fill email");
      return;
    }

    if (!password) {
      setError("Please fill password");
      return;
    }

    if (error) {
      setError(undefined);
    }

    setIsAuth(true);
    localStorage.setItem(
      "isAuth",
      JSON.stringify({ email, password }, null, 2)
    );
  };

  return (
    <div className="flex flex-col  h-screen items-center justify-center">
      <>
        <div className="gap-2">
          <p className="text-center font-semibold text-lg">Welcome Back</p>
          <p className="text-center font-light text-sm">
            SingIn with Social Account or Enter your detail
          </p>
        </div>

        <div className="py-10 flex flex-col gap-8">
          <Field
            label="Email"
            htmlFor="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <Field
            label="Password"
            htmlFor="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <Button title={"Sign In"} onClicK={onSubmitHandler} />

          <p className="text-center text-2xl text-red-500">{error}</p>
        </div>
      </>
    </div>
  );
};

export default SignInForm;
