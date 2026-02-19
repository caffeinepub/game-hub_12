import Map "mo:core/Map";
import Text "mo:core/Text";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Order "mo:core/Order";

actor {
  type Game = {
    id : Nat;
    title : Text;
    description : Text;
    genre : Text;
    thumbnail : Text;
    rating : Float;
  };

  module Game {
    public func compareByRating(game1 : Game, game2 : Game) : Order.Order {
      if (game1.rating > game2.rating) {
        #greater;
      } else if (game1.rating < game2.rating) {
        #less;
      } else {
        #equal;
      };
    };
  };

  let games = Map.empty<Nat, Game>();
  var nextId = 0;

  public shared ({ caller }) func addGame(title : Text, description : Text, genre : Text, thumbnail : Text, rating : Float) : async () {
    let game : Game = {
      id = nextId;
      title;
      description;
      genre;
      thumbnail;
      rating;
    };
    games.add(nextId, game);
    nextId += 1;
  };

  public query ({ caller }) func getGame(id : Nat) : async Game {
    switch (games.get(id)) {
      case (null) { Runtime.trap("Game does not exist") };
      case (?game) { game };
    };
  };

  public query ({ caller }) func getGamesByGenre(genre : Text) : async [Game] {
    let filteredGames = games.values().filter(
      func(game) { Text.equal(game.genre, genre) }
    );
    filteredGames.toArray();
  };

  public query ({ caller }) func getAllGames() : async [Game] {
    games.values().toArray();
  };

  public query ({ caller }) func getTopRatedGames(limit : Nat) : async [Game] {
    let allGames = games.values().toArray();
    let sortedGames = allGames.sort(Game.compareByRating);
    let size = sortedGames.size();
    if (size <= limit) {
      sortedGames;
    } else {
      Array.tabulate<Game>(limit, func(i) { sortedGames[i] });
    };
  };
};
