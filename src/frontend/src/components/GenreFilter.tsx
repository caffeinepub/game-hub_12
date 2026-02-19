import { Button } from '@/components/ui/button';

interface GenreFilterProps {
  activeGenre: string;
  onFilterChange: (genre: string) => void;
}

const genres = ['All', 'Action', 'Puzzle', 'Adventure', 'Strategy'];

export default function GenreFilter({ activeGenre, onFilterChange }: GenreFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {genres.map((genre) => (
        <Button
          key={genre}
          variant={activeGenre === genre ? 'default' : 'outline'}
          size="sm"
          onClick={() => onFilterChange(genre)}
          className={
            activeGenre === genre
              ? 'bg-primary text-primary-foreground hover:bg-primary/90 glow-primary font-semibold'
              : 'border-border hover:border-primary/50 hover:text-primary transition-all'
          }
        >
          {genre}
        </Button>
      ))}
    </div>
  );
}
