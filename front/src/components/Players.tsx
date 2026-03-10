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
        <ul>
            {players.map((player: any) => (
                <li key={player.id}>{player.namn}</li>
            ))}
        </ul>
    </div>
  )
}
