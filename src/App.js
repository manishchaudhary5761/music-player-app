import React, { useState } from "react";
import AllSongs from "./components/AllSongs";
import SongCard from "./components/SongCard";
import Playlist from "./components/Playlist";
import ThemeToggle from "./components/ThemeToggle";
import "./style.css";

// Example song list
const initialSongs = [
  {
    id: 1,
    name: "Song One",
    artist: "Artist A",
    img: "/images/song1.jpg",
    genre: "pop",
    src: "/songs/song1.mp3",
  },
  {
    id: 2,
    name: "Song Two",
    artist: "Artist B",
    img: "/images/song2.jpg",
    genre: "rock",
    src: "/songs/song2.mp3",
  },
  {
    id: 3,
    name: "Song Three",
    artist: "Artist C",
    img: "/images/song3.jpg",
    genre: "pop",
    src: "/songs/song3.mp3",
  },
];

function App() {
  const [songs] = useState(initialSongs);
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [playlists, setPlaylists] = useState({});
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  const playNext = () => {
    setCurrentSongIndex((prev) => (prev + 1) % songs.length);
  };

  const playPrev = () => {
    setCurrentSongIndex((prev) => (prev === 0 ? songs.length - 1 : prev - 1));
  };

  const addToPlaylist = (playlistName, song) => {
    setPlaylists((prev) => {
      const list = prev[playlistName] || [];
      return { ...prev, [playlistName]: [...list, song] };
    });
  };

  return (
    <div className={`app ${theme}`}>
      <header>
        <h1>Music Player React</h1>
        <ThemeToggle toggleTheme={toggleTheme} />
      </header>

      <div className="container">
        <AllSongs songs={songs} setCurrentSongIndex={setCurrentSongIndex} />
        <SongCard
          song={songs[currentSongIndex]}
          playNext={playNext}
          playPrev={playPrev}
          addToPlaylist={addToPlaylist}
        />
        <Playlist
          playlists={playlists}
          setCurrentSongIndex={setCurrentSongIndex}
        />
      </div>
    </div>
  );
}

export default App;
