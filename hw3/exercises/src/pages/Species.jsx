import { useEffect, useState } from "react";
import { getFirst100Characters } from "../api/rickAndMorty";

export default function Species() {
  const [speciesData, setSpeciesData] = useState({});

  useEffect(() => {
    async function load() {
      const characters =
        await getFirst100Characters();

      const grouped = {};

      characters.forEach((character) => {
        if (!grouped[character.species]) {
          grouped[character.species] = [];
        }

        grouped[character.species].push(
          character.name
        );
      });

      setSpeciesData(grouped);
    }

    load();
  }, []);

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Species Breakdown</h1>

      {Object.entries(speciesData).map(
        ([species, names]) => (
          <div
            key={species}
            style={{
              marginBottom: "2rem",
              border: "1px solid gray",
              padding: "1rem",
            }}
          >
            <h2>
              {species} ({names.length})
            </h2>

            <ul>
              {names.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </div>
        )
      )}
    </div>
  );
}