window.renderPlaylist = function (list) {
  const songList = document.getElementById("songList");
  if (!songList) return;

  songList.innerHTML = "";

  list.forEach(song => {
    const li = document.createElement("li");
    li.className = "song-card";
    li.id = `song-${song.id}`;

    // Find real index
    const realIndex = songs.findIndex(s => s.id === song.id);

    if (realIndex === currentIndex) {
      li.classList.add("active");
    }

    li.innerHTML = `
      <img src="${song.cover}" alt="${song.title}" />
      <div class="song-meta">
        <div class="song-title">${song.title}</div>
        <div class="song-artist">by ${song.artist}</div>
      </div>
    `;

    li.onclick = () => {
      currentIndex = realIndex;
      loadSong(currentIndex);
      audio.play();
      renderPlaylist(list);
    };

    songList.appendChild(li);
  });
};
