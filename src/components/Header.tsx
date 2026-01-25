import { BookOpen, Sparkles } from "lucide-react";
import { SparkleWrapper } from "./SparkleWrapper";
import boardGame from './../assets/boardGame.jpg';

interface HeaderProps {
  adventureBookLength: number;
}

export const Header = ( { adventureBookLength }: HeaderProps) => {
  return (
    <header
          className="relative bg-stone-700 text-white py-16 sm:py-20 bg-cover bg-center"
          style={{ backgroundImage: `url(${boardGame})` }}
        >
          <div className="absolute inset-0 bg-stone-800/90 sepia"></div>
          <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <SparkleWrapper />
              <h1 className="text-4xl sm:text-5xl lg:text-6xl text-yellow-500 font-bold mx-4">
                Adventure Awaits
              </h1>
              <SparkleWrapper />
            </div>
            <p className="text-lg sm:text-xl text-stone-100 max-w-3xl mx-auto mb-6">
              Embark on epic quests where every choice shapes your destiny.
              Explore mystical realms, solve ancient mysteries, and become the
              hero of your own story.
            </p>
            <div className="flex items-center justify-center gap-3 ">
              <BookOpen className="w-5 h-5 text-yellow-400" />
              <span className="text-base sm:text-lg">
                {adventureBookLength || 0} Epic Adventures Available
              </span>
              <Sparkles className="w-5 h-5 text-yellow-400" />
            </div>
          </div>
        </header>

  )};