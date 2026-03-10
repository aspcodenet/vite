import { useEffect, useState } from "react";

export function Player() {
    const [players,setPlayers] = useState([]);

    useEffect(() => {
        fetch('http://localhost:3000/api/players')
            .then(response => response.json())
            .then(data => setPlayers(data));
    }, []);
  return (
    <div>

      <h1>Player</h1>
      {players.map((player) => {
        return <div key={player.id}>{player.name}</div>
      })}

    </div>
  )
}
