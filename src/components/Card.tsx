import { BookText, Clock, Star } from 'lucide-react';
import type { BookSummary } from '../types/types';
import { capitalizeFirstLetter, formatText } from '../utils';
import { useState } from 'react';
import { GameScreen } from './GameScreen';

interface CardProps {
  book: BookSummary;
  onBeginQuest: (book: BookSummary) => void; // Adicionar callback
}

export const Card = ({ book, onBeginQuest }: CardProps) => {
  const [selectedBook, setSelectedBook] = useState<BookSummary | null>(null);

  const handleBackToLibrary = () => {
    setSelectedBook(null);
  };

  if (selectedBook) {
    return (
      <GameScreen
        bookName={selectedBook.path}
        onBackToLibrary={handleBackToLibrary}
      />
    );
  }

  return (
    <div className="rounded-lg shadow-sm border border-stone-200 overflow-hidden hover:shadow-md transition-shadow">
      <div className="p-6">
        <h3 className="text-xl text-stone-700 mb-1 font-bold ">{book.title}</h3>
        <p className="text-sm text-stone-500 mb-4">by {book.author}</p>
        <p className="text-sm text-stone-500 leading-relaxed mb-4">
          {formatText(book.summary)}
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          <span
            className={`px-3 py-1 rounded-full text-xs border font-bold ${
              book.difficulty.trim().toLocaleLowerCase() === 'easy'
                ? 'bg-green-100 text-green-700'
                : book.difficulty.trim().toLocaleLowerCase() === 'medium'
                  ? 'bg-yellow-100 text-yellow-700'
                  : 'bg-red-100 text-red-700'
            }`}
          >
            {capitalizeFirstLetter(book.difficulty)}
          </span>
          <span className="px-3 py-1 rounded-full text-xs bg-[#f3ebe1] border border-orange-100 font-bold text-stone-700">
            {book.type}
          </span>
        </div>

        <div className="flex items-center gap-4 mb-4 text-sm text-stone-600">
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{book.duration}</span>
          </div>
          <div className="flex items-center gap-1">
            <BookText className="w-4 h-4" />
            <span>{book.chapters} chapters</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-5">
          {book.tags.map((tag, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-stone-200 text-stone-600 text-sm rounded-full font-bold"
            >
              {tag}
            </span>
          ))}
        </div>

        <button
          className="w-full bg-linear-65 from-yellow-700 to-yellow-400 hover:bg-yellow-700 text-white py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
          onClick={() => onBeginQuest(book)} // Usar callback
        >
          <Star className="w-4 h-4" />
          <span>Begin Quest</span>
        </button>
      </div>
    </div>
  );
};
