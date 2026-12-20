
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import {
  ArrowLeft,
  BriefcaseBusiness,
  Building2,
  MapPin,
  Banknote,
  FileText,
  Globe2,
  Sparkles,
  Save,
  AlertCircle,
  RefreshCw,
} from "lucide-react";

import Navbar from "../../components/layout/Navbar";
import api from "../../services/api";

const EditJob = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    company: "",
    description: "",
    location: "",
    salary: "",
    isRemote: false,
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const fetchJob = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(`/jobs/${id}`);
        const job = response.data.job;

        if (!active) return;

        setFormData({
          title: job.title || "",
          company: job.company || "",
          description: job.description || "",
          location: job.location || "",
          salary: job.salary?.toString() || "",
          isRemote: job.isRemote || false,
        });
      } catch (error: unknown) {
        if (!active) return;

        if (axios.isAxiosError(error)) {
          setError(
            error.response?.data?.message ||
              "Unable to load job details."
          );
        } else {
          setError("Something went wrong while loading the job.");
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    if (id) {
      fetchJob();
    } else {
      setError("Invalid job ID.");
      setLoading(false);
    }

    return () => {
      active = false;
    };
  }, [id]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "checkbox"
          ? (e.target as HTMLInputElement).checked
          : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (
      !formData.title.trim() ||
      !formData.company.trim() ||
      !formData.location.trim() ||
      !formData.description.trim()
    ) {
      setError("Please complete all required fields.");
      return;
    }

    if (
      formData.salary.trim() !== "" &&
      (!Number.isFinite(Number(formData.salary)) ||
        Number(formData.salary) < 0)
    ) {
      setError("Please enter a valid salary.");
      return;
    }

    try {
      setSaving(true);
      setError("");

      await api.put(`/jobs/${id}`, {
        ...formData,
        title: formData.title.trim(),
        company: formData.company.trim(),
        location: formData.location.trim(),
        description: formData.description.trim(),
        salary:
          formData.salary.trim() === ""
            ? undefined
            : Number(formData.salary),
      });

      navigate("/employer/dashboard");
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        setError(
          error.response?.data?.message ||
            "Unable to update job."
        );
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-dark placeholder:text-slate-400 outline-none transition-all focus:border-brand-500 focus:ring-4 focus:ring-brand-100";

  const labelClass =
    "mb-2 block text-sm font-semibold text-slate-700";

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />

        <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
          <div className="animate-pulse overflow-hidden rounded-3xl border border-slate-200 bg-white">
            <div className="h-48 bg-slate-200" />
            <div className="space-y-6 p-8">
              <div className="h-6 w-48 rounded bg-slate-200" />
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="h-12 rounded-xl bg-slate-100" />
                <div className="h-12 rounded-xl bg-slate-100" />
                <div className="h-12 rounded-xl bg-slate-100" />
                <div className="h-12 rounded-xl bg-slate-100" />
              </div>
              <div className="h-32 rounded-xl bg-slate-100" />
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (error && !formData.title) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />

        <main className="mx-auto max-w-2xl px-4 py-20 sm:px-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-500">
              <AlertCircle size={27} />
            </div>

            <h1 className="text-2xl font-extrabold text-dark">
              Unable to Load Job
            </h1>

            <p className="mt-3 text-sm text-slate-500">{error}</p>

            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => navigate("/employer/dashboard")}
                className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                Back to Dashboard
              </button>

              <button
                type="button"
                onClick={() => window.location.reload()}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
              >
                <RefreshCw size={16} />
                Try Again
              </button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:py-12">
        <button
          type="button"
          onClick={() => navigate("/employer/dashboard")}
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-brand-600"
        >
          <ArrowLeft size={17} />
          Back to Dashboard
        </button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
        >
          {/* Header */}
          <div className="relative overflow-hidden bg-slate-950 px-6 py-9 text-white sm:px-10">
            <div className="absolute -right-12 -top-24 h-64 w-64 rounded-full bg-brand-500/20 blur-3xl" />
            <div className="absolute -bottom-24 left-1/3 h-48 w-48 rounded-full bg-indigo-400/20 blur-3xl" />

            <div className="relative z-10">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-indigo-300">
                <BriefcaseBusiness size={24} />
              </div>

              <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-indigo-300">
                <Sparkles size={14} />
                Employer Workspace
              </div>

              <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                Edit Job Posting
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">
                Update your opportunity details and keep candidates informed
                about the position.
              </p>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 sm:p-10">
            <div className="mb-8">
              <h2 className="text-lg font-bold text-dark">
                Job Information
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Make changes to your existing job posting.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label className={labelClass}>
                  Job Title <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <BriefcaseBusiness
                    size={18}
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    required
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="e.g. React Developer"
                    className={`${inputClass} pl-11`}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>
                  Company Name <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Building2
                    size={18}
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    required
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Enter company name"
                    className={`${inputClass} pl-11`}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>
                  Location <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <MapPin
                    size={18}
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    required
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="e.g. Bhopal, India"
                    className={`${inputClass} pl-11`}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>
                  Annual Salary{" "}
                  <span className="font-normal text-slate-400">
                    (Optional)
                  </span>
                </label>
                <div className="relative">
                  <Banknote
                    size={18}
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    type="number"
                    min="0"
                    step="1"
                    name="salary"
                    value={formData.salary}
                    onChange={handleChange}
                    placeholder="e.g. 500000"
                    className={`${inputClass} pl-11`}
                  />
                </div>
                <p className="mt-2 text-xs text-slate-400">
                  Enter the annual salary in INR.
                </p>
              </div>
            </div>

            {/* Remote option */}
            <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <label className="flex cursor-pointer items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-600">
                    <Globe2 size={21} />
                  </div>

                  <div>
                    <p className="text-sm font-bold text-dark">
                      Remote Position
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Allow candidates to work remotely.
                    </p>
                  </div>
                </div>

                <input
                  type="checkbox"
                  name="isRemote"
                  checked={formData.isRemote}
                  onChange={handleChange}
                  className="h-5 w-5 shrink-0 cursor-pointer accent-indigo-600"
                />
              </label>
            </div>

            {/* Description */}
            <div className="mt-8">
              <label className={labelClass}>
                Job Description <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <FileText
                  size={18}
                  className="pointer-events-none absolute left-4 top-4 text-slate-400"
                />
                <textarea
                  required
                  rows={7}
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Describe the role, responsibilities, required skills and qualifications..."
                  className={`${inputClass} resize-y pl-11 leading-6`}
                />
              </div>

              <p className="mt-2 text-xs text-slate-400">
                Keep the responsibilities and candidate requirements clear.
              </p>
            </div>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-600"
                role="alert"
              >
                {error}
              </motion.div>
            )}

            {/* Actions */}
            <div className="mt-9 flex flex-col-reverse gap-3 border-t border-slate-100 pt-7 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={() => navigate("/employer/dashboard")}
                disabled={saving}
                className="rounded-xl border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-7 py-3 text-sm font-bold text-white shadow-lg shadow-brand-600/20 transition hover:-translate-y-0.5 hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
              >
                {saving ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Saving Changes...
                  </>
                ) : (
                  <>
                    <Save size={18} />
                    Save Changes
                  </>
                )}
              </button>
            </div>
          </form>
        </motion.div>
      </main>
    </div>
  );
};

export default EditJob;

