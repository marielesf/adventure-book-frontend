import { Sparkle } from 'lucide-react';

export const SparkleWrapper = () => {
  return (
    <div className="relative">
      <Sparkle
        className="absolute -top-2 -left-3 h-5 w-5"
        fill="#fadd39"
        stroke="#fe9a00"
        strokeWidth="2"
      />
      <Sparkle
        className="h-12 w-12 "
        fill="#fadd39"
        stroke="#fe9a00"
        strokeWidth="1"
      />
      <Sparkle
        className="absolute bottom-0 -left-1 h-4 w-4"
        fill="#fadd39"
        stroke="#fe9a00"
        strokeWidth="2"
      />
    </div>
  );
};
