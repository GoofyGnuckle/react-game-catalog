import { useState } from 'react';

function GameCard({ game }) {
  // TODO: wyświetlić obraz, gatunek, rok, cenę i opis gry

  const [ShowingDetails,SetShowingDetails] = useState(false);

//<h6>{game.year} - {game.genre}</h6>
//<img src={game.image} alt={game.title}/>
//<p>{game.description}</p> 

 var Description = <><h6>{game.year} - {game.genre}</h6>
<img src={game.image} alt={game.title}/>
<p><i>{game.description}</i></p></>; 

if (!ShowingDetails){
  Description = <></>
}

function DetailsClicked() {
  SetShowingDetails(!ShowingDetails);
}
  

  return (
    <div className="card game-card">
      <div className="card-body">
        <h5 className="card-title game-card-title">{game.title}</h5>
        <button className="btn btn-primary" onClick={DetailsClicked}>Szczegóły</button>
         
         {Description}

      </div>
    </div>
  );
}

export default GameCard;
