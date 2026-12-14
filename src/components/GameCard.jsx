import { UseState } from "react";

function GameCard({ game }) {
  // TODO: wyświetlić obraz, gatunek, rok, cenę i opis gry

  const ShowingDetails = UseState(false);

  return (
    <div className="card game-card">
      <div className="card-body">
        <h5 className="card-title game-card-title">{game.title}</h5>
        <button className="btn btn-primary">Szczegóły</button>
        <h6>{game.year} - {game.genre}</h6>
        <img src={game.image} alt={game.title}/>
        <p>{game.description}</p>  


      </div>
    </div>
  );
}

export default GameCard;
