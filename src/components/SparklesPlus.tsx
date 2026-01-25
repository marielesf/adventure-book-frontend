import { Sparkle, Plus } from 'lucide-react';

export function SparklesPlus() {
  return (
    <div className="relative">
      <Plus className="absolute top left-3.5 h-1.5 w-1.5 text-[#fadd39] stroke-5" />

      <Sparkle
        className="h-5 w-5"
        fill="none"
        stroke="#fadd39"
        strokeWidth={1.5}
      />

      <Plus className="absolute top-3.5 left-0.5 h-1 w-1 text-[#fadd39] stroke-11" />
    </div>
  );
}
