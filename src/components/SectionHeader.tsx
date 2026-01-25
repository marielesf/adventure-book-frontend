import { ArrowLeft, Save, BookOpen, Heart } from 'lucide-react';

interface HeaderProps {
  title: string;
  numberLives: number;
  onBackToLibrary: () => void;
}

export const SectionHeader = ({
  title,
  onBackToLibrary,
  numberLives,
}: HeaderProps) => {
  return (
    <header className="border-b border-stone-200 sticky top-0 z-10">
      <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
        <button
          onClick={onBackToLibrary}
          className="flex items-center gap-2 text-stone-600 hover:text-stone-800"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm">Back to Library</span>
        </button>

        <div className="flex items-center px-3 py-1 rounded-full text-xs bg-[#f3ebe1] border border-orange-100 font-bold text-stone-700 gap-2">
          <BookOpen className="w-4 h-4" />
          <span className="text-sm">{title}</span>
        </div>
        <div className="flex items-center px-3 py-1 rounded-full text-xs bg-[#f3ebe1]  font-bold text-stone-700 gap-2">
          <Heart className="w-4 h-4 fill-orange-700" />
          <span className="text-sm">{numberLives}/10</span>
        </div>
        <button className="flex items-center gap-2 text-stone-600 hover:text-stone-800">
          <Save className="w-4 h-4" />
          <span className="text-sm">Save Progress</span>
        </button>
      </div>
    </header>
  );
};
