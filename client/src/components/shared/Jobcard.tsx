
import { motion } from "motion/react";
import {
  MapPin,
  BriefcaseBusiness,
  Clock3,
  ArrowUpRight,
  Banknote,
} from "lucide-react";
import { Link } from "react-router-dom";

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
      whileHover={{ y: -7 }}
      transition={{ duration: 0.25 }}
      className="group relative bg-white border border-slate-200 rounded-3xl p-6 hover:border-brand-200 hover:shadow-xl hover:shadow-brand-100/50 transition-all duration-300"
    >
      {/* Top section */}
      <div className="flex items-start justify-between">
        <div className="w-14 h-14 flex items-center justify-center bg-brand-50 text-brand-600 rounded-2xl group-hover:bg-brand-600 group-hover:text-white transition-all duration-300">
          <BriefcaseBusiness size={25} />
        </div>

        <span className="text-xs font-bold text-slate-400 bg-slate-50 px-3 py-2 rounded-full">
          {posted}
        </span>
      </div>

      {/* Job information */}
      <div className="mt-6">
        <span className="inline-flex text-xs font-bold text-brand-600 bg-brand-50 px-3 py-1.5 rounded-full">
          {category}
        </span>

        <h3 className="text-lg font-bold text-dark mt-4 line-clamp-2 group-hover:text-brand-600 transition-colors">
          {title}
        </h3>

        <p className="text-sm font-medium text-slate-500 mt-2">
          {company}
        </p>
      </div>

      {/* Job details */}
      <div className="flex flex-col gap-3 mt-6">
        <span className="flex items-center gap-2 text-sm text-slate-500">
          <MapPin size={16} className="text-brand-500 shrink-0" />
          {location}
        </span>

        <span className="flex items-center gap-2 text-sm text-slate-500">
          <BriefcaseBusiness size={16} className="text-brand-500 shrink-0" />
          {type}
        </span>

        <span className="flex items-center gap-2 text-sm text-slate-500">
          <Banknote size={16} className="text-brand-500 shrink-0" />
          {salary}
        </span>
      </div>

      {/* Bottom section */}
      <div className="border-t border-slate-100 mt-6 pt-5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 text-xs text-slate-400">
          <Clock3 size={14} />
          <span>Posted {posted}</span>
        </div>

        <Link
          to="/jobs"
          aria-label={`Explore jobs like ${title}`}
          className="inline-flex items-center gap-2 bg-brand-50 text-brand-600 px-4 py-2.5 rounded-xl text-sm font-bold hover:bg-brand-600 hover:text-white transition-all duration-300"
        >
          View Jobs
          <ArrowUpRight size={17} />
        </Link>
      </div>
    </motion.div>
  );
};

export default JobCard;

