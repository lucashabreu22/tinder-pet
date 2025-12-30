import { Button } from "@/components/Button";
import { Field } from "@/components/Field";

export function LoginForm() {
  return (
    <div className=" flex flex-col w-96 mx-auto mt-10 p-8 bg-slate-400 rounded-xl shadow-lg shadow-slate-700">
      <h1 className="text-center text-2xl font-bold">Login</h1>
      <div className="flex flex-col mt-4">
        <Field label="User" fieldID="user" />
        <Field label="Password" fieldID="password" />
      </div>
      <div className="flex justify-center mt-5">
        <Button label="Login" />
      </div>
      <div>
        <p className="text-center mt-4">
          Do not have an account?{" "}
          <a href="#" className=" underline">
            Sign up
          </a>
        </p>
      </div>
    </div>
  );
}
