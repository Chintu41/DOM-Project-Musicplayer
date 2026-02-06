// Live search while typing in the input box
document.getElementById("searchInput").oninput = e => {

  // Get typed search text (lowercase for case-insensitive search)
  const q = e.target.value.toLowerCase();

  // If input is empty, show all songs
  if (!q) {
    renderPlaylist(songs);
    return;
  }

  // Filter songs by title or artist
  e.preventDefault();
  const filtered = songs.filter(song =>
    song.title.toLowerCase().includes(q) ||
    song.artist.toLowerCase().includes(q)
  );


  // Update playlist with filtered results
  renderPlaylist(filtered);
};
