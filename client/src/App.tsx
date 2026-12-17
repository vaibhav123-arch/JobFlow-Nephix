import { motion } from "motion/react";
import { ArrowRight, Search, MapPin, Sparkles } from "lucide-react";

import Navbar from "./components/layout/Navbar";
import Button from "./components/ui/Button";
import JobCard from "./components/shared/Jobcard";
import HowItWorks from "./components/shared/HowItWorks";
import WhyChooseUs from "./components/shared/WhyChooseUs";
import CallToAction from "./components/shared/CallToAction";

const App = () => {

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

  return (
    <div className="min-h-screen bg-background">

      <Navbar />

      {/* Hero Section */}
      <section
        id="home"
        className="max-w-7xl mx-auto px-6 py-24 md:py-32"
      >
        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 bg-brand-50 text-brand-600 px-4 py-2 rounded-full text-sm font-semibold mb-8">
              <Sparkles size={16} />
              Your career journey starts here
            </div>

            <h1 className="text-5xl md:text-6xl font-extrabold text-dark leading-tight tracking-tight">
              Find the job
              <br />
              that moves you
              <br />
              <span className="text-brand-600">
                forward.
              </span>
            </h1>

            <p className="mt-6 text-lg text-slate-500 leading-relaxed max-w-lg">
              Discover opportunities, connect with great companies,
              and take the next step in your professional journey.
            </p>

            {/* Search Bar */}
            <div className="mt-10 bg-white border border-slate-200 rounded-2xl shadow-lg shadow-slate-200/50 p-3 flex flex-col sm:flex-row gap-3">

              <div className="flex items-center gap-3 flex-1 px-3">
                <Search className="text-brand-600" size={21} />

                <input
                  type="text"
                  placeholder="Job title or keyword"
                  className="w-full outline-none text-sm py-2"
                />
              </div>

              <div className="hidden sm:block w-px bg-slate-200" />

              <div className="flex items-center gap-3 flex-1 px-3">
                <MapPin className="text-brand-600" size={21} />

                <input
                  type="text"
                  placeholder="Location"
                  className="w-full outline-none text-sm py-2"
                />
              </div>

              <Button className="sm:px-7">
                Search Jobs
                <ArrowRight className="inline ml-2" size={17} />
              </Button>

            </div>

            <p className="mt-5 text-sm text-slate-400">
              Popular: Developer, Designer, Marketing, Data Analyst
            </p>
          </motion.div>

          {/* Right Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden md:block"
          >
            <div className="absolute inset-0 bg-brand-100 rounded-[3rem] rotate-6" />

            <div className="relative bg-white rounded-[3rem] p-8 shadow-2xl shadow-indigo-100 border border-slate-100">

              <div className="flex items-center justify-between mb-8">
                <div>
                  <p className="text-sm text-slate-400">
                    Career opportunities
                  </p>
                  <h2 className="text-2xl font-bold text-dark mt-1">
                    Explore your future
                  </h2>
                </div>

                <div className="bg-brand-50 text-brand-600 p-3 rounded-2xl">
                  <Sparkles size={24} />
                </div>
              </div>

              <div className="space-y-4">

                {[
                  { role: "Frontend Developer", company: "TechNova", salary: "₹6–10 LPA", color: "bg-blue-100 text-blue-600" },
                  { role: "UI/UX Designer", company: "PixelCraft", salary: "₹5–8 LPA", color: "bg-purple-100 text-purple-600" },
                  { role: "Backend Developer", company: "CloudWorks", salary: "₹7–12 LPA", color: "bg-emerald-100 text-emerald-600" },
                ].map((job, index) => (
                  <motion.div
                    key={job.role}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + index * 0.15 }}
                    className="border border-slate-100 rounded-2xl p-5 hover:border-brand-200 hover:shadow-md transition-all"
                  >
                    <div className="flex justify-between items-center gap-3">
                      <div>
                        <h3 className="font-bold text-dark">
                          {job.role}
                        </h3>
                        <p className="text-sm text-slate-400 mt-1">
                          {job.company}
                        </p>
                      </div>

                      <span className={`text-xs font-semibold px-3 py-2 rounded-full ${job.color}`}>
                        {job.salary}
                      </span>
                    </div>
                  </motion.div>
                ))}

              </div>

              <div className="mt-6 bg-brand-50 rounded-2xl p-5">
                <p className="text-brand-600 font-bold">
                  Your next opportunity awaits.
                </p>
                <p className="text-sm text-slate-500 mt-1">
                  Discover jobs that match your ambitions.
                </p>
              </div>

            </div>
          </motion.div>

        </div>
      </section>
      <section id="jobs" className="bg-white py-24">
  <div className="max-w-7xl mx-auto px-6">

    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
      <div>
        <span className="text-sm font-bold text-brand-600 uppercase tracking-wider">
          Opportunities
        </span>

        <h2 className="text-3xl md:text-4xl font-extrabold text-dark mt-3">
          Featured Jobs
        </h2>

        <p className="text-slate-500 mt-3 max-w-lg">
          Explore opportunities from companies looking for talented people like you.
        </p>
      </div>

      <Button variant="outline">
        View All Jobs
        <ArrowRight className="inline ml-2" size={17} />
      </Button>
    </div>

    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {featuredJobs.map((job, index) => (
        <motion.div
          key={job.title}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.15 }}
        >
          <JobCard {...job} />
        </motion.div>
      ))}
    </div>

  </div>
</section>
<HowItWorks />
<WhyChooseUs />
<CallToAction />
    </div>
  );
};

export default App;
