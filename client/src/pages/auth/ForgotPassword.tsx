
import { motion } from "motion/react";
import {
  BriefcaseBusiness,
  Mail,
  ArrowLeft,
  ShieldCheck,
  LockKeyhole,
} from "lucide-react";
import { Link } from "react-router-dom";

const ForgotPassword = () => {
  return (
    <div className="relative min-h-screen bg-background flex items-center justify-center px-6 py-12 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute -top-32 -left-32 w-80 h-80 bg-brand-100/60 rounded-full blur-3xl" />
      <div className="absolute -bottom-32 -right-32 w-80 h-80 bg-indigo-100/60 rounded-full blur-3xl" />

      <div className="relative w-full max-w-md">
        {/* Logo */}
        <Link to="/" className="flex items-center justify-center gap-2 mb-8">
          <div className="bg-brand-600 p-2.5 rounded-xl shadow-lg shadow-brand-600/20">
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
          {/* Icon */}
          <div className="w-14 h-14 flex items-center justify-center rounded-2xl bg-brand-50 text-brand-600 mb-6">
            <LockKeyhole size={27} />
          </div>

          <h1 className="text-3xl font-extrabold text-dark">
            Forgot Password?
          </h1>

          <p className="text-slate-500 mt-3 leading-relaxed">
            Password recovery is not available yet. Please contact the
            administrator for assistance with your account.
          </p>

          {/* Information */}
          <div className="mt-7 p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <div className="flex items-start gap-3">
              <ShieldCheck
                size={20}
                className="text-brand-600 shrink-0 mt-0.5"
              />

              <div>
                <p className="text-sm font-semibold text-slate-800">
                  Your account security matters
                </p>

                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Never share your password or authentication token with
                  anyone.
                </p>
              </div>
            </div>
          </div>

          <Link
            to="/login"
            className="mt-7 w-full flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-700 text-white font-semibold py-3.5 rounded-xl transition-colors"
          >
            <ArrowLeft size={17} />
            Back to Sign In
          </Link>

          <p className="text-center text-xs text-slate-400 mt-6">
            Need help accessing your account?
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default ForgotPassword;

