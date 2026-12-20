
import { motion } from "motion/react";
import {
  UserPlus,
  Search,
  BriefcaseBusiness,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Create Your Account",
    description:
      "Sign up and build your profile to showcase your skills and experience.",
    icon: UserPlus,
  },
  {
    number: "02",
    title: "Explore Opportunities",
    description:
      "Search and discover jobs that match your interests and career goals.",
    icon: Search,
  },
  {
    number: "03",
    title: "Apply & Get Hired",
    description:
      "Apply for your favourite positions and take the next step in your career.",
    icon: BriefcaseBusiness,
  },
];

const HowItWorks = () => {
  return (
    <section className="relative py-24 bg-background overflow-hidden">
      <div className="absolute top-20 left-0 w-64 h-64 bg-brand-100/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-64 h-64 bg-indigo-100/40 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-flex items-center gap-2 text-xs font-bold text-brand-600 uppercase tracking-widest bg-brand-50 border border-brand-100 px-4 py-2 rounded-full">
            <span className="w-2 h-2 rounded-full bg-brand-600" />
            Simple Process
          </span>

          <h2 className="text-3xl md:text-4xl font-extrabold text-dark mt-5">
            How JobFlow Works
          </h2>

          <p className="text-slate-500 mt-4 leading-relaxed">
            Getting closer to your next opportunity is easier than you think.
            Start your journey in three simple steps.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-7">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.15,
                }}
                whileHover={{ y: -8 }}
                className="group relative bg-white border border-slate-200 rounded-3xl p-8 text-center shadow-sm hover:shadow-xl hover:shadow-brand-100/50 hover:border-brand-200 transition-all duration-300"
              >
                {/* Step number */}
                <span className="absolute top-6 right-7 text-5xl font-black text-slate-100 group-hover:text-brand-50 transition-colors">
                  {step.number}
                </span>

                {/* Icon */}
                <div className="relative w-20 h-20 mx-auto bg-brand-50 text-brand-600 rounded-2xl flex items-center justify-center group-hover:bg-brand-600 group-hover:text-white group-hover:scale-110 transition-all duration-300">
                  <Icon size={31} strokeWidth={1.8} />
                </div>

                {/* Content */}
                <div className="mt-7">
                  <div className="flex items-center justify-center gap-2 mb-3">
                    <CheckCircle2
                      size={16}
                      className="text-brand-500"
                    />
                    <span className="text-xs font-bold uppercase tracking-wider text-brand-600">
                      Step {index + 1}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-dark">
                    {step.title}
                  </h3>

                  <p className="text-slate-500 leading-relaxed mt-3 text-sm">
                    {step.description}
                  </p>
                </div>

                {/* Connector */}
                {index !== steps.length - 1 && (
                  <div className="hidden md:flex absolute -right-5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white border border-brand-100 items-center justify-center text-brand-500 shadow-sm">
                    <ArrowRight size={18} />
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
