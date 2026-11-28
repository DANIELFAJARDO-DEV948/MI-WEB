// CONFIGURA AQUÍ TUS CANCIONES Y FOTOS
const playlist = [
    {
        title: "reyna pepiada",
        artist: "Para ti ✨",
        audioSrc: "music/alvaro.mp3",     // Nombre exacto de tu archivo mp3
        discPhoto: "img/alvaro.png",       // Foto que va en el centro del disco
        bgPhoto: "img/alvaro.png"         // Foto o collage de fondo
    },
    {
        title: "Segunda Canción",
        artist: "Me recuerda a ti",
        audioSrc: "cancion2.mp3",
        discPhoto: "foto2.jpg",
        bgPhoto: "fondo2.jpg"
    }
];

let currentIndex = 0;
let isPlaying = false;

const audio = document.getElementById("audio-player");
const vinyl = document.getElementById("vinyl");
const playBtn = document.getElementById("play-btn");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const songTitle = document.getElementById("song-title");
const songArtist = document.getElementById("song-artist");
const discPhoto = document.getElementById("disc-photo");
const bgCover = document.getElementById("bg-cover");
const progressBar = document.getElementById("progress-bar");
const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");

function loadTrack(index) {
    const track = playlist[index];
    songTitle.textContent = track.title;
    songArtist.textContent = track.artist;
    audio.src = track.audioSrc;
    discPhoto.src = track.discPhoto;
    bgCover.style.backgroundImage = `url('${track.bgPhoto}')`;
}

function togglePlay() {
    if (isPlaying) {
        audio.pause();
        vinyl.classList.remove("playing");
        playBtn.textContent = "▶";
    } else {
        audio.play();
        vinyl.classList.add("playing");
        playBtn.textContent = "❚❚";
    }
    isPlaying = !isPlaying;
}

playBtn.addEventListener("click", togglePlay);

prevBtn.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + playlist.length) % playlist.length;
    loadTrack(currentIndex);
    if (isPlaying) {
        audio.play();
        vinyl.classList.add("playing");
    }
});

nextBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % playlist.length;
    loadTrack(currentIndex);
    if (isPlaying) {
        audio.play();
        vinyl.classList.add("playing");
    }
});

// Actualizar barra de progreso y tiempos
audio.addEventListener("timeupdate", () => {
    if (audio.duration) {
        const progressPercent = (audio.currentTime / audio.duration) * 100;
        progressBar.value = progressPercent;

        currentTimeEl.textContent = formatTime(audio.currentTime);
        durationEl.textContent = formatTime(audio.duration);
    }
});

progressBar.addEventListener("input", () => {
    if (audio.duration) {
        const seekTime = (progressBar.value / 100) * audio.duration;
        audio.currentTime = seekTime;
    }
});

// Pasar a la siguiente canción automáticamente al terminar
audio.addEventListener("ended", () => {
    nextBtn.click();
});

function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

// Cargar la primera canción al iniciar
loadTrack(currentIndex);