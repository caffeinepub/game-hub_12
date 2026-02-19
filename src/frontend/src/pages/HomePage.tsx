import { useState } from 'react';
import GameCard from '../components/GameCard';
import GenreFilter from '../components/GenreFilter';
import { useGamesByGenre } from '../hooks/useQueries';
import { Loader2, Gamepad2 } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

export default function HomePage() {
  const [selectedGenre, setSelectedGenre] = useState('All');
  const { data: games, isLoading, error } = useGamesByGenre(selectedGenre);

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-primary/10 rounded-xl border border-primary/20">
            <Gamepad2 className="w-8 h-8 text-primary" />
          </div>
          <div>
            <h1 className="text-4xl md:text-5xl font-display font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Discover Games
            </h1>
            <p className="text-muted-foreground mt-1">
              Browse our collection of amazing games
            </p>
          </div>
        </div>
      </div>

      {/* Genre Filter */}
      <div className="space-y-3">
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
          Filter by Genre
        </h2>
        <GenreFilter activeGenre={selectedGenre} onFilterChange={setSelectedGenre} />
      </div>

      {/* Games Grid */}
      {isLoading && (
        <div className="flex items-center justify-center py-20">
          <div className="text-center space-y-4">
            <Loader2 className="w-12 h-12 animate-spin text-primary mx-auto" />
            <p className="text-muted-foreground">Loading games...</p>
          </div>
        </div>
      )}

      {error && (
        <Alert variant="destructive">
          <AlertDescription>
            Failed to load games. Please try again later.
          </AlertDescription>
        </Alert>
      )}

      {!isLoading && !error && games && games.length === 0 && (
        <div className="text-center py-20">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted mb-4">
            <Gamepad2 className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="text-xl font-display font-semibold mb-2">No games found</h3>
          <p className="text-muted-foreground">
            Try selecting a different genre or check back later.
          </p>
        </div>
      )}

      {!isLoading && !error && games && games.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {games.map((game) => (
            <GameCard key={game.id.toString()} game={game} />
          ))}
        </div>
      )}
    </div>
  );
}
