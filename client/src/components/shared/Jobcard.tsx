
import { motion } from "motion/react";
import {
  MapPin,
  BriefcaseBusiness,
  Clock3,
  Bookmark,
  ArrowUpRight,
} from "lucide-react";

interface JobCardProps {
  title: string;
  company: string;
  location: string;
  type: string;
  salary: string;
  posted: string;
  category: string;
}

const JobCard = ({
  title,
  company,
  location,
  type,
  salary,
  posted,
  category,
}: JobCardProps) => {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25 }}
      className="bg-white border border-slate-200 rounded-2xl p-6 hover:border-brand-200 hover:shadow-xl hover:shadow-indigo-100/50 transition-all"
    >
      <div className="flex items-start justify-between">
        <div className="bg-brand-50 text-brand-600 p-3 rounded-xl">
          <BriefcaseBusiness size={24} />
        </div>

        <button
          aria-label="Bookmark job"
          className="text-slate-400 hover:text-brand-600 transition-colors"
        >
          <Bookmark size={21} />
        </button>
      </div>

      <div className="mt-5">
        <span className="text-xs font-semibold text-brand-600 bg-brand-50 px-3 py-1.5 rounded-full">
          {category}
        </span>

        <h3 className="text-lg font-bold text-dark mt-4">
          {title}
        </h3>

        <p className="text-sm text-slate-500 mt-1">
          {company}
        </p>
      </div>

      <div className="flex flex-wrap gap-4 mt-5 text-sm text-slate-500">
        <span className="flex items-center gap-1.5">
          <MapPin size={15} />
          {location}
        </span>

        <span className="flex items-center gap-1.5">
          <BriefcaseBusiness size={15} />
          {type}
        </span>
      </div>

      <div className="border-t border-slate-100 mt-6 pt-5 flex items-center justify-between">
        <div>
          <p className="font-bold text-dark">{salary}</p>
          <p className="text-xs text-slate-400 mt-1 flex items-center gap-1">
            <Clock3 size={12} />
            {posted}
          </p>
        </div>

        <button
          aria-label={`View ${title} job`}
          className="bg-brand-50 text-brand-600 p-2.5 rounded-xl hover:bg-brand-600 hover:text-white transition-colors"
        >
          <ArrowUpRight size={19} />
        </button>
      </div>
    </motion.div>
  );
};

export default JobCard;
