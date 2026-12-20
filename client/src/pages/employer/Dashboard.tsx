
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  BriefcaseBusiness,
  MapPin,
  Plus,
  Building2,
  Pencil,
  Trash2,
  Eye,
  Users,
  ArrowRight,
  RefreshCw,
  Wifi,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import Navbar from "../../components/layout/Navbar";
import { useAuth } from "../../context/AuthContext";
import api from "../../services/api";

interface Job {
  _id: string;
  title: string;
  company: string;
  location: string;
  salary?: number;
  isRemote?: boolean;
}

const Dashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState("");

  const fetchJobs = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/jobs/employer/my-jobs");
      setJobs(response.data.jobs);
    } catch {
      setError("Unable to load your job listings. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleDelete = async (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this job? This action cannot be undone."
    );

    if (!confirmed) return;

    try {
      setDeletingId(id);
      setError("");

      await api.delete(`/jobs/${id}`);

      setJobs((prev) => prev.filter((job) => job._id !== id));
    } catch {
      setError("Unable to delete this job. Please try again.");
    } finally {
      setDeletingId("");
    }
  };

  const stats = [
    {
      label: "Total Jobs Posted",
      value: jobs.length,
      description: "Your active job listings",
      icon: BriefcaseBusiness,
      color: "bg-brand-50 text-brand-600",
    },
    {
      label: "Account Type",
      value: "Employer",
      description: "Your current account role",
      icon: Building2,
      color: "bg-violet-50 text-violet-600",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-brand-950 p-7 sm:p-10 mb-9"
        >
          <div className="absolute -top-24 -right-16 w-72 h-72 bg-brand-500/20 blur-3xl rounded-full" />
          <div className="absolute -bottom-32 right-1/3 w-64 h-64 bg-violet-500/10 blur-3xl rounded-full" />

          <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-7">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/10 text-brand-200 text-xs font-semibold mb-5">
                <span className="w-2 h-2 rounded-full bg-green-400" />
                EMPLOYER WORKSPACE
              </div>

              <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Welcome back, {user?.name || "Employer"}!
              </h1>

              <p className="text-slate-300 mt-3 max-w-xl leading-relaxed">
                Manage your job postings, connect with talented candidates,
                and find the right people for your team.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => navigate("/employer/applications")}
                className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/10 border border-white/20 text-white hover:bg-white/20 transition font-semibold"
              >
                <Users size={18} />
                Applications
              </button>

              <button
                onClick={() => navigate("/employer/jobs/create")}
                className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-brand-500 hover:bg-brand-400 text-white transition font-semibold shadow-lg shadow-brand-950/30"
              >
                <Plus size={19} />
                Post a Job
              </button>
            </div>
          </div>
        </motion.div>

        {/* Statistics */}
        <div className="grid sm:grid-cols-2 gap-5 mb-9">
          {stats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-500">
                      {stat.label}
                    </p>

                    <h2 className="text-3xl font-extrabold text-dark mt-2">
                      {stat.value}
                    </h2>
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

        {/* Job Listings */}
        <section className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 border-b border-slate-100">
            <div>
              <h2 className="text-xl font-bold text-dark">
                Your Job Listings
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Manage and track the opportunities you've posted.
              </p>
            </div>

            <span className="w-fit px-3 py-1.5 rounded-full bg-brand-50 text-brand-700 text-sm font-semibold">
              {jobs.length} {jobs.length === 1 ? "Job" : "Jobs"}
            </span>
          </div>

          <div className="p-6">
            {error && (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 mb-5 rounded-xl bg-red-50 border border-red-100 text-red-700">
                <p className="text-sm">{error}</p>

                <button
                  onClick={fetchJobs}
                  disabled={loading}
                  className="flex items-center gap-2 text-sm font-semibold hover:underline disabled:opacity-50"
                >
                  <RefreshCw size={15} />
                  Retry
                </button>
              </div>
            )}

            {/* Loading */}
            {loading && (
              <div className="space-y-4">
                {[1, 2, 3].map((item) => (
                  <div
                    key={item}
                    className="animate-pulse border border-slate-100 rounded-xl p-5"
                  >
                    <div className="h-5 bg-slate-100 rounded w-1/3 mb-3" />
                    <div className="h-4 bg-slate-100 rounded w-1/4 mb-5" />
                    <div className="h-4 bg-slate-100 rounded w-1/2" />
                  </div>
                ))}
              </div>
            )}

            {/* Empty State */}
            {!loading && !error && jobs.length === 0 && (
              <div className="text-center py-14">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-brand-50 flex items-center justify-center mb-5">
                  <BriefcaseBusiness
                    size={30}
                    className="text-brand-600"
                  />
                </div>

                <h3 className="text-lg font-bold text-dark">
                  No jobs posted yet
                </h3>

                <p className="text-slate-500 text-sm mt-2 max-w-sm mx-auto">
                  Your next great hire starts with a job posting. Create
                  your first listing today.
                </p>

                <button
                  onClick={() => navigate("/employer/jobs/create")}
                  className="inline-flex items-center gap-2 mt-6 px-5 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-semibold transition"
                >
                  <Plus size={18} />
                  Create Your First Job
                </button>
              </div>
            )}

            {/* Jobs */}
            {!loading && jobs.length > 0 && (
              <div className="space-y-4">
                {jobs.map((job, index) => (
                  <motion.div
                    key={job._id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.06 }}
                    className="group border border-slate-200 rounded-2xl p-5 hover:border-brand-200 hover:shadow-md transition-all"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <h3 className="font-bold text-dark text-lg">
                            {job.title}
                          </h3>

                          {job.isRemote && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-green-50 text-green-700 text-xs font-semibold">
                              <Wifi size={13} />
                              Remote
                            </span>
                          )}
                        </div>

                        <p className="text-slate-500 text-sm flex items-center gap-2">
                          <Building2 size={15} />
                          {job.company}
                        </p>

                        <div className="flex flex-wrap gap-x-5 gap-y-2 mt-4 text-sm text-slate-500">
                          <span className="flex items-center gap-1.5">
                            <MapPin size={15} />
                            {job.location}
                          </span>

                          {job.salary !== undefined && (
                            <span className="font-semibold text-slate-700">
                              ₹{job.salary.toLocaleString("en-IN")}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 shrink-0">
                        <button
                          onClick={() => navigate(`/jobs/${job._id}`)}
                          className="flex items-center gap-2 px-3.5 py-2.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-semibold transition"
                        >
                          <Eye size={16} />
                          View
                        </button>

                        <button
                          onClick={() =>
                            navigate(`/employer/jobs/edit/${job._id}`)
                          }
                          className="flex items-center gap-2 px-3.5 py-2.5 rounded-lg bg-brand-50 text-brand-700 hover:bg-brand-100 text-sm font-semibold transition"
                        >
                          <Pencil size={16} />
                          Edit
                        </button>

                        <button
                          onClick={() => handleDelete(job._id)}
                          disabled={deletingId === job._id}
                          className="flex items-center gap-2 px-3.5 py-2.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 text-sm font-semibold transition disabled:opacity-50"
                        >
                          <Trash2 size={16} />
                          {deletingId === job._id ? "Deleting..." : "Delete"}
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl bg-brand-50 border border-brand-100 p-6"
        >
          <div>
            <h3 className="font-bold text-dark">
              Looking for your next great hire?
            </h3>
            <p className="text-sm text-slate-600 mt-1">
              Review applications and discover potential candidates.
            </p>
          </div>

          <button
            onClick={() => navigate("/employer/applications")}
            className="flex items-center gap-2 text-brand-700 font-semibold hover:gap-3 transition-all"
          >
            View Applications
            <ArrowRight size={18} />
          </button>
        </motion.div>
      </main>
    </div>
  );
};

export default Dashboard;
