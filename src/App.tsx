
import { useState, type FormEvent } from "react";
import type { Player } from "./types";

function App() {
  // Store all players
  const [players, setPlayers] = useState<Player[]>([]);

  // Store the form inputs
  const [name, setName] = useState("");
  const [jerseyNumber, setJerseyNumber] = useState("");
  const [leagueAge, setLeagueAge] = useState("");

  // Add a new player
  function addPlayer(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const newPlayer: Player = {
      id: crypto.randomUUID(),
      displayName: name.trim(),
      jerseyNumber: jerseyNumber === ""
        ? undefined
        : Number(jerseyNumber),
      leagueAge: leagueAge === ""
        ? undefined
        : Number(leagueAge),
      active: true
    };

    setPlayers([...players, newPlayer]);

    // Clear the form
    setName("");
    setJerseyNumber("");
    setLeagueAge("");
  }

  return (
    <div className="app">
      <header>
        <h1>Dugout Assistant</h1>
        <p>Youth baseball pitching tracker</p>
      </header>

      <main>
        <h2>Team Roster</h2>

        <p>{players.length} players</p>

        <section className="roster">
          {players.map((player) => (
            <div className="player-card" key={player.id}>
              <h3>{player.displayName}</h3>

              <p>
                Jersey: {player.jerseyNumber ?? "N/A"}
              </p>

              <p>
                Age: {player.leagueAge ?? "N/A"}
              </p>

              <p>Active: {player.active ? "Yes" : "No"}</p>
            </div>
          ))}
        </section>

        <section className="add-player">
          <h2>Add Player</h2>

          <form onSubmit={addPlayer}>
            <label>
              Player Name
              <input
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
                placeholder="Enter player name"
              />
            </label>

            <label>
              Jersey Number
              <input
                type="number"
                value={jerseyNumber}
                onChange={(event) =>
                  setJerseyNumber(event.target.value)
                }
                min="0"
                placeholder="e.g. 14"
              />
            </label>

            <label>
              League Age
              <input
                type="number"
                value={leagueAge}
                onChange={(event) =>
                  setLeagueAge(event.target.value)
                }
                min="1"
                placeholder="e.g. 15"
              />
            </label>

            <button type="submit">
              Add Player
            </button>
          </form>
        </section>
      </main>
    </div>
  );
}

export default App;
