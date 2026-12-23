import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useNavigate } from "react-router-dom";
import {
  BriefcaseBusiness,
  Search,
  ArrowRight,
} from "lucide-react";

const CinematicIntro = () => {
  const navigate = useNavigate();

  useEffect(() => {
  const startTimer = setTimeout(() => {
    setStage(1);
  }, 100);

  const transformationTimer = setTimeout(() => {
    setStage(2);
  }, 2200);

  const revealTimer = setTimeout(() => {
    setStage(3);
  }, 4500);

  return () => {
    clearTimeout(startTimer);
    clearTimeout(transformationTimer);
    clearTimeout(revealTimer);
  };
}, []);

  const [stage, setStage] = useState(0);
  const [isClosing, setIsClosing] = useState(false);

  const handleExit = (path: string) => {
  setIsClosing(true);

  setTimeout(() => {
    navigate(path);
  }, 800);
};


  return (
  <motion.div
  className="fixed inset-0 z-[100] overflow-hidden bg-slate-950 text-white"
>
    <motion.div
  animate={{ opacity: isClosing ? 0 : 1 }}
  transition={{ duration: 0.8 }}
  className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950"
>

   {/* Cinematic Background Video */}
<video
  autoPlay
  muted
  playsInline
  className="absolute inset-0 h-full w-full object-cover"
>
  <source src="/videos/jobflow-intro.mp4" type="video/mp4" />
</video>

  {/* Cinematic lighting */}
  <div className="absolute -left-20 top-20 h-96 w-96 rounded-full bg-indigo-500/20 blur-[120px]" />

  <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-purple-500/20 blur-[120px]" />

  {/* Dark overlay */}
  <div className="absolute inset-0 bg-black/30" />

    {/* JobAdda branding */}
<AnimatePresence>
  {stage >= 3 && (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
      className="absolute left-0 right-0 top-16 z-20 text-center"
    >
      <div className="mb-4 flex items-center justify-center gap-3">
        <BriefcaseBusiness size={36} className="text-indigo-400" />

        <h1 className="text-5xl font-extrabold tracking-tight">
          Job<span className="text-indigo-400">Flow</span>
        </h1>
      </div>

      <p className="text-lg text-slate-300">
        Your next step starts here.
      </p>
    </motion.div>
  )}
</AnimatePresence>

{/* Main options */}
<AnimatePresence>
  {stage >= 3 && (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.8 }}
      className="absolute bottom-16 left-0 right-0 z-30 mx-auto flex max-w-xl flex-col gap-4 px-6 sm:flex-row"
    >
      {/* Search Jobs */}
      <button
       onClick={() => handleExit("/jobs")}
        className="flex flex-1 items-center justify-center gap-3 rounded-2xl bg-indigo-600 px-6 py-5 font-bold text-white shadow-xl transition hover:-translate-y-1 hover:bg-indigo-500"
      >
        <Search size={22} />
        Search Jobs
        <ArrowRight size={18} />
      </button>

      {/* Post a Job */}
      <button
      onClick={() => handleExit("/register?role=employer")}
        className="flex flex-1 items-center justify-center gap-3 rounded-2xl border border-white/20 bg-white/10 px-6 py-5 font-bold text-white backdrop-blur-xl transition hover:-translate-y-1 hover:bg-white/20"
      >
        <BriefcaseBusiness size={22} />
        Post a Job
        <ArrowRight size={18} />
      </button>
    </motion.div>
  )}
</AnimatePresence>

  {/* Head */}
  <div className="mx-auto h-10 w-10 rounded-full bg-amber-700" />

  {/* Body */}
  <motion.div
    animate={{
      backgroundColor:
        stage >= 2 ? "#1e293b" : "#64748b",
    }}
    transition={{ duration: 1 }}
    className="h-32 w-20 rounded-t-2xl"
  />



{/* Skip Intro */}
{stage < 3 && (
  <button
    onClick={() => setStage(3)}
    className="absolute right-6 top-6 z-50 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm text-white backdrop-blur-lg transition hover:bg-white/20"
  >
    Skip Intro <ArrowRight size={15} className="ml-2 inline" />
  </button>
)}
    </motion.div>
    {isClosing && (
  <motion.div
    initial={{ x: 0 }}
    animate={{ x: "-100%" }}
    transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
    className="absolute inset-y-0 left-0 z-[110] w-1/2 overflow-hidden"
  >
    <video
      autoPlay
      muted
      playsInline
      className="absolute left-0 top-0 h-full w-[200%] max-w-none object-cover"
    >
      <source src="/videos/jobflow-intro.mp4" type="video/mp4" />
    </video>
  </motion.div>
)}
{isClosing && (
  <motion.div
    initial={{ x: 0 }}
    animate={{ x: "100%" }}
    transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
    className="absolute inset-y-0 right-0 z-[110] w-1/2 overflow-hidden"
  >
    <video
      autoPlay
      muted
      playsInline
      className="absolute right-0 top-0 h-full w-[200%] max-w-none object-cover"
    >
      <source src="/videos/jobflow-intro.mp4" type="video/mp4" />
    </video>
  </motion.div>
)}
  </motion.div>
  );
};

export default CinematicIntro;