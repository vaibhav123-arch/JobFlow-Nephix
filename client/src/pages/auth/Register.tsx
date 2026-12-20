import { useState, type FormEvent } from "react";
import { motion } from "motion/react";
import {
  BriefcaseBusiness,
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  UserRound,
  Building2,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

import { registerUser } from "../../services/authService";

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState<"jobseeker" | "employer">("jobseeker");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      await registerUser({
        name,
        email,
        password,
        role,
      });

      navigate("/login");
    } catch (error) {
      if (axios.isAxiosError(error)) {
        setError(
          error.response?.data?.message ||
            "Registration failed. Please try again."
        );
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-lg">
        <Link to="/" className="flex items-center justify-center gap-2 mb-8">
          <div className="bg-brand-600 p-2 rounded-xl">
            <BriefcaseBusiness className="text-white" size={23} />
          </div>
          <span className="text-2xl font-extrabold text-dark">
            Job<span className="text-brand-600">Flow</span>
          </span>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white border border-slate-200 rounded-3xl p-8 shadow-xl shadow-slate-200/50"
        >
          <div className="text-center mb-8">
            <h1 className="text-3xl font-extrabold text-dark">
              Create Your Account
            </h1>
            <p className="text-slate-500 mt-2">
              Join JobFlow and discover new opportunities.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Full Name
              </label>
              <div className="flex items-center gap-3 border border-slate-200 rounded-xl px-4 focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-100">
                <User size={19} className="text-slate-400" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  required
                  className="w-full py-3 outline-none text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Email Address
              </label>
              <div className="flex items-center gap-3 border border-slate-200 rounded-xl px-4 focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-100">
                <Mail size={19} className="text-slate-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className="w-full py-3 outline-none text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Password
              </label>
              <div className="flex items-center gap-3 border border-slate-200 rounded-xl px-4 focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-100">
                <Lock size={19} className="text-slate-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create a password"
                  required
                  className="w-full py-3 outline-none text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-slate-400 hover:text-brand-600"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-3">
                I want to join as
              </label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setRole("jobseeker")}
                  className={`p-4 rounded-xl border text-center transition-all ${
                    role === "jobseeker"
                      ? "border-brand-500 bg-brand-50 text-brand-600"
                      : "border-slate-200 text-slate-500 hover:border-brand-200"
                  }`}
                >
                  <UserRound size={23} className="mx-auto mb-2" />
                  <span className="text-sm font-semibold">Job Seeker</span>
                </button>

                <button
                  type="button"
                  onClick={() => setRole("employer")}
                  className={`p-4 rounded-xl border text-center transition-all ${
                    role === "employer"
                      ? "border-brand-500 bg-brand-50 text-brand-600"
                      : "border-slate-200 text-slate-500 hover:border-brand-200"
                  }`}
                >
                  <Building2 size={23} className="mx-auto mb-2" />
                  <span className="text-sm font-semibold">Employer</span>
                </button>
              </div>
            </div>

            {error && (
              <p className="text-sm text-red-600 bg-red-50 p-3 rounded-xl">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-brand-600 hover:bg-brand-700 disabled:opacity-60 text-white font-semibold py-3.5 rounded-xl transition-colors"
            >
              {loading ? "Creating Account..." : "Create Account"}
              {!loading && <ArrowRight className="inline ml-2" size={18} />}
            </button>
          </form>

          <p className="text-center text-sm text-slate-500 mt-7">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-bold text-brand-600 hover:text-brand-700"
            >
              Sign In
            </Link>
          </p>
        </motion.div>

        <p className="text-center text-xs text-slate-400 mt-6">
          © {new Date().getFullYear()} JobFlow. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default Register;
