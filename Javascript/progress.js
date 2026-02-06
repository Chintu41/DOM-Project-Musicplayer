// PROGRESS BAR, TIME & VOLUME
// Get UI elements
const progressBar = document.getElementById("progressBar");
const currentTimeEl = document.getElementById("currentTime");
const durationEl = document.getElementById("duration");
const volumeSlider = document.getElementById("volume");

//DEFAULT SETTINGS
// Set default volume (70%)
audio.volume = 0.7;
volumeSlider.value = 0.7;
// UPDATE TIME & PROGRESS
// Runs continuously while audio plays
audio.ontimeupdate = () => {
  // Update progress bar (0–100)
  progressBar.value =
    (audio.currentTime / audio.duration) * 100 || 0;
  // Update time display
  currentTimeEl.textContent = formatTime(audio.currentTime);
  durationEl.textContent = formatTime(audio.duration);
};
// SEEK AUDIO
// Jump to position when user drags progress bar
progressBar.oninput = () => {
  audio.currentTime =
    (progressBar.value / 100) * audio.duration;
};
// VOLUME CONTROL
// Change volume when slider moves
volumeSlider.oninput = () => {
  audio.volume = volumeSlider.value;
};
// FORMAT TIME (seconds → mm:ss)
function formatTime(time) {
  if (!time || isNaN(time)) return "0:00";
  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60);
  return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
}
