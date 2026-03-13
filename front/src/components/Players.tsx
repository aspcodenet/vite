import { useEffect, useState } from "react";

export function Player() {
    const [players,setPlayers] = useState([]);
    const [users,setUsers] = useState([]);


    useEffect(() => {
        fetch('https://fakestoreapi.com/products')
            .then(response => response.json())
            .then(data => setPlayers(data));
        fetch("https://graphqlzero.almansi.me/api", {
  "method": "POST",
  "headers": { "content-type": "application/json" },
  "body": JSON.stringify({
    query: `{
      user(id: 1) {
    posts {
      data {
        id
        title
      }
    }
  }
    }`
  })
})
            .then(response => response.json())
            .then(data => setUsers(data.data.user.posts.data));

    }, []);
  return (
    <div>

      <h1>Player</h1>
        <ul>
            {players.map((player: any) => (
                <li key={player.id}>{player.title}</li>
            ))}
        </ul>
        <ul>
            {users.map((user: any) => (
                <li key={user.id}>{user.title} </li>
            ))}
        </ul>
    </div>
  )
}
