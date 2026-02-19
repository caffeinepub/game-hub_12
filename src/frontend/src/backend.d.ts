import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Game {
    id: bigint;
    title: string;
    thumbnail: string;
    description: string;
    genre: string;
    rating: number;
}
export interface backendInterface {
    addGame(title: string, description: string, genre: string, thumbnail: string, rating: number): Promise<void>;
    getAllGames(): Promise<Array<Game>>;
    getGame(id: bigint): Promise<Game>;
    getGamesByGenre(genre: string): Promise<Array<Game>>;
    getTopRatedGames(limit: bigint): Promise<Array<Game>>;
}
