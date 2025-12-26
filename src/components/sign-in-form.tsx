import { useState } from "react";
import Field from "./ui/field";
import Button from "./ui/button";

type User = {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
  phone: string;
  website: string;
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
};

const SignInForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState<User | null>(null);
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

    setLoading(true);
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users/1"
      );

      const user = await response.json();

      setUser(user);
      setEmail("");
      setPassword("");
    } catch (error) {
      console.log(error);
      setError("Can't get user");
    }
    setLoading(false);
  };

  const logoutHandler = () => {
    setUser(null);
  };

  return (
    <div className="flex flex-col  h-screen items-center justify-center">
      {user ? (
        <div className="flex flex-col min-w-80 gap-12">
          <p className="text-center font-semibold text-2xl">
            Hello {user.name}
          </p>
          <Button onClicK={logoutHandler} title="Logout" />
        </div>
      ) : (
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

            <Button
              title={loading ? "Loading..." : "Sign In"}
              disabled={loading}
              onClicK={onSubmitHandler}
            />

            <p className="text-center text-2xl text-red-500">{error}</p>
          </div>
        </>
      )}
    </div>
  );
};

export default SignInForm;
