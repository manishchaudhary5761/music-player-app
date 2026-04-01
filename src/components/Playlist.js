import React from "react";

function Playlist({ playlists, setCurrentSongIndex }) {
  return (
    <div className="playlist">
      <h2>Playlists</h2>
      {Object.keys(playlists).map((name) => (
        <div key={name}>
          <h3>{name}</h3>
          <ul>
            {playlists[name].map((song, index) => (
              <li key={song.id} onClick={() => setCurrentSongIndex(index)}>
                {song.name}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default Playlist;
