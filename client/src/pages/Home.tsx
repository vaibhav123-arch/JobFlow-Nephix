
import { useState } from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  Search,
  MapPin,
  Sparkles,
  TrendingUp,
  BriefcaseBusiness,
  Users,
  Building2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/layout/Navbar";
import Button from "../components/ui/Button";
import JobCard from "../components/shared/Jobcard";
import HowItWorks from "../components/shared/HowItWorks";
import WhyChooseUs from "../components/shared/WhyChooseUs";
import CallToAction from "../components/shared/CallToAction";
import Footer from "../components/layout/Footer";
import CinematicIntro from "../components/shared/CinematicIntro";

const Home = () => {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");

  const featuredJobs = [
    {
      title: "Frontend Developer",
      company: "TechNova Solutions",
      location: "Bangalore, India",
      type: "Full-time",
      salary: "₹6–10 LPA",
      posted: "2 days ago",
      category: "Development",
    },
    {
      title: "UI/UX Designer",
      company: "PixelCraft Studio",
      location: "Remote",
      type: "Full-time",
      salary: "₹5–8 LPA",
      posted: "1 day ago",
      category: "Design",
    },
    {
      title: "Backend Developer",
      company: "CloudWorks",
      location: "Hyderabad, India",
      type: "Full-time",
      salary: "₹7–12 LPA",
      posted: "3 days ago",
      category: "Development",
    },
  ];

  const handleSearch = () => {
    const params = new URLSearchParams();

    if (search.trim()) params.set("search", search.trim());
    if (location.trim()) params.set("location", location.trim());

    navigate(`/jobs${params.toString() ? `?${params.toString()}` : ""}`);
  };

  const previewJobs = [
    {
      role: "Frontend Developer",
      company: "TechNova",
      salary: "₹6–10 LPA",
      color: "bg-blue-100 text-blue-600",
      icon: "01",
    },
    {
      role: "UI/UX Designer",
      company: "PixelCraft",
      salary: "₹5–8 LPA",
      color: "bg-purple-100 text-purple-600",
      icon: "02",
    },
    {
      role: "Backend Developer",
      company: "CloudWorks",
      salary: "₹7–12 LPA",
      color: "bg-emerald-100 text-emerald-600",
      icon: "03",
    },
  ];

  return (
    <div className="min-h-screen overflow-hidden bg-background">

      <CinematicIntro />
      <Navbar />

      {/* Hero Section */}
      <section className="relative">
        <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-brand-100/50 blur-3xl" />
        <div className="absolute -left-40 bottom-0 h-[350px] w-[350px] rounded-full bg-indigo-100/40 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 py-20 sm:px-6 md:grid-cols-2 md:py-28 lg:px-8">

          {/* Hero Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-brand-100 bg-white px-4 py-2 text-sm font-semibold text-brand-600 shadow-sm">
              <Sparkles size={16} />
              Your career journey starts here
            </div>

            <h1 className="text-5xl font-extrabold leading-[1.12] tracking-tight text-dark sm:text-6xl lg:text-7xl">
              Find work.
              <br />
              Find purpose.
              <br />
              <span className="bg-gradient-to-r from-brand-600 to-indigo-400 bg-clip-text text-transparent">
                Move forward.
              </span>
            </h1>

            <p className="mt-7 max-w-lg text-base leading-8 text-slate-500 sm:text-lg">
              Discover meaningful opportunities, connect with great
              companies, and take the next step toward your career goals.
            </p>

            {/* Search Bar */}
            <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-3 shadow-xl shadow-slate-200/60">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="flex min-w-0 flex-1 items-center gap-3 px-3">
                  <Search className="shrink-0 text-brand-600" size={21} />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleSearch();
                    }}
                    type="text"
                    placeholder="Job title or keyword"
                    className="w-full bg-transparent py-3 text-sm text-dark outline-none placeholder:text-slate-400"
                  />
                </div>

                <div className="hidden h-10 w-px bg-slate-200 sm:block" />

                <div className="flex min-w-0 flex-1 items-center gap-3 px-3">
                  <MapPin className="shrink-0 text-brand-600" size={21} />
                  <input
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleSearch();
                    }}
                    type="text"
                    placeholder="Location"
                    className="w-full bg-transparent py-3 text-sm text-dark outline-none placeholder:text-slate-400"
                  />
                </div>

                <Button onClick={handleSearch} className="sm:px-7">
                  Search Jobs
                  <ArrowRight className="ml-2 inline" size={17} />
                </Button>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2 text-sm text-slate-400">
              <span className="font-semibold text-slate-500">Popular:</span>
              {["Developer", "Designer", "Marketing", "Data Analyst"].map(
                (item) => (
                  <button
                    key={item}
                    onClick={() => {
                      setSearch(item);
                      navigate(`/jobs?search=${encodeURIComponent(item)}`);
                    }}
                    className="rounded-full bg-white px-3 py-1.5 transition-colors hover:bg-brand-50 hover:text-brand-600"
                  >
                    {item}
                  </button>
                )
              )}
            </div>
          </motion.div>

          {/* Hero Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 30 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative mx-auto w-full max-w-xl"
          >
            <div className="absolute -inset-5 rounded-[3rem] bg-gradient-to-br from-brand-200/70 to-indigo-100/50 blur-xl" />

            <div className="relative rounded-[2rem] border border-white bg-white p-6 shadow-2xl shadow-indigo-200/40 sm:p-9">

              <div className="mb-8 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-400">
                    Your next chapter
                  </p>
                  <h2 className="mt-1 text-2xl font-extrabold text-dark">
                    Explore opportunities
                  </h2>
                </div>

                <div className="rounded-2xl bg-brand-50 p-3 text-brand-600">
                  <Sparkles size={25} />
                </div>
              </div>

              <div className="space-y-4">
                {previewJobs.map((job, index) => (
                  <motion.div
                    key={job.role}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + index * 0.15 }}
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-slate-100 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lg hover:shadow-brand-100/50 sm:p-5"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`flex h-11 w-11 items-center justify-center rounded-xl text-xs font-bold ${job.color}`}>
                        {job.icon}
                      </div>

                      <div>
                        <h3 className="font-bold text-dark">
                          {job.role}
                        </h3>
                        <p className="mt-1 text-sm text-slate-400">
                          {job.company}
                        </p>
                      </div>
                    </div>

                    <span className={`shrink-0 rounded-full px-3 py-2 text-xs font-bold ${job.color}`}>
                      {job.salary}
                    </span>
                  </motion.div>
                ))}
              </div>

              <div className="mt-6 rounded-2xl bg-gradient-to-r from-brand-600 to-indigo-500 p-5 text-white">
                <div className="flex items-center gap-2">
                  <TrendingUp size={19} />
                  <p className="font-bold">Your future starts today.</p>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-indigo-100">
                  Take the next step. Find opportunities that match your ambitions.
                </p>
              </div>

              <p className="mt-3 text-center text-xs text-slate-400">
                Sample opportunities preview
              </p>
            </div>

            {/* Floating Decoration */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -right-5 -top-5 hidden items-center gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-xl sm:flex"
            >
              <div className="rounded-xl bg-emerald-50 p-2 text-emerald-600">
                <BriefcaseBusiness size={21} />
              </div>
              <div>
                <p className="text-xs text-slate-400">Career growth</p>
                <p className="text-sm font-bold text-dark">Starts here</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Featured Jobs */}
      <section id="jobs" className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">

          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="text-sm font-bold uppercase tracking-widest text-brand-600">
                Opportunities
              </span>

              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-dark sm:text-4xl">
                Explore career opportunities
              </h2>

              <p className="mt-4 max-w-lg leading-relaxed text-slate-500">
                Discover different roles and take a step closer to your next opportunity.
              </p>
            </div>

            <Button
              variant="outline"
              onClick={() => navigate("/jobs")}
            >
              View All Jobs
              <ArrowRight className="ml-2 inline" size={17} />
            </Button>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredJobs.map((job, index) => (
              <motion.div
                key={job.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
              >
                <JobCard {...job} />
              </motion.div>
            ))}
          </div>

          <p className="mt-6 text-center text-xs text-slate-400">
            Illustrative job listings. Visit Find Jobs to explore actual posted opportunities.
          </p>
        </div>
      </section>

      {/* How It Works */}
      <HowItWorks />

      {/* Why Choose JobFlow */}
      <WhyChooseUs />

      {/* CTA */}
      <CallToAction />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Home;

