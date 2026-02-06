// LIKE / UNLIKE SONG FEATURE
// Get the like button
const likeBtn = document.getElementById("likeBtn");
// Load liked song IDs from localStorage
// If nothing exists, start with an empty array
let liked = JSON.parse(localStorage.getItem("liked")) || [];
// When like button is clicked
likeBtn.onclick = () => {
  // Get current song ID
  const id = songs[currentIndex].id;
  // If song is already liked → unlike it
  if (liked.includes(id)) {
    // Remove song ID from liked list
    liked = liked.filter(x => x !== id);
    // Change icon to empty heart
    likeBtn.textContent = "♡";
  } else {
    // Like the song
    liked.push(id);
    // Change icon to filled heart
    likeBtn.textContent = "🤍";
  }
  // Save updated liked list to localStorage
  localStorage.setItem("liked", JSON.stringify(liked));
};
