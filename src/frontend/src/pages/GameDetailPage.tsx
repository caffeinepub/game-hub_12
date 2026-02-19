import { useParams, useNavigate } from '@tanstack/react-router';
import { useGame } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { ArrowLeft, Star, Loader2 } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

export default function GameDetailPage() {
  const { id } = useParams({ from: '/game/$id' });
  const navigate = useNavigate();
  const { data: game, isLoading, error } = useGame(id);

  const handleBack = () => {
    navigate({ to: '/' });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-center space-y-4">
          <Loader2 className="w-12 h-12 animate-spin text-primary mx-auto" />
          <p className="text-muted-foreground">Loading game details...</p>
        </div>
      </div>
    );
  }

  if (error || !game) {
    return (
      <div className="space-y-6">
        <Button variant="outline" onClick={handleBack} className="gap-2">
          <ArrowLeft className="w-4 h-4" />
          Back to Games
        </Button>
        <Alert variant="destructive">
          <AlertDescription>
            Failed to load game details. The game may not exist or there was an error.
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Back Button */}
      <Button
        variant="outline"
        onClick={handleBack}
        className="gap-2 hover:border-primary/50 hover:text-primary transition-all"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Games
      </Button>

      {/* Game Detail Card */}
      <Card className="overflow-hidden border-2">
        <CardHeader className="p-0">
          <div className="relative aspect-video md:aspect-[21/9] overflow-hidden bg-muted">
            <img
              src={game.thumbnail}
              alt={game.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                <div className="space-y-2">
                  <h1 className="text-3xl md:text-5xl font-display font-bold text-white drop-shadow-lg">
                    {game.title}
                  </h1>
                  <Badge
                    variant="secondary"
                    className="bg-secondary/90 text-secondary-foreground border-secondary w-fit"
                  >
                    {game.genre}
                  </Badge>
                </div>
                <div className="flex items-center gap-2 bg-card/90 backdrop-blur-sm px-4 py-2 rounded-xl border border-border w-fit">
                  <Star className="w-5 h-5 fill-accent text-accent" />
                  <span className="text-xl font-bold text-accent">{game.rating.toFixed(1)}</span>
                  <span className="text-sm text-muted-foreground">/ 5.0</span>
                </div>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-6 md:p-8 space-y-6">
          <div className="space-y-3">
            <h2 className="text-xl font-display font-bold">About This Game</h2>
            <p className="text-muted-foreground leading-relaxed">{game.description}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-border">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Genre</p>
              <p className="font-semibold">{game.genre}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Rating</p>
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-accent text-accent" />
                <p className="font-semibold">{game.rating.toFixed(1)} / 5.0</p>
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Game ID</p>
              <p className="font-semibold font-mono text-sm">#{game.id.toString()}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
