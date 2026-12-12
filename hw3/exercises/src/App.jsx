import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import Characters from "./pages/Characters";
import Species from "./pages/Species";
import Locations from "./pages/Locations";

export default function App() {
  return (
    <BrowserRouter>
      <nav
        style={{
          padding: "1rem",
          display: "flex",
          gap: "1rem",
          background: "#282c34",
        }}
      >
        <Link to="/home">Home</Link>
        <Link to="/characters">Characters</Link>
        <Link to="/species">Species</Link>
        <Link to="/locations">Locations</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/characters" element={<Characters />} />
        <Route path="/species" element={<Species />} />
        <Route path="/locations" element={<Locations />} />
      </Routes>
    </BrowserRouter>
  );
}