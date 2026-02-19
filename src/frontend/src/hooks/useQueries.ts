import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Game } from '../backend';

export function useAllGames() {
  const { actor, isFetching } = useActor();

  return useQuery<Game[]>({
    queryKey: ['games', 'all'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllGames();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGamesByGenre(genre: string) {
  const { actor, isFetching } = useActor();

  return useQuery<Game[]>({
    queryKey: ['games', 'genre', genre],
    queryFn: async () => {
      if (!actor) return [];
      if (genre === 'All') {
        return actor.getAllGames();
      }
      return actor.getGamesByGenre(genre);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGame(id: string) {
  const { actor, isFetching } = useActor();

  return useQuery<Game>({
    queryKey: ['game', id],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.getGame(BigInt(id));
    },
    enabled: !!actor && !isFetching && !!id,
  });
}

export function useTopRatedGames(limit: number = 10) {
  const { actor, isFetching } = useActor();

  return useQuery<Game[]>({
    queryKey: ['games', 'top-rated', limit],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getTopRatedGames(BigInt(limit));
    },
    enabled: !!actor && !isFetching,
  });
}
