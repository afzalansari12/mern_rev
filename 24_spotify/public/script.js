
const audioPlayer = document.getElementById("audioPlayer");

const playBtn = document.getElementById("playBtn");
const pauseBtn = document.getElementById("pauseBtn");

const songList = document.getElementById("songList");

const songTitle = document.getElementById("songTitle");
const artistName = document.getElementById("artistName");

const uploadForm = document.getElementById("uploadForm");
const uploadMessage = document.getElementById("uploadMessage");

let currentSong = null;

// Fetch songs from backend
const fetchSongs = async () => {
    try {
        const response = await fetch("/songs");
        const data = await response.json();

        songList.innerHTML = "";

        const songs = data.songs.filter(song => song.audioUrl);

        if (songs.length === 0) {
            songList.innerHTML = "No songs available. Upload a song!";
            return;
        }

        songs.forEach(song => {
            const div = document.createElement("div");

            div.className = "song";

            div.innerHTML = `
                <strong>${song.title}</strong>
                <p>${song.artist}</p>
            `;

            div.addEventListener("click", () => {
                selectSong(song);
            });

            songList.appendChild(div);
        });

    } catch (error) {
        songList.innerHTML = "Unable to load songs.";
        console.error(error);
    }
};

// Select a song
const selectSong = (song) => {
    currentSong = song;

    audioPlayer.src = song.audioUrl;

    songTitle.textContent = song.title;
    artistName.textContent = song.artist;

    audioPlayer.load();

    audioPlayer.play().catch(error => {
        console.error("Playback failed:", error);
    });
};

// Play button
playBtn.addEventListener("click", () => {
    if (currentSong) {
        audioPlayer.play();
    } else {
        alert("Please select a song first!");
    }
});

// Pause button
pauseBtn.addEventListener("click", () => {
    audioPlayer.pause();
});

// Upload song
uploadForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    try {
        uploadMessage.textContent = "Uploading...";

        const formData = new FormData(uploadForm);

        const response = await fetch("/upload", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Upload failed");
        }

        uploadMessage.textContent = "Song uploaded successfully!";

        uploadForm.reset();

        fetchSongs();

    } catch (error) {
        uploadMessage.textContent = error.message;
    }
});

// Load songs when page opens
fetchSongs();
