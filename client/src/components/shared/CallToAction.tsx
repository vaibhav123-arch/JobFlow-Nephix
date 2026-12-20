
import { motion } from "motion/react";
import {
  ArrowRight,
  BriefcaseBusiness,
  UserPlus,
  Building2,
  Sparkles,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import Button from "../ui/Button";

const CallToAction = () => {
  const navigate = useNavigate();

  return (
    <section className="py-24 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden bg-gradient-to-br from-brand-600 via-indigo-600 to-indigo-800 rounded-[2rem] px-8 py-16 md:px-16 md:py-20 text-center shadow-2xl shadow-brand-200/50"
        >
          {/* Background decorations */}
          <div className="absolute -top-24 -right-24 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-32 -left-20 w-96 h-96 bg-indigo-300/20 rounded-full blur-3xl" />

          <div className="absolute top-10 left-10 text-white/10 hidden md:block">
            <BriefcaseBusiness size={65} />
          </div>

          <div className="absolute bottom-10 right-12 text-white/10 hidden md:block">
            <Sparkles size={55} />
          </div>

          <div className="relative z-10 max-w-3xl mx-auto">
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-white/15 border border-white/20 text-white px-5 py-2.5 rounded-full text-sm font-semibold backdrop-blur-sm"
            >
              <Sparkles size={16} />
              Your next chapter starts here
            </motion.span>

            <h2 className="text-3xl md:text-5xl font-extrabold text-white mt-7 leading-tight">
              Ready to take the next step in your career?
            </h2>

            <p className="text-indigo-100 mt-5 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
              Join JobFlow and discover opportunities that bring your
              ambitions closer to reality.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
              <Button
                onClick={() => navigate("/register")}
                className="bg-white text-brand-600 hover:bg-indigo-50 shadow-lg shadow-indigo-950/10 w-full sm:w-auto"
              >
                <UserPlus className="inline mr-2" size={18} />
                Create Account
                <ArrowRight className="inline ml-2" size={17} />
              </Button>

              <Button
                variant="outline"
                onClick={() => navigate("/register?role=employer")}
                className="border-white/40 text-white hover:bg-white/10 hover:text-white w-full sm:w-auto"
              >
                <Building2 className="inline mr-2" size={18} />
                I'm an Employer
              </Button>
            </div>

            <p className="text-indigo-200 text-xs mt-7">
              Whether you're looking for talent or your next opportunity,
              JobFlow is here to help.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CallToAction;
