
import { motion } from "motion/react";
import {
  BriefcaseBusiness,
  FileText,
  Bookmark,
  UserRound,
  Search,
  ArrowRight,
  Sparkles,
  TrendingUp,
  Clock,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import Navbar from "../../components/layout/Navbar";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const stats = [
    {
      title: "Applications",
      value: "0",
      description: "Track your submitted applications",
      icon: FileText,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Saved Jobs",
      value: "0",
      description: "Keep opportunities within reach",
      icon: Bookmark,
      color: "bg-purple-50 text-purple-600",
    },
    {
      title: "Profile Status",
      value: "Incomplete",
      description: "Profile management coming soon",
      icon: UserRound,
      color: "bg-orange-50 text-orange-600",
    },
  ];

  const quickActions = [
    {
      title: "Explore Jobs",
      description: "Discover opportunities that match your skills.",
      icon: Search,
      action: () => navigate("/jobs"),
      color: "bg-brand-50 text-brand-600",
      button: "Browse Jobs",
    },
    {
      title: "My Applications",
      description: "Keep track of the jobs you've applied for.",
      icon: FileText,
      action: () => navigate("/jobseeker/applications"),
      color: "bg-violet-50 text-violet-600",
      button: "View Applications",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        {/* Hero */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-brand-950 p-7 sm:p-10 mb-9"
        >
          <div className="absolute -top-24 -right-16 w-72 h-72 bg-brand-500/20 blur-3xl rounded-full" />
          <div className="absolute -bottom-32 right-1/3 w-64 h-64 bg-violet-500/10 blur-3xl rounded-full" />

          <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/10 text-brand-200 text-xs font-semibold mb-5">
                <Sparkles size={14} />
                JOBSEEKER WORKSPACE
              </div>

              <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Welcome back, {user?.name || "Jobseeker"}!
              </h1>

              <p className="text-slate-300 mt-3 max-w-xl leading-relaxed">
                Your next career opportunity could be just around the
                corner. Explore jobs, manage applications, and move
                closer to your goals.
              </p>

              <button
                onClick={() => navigate("/jobs")}
                className="inline-flex items-center gap-2 mt-7 px-5 py-3 rounded-xl bg-brand-500 hover:bg-brand-400 text-white font-semibold transition shadow-lg shadow-brand-950/30"
              >
                Find Opportunities
                <ArrowRight size={18} />
              </button>
            </div>

            <div className="hidden lg:flex items-center justify-center w-48 h-48 rounded-full border border-white/10 bg-white/5">
              <div className="w-32 h-32 rounded-full bg-brand-500/15 flex items-center justify-center">
                <BriefcaseBusiness
                  size={65}
                  className="text-brand-300"
                  strokeWidth={1.3}
                />
              </div>
            </div>
          </div>
        </motion.section>

        {/* Statistics */}
        <section className="mb-10">
          <div className="mb-5">
            <h2 className="text-xl font-bold text-dark">
              Your Overview
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              A quick look at your job search activity.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {stats.map((stat, index) => {
              const Icon = stat.icon;

              return (
                <motion.div
                  key={stat.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-medium text-slate-500">
                        {stat.title}
                      </p>

                      <h3 className="text-2xl font-extrabold text-dark mt-2">
                        {stat.value}
                      </h3>
                    </div>

                    <div className={`p-3 rounded-xl ${stat.color}`}>
                      <Icon size={23} />
                    </div>
                  </div>

                  <p className="text-sm text-slate-400 mt-4">
                    {stat.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Quick Actions */}
        <section className="mb-10">
          <div className="mb-5">
            <h2 className="text-xl font-bold text-dark">
              Quick Actions
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Everything you need to manage your job search.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {quickActions.map((action, index) => {
              const Icon = action.icon;

              return (
                <motion.div
                  key={action.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  className="bg-white border border-slate-200 rounded-2xl p-6 hover:border-brand-200 hover:shadow-md transition-all"
                >
                  <div className={`p-3 rounded-xl w-fit ${action.color}`}>
                    <Icon size={24} />
                  </div>

                  <h3 className="text-lg font-bold text-dark mt-5">
                    {action.title}
                  </h3>

                  <p className="text-sm text-slate-500 mt-2 mb-5">
                    {action.description}
                  </p>

                  <button
                    onClick={action.action}
                    className="inline-flex items-center gap-2 text-brand-700 font-semibold text-sm hover:gap-3 transition-all"
                  >
                    {action.button}
                    <ArrowRight size={17} />
                  </button>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Career Tip */}
        <motion.section
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="rounded-2xl bg-brand-50 border border-brand-100 p-6 sm:p-7"
        >
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="p-3 rounded-xl bg-white text-brand-600 w-fit">
              <TrendingUp size={25} />
            </div>

            <div>
              <h3 className="font-bold text-dark">
                Make your next move count
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                Keep your applications organized and check their status
                regularly to stay on top of your job search.
              </p>
            </div>

            <div className="sm:ml-auto flex items-center gap-2 text-sm text-brand-700 font-medium shrink-0">
              <Clock size={16} />
              Stay consistent
            </div>
          </div>
        </motion.section>
      </main>
    </div>
  );
};

export default Dashboard;
