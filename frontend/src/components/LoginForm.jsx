import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { userLoginSchema } from "../validations/auth.validation";
import { useState } from "react";
import { toast } from "sonner";
import { loginUser } from "../api/auth.api";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const LoginForm = () => {
  const [loading, setLoading] = useState(false);
  const { setUser } = useAuth();

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(userLoginSchema),
    mode: "onChange",
  });

  const submitHandler = async (data) => {
    try {
      setLoading(true);
      const res = await loginUser(data);

      if (res.status === 200) {
        toast.success("Login successful");
        setUser(res.data.data)
        reset();
        navigate("/");
      }
    } catch (error) {
      const message = error.res?.data?.message || "Failed to login";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center bg-gray-50 h-screen">
      <div className="bg-white shadow-md p-6 rounded-lg w-full max-w-md">
        <h2 className="text-center text-2xl text-blue-500 font-medium">
          Welcome Back
        </h2>
        <form onSubmit={handleSubmit(submitHandler)} className="space-y-5 mt-6">
          <div>
            <label className="block mb-1 text-sm text-gray-800">Email : </label>
            <input
              type="email"
              {...register("email")}
              placeholder="enter your email"
              className="w-full rounded-md border border-gray-300 py-2 px-3 text-sm outline-none focus:ring-1 focus:ring-blue-500"
            />
            {errors.email && (
              <p className="text-xs text-red-500 mt-0.5">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label className="block mb-1 text-sm text-gray-800">
              Password :{" "}
            </label>
            <input
              type="password"
              {...register("password")}
              placeholder="enter your password"
              className="w-full rounded-md border border-gray-300 py-2 px-3 text-sm outline-none focus:ring-1 focus:ring-blue-500"
            />
            {errors.password && (
              <p className="text-xs text-red-500 mt-0.5">
                {errors.password.message}
              </p>
            )}
          </div>

          <div className="flex justify-end">
            <button
              className="cursor-pointer bg-blue-500 text-white py-1.5 px-3 font-medium rounded"
              type="submit"
              disabled={loading}
            >
              Sign In
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginForm;
