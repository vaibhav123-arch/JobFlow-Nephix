
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  Users,
  BriefcaseBusiness,
  MapPin,
  CheckCircle2,
  XCircle,
  Clock,
  RefreshCw,
  Mail,
  UserRound,
  Filter,
} from "lucide-react";

import Navbar from "../../components/layout/Navbar";
import api from "../../services/api";

interface Application {
  _id: string;
  status: "pending" | "accepted" | "rejected";
  job: {
    _id: string;
    title: string;
    company: string;
    location: string;
  };
  applicant: {
    _id: string;
    name: string;
    email: string;
  };
}

type StatusFilter = "all" | "pending" | "accepted" | "rejected";

const Applications = () => {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState("");
  const [filter, setFilter] = useState<StatusFilter>("all");

  const fetchApplications = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/applications/employer");
      setApplications(response.data.applications);
    } catch {
      setError("Unable to load applications. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const updateStatus = async (
    id: string,
    status: "accepted" | "rejected"
  ) => {
    try {
      setUpdatingId(id);
      setError("");

      await api.patch(`/applications/${id}/status`, { status });

      setApplications((prev) =>
        prev.map((application) =>
          application._id === id
            ? { ...application, status }
            : application
        )
      );
    } catch {
      setError("Unable to update application status. Please try again.");
    } finally {
      setUpdatingId("");
    }
  };

  const pendingCount = applications.filter(
    (application) => application.status === "pending"
  ).length;

  const acceptedCount = applications.filter(
    (application) => application.status === "accepted"
  ).length;

  const rejectedCount = applications.filter(
    (application) => application.status === "rejected"
  ).length;

  const filteredApplications = applications.filter(
    (application) =>
      filter === "all" || application.status === filter
  );

  const stats = [
    {
      label: "Total Applications",
      value: applications.length,
      icon: Users,
      color: "bg-brand-50 text-brand-600",
    },
    {
      label: "Pending Review",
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
    {
      label: "Rejected",
      value: rejectedCount,
      icon: XCircle,
      color: "bg-red-50 text-red-600",
    },
  ];

  const statusDetails = {
    pending: {
      icon: Clock,
      style: "bg-amber-50 text-amber-700 border-amber-100",
    },
    accepted: {
      icon: CheckCircle2,
      style: "bg-green-50 text-green-700 border-green-100",
    },
    rejected: {
      icon: XCircle,
      style: "bg-red-50 text-red-700 border-red-100",
    },
  };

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
              <Users size={14} />
              TALENT MANAGEMENT
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
              Candidate Applications
            </h1>

            <p className="text-slate-300 mt-3 max-w-xl leading-relaxed">
              Review applicants, evaluate candidates, and manage
              applications across your job listings.
            </p>
          </div>
        </motion.section>

        {/* Statistics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-9">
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
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xs sm:text-sm text-slate-500 font-medium">
                      {stat.label}
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-dark mt-2">
                      {stat.value}
                    </h2>
                  </div>

                  <div className={`p-2.5 rounded-xl ${stat.color}`}>
                    <Icon size={21} />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Application List */}
        <section className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-dark">
                  Applications Received
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  Review and manage your candidates.
                </p>
              </div>

              <span className="text-sm font-semibold text-brand-700 bg-brand-50 px-3 py-1.5 rounded-full w-fit">
                {filteredApplications.length}{" "}
                {filteredApplications.length === 1
                  ? "Applicant"
                  : "Applicants"}
              </span>
            </div>

            {/* Filters */}
            <div className="flex items-center flex-wrap gap-2 mt-6">
              <Filter size={16} className="text-slate-400 mr-1" />

              {(
                ["all", "pending", "accepted", "rejected"] as StatusFilter[]
              ).map((item) => (
                <button
                  key={item}
                  onClick={() => setFilter(item)}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold capitalize transition ${
                    filter === item
                      ? "bg-brand-600 text-white shadow-sm"
                      : "bg-slate-50 text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="p-6">
            {/* Error */}
            {error && (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 mb-5 rounded-xl bg-red-50 border border-red-100 text-red-700">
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

            {/* Empty */}
            {!loading && !error && applications.length === 0 && (
              <div className="text-center py-14">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-brand-50 flex items-center justify-center mb-5">
                  <Users size={30} className="text-brand-600" />
                </div>

                <h3 className="text-lg font-bold text-dark">
                  No applications received yet
                </h3>

                <p className="text-sm text-slate-500 mt-2 max-w-sm mx-auto">
                  When candidates apply to your job postings, their
                  applications will appear here.
                </p>
              </div>
            )}

            {/* No filter results */}
            {!loading &&
              !error &&
              applications.length > 0 &&
              filteredApplications.length === 0 && (
                <div className="text-center py-12">
                  <Filter
                    size={30}
                    className="mx-auto text-slate-300 mb-4"
                  />
                  <h3 className="font-bold text-dark">
                    No {filter} applications
                  </h3>
                  <p className="text-sm text-slate-500 mt-2">
                    Try selecting another filter.
                  </p>
                </div>
              )}

            {/* Candidate Cards */}
            {!loading && filteredApplications.length > 0 && (
              <div className="space-y-4">
                {filteredApplications.map((application, index) => {
                  const status = statusDetails[application.status];
                  const StatusIcon = status.icon;
                  const isUpdating = updatingId === application._id;

                  return (
                    <motion.article
                      key={application._id}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="border border-slate-200 rounded-2xl p-5 hover:border-brand-200 hover:shadow-md transition-all"
                    >
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                        <div className="min-w-0">
                          <div className="flex items-center gap-3">
                            <div className="w-11 h-11 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center shrink-0">
                              <UserRound size={22} />
                            </div>

                            <div className="min-w-0">
                              <h3 className="text-lg font-bold text-dark">
                                {application.applicant.name}
                              </h3>

                              <p className="text-sm text-slate-500 flex items-center gap-1.5 mt-1 break-all">
                                <Mail size={14} className="shrink-0" />
                                {application.applicant.email}
                              </p>
                            </div>
                          </div>

                          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm text-slate-500">
                            <span className="flex items-center gap-2">
                              <BriefcaseBusiness size={16} />
                              {application.job?.title || "Job unavailable"}
                            </span>

                            <span className="flex items-center gap-2">
                              <MapPin size={16} />
                              {application.job?.location || "Location unavailable"}
                            </span>
                          </div>
                        </div>

                        <div className="flex flex-col sm:flex-row lg:flex-col lg:items-end gap-3 shrink-0">
                          <span
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold capitalize w-fit ${status.style}`}
                          >
                            <StatusIcon size={14} />
                            {application.status}
                          </span>

                          {application.status === "pending" && (
                            <div className="flex flex-wrap gap-2">
                              <button
                                onClick={() =>
                                  updateStatus(application._id, "accepted")
                                }
                                disabled={isUpdating || !!updatingId}
                                className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-green-50 text-green-700 hover:bg-green-100 text-sm font-semibold transition disabled:opacity-50"
                              >
                                <CheckCircle2 size={16} />
                                {isUpdating ? "Updating..." : "Accept"}
                              </button>

                              <button
                                onClick={() =>
                                  updateStatus(application._id, "rejected")
                                }
                                disabled={isUpdating || !!updatingId}
                                className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 text-sm font-semibold transition disabled:opacity-50"
                              >
                                <XCircle size={16} />
                                Reject
                              </button>
                            </div>
                          )}
                        </div>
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

export default Applications;
