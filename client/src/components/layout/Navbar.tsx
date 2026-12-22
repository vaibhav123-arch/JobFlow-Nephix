
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  BriefcaseBusiness,
  Menu,
  X,
  LayoutDashboard,
  LogOut,
  Search,
  UserPlus,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import Button from "../ui/Button";
import { useAuth } from "../../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const dashboardPath =
    user?.role === "employer"
      ? "/employer/dashboard"
      : "/jobseeker/dashboard";

  const handleLogout = () => {
    logout();
    setMobileMenuOpen(false);
    navigate("/");
  };

  const closeMenu = () => setMobileMenuOpen(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Find Jobs", href: "/jobs" },
  ];

  return (
    <motion.nav
      initial={{ opacity: 0, y: -15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="sticky top-0 z-50 w-full border-b border-slate-200/70 bg-white/85 shadow-sm shadow-slate-900/[0.02] backdrop-blur-xl"
    >
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8">

        {/* Logo */}
        <a href="/" className="group flex items-center gap-2.5">
          <div className="rounded-xl bg-brand-600 p-2.5 shadow-lg shadow-brand-600/20 transition-all duration-300 group-hover:rotate-[-6deg] group-hover:scale-105">
            <BriefcaseBusiness className="text-white" size={22} />
          </div>

          <span className="text-2xl font-extrabold tracking-tight text-dark">
            Job<span className="text-brand-600">Adda</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-9 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="group relative text-sm font-semibold text-slate-600 transition-colors duration-200 hover:text-brand-600"
            >
              {link.name}
              <span className="absolute -bottom-2 left-0 h-0.5 w-0 rounded-full bg-brand-600 transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-5 md:flex">
          {user ? (
            <>
              <button
                onClick={() => navigate(dashboardPath)}
                className="flex items-center gap-2 text-sm font-semibold text-slate-700 transition-colors hover:text-brand-600"
              >
                <LayoutDashboard size={17} />
                Dashboard
              </button>

              <Button variant="outline" onClick={handleLogout}>
                <span className="flex items-center gap-2">
                  <LogOut size={16} />
                  Logout
                </span>
              </Button>
            </>
          ) : (
            <>
              <button
                onClick={() => navigate("/login")}
                className="text-sm font-semibold text-slate-700 transition-colors hover:text-brand-600"
              >
                Sign In
              </button>

              <Button onClick={() => navigate("/register")}>
                Get Started
              </Button>
            </>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="rounded-xl border border-slate-200 p-2.5 text-slate-700 transition-colors hover:bg-slate-50 md:hidden"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-slate-100 bg-white md:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={closeMenu}
                  className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-slate-600 transition-colors hover:bg-brand-50 hover:text-brand-600"
                >
                  {link.name === "Home" ? (
                    <BriefcaseBusiness size={18} />
                  ) : (
                    <Search size={18} />
                  )}
                  {link.name}
                </a>
              ))}

              <div className="my-2 border-t border-slate-100" />

              {user ? (
                <>
                  <button
                    onClick={() => {
                      closeMenu();
                      navigate(dashboardPath);
                    }}
                    className="flex items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold text-slate-700 transition-colors hover:bg-brand-50 hover:text-brand-600"
                  >
                    <LayoutDashboard size={18} />
                    Dashboard
                  </button>

                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold text-red-600 transition-colors hover:bg-red-50"
                  >
                    <LogOut size={18} />
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => {
                      closeMenu();
                      navigate("/login");
                    }}
                    className="rounded-xl px-4 py-3 text-left text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Sign In
                  </button>

                  <button
                    onClick={() => {
                      closeMenu();
                      navigate("/register");
                    }}
                    className="flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-3 text-sm font-semibold text-white shadow-md shadow-brand-600/20 transition-colors hover:bg-brand-700"
                  >
                    <UserPlus size={17} />
                    Get Started
                  </button>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
