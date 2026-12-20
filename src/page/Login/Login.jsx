import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { AuthContext } from "../../context/AuthContext";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "../../utils/Schema";
import { loginUser } from "../../components/services/AuthApi";

function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const {
    register,
    setError,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data) => {
    try {
      const user = await loginUser(data);

      login(user); // saves the user + token in AuthContext/localStorage
      navigate("/");
    } catch (error) {
  console.error("Login error:", error);
  console.error("Server response:", error.response?.data);

  setError("root.server", {
    type: "server",
    message:
      error.response?.data?.message ||
      error.message ||
      "Something went wrong. Please try again.",
  });
}
  };

  return (
    <div className="min-h-screen bg-violet-50 flex items-start justify-center p-4 pt-[200px]">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
        <h1 className="mb-6 text-center text-3xl font-bold text-violet-700">
          login
        </h1>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="mb-4">
            <input
              className="w-full rounded-lg border p-3"
              type="text"
              placeholder="username"
              {...register("username")}
            />
            {errors.username && (
              <p className="mt-1 text-sm  text-red-500">
                {errors.username.message}
              </p>
            )}
          </div>

          <div className="mb-4">
            <input
              className="w-full rounded-lg border p-3"
              type="password"
              placeholder="password"
              {...register("password")}
            />
            {errors.password && (
              <p className="mt-1 text-sm  text-red-500">
                {errors.password.message}
              </p>
            )}
          </div>
          {errors.root?.server && (
            <p className="mb-4 text-sm text-red-500">
              {errors.root.server.message}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-lg bg-[#0090f0] p-3 font-semibold text-white hover:bg-[#0072c6] disabled:opacity-50"
          >
            {isSubmitting ? "Logging in..." : "Login"}
          </button>
        </form>
        <p className="mt-4 text-center text-sm text-gray-500">
          No account? <Link to="/register" className="text-[#0090f0]">Register</Link>
        </p>
        <p className="mt-2 text-center text-xs text-gray-400">
          Demo login: <b>emilys</b> / <b>emilyspass</b>
        </p>
      </div>
    </div>
  );
}

export default Login;
