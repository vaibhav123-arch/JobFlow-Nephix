
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion } from "motion/react";
import axios from "axios";
import {
  ArrowLeft,
  MapPin,
  BriefcaseBusiness,
  Banknote,
  Building2,
  Wifi,
  CheckCircle2,
  AlertCircle,
  Clock3,
  ShieldCheck,
} from "lucide-react";

import Navbar from "../../components/layout/Navbar";
import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";

interface Job {
  _id: string;
  title: string;
  company: string;
  description: string;
  location: string;
  salary?: number;
  isRemote?: boolean;
}

const JobDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [applying, setApplying] = useState(false);
  const [applicationMessage, setApplicationMessage] = useState("");
  const [applicationSuccess, setApplicationSuccess] = useState(false);

  useEffect(() => {
    let active = true;

    const fetchJob = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(`/jobs/${id}`);

        if (active) setJob(response.data.job);
      } catch {
        if (active) setError("Unable to load job details.");
      } finally {
        if (active) setLoading(false);
      }
    };

    if (id) fetchJob();

    return () => {
      active = false;
    };
  }, [id]);

  const handleApply = async () => {
    if (!user) {
      navigate("/login", {
        state: { from: `/jobs/${id}` },
      });
      return;
    }

    if (user.role !== "jobseeker") return;

    try {
      setApplying(true);
      setApplicationMessage("");

      await api.post(`/applications/${id}/apply`);

      setApplicationSuccess(true);
      setApplicationMessage("Your application has been submitted successfully!");
    } catch (error: unknown) {
      setApplicationSuccess(false);

      if (axios.isAxiosError(error)) {
        setApplicationMessage(
          error.response?.data?.message ||
            "Unable to submit application. Please try again."
        );
      } else {
        setApplicationMessage("Something went wrong. Please try again.");
      }
    } finally {
      setApplying(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="mx-auto max-w-5xl animate-pulse px-5 py-16 sm:px-6">
          <div className="h-5 w-28 rounded bg-slate-200" />
          <div className="mt-10 rounded-3xl border border-slate-200 bg-white p-8">
            <div className="h-5 w-24 rounded bg-slate-200" />
            <div className="mt-6 h-10 w-2/3 rounded bg-slate-200" />
            <div className="mt-4 h-5 w-1/3 rounded bg-slate-100" />
            <div className="mt-12 h-24 rounded-xl bg-slate-100" />
            <div className="mt-10 h-40 rounded-xl bg-slate-100" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !job) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="mx-auto max-w-4xl px-5 py-24 text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500">
            <AlertCircle size={30} />
          </div>
          <h2 className="text-2xl font-bold text-dark">
            Job not available
          </h2>
          <p className="mt-3 text-slate-500">
            {error || "This job may have been removed or is no longer available."}
          </p>
          <button
            onClick={() => navigate("/jobs")}
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-brand-700"
          >
            <ArrowLeft size={17} />
            Back to Jobs
          </button>
        </div>
      </div>
    );
  }

  const canApply = !user || user.role === "jobseeker";

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Header Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-brand-700 py-14 sm:py-16">
        <div className="absolute -right-20 -top-40 h-96 w-96 rounded-full bg-brand-500/20 blur-3xl" />

        <div className="relative mx-auto max-w-5xl px-5 sm:px-6">
          <button
            onClick={() => navigate("/jobs")}
            className="mb-9 flex items-center gap-2 text-sm font-medium text-indigo-100 transition-colors hover:text-white"
          >
            <ArrowLeft size={18} />
            Back to Jobs
          </button>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-indigo-100">
                {job.isRemote ? "Remote Opportunity" : "On-site Opportunity"}
              </span>
              <span className="flex items-center gap-1.5 text-sm text-indigo-200">
                <Clock3 size={15} />
                Open Position
              </span>
            </div>

            <h1 className="mt-6 max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
              {job.title}
            </h1>

            <div className="mt-5 flex flex-wrap items-center gap-5 text-sm text-indigo-100">
              <span className="flex items-center gap-2">
                <Building2 size={17} />
                {job.company}
              </span>
              <span className="flex items-center gap-2">
                <MapPin size={17} />
                {job.location}
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <main className="mx-auto grid max-w-5xl gap-8 px-5 py-12 sm:px-6 lg:grid-cols-[1fr_300px]">

        {/* Job Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="min-w-0 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9"
        >
          <h2 className="text-xl font-extrabold text-dark">
            Job Overview
          </h2>

          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl bg-slate-50 p-4">
              <MapPin className="mb-3 text-brand-600" size={21} />
              <p className="text-xs font-medium text-slate-400">Location</p>
              <p className="mt-1 font-bold text-dark">{job.location}</p>
            </div>

            <div className="rounded-2xl bg-slate-50 p-4">
              {job.isRemote ? (
                <Wifi className="mb-3 text-brand-600" size={21} />
              ) : (
                <BriefcaseBusiness className="mb-3 text-brand-600" size={21} />
              )}
              <p className="text-xs font-medium text-slate-400">Work Type</p>
              <p className="mt-1 font-bold text-dark">
                {job.isRemote ? "Remote" : "On-site"}
              </p>
            </div>

            <div className="rounded-2xl bg-slate-50 p-4">
              <Banknote className="mb-3 text-brand-600" size={21} />
              <p className="text-xs font-medium text-slate-400">Salary</p>
              <p className="mt-1 font-bold text-dark">
                {job.salary !== undefined
                  ? `₹${job.salary.toLocaleString("en-IN")}`
                  : "Not specified"}
              </p>
            </div>
          </div>

          <div className="my-9 border-t border-slate-100" />

          <section>
            <h2 className="text-xl font-extrabold text-dark">
              About this position
            </h2>
            <p className="mt-5 whitespace-pre-line text-sm leading-8 text-slate-600 sm:text-base">
              {job.description}
            </p>
          </section>

          <div className="mt-10 rounded-2xl border border-brand-100 bg-brand-50/60 p-5">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 shrink-0 text-brand-600" size={22} />
              <div>
                <h3 className="font-bold text-dark">Apply with confidence</h3>
                <p className="mt-1 text-sm leading-6 text-slate-500">
                  Review the job details carefully before submitting your application.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Application Sidebar */}
        <motion.aside
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="h-fit rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:sticky lg:top-28"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
            <Building2 size={24} />
          </div>

          <h2 className="mt-5 text-xl font-extrabold text-dark">
            Interested in this role?
          </h2>

          <p className="mt-3 text-sm leading-6 text-slate-500">
            Take the next step in your career and submit your application.
          </p>

          {canApply ? (
            <button
              onClick={handleApply}
              disabled={applying || applicationSuccess}
              className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 px-5 py-3.5 font-bold text-white shadow-lg shadow-brand-600/20 transition-all hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
            >
              {applicationSuccess ? (
                <>
                  <CheckCircle2 size={18} />
                  Applied Successfully
                </>
              ) : applying ? (
                "Submitting..."
              ) : (
                <>
                  Apply for This Job
                  <ArrowLeft className="rotate-180" size={17} />
                </>
              )}
            </button>
          ) : (
            <p className="mt-7 rounded-xl bg-amber-50 p-4 text-sm font-medium leading-6 text-amber-700">
              Employer accounts cannot apply for jobs. Log in as a jobseeker to apply.
            </p>
          )}

          {applicationMessage && (
            <div
              className={`mt-4 flex items-start gap-2 rounded-xl p-4 text-sm leading-6 ${
                applicationSuccess
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-red-50 text-red-600"
              }`}
            >
              {applicationSuccess ? (
                <CheckCircle2 className="mt-0.5 shrink-0" size={17} />
              ) : (
                <AlertCircle className="mt-0.5 shrink-0" size={17} />
              )}
              {applicationMessage}
            </div>
          )}

          <div className="mt-6 border-t border-slate-100 pt-5">
            <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
              Company
            </p>
            <div className="mt-3 flex items-center gap-3">
              <div className="rounded-xl bg-slate-100 p-2.5 text-slate-600">
                <Building2 size={20} />
              </div>
              <p className="font-bold text-dark">{job.company}</p>
            </div>
          </div>

          {user?.role === "jobseeker" && (
            <button
              onClick={() => navigate("/jobseeker/applications")}
              className="mt-5 flex w-full items-center justify-center gap-2 text-sm font-semibold text-brand-600 transition-colors hover:text-brand-700"
            >
              View My Applications
            </button>
          )}
        </motion.aside>
      </main>
    </div>
  );
};

export default JobDetails;


