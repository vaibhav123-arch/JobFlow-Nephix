import {
  BriefcaseBusiness,
  Globe,
  Users,
  MessageCircle,
} from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 pb-12">

          {/* Brand */}
          <div>
            <a href="/" className="flex items-center gap-2">
              <div className="bg-brand-600 p-2 rounded-xl">
                <BriefcaseBusiness size={22} />
              </div>

              <span className="text-2xl font-extrabold tracking-tight">
                Job<span className="text-brand-500">Flow</span>
              </span>
            </a>

            <p className="text-slate-400 text-sm leading-relaxed mt-5 max-w-xs">
              Connecting talented people with meaningful career opportunities.
              Your next chapter starts with JobFlow.
            </p>

            <div className="flex items-center gap-4 mt-6">
              <a href="https://github.com" target="_blank" rel="noreferrer"
                aria-label="GitHub"
                className="text-slate-400 hover:text-white transition-colors">
                <Globe size={20} />


              </a>

              <a href="https://linkedin.com" target="_blank" rel="noreferrer"
                aria-label="LinkedIn"
                className="text-slate-400 hover:text-white transition-colors">
                <Users size={20} />
              </a>

              <a href="https://twitter.com" target="_blank" rel="noreferrer"
                aria-label="Twitter"
                className="text-slate-400 hover:text-white transition-colors">
                <MessageCircle size={20} />
              </a>
            </div>
          </div>

          {/* Platform */}
          <div>
            <h3 className="font-bold text-lg">Platform</h3>
            <ul className="space-y-3 mt-5 text-sm text-slate-400">
              <li><a href="#home" className="hover:text-white">Home</a></li>
              <li><a href="#jobs" className="hover:text-white">Find Jobs</a></li>
              <li><a href="#about" className="hover:text-white">About Us</a></li>
            </ul>
          </div>

          {/* For Users */}
          <div>
            <h3 className="font-bold text-lg">For Users</h3>
            <ul className="space-y-3 mt-5 text-sm text-slate-400">
              <li><a href="/register" className="hover:text-white">Create Account</a></li>
              <li><a href="/login" className="hover:text-white">Sign In</a></li>
              <li><a href="/jobs" className="hover:text-white">Browse Jobs</a></li>
            </ul>
          </div>

          {/* For Employers */}
          <div>
            <h3 className="font-bold text-lg">For Employers</h3>
            <ul className="space-y-3 mt-5 text-sm text-slate-400">
              <li><a href="/register?role=employer" className="hover:text-white">Post a Job</a></li>
              <li><a href="/register?role=employer" className="hover:text-white">Find Talent</a></li>
              <li><a href="/login" className="hover:text-white">Employer Login</a></li>
            </ul>
          </div>

        </div>

        <div className="border-t border-slate-800 pt-7 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} JobFlow. All rights reserved.
          </p>

          <p className="text-sm text-slate-500">
            Built to connect people with opportunities.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
