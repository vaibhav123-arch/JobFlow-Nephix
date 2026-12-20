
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
  Sparkles,
  ShieldCheck,
  AlertCircle,
  CheckCircle2,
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

    if (name.trim().length < 2) {
      setError("Please enter a name with at least 2 characters.");
      return;
    }

    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    try {
      setLoading(true);

      await registerUser({
        name: name.trim(),
        email: email.trim(),
        password,
        role,
      });

      navigate("/login", {
        replace: true,
        state: { registered: true, email: email.trim() },
      });
    } catch (error: unknown) {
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

  const inputClass =
    "w-full bg-transparent py-3 text-sm text-dark outline-none placeholder:text-slate-400";

  const selectedRoleClass =
    "border-brand-500 bg-brand-50 text-brand-600 shadow-sm shadow-brand-100";

  const normalRoleClass =
    "border-slate-200 bg-white text-slate-500 hover:border-brand-300 hover:bg-slate-50";

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-50 px-4 py-12 sm:px-6">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-brand-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-32 h-96 w-96 rounded-full bg-indigo-200/40 blur-3xl" />

      <div className="relative z-10 w-full max-w-lg">
        {/* Logo */}
        <Link
          to="/"
          className="mb-8 flex items-center justify-center gap-3"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-600 text-white shadow-lg shadow-brand-600/20">
            <BriefcaseBusiness size={23} />
          </div>

          <span className="text-2xl font-extrabold tracking-tight text-dark">
            Job<span className="text-brand-600">Flow</span>
          </span>
        </Link>

        {/* Registration Card */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/60 sm:p-9"
        >
          <div className="mb-8 text-center">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
              <Sparkles size={26} />
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-dark">
              Create Your Account
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Join JobFlow and discover new opportunities.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Full Name */}
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Full Name
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 transition-all focus-within:border-brand-500 focus-within:ring-4 focus-within:ring-brand-100">
                <User size={19} className="shrink-0 text-slate-400" />

                <input
                  id="name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  required
                  minLength={2}
                  className={inputClass}
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Email Address
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 transition-all focus-within:border-brand-500 focus-within:ring-4 focus-within:ring-brand-100">
                <Mail size={19} className="shrink-0 text-slate-400" />

                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className={inputClass}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Password
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 transition-all focus-within:border-brand-500 focus-within:ring-4 focus-within:ring-brand-100">
                <Lock size={19} className="shrink-0 text-slate-400" />

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create a password"
                  required
                  minLength={6}
                  className={inputClass}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="shrink-0 text-slate-400 transition hover:text-brand-600"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>

              <p className="mt-2 text-xs text-slate-400">
                Use at least 6 characters.
              </p>
            </div>

            {/* Role selection */}
            <div>
              <label className="mb-3 block text-sm font-semibold text-slate-700">
                I want to join as
              </label>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setRole("jobseeker")}
                  aria-pressed={role === "jobseeker"}
                  className={`rounded-2xl border p-4 text-center transition-all ${
                    role === "jobseeker"
                      ? selectedRoleClass
                      : normalRoleClass
                  }`}
                >
                  <UserRound size={24} className="mx-auto mb-3" />

                  <span className="block text-sm font-bold">
                    Job Seeker
                  </span>

                  <span className="mt-1 block text-xs opacity-70">
                    Find opportunities
                  </span>

                  {role === "jobseeker" && (
                    <CheckCircle2
                      size={17}
                      className="mx-auto mt-3"
                    />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setRole("employer")}
                  aria-pressed={role === "employer"}
                  className={`rounded-2xl border p-4 text-center transition-all ${
                    role === "employer"
                      ? selectedRoleClass
                      : normalRoleClass
                  }`}
                >
                  <Building2 size={24} className="mx-auto mb-3" />

                  <span className="block text-sm font-bold">
                    Employer
                  </span>

                  <span className="mt-1 block text-xs opacity-70">
                    Hire talented people
                  </span>

                  {role === "employer" && (
                    <CheckCircle2
                      size={17}
                      className="mx-auto mt-3"
                    />
                  )}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-start gap-2 rounded-xl border border-red-100 bg-red-50 p-3 text-sm text-red-600"
                role="alert"
              >
                <AlertCircle size={18} className="mt-0.5 shrink-0" />
                <span>{error}</span>
              </motion.div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-600/20 transition hover:-translate-y-0.5 hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
            >
              {loading ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  Creating Account...
                </>
              ) : (
                <>
                  Create Account
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          {/* Login link */}
          <div className="mt-7 border-t border-slate-100 pt-6">
            <p className="text-center text-sm text-slate-500">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-bold text-brand-600 transition hover:text-brand-700"
              >
                Sign In
              </Link>
            </p>
          </div>

          {/* Security note */}
          <div className="mt-5 flex items-center justify-center gap-2 text-xs text-slate-400">
            <ShieldCheck size={15} />
            Your account is protected with secure authentication.
          </div>
        </motion.div>

        <p className="mt-7 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} JobFlow. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default Register;
