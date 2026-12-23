
import { motion } from "motion/react";
import type { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline";
  onClick?: () => void;
  className?: string;
}

const Button = ({
  children,
  variant = "primary",
  onClick,
  className = "",
}: ButtonProps) => {

const variants = {
  primary:
    "bg-[#034f84] text-white hover:bg-[#023b63] shadow-lg shadow-[#034f84]/20",

  secondary:
    "bg-[#fff4df] text-[#034f84] hover:bg-[#ffebc2]",

  outline:
    "border border-[#034f84]/30 text-[#034f84] hover:bg-[#034f84]/5",
};

  return (
    <motion.button
      whileHover={{ scale: 1.03, y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.2 }}
      onClick={onClick}
      className={`px-5 py-2.5 rounded-xl font-semibold transition-colors ${variants[variant]} ${className}`}
    >
      {children}
    </motion.button>
  );
};

export default Button;
