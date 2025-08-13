const playlist = [
    { title: "1", artist: "Artist A", src: "songs/song.1.mp3", duration: "3:48" },
    { title: "2", artist: "Artist B", src: "songs/song2.mp3", duration: "4:10" },
    { title: "3", artist: "Artist C", src: "songs/song3.mp3", duration: "2:55" },
    { title: "4", artist: "Artist A", src: "songs/song4.mp3", duration: "3:25" },
    { title: "5", artist: "Artist B", src: "songs/song5.mp3", duration: "4:10" },
    { title: "6", artist: "Artist A", src: "songs/song6.mp3", duration: "3:48" },
    { title: "7", artist: "Artist B", src: "songs/song7.mp3", duration: "4:10" },
    { title: "8", artist: "Artist C", src: "songs/song8.mp3", duration: "2:55" },
    { title: "9", artist: "Artist A", src: "songs/song9.mp3", duration: "3:25" },
    { title: "10", artist: "Artist B", src: "songs/song10.mp3", duration: "4:10" },
    { title: "11", artist: "Artist B", src: "songs/song11.mp3", duration: "4:10" }
];

const playlistContainer = document.getElementById("playlist");
const playPauseBtn = document.getElementById("playPauseBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const progressBar = document.getElementById("progressBar");
const currentTimeEl = document.getElementById("currentTime");
const durationEl = document.getElementById("duration");
const volumeSlider = document.getElementById("volumeSlider");

let currentSongIndex = 0;
let isPlaying = false;
const audio = new Audio();

function loadPlaylist() {
    playlist.forEach((song, index) => {
        const div = document.createElement("div");
        div.classList.add("song");
        div.innerHTML = `${song.title} - ${song.artist} (${song.duration})`;
        div.addEventListener("click", () => loadSong(index));
        playlistContainer.appendChild(div);
    });
}

function loadSong(index) {
    currentSongIndex = index;
    audio.src = playlist[index].src;
    playSong();
}

function playSong() {
    audio.play();
    isPlaying = true;
    playPauseBtn.textContent = "⏸";
}

function pauseSong() {
    audio.pause();
    isPlaying = false;
    playPauseBtn.textContent = "▶️";
}

playPauseBtn.addEventListener("click", () => {
    isPlaying ? pauseSong() : playSong();
});

prevBtn.addEventListener("click", () => {
    currentSongIndex = (currentSongIndex - 1 + playlist.length) % playlist.length;
    loadSong(currentSongIndex);
});

nextBtn.addEventListener("click", () => {
    currentSongIndex = (currentSongIndex + 1) % playlist.length;
    loadSong(currentSongIndex);
});

// Auto play next song after one finishes
audio.addEventListener("ended", () => {
    currentSongIndex = (currentSongIndex + 1) % playlist.length;
    loadSong(currentSongIndex);
});

audio.addEventListener("timeupdate", () => {
    progressBar.value = (audio.currentTime / audio.duration) * 100;
    currentTimeEl.textContent = formatTime(audio.currentTime);
    durationEl.textContent = formatTime(audio.duration);
});

progressBar.addEventListener("input", () => {
    audio.currentTime = (progressBar.value / 100) * audio.duration;
});

volumeSlider.addEventListener("input", () => {
    audio.volume = volumeSlider.value;
});

function formatTime(seconds) {
    if (isNaN(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

loadPlaylist();
loadSong(currentSongIndex);
