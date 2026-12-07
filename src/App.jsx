import { useState } from "react";
import LandingPage from "./components/LandingPage.jsx";
import MunchkinBoard from "./components/munchkinboard.jsx";
import SpriteGallery from "./components/SpriteGallery.jsx";

const showGallery = new URLSearchParams(window.location.search).has("sprites");

export default function App() {
  const [gameSetup, setGameSetup] = useState(null);

  if (showGallery) return <SpriteGallery />;

  if (!gameSetup) {
    return <LandingPage onStart={setGameSetup} />;
  }

  return <MunchkinBoard gameSetup={gameSetup} onBackToMenu={() => setGameSetup(null)} />;
}
