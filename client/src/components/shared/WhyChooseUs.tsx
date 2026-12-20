
import { motion } from "motion/react";
import {
  ShieldCheck,
  Zap,
  Target,
  Users,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";

const benefits = [
  {
    icon: ShieldCheck,
    title: "Verified Opportunities",
    description:
      "Explore genuine job opportunities and connect with employers through a trusted platform.",
    number: "01",
  },
  {
    icon: Zap,
    title: "Simple Application Process",
    description:
      "Find relevant jobs and apply without unnecessary steps or complicated processes.",
    number: "02",
  },
  {
    icon: Target,
    title: "Career-Focused Discovery",
    description:
      "Discover opportunities based on your skills, interests, and professional goals.",
    number: "03",
  },
  {
    icon: Users,
    title: "Built for Everyone",
    description:
      "A platform designed to help job seekers and employers connect more easily.",
    number: "04",
  },
];

const highlights = [
  "Easy job discovery",
  "Organized application tracking",
  "Dedicated employer and job seeker experiences",
];

const WhyChooseUs = () => {
  return (
    <section className="relative py-24 bg-white overflow-hidden">
      <div className="absolute -top-32 -right-20 w-80 h-80 bg-brand-50 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 text-xs font-bold text-brand-600 uppercase tracking-widest bg-brand-50 border border-brand-100 px-4 py-2 rounded-full">
              <span className="w-2 h-2 rounded-full bg-brand-600" />
              Why JobFlow
            </span>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-dark mt-6 leading-tight">
              A smarter way to move your career{" "}
              <span className="text-brand-600">forward.</span>
            </h2>

            <p className="text-slate-500 mt-6 leading-relaxed text-base md:text-lg">
              JobFlow brings job seekers and employers together through
              a simple, accessible and organized hiring experience.
            </p>

            {/* Highlights */}
            <div className="mt-9 space-y-5">
              {highlights.map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.12 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-7 h-7 rounded-full bg-brand-50 flex items-center justify-center shrink-0">
                    <CheckCircle2
                      className="text-brand-600"
                      size={17}
                    />
                  </div>

                  <span className="text-slate-700 font-medium text-sm md:text-base">
                    {item}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right benefit cards */}
          <div className="grid sm:grid-cols-2 gap-5">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;

              return (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.12,
                  }}
                  whileHover={{ y: -7 }}
                  className="group relative p-6 rounded-3xl border border-slate-200 bg-slate-50 hover:bg-white hover:border-brand-200 hover:shadow-xl hover:shadow-brand-100/40 transition-all duration-300"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-14 h-14 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center group-hover:bg-brand-600 group-hover:text-white transition-all duration-300">
                      <Icon size={25} strokeWidth={1.8} />
                    </div>

                    <span className="text-3xl font-black text-slate-200 group-hover:text-brand-100 transition-colors">
                      {benefit.number}
                    </span>
                  </div>

                  <h3 className="font-bold text-dark text-lg mt-7">
                    {benefit.title}
                  </h3>

                  <p className="text-sm text-slate-500 mt-3 leading-relaxed">
                    {benefit.description}
                  </p>

                  <div className="flex justify-end mt-5">
                    <ArrowUpRight
                      size={19}
                      className="text-slate-300 group-hover:text-brand-600 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all"
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
