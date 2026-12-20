
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  BriefcaseBusiness,
  MapPin,
  CalendarDays,
  Clock,
  CheckCircle2,
  XCircle,
  ArrowRight,
  RefreshCw,
  FileText,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import Navbar from "../../components/layout/Navbar";
import api from "../../services/api";

interface Application {
  _id: string;
  status: "pending" | "accepted" | "rejected";
  createdAt: string;
  job: {
    _id: string;
    title: string;
    company: string;
    location: string;
  };
}

const MyApplications = () => {
  const navigate = useNavigate();

  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchApplications = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/applications/my");
      setApplications(response.data.applications);
    } catch {
      setError("Unable to load your applications. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const getStatusDetails = (status: Application["status"]) => {
    if (status === "accepted") {
      return {
        icon: CheckCircle2,
        style: "bg-green-50 text-green-700 border-green-100",
        description: "Your application has been accepted.",
      };
    }

    if (status === "rejected") {
      return {
        icon: XCircle,
        style: "bg-red-50 text-red-700 border-red-100",
        description: "Your application was not selected.",
      };
    }

    return {
      icon: Clock,
      style: "bg-amber-50 text-amber-700 border-amber-100",
      description: "Your application is awaiting review.",
    };
  };

  const pendingCount = applications.filter(
    (application) => application.status === "pending"
  ).length;

  const acceptedCount = applications.filter(
    (application) => application.status === "accepted"
  ).length;

  const stats = [
    {
      label: "Total Applications",
      value: applications.length,
      icon: FileText,
      color: "bg-brand-50 text-brand-600",
    },
    {
      label: "Under Review",
      value: pendingCount,
      icon: Clock,
      color: "bg-amber-50 text-amber-600",
    },
    {
      label: "Accepted",
      value: acceptedCount,
      icon: CheckCircle2,
      color: "bg-green-50 text-green-600",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        {/* Header */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-brand-950 p-7 sm:p-10 mb-9"
        >
          <div className="absolute -top-24 -right-16 w-72 h-72 bg-brand-500/20 blur-3xl rounded-full" />

          <div className="relative">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/10 text-brand-200 text-xs font-semibold mb-5">
              <BriefcaseBusiness size={14} />
              CAREER TRACKER
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              My Applications
            </h1>

            <p className="text-slate-300 mt-3 max-w-xl leading-relaxed">
              Keep track of your opportunities and stay updated on your
              application progress.
            </p>
          </div>
        </motion.section>

        {/* Statistics */}
        <div className="grid sm:grid-cols-3 gap-4 mb-9">
          {stats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-500 font-medium">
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
              </motion.div>
            );
          })}
        </div>

        {/* Applications */}
        <section className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-6 border-b border-slate-100">
            <div>
              <h2 className="text-xl font-bold text-dark">
                Application History
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Review the status of your submitted applications.
              </p>
            </div>

            <span className="w-fit px-3 py-1.5 rounded-full bg-brand-50 text-brand-700 text-sm font-semibold">
              {applications.length}{" "}
              {applications.length === 1 ? "Application" : "Applications"}
            </span>
          </div>

          <div className="p-6">
            {/* Error */}
            {error && (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-red-50 border border-red-100 text-red-700">
                <p className="text-sm">{error}</p>

                <button
                  onClick={fetchApplications}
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
            {!loading && !error && applications.length === 0 && (
              <div className="text-center py-14">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-brand-50 flex items-center justify-center mb-5">
                  <BriefcaseBusiness
                    size={30}
                    className="text-brand-600"
                  />
                </div>

                <h3 className="text-lg font-bold text-dark">
                  No applications yet
                </h3>

                <p className="text-sm text-slate-500 mt-2 max-w-sm mx-auto">
                  Your next opportunity is waiting. Explore available
                  positions and submit your first application.
                </p>

                <button
                  onClick={() => navigate("/jobs")}
                  className="inline-flex items-center gap-2 mt-6 px-5 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-semibold transition"
                >
                  Explore Jobs
                  <ArrowRight size={18} />
                </button>
              </div>
            )}

            {/* Application Cards */}
            {!loading && applications.length > 0 && (
              <div className="grid md:grid-cols-2 gap-5">
                {applications.map((application, index) => {
                  const status = getStatusDetails(application.status);
                  const StatusIcon = status.icon;

                  return (
                    <motion.article
                      key={application._id}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.06 }}
                      className="border border-slate-200 rounded-2xl p-5 hover:border-brand-200 hover:shadow-md transition-all"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <h3 className="text-lg font-bold text-dark">
                            {application.job.title}
                          </h3>

                          <p className="text-brand-600 font-semibold text-sm mt-1">
                            {application.job.company}
                          </p>
                        </div>

                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold capitalize shrink-0 ${status.style}`}
                        >
                          <StatusIcon size={14} />
                          {application.status}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-x-5 gap-y-3 mt-5 text-sm text-slate-500">
                        <span className="flex items-center gap-1.5">
                          <MapPin size={15} />
                          {application.job.location}
                        </span>

                        <span className="flex items-center gap-1.5">
                          <CalendarDays size={15} />
                          {new Date(application.createdAt).toLocaleDateString(
                            "en-IN",
                            {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            }
                          )}
                        </span>
                      </div>

                      <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                        <p className="text-xs text-slate-500">
                          {status.description}
                        </p>

                        <button
                          onClick={() =>
                            navigate(`/jobs/${application.job._id}`)
                          }
                          className="text-sm text-brand-700 font-semibold hover:underline shrink-0"
                        >
                          View Job
                        </button>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
};

export default MyApplications;
