
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema } from "../../utils/Schema";
import { registerUser } from "../../components/services/AuthApi";


function Register() {
  const navigate = useNavigate();
  const {
    register,
    setError,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data) => {
    try {
      const user = await registerUser(data);
      console.log("Registration successful:", user);
      navigate("/login");
    } catch (error) {
      console.error("Registration error:", error);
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
          new account
        </h1>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="mb-4">
            <input
              className="w-full rounded-lg border p-3"
              placeholder="name"
              {...register("name")}
            />
            {errors.name && (
              <p className="mt-1 text-sm text-red-500">
                {errors.name.message}
              </p>
            )}
          </div>

          <div className="mb-4">
            <input
              className="w-full rounded-lg border p-3"
              type="email"
              placeholder="email"
              {...register("email")}
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-500">
                {errors.email.message}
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
              <p className="mt-1 text-sm text-red-500">
                {errors.password.message}
              </p>
            )}
          </div>

          <div className="mb-5">
            <input
              className="w-full rounded-lg border p-3"
              type="password"
              placeholder="confirm password"
              {...register("confirmPassword")}
            />
            {errors.confirmPassword && (
              <p className="mt-1 text-sm text-red-500">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-lg bg-[#0090f0] p-3 font-semibold text-white hover:bg-[#0072c6] disabled:opacity-50"
          >
            {isSubmitting ? "Registering..." : "Register"}
          </button>
        </form>
        <p className="mt-4 text-center text-sm text-gray-500">
          Already have an account? <Link to="/login" className="text-[#0090f0]">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
