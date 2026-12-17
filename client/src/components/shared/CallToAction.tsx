import { motion } from "motion/react";
import { ArrowRight, BriefcaseBusiness, UserPlus } from "lucide-react";
import Button from "../ui/Button";

const CallToAction = () => {
  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden bg-brand-600 rounded-[2rem] px-8 py-16 md:px-16 text-center"
        >
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-indigo-300/20 rounded-full blur-3xl" />

          <div className="relative z-10 max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-2 bg-white/15 text-white px-4 py-2 rounded-full text-sm font-semibold">
              <BriefcaseBusiness size={16} />
              Your next chapter starts here
            </span>

            <h2 className="text-3xl md:text-5xl font-extrabold text-white mt-7 leading-tight">
              Ready to take the next step in your career?
            </h2>

            <p className="text-indigo-100 mt-5 text-lg leading-relaxed">
              Join JobFlow and discover opportunities that bring your ambitions closer to reality.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-9">
              <Button
                className="bg-white text-brand-600 hover:bg-indigo-50 shadow-none w-full sm:w-auto"
              >
                <UserPlus className="inline mr-2" size={18} />
                Create Account
                <ArrowRight className="inline ml-2" size={17} />
              </Button>

              <Button
                variant="outline"
                className="border-white/40 text-white hover:bg-white/10 hover:text-white w-full sm:w-auto"
              >
                I'm an Employer
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CallToAction;