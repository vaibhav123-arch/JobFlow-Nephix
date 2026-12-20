
import { useState } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  ArrowLeft,
  BriefcaseBusiness,
  Building2,
  MapPin,
  Banknote,
  FileText,
} from "lucide-react";

import Navbar from "../../components/layout/Navbar";
import api from "../../services/api";

const CreateJob = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    company: "",
    description: "",
    location: "",
    salary: "",
    isRemote: false,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >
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

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      await api.post("/jobs", {
        ...formData,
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
            "Unable to create job."
        );
      } else {
        setError("Something went wrong.");
      }
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100 transition";

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-3xl mx-auto px-6 py-12">
        <button
          onClick={() => navigate("/employer/dashboard")}
          className="flex items-center gap-2 text-slate-500 hover:text-brand-600 mb-8"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white border border-slate-200 rounded-3xl p-6 md:p-10"
        >
          <div className="mb-8">
            <div className="bg-brand-50 text-brand-600 p-3 rounded-xl w-fit mb-5">
              <BriefcaseBusiness size={26} />
            </div>

            <h1 className="text-3xl font-extrabold text-dark">
              Post a New Job
            </h1>

            <p className="text-slate-500 mt-2">
              Share an opportunity and find the right candidate.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-dark mb-2">
                Job Title
              </label>
              <div className="relative">
                <BriefcaseBusiness
                  size={18}
                  className="absolute left-4 top-4 text-slate-400"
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
              <label className="block text-sm font-semibold text-dark mb-2">
                Company Name
              </label>
              <div className="relative">
                <Building2
                  size={18}
                  className="absolute left-4 top-4 text-slate-400"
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
              <label className="block text-sm font-semibold text-dark mb-2">
                Location
              </label>
              <div className="relative">
                <MapPin
                  size={18}
                  className="absolute left-4 top-4 text-slate-400"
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
              <label className="block text-sm font-semibold text-dark mb-2">
                Salary (₹ per year)
              </label>
              <div className="relative">
                <Banknote
                  size={18}
                  className="absolute left-4 top-4 text-slate-400"
                />
                <input
                  type="number"
                  min="0"
                  name="salary"
                  value={formData.salary}
                  onChange={handleChange}
                  placeholder="e.g. 500000"
                  className={`${inputClass} pl-11`}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-dark mb-2">
                Job Description
              </label>
              <div className="relative">
                <FileText
                  size={18}
                  className="absolute left-4 top-4 text-slate-400"
                />
                <textarea
                  required
                  name="description"
                  rows={6}
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Describe the role, responsibilities and requirements..."
                  className={`${inputClass} pl-11 resize-none`}
                />
              </div>
            </div>

            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                name="isRemote"
                checked={formData.isRemote}
                onChange={handleChange}
                className="w-5 h-5 accent-indigo-600"
              />
              <span className="text-sm font-medium text-dark">
                This is a remote position
              </span>
            </label>

            {error && (
              <p className="bg-red-50 text-red-600 p-4 rounded-xl text-sm">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-brand-600 hover:bg-brand-700 disabled:opacity-60 text-white py-3.5 rounded-xl font-semibold transition-colors"
            >
              {loading ? "Publishing..." : "Publish Job"}
            </button>
          </form>
        </motion.div>
      </main>
    </div>
  );
};

export default CreateJob;
