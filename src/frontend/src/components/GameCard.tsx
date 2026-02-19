import { Link } from '@tanstack/react-router';
import { Star } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Game } from '../backend';

interface GameCardProps {
  game: Game;
}

export default function GameCard({ game }: GameCardProps) {
  return (
    <Link to="/game/$id" params={{ id: game.id.toString() }}>
      <Card className="group overflow-hidden hover:shadow-glow transition-all duration-300 hover:scale-[1.02] cursor-pointer border-2 hover:border-primary/50 h-full">
        <CardHeader className="p-0">
          <div className="relative aspect-video overflow-hidden bg-muted">
            <img
              src={game.thumbnail}
              alt={game.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
        </CardHeader>
        <CardContent className="p-4 space-y-2">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-display font-bold text-lg leading-tight group-hover:text-primary transition-colors line-clamp-1">
              {game.title}
            </h3>
            <Badge
              variant="secondary"
              className="shrink-0 bg-secondary/20 text-secondary border-secondary/30"
            >
              {game.genre}
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground line-clamp-2">{game.description}</p>
        </CardContent>
        <CardFooter className="p-4 pt-0">
          <div className="flex items-center gap-1 text-accent">
            <Star className="w-4 h-4 fill-current" />
            <span className="text-sm font-semibold">{game.rating.toFixed(1)}</span>
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
