import SearchBar from "./SearchBar.jsx";
import GameCard from "./GameCard.jsx";
import { useState } from 'react';

function GameCatalog({ games }) {
  // TODO: dodać stan wyszukiwarki (useState)
  // TODO: przekazać searchText i onSearchChange do SearchBar
  // TODO: wyfiltrować gry po tytule (filter)
  // TODO: wyświetlić wszystkie gry zamiast jednej (map)

  const [SearchText,setSearchText] = useState("");

  function OnSearchChange(TextValue){
  setSearchText(TextValue);
  }

  const FILTERED_GAMES = games.filter((GAME_UNIT) =>
     GAME_UNIT.title.toLowerCase().includes(SearchText.toLowerCase()))

  return (
    <div className="game-catalog">
      <SearchBar SearchText={SearchText} onSearchChange={OnSearchChange} />
      <div className="row game-list">
        <div className="col-12 col-md-6 col-lg-4">
          {FILTERED_GAMES.map((GAME_UNIT) =>(<GameCard key={GAME_UNIT.id} game={GAME_UNIT}/>))}
         
        </div>
      </div>
    </div>
  );
}

export default GameCatalog;
