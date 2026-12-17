
import { motion } from "motion/react";
import { BriefcaseBusiness } from "lucide-react";
import Button from "../ui/Button";

const Navbar = () => {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full bg-white border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        {/* Logo */}
        <a href="/" className="flex items-center gap-2">
          <div className="bg-brand-600 p-2 rounded-xl">
            <BriefcaseBusiness className="text-white" size={23} />
          </div>

          <span className="text-2xl font-extrabold text-dark tracking-tight">
            Job<span className="text-brand-600">Flow</span>
          </span>
        </a>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#home" className="text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors">
            Home
          </a>

          <a href="#jobs" className="text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors">
            Find Jobs
          </a>

          <a href="#companies" className="text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors">
            Companies
          </a>

          <a href="#about" className="text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors">
            About
          </a>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <a href="/login" className="hidden sm:block text-sm font-semibold text-slate-700 hover:text-brand-600">
            Sign In
          </a>

          <Button>
            Get Started
          </Button>
        </div>

      </div>
    </motion.nav>
  );
};

export default Navbar;

