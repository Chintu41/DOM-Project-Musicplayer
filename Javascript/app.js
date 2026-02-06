//App Starts
// Run this when HTML is fully loaded
window.addEventListener("DOMContentLoaded", () => {
  loadSong(currentIndex);      // Load first song
  renderPlaylist(songs);       // Show all songs
});

// SEARCH LOGIC
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const canvas = document.getElementById("waveCanvas");
const ctx = canvas.getContext("2d");


// Main search function
function performSearch() {
  // Get user input
  const query = searchInput.value.trim().toLowerCase();

  // If input is empty → show all songs
  if (query === "") {
    renderPlaylist(songs);
    return;
  }

  // Filter songs by title or artist
  const filteredSongs = songs.filter(song =>
    song.title.toLowerCase().includes(query) ||
    song.artist.toLowerCase().includes(query)
  );

  // If nothing matches
  if (filteredSongs.length === 0) {
    document.getElementById("songList").innerHTML =
      "<li>No songs found</li>";
    return;
  }

  // Show matching songs
  renderPlaylist(filteredSongs);
}

// Click search button
searchBtn.addEventListener("click", performSearch);

// Press Enter to search
searchInput.addEventListener("keydown", e => {
  if (e.key === "Enter") performSearch();
});

// AUDIO EVENTS (UI SYNC)
// When song starts playing
audio.onplay = () => {
  document.getElementById("playBtn").textContent = "⏸";
};
// When song pauses
audio.onpause = () => {
  document.getElementById("playBtn").textContent = "▶";
};

// When song ends → play next song
audio.onended = () => {
  if (isRepeat) {
    loadSong(currentIndex);
    audio.play();
    return;
  }
  if (isShuffle) {
    currentIndex = getRandomIndex();
  } else {
    currentIndex = (currentIndex + 1) % songs.length;
  }

  loadSong(currentIndex);
  renderPlaylist(songs);
  audio.play();
};
function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

let t = 0;

function drawWaves() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const playing = !audio.paused; // animate only when playing
  if (playing) t += 0.03;

  for (let j = 0; j < 5; j++) {
    ctx.beginPath();
    ctx.lineWidth = 2;
    ctx.strokeStyle = `rgba(29,185,84,${0.4 - j * 0.1})`;

    for (let x = 0; x < canvas.width; x++) {
      const y =
        canvas.height / 2 +
        Math.sin(x * 0.01 + t + j) * (40 + j * 20);

      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }

    ctx.stroke();
  }

  requestAnimationFrame(drawWaves);
}

drawWaves();

