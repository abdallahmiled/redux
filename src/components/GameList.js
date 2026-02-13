import React from 'react'
import { useSelector } from 'react-redux'
import GameCard from './GameCard';
import AddGame from './AddGame';

function GameList() {
  const games = useSelector((state) => state.game.gamelist);
  console.log(games);

  return (
    <>
    <div style={{display:'flex',justifyContent:"center",marginTop:"100px"}}>
      <AddGame/>
    </div>
    <div className='parent'>
      {games.map((el) => <GameCard el={el} />
      )}
    </div>
    </>
    
  );
}

export default GameList;
