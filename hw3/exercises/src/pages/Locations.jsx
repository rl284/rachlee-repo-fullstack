import { useEffect, useState } from "react";
import { getLocations } from "../api/rickAndMorty";

export default function Locations() {
  const [locationCounts, setLocationCounts] =
    useState({});

  useEffect(() => {
    async function load() {
      const locations = await getLocations();

      const counts = {};

      locations.forEach((location) => {
        const type =
          location.type || "Unknown";

        counts[type] = (counts[type] || 0) + 1;
      });

      setLocationCounts(counts);
    }

    load();
  }, []);

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Locations by Type</h1>

      {Object.entries(locationCounts).map(
        ([type, count]) => (
          <div
            key={type}
            style={{
              marginBottom: "1rem",
              border: "1px solid gray",
              padding: "1rem",
            }}
          >
            <strong>{type}</strong>: {count}
          </div>
        )
      )}
    </div>
  );
}