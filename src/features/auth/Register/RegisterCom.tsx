import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { isAxiosError } from "axios";
import { AtSign, Calendar, KeyRound, User, Users } from "lucide-react";
import AuthInput from "../../../components/ui/AuthInput";
import AuthSelect from "../../../components/ui/AuthSelect";
import { signUpRequest } from "../auth.api";

type RegisterForm = {
  name: string;
  username: string;
  email: string;
  gender: 'Male' | 'Female';
  dateOfBirth: string;
  password: string;
  rePassword: string; 
};

export default function RegisterCom() {
  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState(false);
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm<RegisterForm>();

  async function onSubmit(data: RegisterForm) {
    setIsLoading(true);
    setServerError("");

    try {
      await signUpRequest(data);
      navigate("/"); 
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
      <h2 className="text-2xl font-bold text-white">Create a new account</h2>
      <p className="mb-6 mt-1 text-sm text-neutral-400">
        
      </p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="flex flex-col gap-4"
      >
        <AuthInput
          icon={<User size={20} />}
          type="text"
          placeholder="Full name"
          error={errors.name?.message}
          {...register("name", {
            required: "Full name is required",
            minLength: {
              value: 3,
              message: "Name must be at least 3 characters",
            },
          })}
        />

        <AuthInput
          icon={<AtSign size={20} />}
          type="text"
          placeholder="Username (optional)"
          error={errors.username?.message}
          {...register("username", {
            pattern: {
              value: /^[a-zA-Z0-9_]{3,20}$/,
              message: "3-20 characters: letters, numbers and _ only",
            },
          })}
        />

        <AuthInput
          icon={<AtSign size={20} />}
          type="email"
          placeholder="Email address"
          error={errors.email?.message}
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^\S+@\S+\.\S+$/,
              message: "Email is not valid",
            },
          })}
        />

        <AuthSelect
          icon={<Users size={20} />}
          defaultValue=""
          error={errors.gender?.message}
          {...register("gender", {
            required: "Please select your gender",
          })}
        >
          <option value="" disabled>
            Select gender
          </option>
          <option value="male">Male</option>
          <option value="female">Female</option>
        </AuthSelect>

        <AuthInput
          icon={<Calendar size={20} />}
          type="date"
          error={errors.dateOfBirth?.message}
          {...register("dateOfBirth", {
            required: "Date of birth is required",
            validate: (value) =>
              new Date(value) < new Date() ||
              "Date of birth must be in the past",
          })}
        />

        <AuthInput
          icon={<KeyRound size={20} />}
          type="password"
          placeholder="Password"
          error={errors.password?.message}
          {...register("password", {
            required: "Password is required",
            pattern: {
              value: /^(?=.*[A-Za-z])(?=.*\d).{8,}$/,
              message: "At least 8 characters with letters and numbers",
            },
            
            deps: ["rePassword"],
          })}
        />

        <AuthInput
          icon={<KeyRound size={20} />}
          type="password"
          placeholder="Confirm password"
          error={errors.rePassword?.message}
          {...register("rePassword", {
            required: "Please confirm your password",
            validate: (value) =>
              value === getValues("password") || "Passwords do not match",
          })}
        />

        
        {serverError && <p className="text-sm text-red-400">{serverError}</p>}

        <button
          type="submit"
          disabled={isLoading}
          className="mt-2 w-full rounded-xl bg-blue-600 py-3.5 font-bold text-white transition hover:bg-blue-500 disabled:opacity-60"
        >
          {isLoading ? "Creating..." : "Create New Account"}
        </button>
      </form>
    </div>
  );
}
