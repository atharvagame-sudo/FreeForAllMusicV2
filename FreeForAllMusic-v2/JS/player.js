// ===========================================
// FreeForAllMusic V2
// Player
// ===========================================
const cover = document.getElementById("cover");
const songTitle = document.getElementById("songTitle");
const artist = document.getElementById("artist");

const playPause = document.getElementById("playPause");

const progress = document.getElementById("progress");

const currentTime = document.getElementById("currentTime");

const duration = document.getElementById("duration");

const volume = document.getElementById("volume");
let player = null;
let playerReady = false;

let currentSong = null;
let isPlaying = false;

// ===========================================
// YouTube Ready
// ===========================================

function onYouTubeIframeAPIReady() {

    player = new YT.Player("player", {

        height: "1",
        width: "1",

        playerVars: {

            autoplay: 1,
            controls: 0,
            rel: 0,
            playsinline: 1

        },

        events: {

            onReady: () => {

                playerReady = true;

                console.log("✅ Player Ready");

            },

            onStateChange

        }

    });

}

window.onYouTubeIframeAPIReady =
onYouTubeIframeAPIReady;

// ===========================================
// Play Song
// ===========================================

function playSong(song) {

    if (!playerReady) return;

    currentSong = song;

    addRecentlyPlayed(song);

    // Update UI

    cover.src =
        song.snippet.thumbnails.high.url;

    songTitle.textContent =
        song.snippet.title;

    artist.textContent =
        song.snippet.channelTitle;

    currentTime.textContent = "0:00";
    duration.textContent = "0:00";
    progress.value = 0;

    // Play

    player.loadVideoById(song.id.videoId);

}

window.playSong = playSong;

// ===========================================
// State
// ===========================================

function onStateChange(event) {

    if (event.data === YT.PlayerState.PLAYING) {

        isPlaying = true;

        playPause.innerHTML =
        '<i class="fa-solid fa-pause"></i>';

    }

    if (event.data === YT.PlayerState.PAUSED) {

        isPlaying = false;

        playPause.innerHTML =
        '<i class="fa-solid fa-play"></i>';

    }

}

// ===========================================
// Controls
// ===========================================

playPause.onclick = () => {

    if (!playerReady) return;

    if (player.getPlayerState() ===
        YT.PlayerState.PLAYING) {

        player.pauseVideo();

    } else {

        player.playVideo();

    }

};

// ===========================================
// Volume
// ===========================================

volume.oninput = () => {

    if (!playerReady) return;

    player.setVolume(volume.value);

};

// ===========================================
// Progress
// ===========================================

progress.oninput = () => {

    if (!playerReady) return;

    const seek =
        (progress.value / 100) *
        player.getDuration();

    player.seekTo(seek, true);

};

// ===========================================
// Update
// ===========================================

setInterval(() => {

    if (!playerReady) return;

    if (player.getPlayerState() !==
        YT.PlayerState.PLAYING)
        return;

    const current =
        player.getCurrentTime();

    const total =
        player.getDuration();

    if (!total) return;

    progress.value =
        (current / total) * 100;

    currentTime.textContent =
        formatTime(current);

    duration.textContent =
        formatTime(total);

}, 250);

// ===========================================

function formatTime(sec) {

    sec = Math.floor(sec);

    const m =
        Math.floor(sec / 60);

    const s =
        sec % 60;

    return `${m}:${s.toString().padStart(2,"0")}`;

}