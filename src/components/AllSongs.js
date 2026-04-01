import React, { useState } from "react";

function AllSongs({ songs, setCurrentSongIndex }) {
  const [genre, setGenre] = useState("all");

  const filteredSongs =
    genre === "all" ? songs : songs.filter((s) => s.genre === genre);

  return (
    <div className="all-songs">
      <h2>All Songs</h2>
      <select onChange={(e) => setGenre(e.target.value)}>
        <option value="all">All</option>
        <option value="pop">Pop</option>
        <option value="rock">Rock</option>
      </select>
      <ul>
        {filteredSongs.map((song, index) => (
          <li key={song.id} onClick={() => setCurrentSongIndex(index)}>
            {song.name} - {song.artist}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AllSongs;
