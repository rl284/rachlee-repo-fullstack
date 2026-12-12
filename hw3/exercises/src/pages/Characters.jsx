import { useEffect, useState } from "react";
import { getFirst100Characters } from "../api/rickAndMorty";

export default function Characters() {
  const [characters, setCharacters] = useState([]);

  useEffect(() => {
    getFirst100Characters().then(setCharacters);
  }, []);

  return (
    <div style={{ padding: "2rem" }}>
      <h1>First 100 Characters</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fill,minmax(250px,1fr))",
          gap: "1rem",
        }}
      >
        {characters.map((character) => (
          <div
            key={character.id}
            style={{
              border: "1px solid gray",
              padding: "1rem",
            }}
          >
            <img
              src={character.image}
              alt={character.name}
              width="100%"
            />

            <h3>{character.name}</h3>

            <p>
              <strong>Species:</strong>{" "}
              {character.species}
            </p>

            <p>
              <strong>Status:</strong>{" "}
              {character.status}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}