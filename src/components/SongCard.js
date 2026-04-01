import React, { useRef, useEffect } from "react";

function SongCard({ song, playNext, playPrev, addToPlaylist }) {
  const audioRef = useRef(null);

  useEffect(() => {
    audioRef.current.load();
    audioRef.current.play().catch(() => {});
  }, [song]);

  return (
    <div className="song-card">
      <img src={song.img} alt={song.name} />
      <h3>{song.name}</h3>
      <p>{song.artist}</p>
      <audio ref={audioRef} controls>
        <source src={song.src} type="audio/mp3" />
      </audio>
      <div className="controls">
        <button onClick={playPrev}>Prev</button>
        <button onClick={playNext}>Next</button>
        <button onClick={() => addToPlaylist("My Playlist", song)}>
          Add to Playlist
        </button>
      </div>
    </div>
  );
}

export default SongCard;
