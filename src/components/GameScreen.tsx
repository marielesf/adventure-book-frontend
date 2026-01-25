import { useEffect, useState } from 'react';
import type {
  BookDetail,
  Consequence,
  Options,
  Sections,
} from '../types/types';
import { SectionHeader } from './SectionHeader';
import { GameModal } from './GameModal';
import { Heart, Trophy } from 'lucide-react';

interface BookReaderProps {
  bookName: string;
  onBackToLibrary: () => void;
}

function validateBook(book: BookDetail): true {
  const sections = book.sections;
  const sectionIds = new Set(sections.map((s) => String(s.id)));
  const gotoIds = book.sections
    .flatMap((section) => section.options ?? [])
    .map((option) => String(option.gotoId));

  const beginSections = sections.filter((s) => s.type === 'BEGIN');
  if (beginSections.length !== 1) {
    throw new Error('Book must have exactly one BEGIN section');
  }

  const endSections = sections.filter((s) => s.type === 'END');
  if (endSections.length === 0) {
    throw new Error('Book must have at least one END section');
  }

  for (const section of sections) {
    if (section.type !== 'END') {
      if (!section.options || section.options.length === 0) {
        const idExists = gotoIds.find(
          (id: string) => id === String(section.id),
        );
        if (idExists) {
          throw new Error(
            `Section ${section.id} is not END and has no options`,
          );
        } else {
          continue;
        }
      }

      for (const option of section.options) {
        if (!sectionIds.has(String(option.gotoId))) {
          throw new Error(
            `Invalid gotoId ${option.gotoId} in section ${section.id}`,
          );
        }
      }
    }
  }
  return true;
}

export function GameScreen({ bookName, onBackToLibrary }: BookReaderProps) {
  const [loading, setLoading] = useState(true);
  const [book, setBook] = useState<BookDetail>({
    title: '',
    author: '',
    difficulty: '',
    type: '',
    sections: [],
  });
  const [currentSection, setCurrentSection] = useState<Sections | null>(null);
  const [lives, setLives] = useState(10);
  const [islivesModal, setIsLivesModal] = useState(false);
  const [isGameOver, setIsGameOver] = useState(false);
  const [modalMessage, setModalMessage] = useState('');

  function loseLife(numberOfLives: number) {
    setLives((prev) => Math.max(prev - numberOfLives, 0));
  }

  function gainLife(numberOfLives: number) {
    setLives((prev) => prev + numberOfLives);
  }

  function handleConsequence(consequence: Consequence) {
    if (!consequence || consequence.type === 'NONE') return;
    if (consequence.type === 'LOSE_HEALTH') {
      loseLife(consequence.value);
    } else if (consequence.type === 'GAIN_HEALTH') {
      gainLife(consequence.value);
    }
    setModalMessage(consequence.text);
    setIsLivesModal(true);
  }

  function gameEnded() {
    setModalMessage('The End. Returning to Library.');
    setIsGameOver(true);
  }

  function handleChoice(option: Options) {
    const nextSection = book.sections.find(
      (section) => section.id === option.gotoId,
    );
    if (!nextSection) return;
    if (nextSection.type === 'END') {
      gameEnded();
      return;
    }
    handleConsequence(option.consequence);
    setCurrentSection(nextSection);
  }

  useEffect(() => {
    async function fetchBook() {
      try {
        const res = await fetch(`/service/books/${bookName}`);
        const data: BookDetail = await res.json();
        validateBook(data);
        setBook(data);
        setCurrentSection(
          data.sections.find((section) => section.type === 'BEGIN') || null,
        );
      } catch (error) {
        console.error(error);
        setLoading(false);
        setLives(0);
        setModalMessage('Error loading book. Returning to Library.');
        setIsGameOver(true);
      } finally {
        setLoading(false);
      }
    }
    fetchBook();
  }, [bookName, onBackToLibrary]);

  useEffect(() => {
    if (lives <= 0) {
      gameEnded();
    }
  }, [lives]);

  if (loading) {
    return <div>Loading book...</div>;
  }

  return (
    <div className="min-h-screen bg-stone-50">
      <SectionHeader title={book.title} onBackToLibrary={onBackToLibrary} />

      <main className="max-w-3xl mx-auto px-4 py-12">
        <div className="bg-stone-100/50 rounded-lg p-8 sm:p-12">
          <h1 className="text-3xl sm:text-4xl text-stone-800 mb-8 text-center">
            {book.title}
          </h1>

          <p className="text-base sm:text-lg text-stone-700 leading-relaxed mb-10">
            {currentSection?.text}
          </p>

          <h2 className="text-xl text-stone-800 mb-6">What do you choose?</h2>

          <div className="space-y-4">
            {currentSection?.options.map((choice, index) => (
              <button
                key={index}
                onClick={() => handleChoice(choice)}
                className="w-full bg-white border border-stone-300 rounded-lg p-5 text-left hover:border-stone-400 hover:shadow-sm transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="w-7 h-7 bg-stone-700 text-white rounded-full flex items-center justify-center text-sm">
                    {index + 1}
                  </div>
                  <p className="text-base text-stone-800">
                    {choice.description}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </main>
      <GameModal
        isOpen={islivesModal}
        title="Lives Update"
        message={modalMessage}
        value={lives}
        icon={<Heart className="w-8 h-8 text-red-500" />}
        onClose={() => setIsLivesModal(false)}
      />

      <GameModal
        isOpen={isGameOver}
        title="Game Over"
        message={modalMessage}
        value={lives > 0 ? `Final score: ${lives}` : undefined}
        icon={<Trophy className="w-5 h-5 text-stone-700" />}
        actionLabel="Back to Library"
        onClose={onBackToLibrary}
      />
    </div>
  );
}
