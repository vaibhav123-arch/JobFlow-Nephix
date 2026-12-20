
import { motion } from "motion/react";
import {
  BriefcaseBusiness,
  Globe,
  Users,
  MessageCircle,
  ArrowUpRight,
} from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const platformLinks = [
    { label: "Home", path: "/" },
    { label: "Find Jobs", path: "/jobs" },
  ];

  const userLinks = [
    { label: "Create Account", path: "/register" },
    { label: "Sign In", path: "/login" },
    { label: "Browse Jobs", path: "/jobs" },
  ];

  const employerLinks = [
    { label: "Post a Job", path: "/register?role=employer" },
    { label: "Find Talent", path: "/register?role=employer" },
    { label: "Employer Login", path: "/login" },
  ];

  const socialLinks = [
  {
    label: "GitHub",
    icon: Globe,
    url: "https://github.com",
  },
  {
    label: "LinkedIn",
    icon: Users,
    url: "https://linkedin.com",
  },
  {
    label: "Twitter",
    icon: MessageCircle,
    url: "https://twitter.com",
  },
];

  return (
    <footer className="relative overflow-hidden bg-slate-950 text-white pt-16 pb-8">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-brand-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 pb-14">

          {/* Brand */}
          <div>
            <Link to="/" className="inline-flex items-center gap-2 group">
              <div className="bg-brand-600 p-2.5 rounded-xl shadow-lg shadow-brand-600/20 group-hover:scale-105 transition-transform">
                <BriefcaseBusiness size={22} />
              </div>

              <span className="text-2xl font-extrabold tracking-tight">
                Job<span className="text-brand-500">Flow</span>
              </span>
            </Link>

            <p className="text-slate-400 text-sm leading-relaxed mt-5 max-w-xs">
              Connecting talented people with meaningful career opportunities.
              Your next chapter starts with JobFlow.
            </p>

            <div className="flex items-center gap-3 mt-7">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <motion.a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    whileHover={{ y: -4 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-10 h-10 flex items-center justify-center rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:bg-brand-600 hover:border-brand-600 transition-colors"
                  >
                    <Icon size={18} />
                  </motion.a>
                );
              })}
            </div>
          </div>

          {/* Platform */}
          <div>
            <h3 className="font-bold text-base">Platform</h3>

            <ul className="space-y-4 mt-6 text-sm text-slate-400">
              {platformLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.path}
                    className="inline-flex items-center gap-1 hover:text-brand-400 transition-colors"
                  >
                    {link.label}
                    <ArrowUpRight size={13} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Users */}
          <div>
            <h3 className="font-bold text-base">For Job Seekers</h3>

            <ul className="space-y-4 mt-6 text-sm text-slate-400">
              {userLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.path}
                    className="inline-flex items-center gap-1 hover:text-brand-400 transition-colors"
                  >
                    {link.label}
                    <ArrowUpRight size={13} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Employers */}
          <div>
            <h3 className="font-bold text-base">For Employers</h3>

            <ul className="space-y-4 mt-6 text-sm text-slate-400">
              {employerLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.path}
                    className="inline-flex items-center gap-1 hover:text-brand-400 transition-colors"
                  >
                    {link.label}
                    <ArrowUpRight size={13} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-slate-800 pt-7 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500 text-center sm:text-left">
            © {currentYear} JobFlow. All rights reserved.
          </p>

          <p className="text-sm text-slate-500">
            Built to connect people with opportunities.
          </p>

          <Link
            to="/"
            className="text-sm text-slate-400 hover:text-brand-400 transition-colors"
          >
            Back to top ↑
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
