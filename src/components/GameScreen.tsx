import { useEffect, useState } from 'react';
import type { BookDetail, Options, Sections } from '../types/types';
import { SectionHeader } from './SectionHeader';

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
        console.log(error);
        alert('Error loading book. Returning to Library.');
        onBackToLibrary();
      } finally {
        setLoading(false);
      }
    }

    fetchBook();
  }, [bookName, onBackToLibrary]);

  function handleChoice(option: Options) {
    const nextSection = book.sections.find(
      (section) => section.id === option.gotoId,
    );

    if (!nextSection) return;

    if (nextSection.type === 'END') {
      alert('The End. Returning to Library.');
      onBackToLibrary();
      return;
    }

    setCurrentSection(nextSection);
  }

  if (loading) {
    return <div>Loading book...</div>;
  }

  if (!currentSection) {
    return <div>Invalid book structure</div>;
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
            {currentSection.text}
          </p>

          <h2 className="text-xl text-stone-800 mb-6">What do you choose?</h2>

          <div className="space-y-4">
            {currentSection.options.map((choice, index) => (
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
    </div>
  );
}
