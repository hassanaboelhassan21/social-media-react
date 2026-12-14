import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { isAxiosError } from "axios";
import { KeyRound, User } from "lucide-react";
import AuthInput from "../../../components/ui/AuthInput";
import { loginRequest } from "../auth.api";
import { useAuth } from "../../../context/useAuth";

type LoginForm = {
  email: string;
  password: string;
};

export default function LoginCom() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [isLoading, setIsLoading] = useState(false);
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>();

  async function onSubmit(data: LoginForm) {
    setIsLoading(true);
    setServerError("");

    try {
      const response = await loginRequest(data);

      const token = response.data?.data?.token ?? response.data?.token;

      if (!token) {
        setServerError("Token not found in response");
        return;
      }

      login(token);
      navigate("/feed");
    } catch (error) {
      if (isAxiosError(error)) {
        setServerError(error.response?.data?.message || "Something went wrong");
      } else {
        setServerError("Something went wrong");
      }
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-white">Log in to Route Posts</h2>
      <p className="mb-6 mt-1 text-sm text-neutral-400">
        Log in and continue your social journey.
      </p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="flex flex-col gap-4"
      >
        <AuthInput
          icon={<User size={20} />}
          type="text"
          placeholder="Email or username"
          error={errors.email?.message}
          {...register("email", {
            required: "Email or username is required",
          })}
        />

        <AuthInput
          icon={<KeyRound size={20} />}
          type="password"
          placeholder="Password"
          error={errors.password?.message}
          {...register("password", {
            required: "Password is required",
          })}
        />

        {serverError && <p className="text-sm text-red-400">{serverError}</p>}

        <button
          type="submit"
          disabled={isLoading}
          className="mt-2 w-full rounded-xl bg-blue-600 py-3.5 font-bold text-white transition hover:bg-blue-500 disabled:opacity-60"
        >
          {isLoading ? "Logging in..." : "Log In"}
        </button>

        <a
          href="#"
          className="text-center text-sm font-medium text-blue-400 hover:underline"
        >
          Forgot password?
        </a>
      </form>
    </div>
  );
}
