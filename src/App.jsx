import { useState } from "react";
import LandingPage from "./components/LandingPage.jsx";
import MunchkinBoard from "./components/munchkinboard.jsx";
import OnlineLobby from "./components/OnlineLobby.jsx";

const hasSavedOnlineSession = () => !!localStorage.getItem("munchkin-online-session");
import SpriteGallery from "./components/SpriteGallery.jsx";

const showGallery = new URLSearchParams(window.location.search).has("sprites");

export default function App() {
  const [gameSetup, setGameSetup] = useState(null);
  const [online, setOnline] = useState(hasSavedOnlineSession);

  if (showGallery) return <SpriteGallery />;
  if (online) return <OnlineLobby onBackToMenu={() => setOnline(false)} />;
  if (!gameSetup) return <LandingPage onStart={setGameSetup} onPlayOnline={() => setOnline(true)} />;
  return <MunchkinBoard gameSetup={gameSetup} onBackToMenu={() => setGameSetup(null)} />;
}
