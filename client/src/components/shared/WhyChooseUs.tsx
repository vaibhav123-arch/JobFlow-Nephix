import { motion } from "motion/react";
import {
  ShieldCheck,
  Zap,
  Target,
  Users,
  CheckCircle2,
} from "lucide-react";

const benefits = [
  {
    icon: ShieldCheck,
    title: "Verified Opportunities",
    description:
      "Explore genuine job opportunities and connect with employers through a trusted platform.",
  },
  {
    icon: Zap,
    title: "Simple Application Process",
    description:
      "Find relevant jobs and apply without unnecessary steps or complicated processes.",
  },
  {
    icon: Target,
    title: "Career-Focused Discovery",
    description:
      "Discover opportunities based on your skills, interests, and professional goals.",
  },
  {
    icon: Users,
    title: "Built for Everyone",
    description:
      "A platform designed to help job seekers and employers connect more easily.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-sm font-bold text-brand-600 uppercase tracking-wider">
              Why JobFlow
            </span>

            <h2 className="text-3xl md:text-4xl font-extrabold text-dark mt-4 leading-tight">
              Everything you need to move your career
              <span className="text-brand-600"> forward.</span>
            </h2>

            <p className="text-slate-500 mt-5 leading-relaxed">
              JobFlow brings job seekers and employers together through
              a simple, accessible and organized hiring experience.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Easy job discovery",
                "Organized application tracking",
                "Dedicated employer and job seeker experiences",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2
                    className="text-brand-600 shrink-0"
                    size={20}
                  />
                  <span className="text-slate-600 font-medium">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-5">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;

              return (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.12 }}
                  className="p-6 rounded-2xl border border-slate-200 bg-background hover:bg-white hover:shadow-xl hover:shadow-indigo-100/50 transition-all"
                >
                  <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center">
                    <Icon size={24} />
                  </div>

                  <h3 className="font-bold text-dark mt-5">
                    {benefit.title}
                  </h3>

                  <p className="text-sm text-slate-500 mt-3 leading-relaxed">
                    {benefit.description}
                  </p>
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