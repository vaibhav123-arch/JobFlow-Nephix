

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  MapPin,
  BriefcaseBusiness,
  Search,
  SlidersHorizontal,
  ArrowRight,
  RefreshCcw,
  Building2,
  Wifi,
} from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";

import Navbar from "../../components/layout/Navbar";
import api from "../../services/api";

interface Job {
  _id: string;
  title: string;
  company: string;
  description: string;
  location: string;
  salary?: number;
  isRemote?: boolean;
}

const Jobs = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [search, setSearch] = useState(() => searchParams.get("search") || "");
  const [location, setLocation] = useState(() => searchParams.get("location") || "");
  const [minSalary, setMinSalary] = useState("");
  const [maxSalary, setMaxSalary] = useState("");

  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Sync homepage search parameters with filters
  useEffect(() => {
    setSearch(searchParams.get("search") || "");
    setLocation(searchParams.get("location") || "");
  }, [searchParams]);

  // Fetch jobs whenever filters change
  useEffect(() => {
    let active = true;

    const fetchJobs = async () => {
      setLoading(true);
      setError("");

      try {
        const params = new URLSearchParams();

        if (search.trim()) params.append("search", search.trim());
        if (location.trim()) params.append("location", location.trim());
        if (minSalary) params.append("minSalary", minSalary);
        if (maxSalary) params.append("maxSalary", maxSalary);

        const response = await api.get(`/jobs?${params.toString()}`);

        if (active) {
          setJobs(response.data.jobs);
        }
      } catch {
        if (active) {
          setError("Unable to load jobs. Please try again.");
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchJobs();

    return () => {
      active = false;
    };
  }, [search, location, minSalary, maxSalary]);

  const clearFilters = () => {
    setSearch("");
    setLocation("");
    setMinSalary("");
    setMaxSalary("");
    navigate("/jobs", { replace: true });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Page Header */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-brand-700 py-16 sm:py-20">
        <div className="absolute -right-20 -top-32 h-96 w-96 rounded-full bg-brand-500/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-indigo-400/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-indigo-100">
              <BriefcaseBusiness size={16} />
              Explore opportunities
            </div>

            <h1 className="max-w-2xl text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
              Find a job that moves your career
              <span className="text-indigo-300"> forward.</span>
            </h1>

            <p className="mt-5 max-w-xl leading-7 text-indigo-100/80">
              Discover opportunities, explore companies, and find a role
              that matches your ambitions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-5 py-12 sm:px-6 lg:px-8">

        {/* Filters */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="-mt-20 relative z-10 mb-12 rounded-2xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-900/5 sm:p-7"
        >
          <div className="mb-6 flex items-center gap-2">
            <SlidersHorizontal size={19} className="text-brand-600" />
            <h2 className="font-bold text-dark">Find your opportunity</h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

            {/* Search */}
            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 transition-all focus-within:border-brand-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-brand-500/10">
              <Search size={19} className="shrink-0 text-brand-600" />
              <input
                type="text"
                placeholder="Job title or keyword"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-transparent py-3.5 text-sm outline-none placeholder:text-slate-400"
              />
            </div>

            {/* Location */}
            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 transition-all focus-within:border-brand-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-brand-500/10">
              <MapPin size={19} className="shrink-0 text-brand-600" />
              <input
                type="text"
                placeholder="Location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full bg-transparent py-3.5 text-sm outline-none placeholder:text-slate-400"
              />
            </div>

            {/* Minimum Salary */}
            <input
              type="number"
              min="0"
              placeholder="Minimum salary (₹)"
              value={minSalary}
              onChange={(e) => setMinSalary(e.target.value)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition-all focus:border-brand-500 focus:bg-white focus:ring-4 focus:ring-brand-500/10"
            />

            {/* Maximum Salary */}
            <input
              type="number"
              min="0"
              placeholder="Maximum salary (₹)"
              value={maxSalary}
              onChange={(e) => setMaxSalary(e.target.value)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition-all focus:border-brand-500 focus:bg-white focus:ring-4 focus:ring-brand-500/10"
            />
          </div>

          <div className="mt-5 flex justify-end">
            <button
              onClick={clearFilters}
              className="flex items-center gap-2 text-sm font-semibold text-slate-500 transition-colors hover:text-brand-600"
            >
              <RefreshCcw size={15} />
              Clear filters
            </button>
          </div>
        </motion.section>

        {/* Results Header */}
        <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-dark">
              Available Jobs
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {loading
                ? "Searching opportunities..."
                : `${jobs.length} ${jobs.length === 1 ? "opportunity" : "opportunities"} found`}
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm text-slate-400">
            <BriefcaseBusiness size={17} />
            Your next opportunity awaits
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="grid gap-6 md:grid-cols-2">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="animate-pulse rounded-2xl border border-slate-200 bg-white p-6"
              >
                <div className="mb-5 h-5 w-2/3 rounded bg-slate-200" />
                <div className="mb-4 h-4 w-1/3 rounded bg-slate-100" />
                <div className="mb-2 h-3 w-full rounded bg-slate-100" />
                <div className="h-3 w-4/5 rounded bg-slate-100" />
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="rounded-2xl border border-red-100 bg-red-50 p-10 text-center">
            <p className="font-semibold text-red-600">{error}</p>
            <button
              onClick={() => {
                setSearch((prev) => `${prev}`);
              }}
              className="mt-4 text-sm font-bold text-red-700 underline"
            >
              Please adjust a filter to retry.
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && jobs.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-3xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm"
          >
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
              <BriefcaseBusiness size={30} />
            </div>

            <h3 className="text-xl font-bold text-dark">
              No matching jobs found
            </h3>

            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-500">
              Try changing your search terms or clearing your filters.
              New opportunities may also appear soon.
            </p>

            <button
              onClick={clearFilters}
              className="mt-6 rounded-xl bg-brand-600 px-6 py-3 text-sm font-bold text-white transition-all hover:bg-brand-700 hover:shadow-lg hover:shadow-brand-600/20"
            >
              Clear all filters
            </button>
          </motion.div>
        )}

        {/* Job Cards */}
        {!loading && !error && jobs.length > 0 && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {jobs.map((job, index) => (
              <motion.article
                key={job._id}
                onClick={() => navigate(`/jobs/${job._id}`)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") navigate(`/jobs/${job._id}`);
                }}
                role="button"
                tabIndex={0}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.07 }}
                className="group cursor-pointer rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-brand-600/5 focus:outline-none focus:ring-2 focus:ring-brand-500"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-bold text-dark transition-colors group-hover:text-brand-600">
                      {job.title}
                    </h3>
                    <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-brand-600">
                      <Building2 size={16} />
                      {job.company}
                    </p>
                  </div>

                  <div className="rounded-xl bg-brand-50 p-3 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                    <BriefcaseBusiness size={22} />
                  </div>
                </div>

                <p className="mt-5 line-clamp-3 text-sm leading-6 text-slate-500">
                  {job.description}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <span className="flex items-center gap-1.5 rounded-lg bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600">
                    <MapPin size={14} />
                    {job.location}
                  </span>

                  {job.isRemote && (
                    <span className="flex items-center gap-1.5 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-600">
                      <Wifi size={14} />
                      Remote
                    </span>
                  )}
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">
                  <div>
                    {job.salary !== undefined ? (
                      <>
                        <p className="text-xs text-slate-400">Salary</p>
                        <p className="mt-1 font-bold text-dark">
                          ₹{job.salary.toLocaleString("en-IN")}
                        </p>
                      </>
                    ) : (
                      <p className="text-sm text-slate-400">
                        Salary not disclosed
                      </p>
                    )}
                  </div>

                  <span className="flex items-center gap-2 text-sm font-bold text-brand-600 transition-all group-hover:gap-3">
                    View Details
                    <ArrowRight size={17} />
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Jobs;
