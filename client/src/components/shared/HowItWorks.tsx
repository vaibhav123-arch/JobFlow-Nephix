import { motion } from "motion/react";
import {
  UserPlus,
  Search,
  BriefcaseBusiness,
  ArrowRight,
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
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sm font-bold text-brand-600 uppercase tracking-wider">
            Simple Process
          </span>

          <h2 className="text-3xl md:text-4xl font-extrabold text-dark mt-3">
            How JobFlow Works
          </h2>

          <p className="text-slate-500 mt-4">
            Your dream job is just three simple steps away.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative bg-white border border-slate-200 rounded-2xl p-8 text-center hover:shadow-xl hover:shadow-indigo-100/50 transition-all"
              >
                <span className="absolute top-6 right-7 text-4xl font-extrabold text-slate-100">
                  {step.number}
                </span>

                <div className="w-16 h-16 mx-auto bg-brand-50 text-brand-600 rounded-2xl flex items-center justify-center">
                  <Icon size={28} />
                </div>

                <h3 className="text-xl font-bold text-dark mt-6">
                  {step.title}
                </h3>

                <p className="text-slate-500 leading-relaxed mt-3">
                  {step.description}
                </p>

                {index !== steps.length - 1 && (
                  <ArrowRight
                    className="hidden md:block absolute -right-6 top-1/2 text-brand-300"
                    size={24}
                  />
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