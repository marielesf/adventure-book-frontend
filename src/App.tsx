import { useEffect, useState } from 'react';
import { BookOpen } from 'lucide-react';
import type { BookSummary } from './types/types';
import booksImage from './assets/booksImage.jpeg';
import { Card } from './components/Card';
import { capitalizeFirstLetter } from './utils';
import { SearchAndFilters } from './components/SearchAndFilters';
import { Header } from './components/Header';
import { GameScreen } from './components/GameScreen';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [adventureBooks, setAdventureBooks] = useState<BookSummary[]>([]);
  const [selectedBook, setSelectedBook] = useState<BookSummary | null>(null);

  const url = '/service/books';

  useEffect(() => {
    const fetchBooks = async () => {
      const res = await fetch(url);
      const data = await res.json();
      setAdventureBooks(data);
    };
    fetchBooks();
  }, []);

  const toggleFilter = (filter: string) => {
    setActiveFilters((prev) =>
      prev.includes(filter)
        ? prev.filter((f) => f !== filter)
        : [...prev, filter],
    );
  };

  const filteredBooks = adventureBooks.filter((book) => {
    let matchesSearch = true;
    if (searchQuery.length > 0) {
      matchesSearch =
        book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.author.toLowerCase().includes(searchQuery.toLowerCase());
    }
    if (activeFilters.length === 0) return matchesSearch;
    const matchesFilter = activeFilters.some(
      (filter) =>
        capitalizeFirstLetter(book.type) === filter ||
        capitalizeFirstLetter(book.difficulty) === filter,
    );
    return matchesSearch && matchesFilter;
  });

  const filterOptions = [
    'Fantasy',
    'Adventure',
    'High Fantasy',
    'Steampunk Mystery',
    'Easy',
    'Medium',
    'Hard',
  ];

  const handleBeginQuest = (book: BookSummary) => {
    setSelectedBook(book);
  };

  const handleBackToLibrary = () => {
    setSelectedBook(null);
  };

  // Se tem livro selecionado, mostra APENAS GameScreen (redirect)
  if (selectedBook) {
    // console.log('Selected book in App:', selectedBook);
    return (
      <GameScreen
        bookName={selectedBook.path}
        onBackToLibrary={handleBackToLibrary}
      />
    );
  }

  return (
    <div className="min-h-screen bg-stone-100">
      <Header adventureBookLength={adventureBooks.length} />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <section className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="text-3xl">
              <img src={booksImage} className="w-15 h-15" alt="Livros" />
            </span>
            <h2 className="text-3xl sm:text-4xl text-stone-700 font-bold">
              The Adventure Library
            </h2>
          </div>
          <p className="text-base sm:text-lg text-stone-500 max-w-3xl mx-auto">
            Choose your next adventure from our collection of interactive tales.
            Each book offers unique paths and multiple endings based on your
            choices.
          </p>
        </section>

        <SearchAndFilters
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          filterOptions={filterOptions}
          activeFilters={activeFilters}
          onToggleFilter={toggleFilter}
        />

        <section>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBooks.map((book) => (
              <Card book={book} onBeginQuest={handleBeginQuest} />
            ))}
          </div>

          {filteredBooks.length === 0 && (
            <div className="text-center py-12">
              <BookOpen className="w-16 h-16 text-stone-300 mx-auto mb-4" />
              <h3 className="text-xl text-stone-600 mb-2">
                No adventures found
              </h3>
              <p className="text-stone-500">
                Try adjusting your search or filters
              </p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
