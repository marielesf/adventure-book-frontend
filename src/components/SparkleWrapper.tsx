import { Sparkle } from 'lucide-react';

export const SparkleWrapper = ({ size = 7, className = '' }) => {
  return (
    <div className="relative flex items-center justify-center w-16 h-16">
      <Sparkle
        size={size}
        fill="#fadd39"
        stroke="#fe9a00"
        strokeWidth={0.5}
        className={`absolute scale-x-[8] scale-y-[2] ${className}`}
      />

      <Sparkle
        size={size}
        fill="#fadd39"
        stroke="#fe9a00"
        strokeWidth={0.5}
        className={`absolute scale-y-[8] scale-x-[2] ${className}`}
      />

      <Sparkle
        size={size}
        fill="#fadd39"
        stroke="#fe9a00"
        strokeWidth={0}
        className={`absolute scale-[4] ${className}`}
      />
    </div>
  );
};
