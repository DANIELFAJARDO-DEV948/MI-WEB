// CONFIGURA AQUÍ TUS CANCIONES Y FOTOS
const playlist = [
    
    
  {
    title: "we belong together",
    artist: "de mi,para ti",
    audioSrc: "music/we1.mp3",
    discPhoto: "img/we.png",
    bgPhoto: "img/we.png"
  },
  {
    title: "my kind of woman",
    artist: "eres mi chica ideal",
    audioSrc: "music/kind1.mp3",
    discPhoto: "img/kind.png",
    bgPhoto: "img/kind.png"
  },
  {
    title: "can't take my eyes off you",
    artist: "no puedo apartar los ojos de ti",
    audioSrc: "music/eyes.mp3",
    discPhoto: "img/eyes.png",
    bgPhoto: "img/eyes.png"
  },
  {
    title: "coming up roses",
    artist: "solo estamos tu y yo",
    audioSrc: "music/roses.mp3",
    discPhoto: "img/roses.png",
    bgPhoto: "img/roses.png"
  },
  {
    title: "i wanna be yours",
    artist: "soy tuyo,o como se dice...",
    audioSrc: "music/wanna.mp3",
    discPhoto: "img/wanna.png",
    bgPhoto: "img/wanna.png"
  },
  {
    title: "Wi$h Li$h",
    artist: "por que te gusta",
    audioSrc: "music/tylor.mp3",
    discPhoto: "img/tylor.png",
    bgPhoto: "img/tylor.png"
  },
  {
    title: "come back",
    artist: "dejame ser tu tonto",
    audioSrc: "music/come.mp3",
    discPhoto: "img/come.png",
    bgPhoto: "img/come.png"
  },
   {
    title: "lo que siento",
    artist: "lo que siento por ti",
    audioSrc: "music/cuco.mp3",
    discPhoto: "img/cuco.png",
    bgPhoto: "img/cuco.png"
  },
  {
    title: "melting",
    artist: "fuera de lo comun",
    audioSrc: "music/kali.mp3",
    discPhoto: "img/kali.png",
    bgPhoto: "img/kali.png"
  },
   {
    title: "stand by me",
    artist: "quedate a mi lado",
    audioSrc: "music/stand.mp3",
    discPhoto: "img/stand.png",
    bgPhoto: "img/stand.png"
  },
  {
    title: "put your head on my shoulder ",
    artist: "tu y yo nos enamoraremos",
    audioSrc: "music/put.mp3",
    discPhoto: "img/put.png",
    bgPhoto: "img/put.png"
  },
{
 title: "can't help falling in love",
    artist: "no puedo evitar  enamorarme de ti",
    audioSrc: "music/elvis.mp3",
    discPhoto: "img/elvis.png",
    bgPhoto: "img/elvis.png"
},
{
 title: "risk it all",
    artist: "haria lo que fuera por ti",
    audioSrc: "music/bruno.mp3",
    discPhoto: "img/bruno.png",
    bgPhoto: "img/bruno.png"
},
{
 title: "amor de siempre",
    artist: "te quiero,me gustas",
    audioSrc: "music/cuco2.mp3",
    discPhoto: "img/cuco2.png",
    bgPhoto: "img/cuco2.png"
   },
   {
 title: "nQlado",
    artist: "te quiero,me gustas",
    audioSrc: "music/encu.mp3",
    discPhoto: "img/encu.png",
    bgPhoto: "img/encu.png"
   },
   {
 title: "Reyna pepiada",
    artist: "te quiero,me gustas",
    audioSrc: "music/reyna.mp3",
    discPhoto: "img/reyna.png",
    bgPhoto: "img/reyna.png"
   } 
 ]  
2
;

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
const progressSlider = document.getElementById("progress-slider");
const sliderFill = document.getElementById("slider-fill");
const timeCurrent = document.getElementById("time-current");
const timeTotal = document.getElementById("time-total");

function syncSliderFill(percent) {
    const safePercent = Math.max(0, Math.min(100, percent));
    progressSlider.value = safePercent;
    sliderFill.style.width = `${safePercent}%`;
}

audio.addEventListener("loadedmetadata", () => {
    if (!Number.isNaN(audio.duration)) {
        timeTotal.textContent = formatTime(audio.duration);
    }
});

audio.addEventListener("timeupdate", () => {
    if (!Number.isNaN(audio.duration) && audio.duration > 0) {
        const pct = (audio.currentTime / audio.duration) * 100;
        syncSliderFill(pct);
        timeCurrent.textContent = formatTime(audio.currentTime);
        timeTotal.textContent = formatTime(audio.duration);
    }
});

progressSlider.addEventListener("input", () => {
    const pct = Number(progressSlider.value);
    sliderFill.style.width = `${pct}%`;
    if (!Number.isNaN(audio.duration) && audio.duration > 0) {
        audio.currentTime = (pct / 100) * audio.duration;
    }
});

// Cuando cambies de canción, reinicia así:
// syncSliderFill(0);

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
        progressSlider.value = progressPercent;

        currentTimeEl.textContent = formatTime(audio.currentTime);
        durationEl.textContent = formatTime(audio.duration);
    }
});

progressSlider.addEventListener("input", () => {
    if (audio.duration) {
        const seekTime = (progressSlider.value / 100) * audio.duration;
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
