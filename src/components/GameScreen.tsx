import { useCallback, useEffect, useState } from 'react';
import type {
  BookDetail,
  Consequence,
  ModalState,
  Options,
  Sections,
} from '../types/types';
import { SectionHeader } from './SectionHeader';
import { GameModal } from './GameModal';
import { Heart, Trophy } from 'lucide-react';
import { validateBook } from './validateBook';

interface BookReaderProps {
  bookName: string;
  onBackToLibrary: () => void;
}

export function GameScreen({ bookName, onBackToLibrary }: BookReaderProps) {
  const [loading, setLoading] = useState(true);
  const [book, setBook] = useState<BookDetail | null>(null);
  const [currentSection, setCurrentSection] = useState<Sections | null>(null);
  const [lives, setLives] = useState(10);

  const [modal, setModal] = useState<ModalState>({
    type: 'NONE',
    message: '',
    hasError: false,
  });

  function endGame(message: string, withError = false) {
    setModal({ type: 'GAME_OVER', message, hasError: withError });
  }

  function applyHealthChange(consequence?: Consequence) {
    if (!consequence || consequence.type === 'NONE') return;
    const delta =
      consequence.type === 'LOSE_HEALTH'
        ? -Number(consequence.value)
        : consequence.type === 'GAIN_HEALTH'
          ? Number(consequence.value)
          : 0;
    if (delta !== 0) {
      setLives((prev) => Math.max(prev + delta, 0));
      setModal({
        type: 'LIVES',
        message: consequence.text,
      });
    }
  }

  const saveProgress = useCallback(
    async (sectionId: number) => {
      try {
        await fetch(
          `/service/books/progress/save?book=${bookName}&section=${sectionId}`,
          { method: 'POST' },
        );
      } catch {
        console.error('Failed to save progress');
      }
    },
    [bookName],
  );

  function handleChoice(option: Options) {
    if (!book) return;

    const nextSection = book.sections.find(
      (section) => section.id === option.gotoId,
    );
    if (!nextSection) return;
    saveProgress(nextSection.id);
    if (nextSection.type === 'END') {
      endGame('The End. Returning to Library.', false);
      return;
    }
    applyHealthChange(option.consequence);
    setCurrentSection(nextSection);
  }

  useEffect(() => {
    async function fetchBook() {
      try {
        const res = await fetch(`/service/books/${bookName}`);
        const data: BookDetail = await res.json();
        validateBook(data);
        setBook(data);
        const beginSection = data.sections.find((s) => s.type === 'BEGIN');
        if (!beginSection) throw new Error('BEGIN section not found');
        setCurrentSection(beginSection);
        saveProgress(beginSection.id);
      } catch (error) {
        console.error(error);
        endGame('Error loading book. Returning to Library.', true);
      } finally {
        setLoading(false);
      }
    }

    fetchBook();
  }, [bookName, saveProgress]);

  useEffect(() => {
    if (lives <= 0) {
      endGame('You ran out of lives.');
    }
  }, [lives]);

  if (loading) {
    return <div>Loading book...</div>;
  }

  return (
    <div className="min-h-screen bg-stone-50">
      <SectionHeader
        title={book?.title || ''}
        onBackToLibrary={onBackToLibrary}
        numberLives={lives}
      />

      <main className="max-w-3xl mx-auto px-4 py-12">
        <div className="bg-stone-100/50 rounded-lg p-8 sm:p-12 border border-orange-100">
          <h1 className="text-3xl text-stone-700 mb-8 text-center font-bold">
            {book?.title}
          </h1>
          <p className="text-lg text-stone-700 mb-10">{currentSection?.text}</p>
          <h2 className="text-xl mb-6 font-bold">What do you choose?</h2>
          <div className="space-y-4">
            {currentSection?.options?.map((choice, index) => (
              <button
                key={index}
                onClick={() => handleChoice(choice)}
                className="w-full bg-white border border-stone-300 rounded-lg p-5 text-left hover:shadow-sm"
              >
                <div className="flex gap-4">
                  <div className="w-7 h-7 bg-stone-700 text-white rounded-full flex items-center justify-center">
                    {index + 1}
                  </div>
                  <p className="text-stone-800">{choice.description}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </main>

      <GameModal
        isOpen={modal.type === 'LIVES'}
        title="Lives Update"
        message={modal.message}
        value={lives}
        icon={<Heart className="w-8 h-8 text-red-500" />}
        onClose={() => setModal({ type: 'NONE', message: '' })}
      />

      <GameModal
        isOpen={modal.type === 'GAME_OVER'}
        title="Game Over"
        message={modal.message}
        value={modal.hasError ? undefined : `Final score: ${lives}`}
        icon={<Trophy className="w-5 h-5 text-stone-700" />}
        actionLabel="Back to Library"
        onClose={onBackToLibrary}
      />
    </div>
  );
}
