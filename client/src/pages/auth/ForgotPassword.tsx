
import { motion } from "motion/react";
import { BriefcaseBusiness, Mail, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const ForgotPassword = () => {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md">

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
          <h1 className="text-3xl font-extrabold text-dark">
            Forgot Password?
          </h1>

          <p className="text-slate-500 mt-3 mb-8">
            Enter your email address and we'll help you reset your password.
          </p>

          <form className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Email Address
              </label>

              <div className="flex items-center gap-3 border border-slate-200 rounded-xl px-4 focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-100">
                <Mail size={19} className="text-slate-400" />

                <input
                  type="email"
                  placeholder="you@example.com"
                  className="w-full py-3 outline-none text-sm"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-brand-600 hover:bg-brand-700 text-white font-semibold py-3.5 rounded-xl transition-colors"
            >
              Send Reset Link
            </button>
          </form>

          <Link
            to="/login"
            className="flex items-center justify-center gap-2 mt-7 text-sm font-semibold text-brand-600 hover:text-brand-700"
          >
            <ArrowLeft size={17} />
            Back to Sign In
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default ForgotPassword;
