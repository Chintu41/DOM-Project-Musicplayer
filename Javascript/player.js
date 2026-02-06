// GLOBAL AUDIO SETUP
window.isRepeat = false;
const repeatBtn = document.getElementById("repeatBtn");
repeatBtn.onclick = () => {
  isRepeat = !isRepeat;
  repeatBtn.classList.toggle("active");
  console.log("Repeat:", isRepeat);
};
// Get audio element and make it globally accessible
window.audio = document.getElementById("audio");
// Track current song index
window.currentIndex = 0;
// Load a song using its index in the songs array
window.isShuffle = false;
function getRandomIndex() {
  if (songs.length <= 1) return 0;
  let rand;
  do {
    rand = Math.floor(Math. random() * songs.length);
  } while (rand === currentIndex);

  return rand;
}

window.loadSong = function (index) {
  const song = songs[index];   // Get song object

  audio.src = song.src;        // Set audio file
  document.getElementById("title").textContent = song.title;
  document.getElementById("artist").textContent = song.artist;
  document.getElementById("cover").src = song.cover;
};
// PLAY / PAUSE BUTTON
const playBtn = document.getElementById("playBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const speedControl = document.getElementById("speedControl");
const speedValue = document.getElementById("speedValue");
const shuffleBtn = document.getElementById("shuffleBtn");


// Safe play function to avoid browser errors
function safePlay() {
  audio.play().catch(err => {
    console.error("Play error:", err);
    alert("Audio blocked or file missing");
  });
}

playBtn.onclick = () => {
  if (audio.paused) {
    audio.play();
  } else {
    audio.pause();
  }
};
audio.addEventListener("play", () => {
  playBtn.textContent = "⏸";
});

audio.addEventListener("pause", () => {
  playBtn.textContent = "▶";
});

nextBtn.onclick = () => {

  if (isShuffle) {
    currentIndex = getRandomIndex();
  } else {
    currentIndex = (currentIndex + 1) % songs.length;
  }

  loadSong(currentIndex);
  renderPlaylist(songs);
  audio.play();
};


// PREVIOUS SONG
prevBtn.onclick = () => {
  if (isShuffle) {
    currentIndex = getRandomIndex();
  } else {
    currentIndex = (currentIndex - 1 + songs.length) % songs.length;
  }

  loadSong(currentIndex);
  renderPlaylist(songs);
  audio.play();
};

shuffleBtn.onclick = () => {
  isShuffle = !isShuffle;
  shuffleBtn.classList.toggle("active");
  console.log("Shuffle:", isShuffle);
};

// Triggered if audio file fails to load
audio.onerror = () => {
  console.error("Audio load failed:", audio.src);
};
