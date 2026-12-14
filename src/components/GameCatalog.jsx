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
  
  
  const ROW_LENGTH = 3;
  var ROWS = [];

  for (let i = 0; i < FILTERED_GAMES.length; i += ROW_LENGTH){
    ROWS.push(FILTERED_GAMES.slice(i,i+ROW_LENGTH));
  }

  //{FILTERED_GAMES.map((GAME_UNIT) =>(<GameCard key={GAME_UNIT.id} game={GAME_UNIT}/>))}

  return (
    <div className="game-catalog">
      <SearchBar SearchText={SearchText} onSearchChange={OnSearchChange} />
      <div className="row game-list">
        <div className="col-12 col-md-6 col-lg-4">
          <table>
          {ROWS.map((ROW,ROWINDEX) => (
          <tr key={ROWINDEX}>
            {ROW.map((GAME_UNIT) => (<td><GameCard key={GAME_UNIT.id} game={GAME_UNIT}/></td>))}
          </tr> 
          ))}


         </table>
        </div>
      </div>
    </div>
  );
}

export default GameCatalog;
