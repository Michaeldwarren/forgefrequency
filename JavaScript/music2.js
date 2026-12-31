
// FORGE FREQUENCY - VOLUME TWO MUSIC PLAYER

const songs = [
    {
        title: "Adult Child Mind",
        file: "Music/VolumeTwo/Adult_Child mind.mp3",
        artwork: "Images/VolumeTwo/Adultchildmind.png"
    },
    {
        title: "Blackened Repetition",
        file: "Music/VolumeTwo/BlackenedRepetition.mp3",
        artwork: "Images/VolumeTwo/BlackenedRepetition.png"
    },
    {
        title: "Blister",
        file: "Music/VolumeTwo/Blister.mp3",
        artwork: "Images/VolumeTwo/Blister.png"
    },
    {
        title: "Flickering Light",
        file: "Music/VolumeTwo/FlickeringLight.mp3",
        artwork: "Images/VolumeTwo/FlickeringLight.png"
    },
    {
        title: "Forest of Hype",
        file: "Music/VolumeTwo/Forestofhype.mp3",
        artwork: "Images/VolumeTwo/ForestofHype.png"
    },
    {
        title: "Hermit Hearts Paradise",
        file: "Music/VolumeTwo/HermitHeartsParadise.mp3",
        artwork: "Images/VolumeTwo/HermitHeartsParadise.png"
    },
    {
        title: "How Many Faces",
        file: "Music/VolumeTwo/Howmanyfaces.mp3",
        artwork: "Images/VolumeTwo/HowManyFaces.png"
    },
    {
        title: "Spark Me Up",
        file: "Music/VolumeTwo/Sparkmeup.mp3",
        artwork: "Images/VolumeTwo/SparkMeUp.png"
    },
    {
        title: "The Seed",
        file: "Music/VolumeTwo/Theseed.mp3",
        artwork: "Images/VolumeTwo/TheSeed.png"
    },
    {
        title: "The Wedge",
        file: "Music/VolumeTwo/Thewedge.mp3",
        artwork: "Images/VolumeTwo/thewedge.png"
    }
];


// FIND THE PLAYER AND SONG BUTTONS

const player = document.getElementById("music-player");
const songTitle = document.getElementById("song-title");
const songDescription = document.getElementById("song-description");
const songButtons = document.querySelectorAll(".song-button");


// FIND THE ALBUM ARTWORK ELEMENTS

const songArtwork = document.getElementById("song-art");
const albumPlaceholder = document.getElementById("album-placeholder");
const albumButton = document.getElementById("album-button");


// FIND THE PLAYBACK MODE BUTTONS

const shuffleButton = document.getElementById("shuffle-button");
const repeatAllButton = document.getElementById("repeat-all-button");
const repeatOneButton = document.getElementById("repeat-one-button");


// PLAYBACK SETTINGS

let currentSong = -1;
let shuffleEnabled = false;
let repeatMode = "off";

let playedSongs = new Set();


// SHOW THE VOLUME TWO ALBUM COVER

function hideArtwork() {

    songArtwork.hidden = true;
    songArtwork.style.display = "none";
    songArtwork.removeAttribute("src");

    albumPlaceholder.hidden = false;
    albumPlaceholder.style.removeProperty("display");

    albumButton.classList.add("active");

}


// SHOW ALBUM COVER WHEN THE PAGE FIRST OPENS

hideArtwork();


// TOGGLE BETWEEN ALBUM COVER AND SONG ARTWORK

albumButton.addEventListener("click", function() {

    // KEEP THE ALBUM COVER IF NO SONG IS SELECTED

    if (currentSong < 0) return;


    // SHOW THE CURRENT SONG ARTWORK

    if (songArtwork.hidden) {

        const selectedSong = songs[currentSong];

        if (!selectedSong.artwork) return;

        songArtwork.alt = selectedSong.title + " artwork";
        songArtwork.src = selectedSong.artwork;

        songArtwork.hidden = false;
        songArtwork.style.display = "block";

        albumPlaceholder.hidden = true;
        albumPlaceholder.style.display = "none";

        albumButton.classList.remove("active");

    } else {

        // RETURN TO THE ALBUM COVER

        hideArtwork();

    }

});


// SHOW ALBUM COVER IF AN IMAGE FAILS TO LOAD

songArtwork.addEventListener("error", hideArtwork);


// PLAY A SONG

function playSong(songNumber) {

    const selectedSong = songs[songNumber];

    if (!selectedSong) return;

    currentSong = songNumber;

    playedSongs.add(songNumber);


    // LOAD THE SONG

    player.src = selectedSong.file;
    player.load();


    // UPDATE THE SONG INFORMATION

    songTitle.textContent = selectedSong.title;

    songDescription.textContent =
        "Now playing from Forge Frequency Volume Two.";


    // CLEAR PREVIOUS ALBUM ARTWORK

    hideArtwork();


    // UPDATE ALBUM ARTWORK

    if (selectedSong.artwork) {

        songArtwork.alt = selectedSong.title + " artwork";
        songArtwork.src = selectedSong.artwork;

        songArtwork.hidden = false;
        songArtwork.style.display = "block";

        albumPlaceholder.hidden = true;
        albumPlaceholder.style.display = "none";

        albumButton.classList.remove("active");

    }


    // HIGHLIGHT THE SELECTED SONG BUTTON

    songButtons.forEach(button => {

        button.classList.toggle(
            "active",
            Number(button.dataset.song) === songNumber
        );

    });


    // START PLAYBACK

    player.play().catch(error => {
        console.log("Playback could not start:", error);
    });

}


// PLAY A MANUALLY SELECTED SONG

songButtons.forEach(button => {

    button.addEventListener("click", function() {

        const songNumber = Number(this.dataset.song);

        playedSongs.clear();

        playSong(songNumber);

    });

});


// UPDATE PLAYBACK BUTTON APPEARANCE

function updatePlaybackButtons() {

    if (shuffleButton) {

        shuffleButton.classList.toggle(
            "active",
            shuffleEnabled
        );

        shuffleButton.setAttribute(
            "aria-pressed",
            String(shuffleEnabled)
        );

    }

    if (repeatAllButton) {

        repeatAllButton.classList.toggle(
            "active",
            repeatMode === "all"
        );

        repeatAllButton.setAttribute(
            "aria-pressed",
            String(repeatMode === "all")
        );

    }

    if (repeatOneButton) {

        repeatOneButton.classList.toggle(
            "active",
            repeatMode === "one"
        );

        repeatOneButton.setAttribute(
            "aria-pressed",
            String(repeatMode === "one")
        );

    }

    player.loop = repeatMode === "one";

}


// SHUFFLE BUTTON

if (shuffleButton) {

    shuffleButton.addEventListener("click", function() {

        shuffleEnabled = !shuffleEnabled;

        playedSongs.clear();

        if (currentSong >= 0) {

            playedSongs.add(currentSong);

        }

        updatePlaybackButtons();

    });

}


// REPEAT ALL BUTTON

if (repeatAllButton) {

    repeatAllButton.addEventListener("click", function() {

        repeatMode = repeatMode === "all" ? "off" : "all";

        updatePlaybackButtons();

    });

}


// REPEAT ONE BUTTON

if (repeatOneButton) {

    repeatOneButton.addEventListener("click", function() {

        repeatMode = repeatMode === "one" ? "off" : "one";

        updatePlaybackButtons();

    });

}


// FIND THE NEXT SHUFFLED SONG

function getShuffledSong() {

    let availableSongs = songs
        .map((song, index) => index)
        .filter(index => !playedSongs.has(index));


    // ALL SONGS HAVE BEEN PLAYED

    if (availableSongs.length === 0) {

        if (repeatMode !== "all") return -1;

        playedSongs.clear();

        availableSongs = songs
            .map((song, index) => index)
            .filter(index => index !== currentSong);

        if (availableSongs.length === 0) {

            availableSongs = [currentSong];

        }

    }


    // CHOOSE A RANDOM SONG

    const randomIndex = Math.floor(
        Math.random() * availableSongs.length
    );

    return availableSongs[randomIndex];

}


// WHEN A SONG FINISHES

player.addEventListener("ended", function() {

    if (currentSong < 0) return;


    // REPEAT ONE

    if (repeatMode === "one") {

        player.currentTime = 0;

        player.play().catch(error => {
            console.log("Playback could not start:", error);
        });

        return;

    }


    // SHUFFLE PLAYBACK

    if (shuffleEnabled) {

        const nextSong = getShuffledSong();

        if (nextSong >= 0) {

            playSong(nextSong);

        }

        return;

    }


    // NORMAL PLAYBACK

    if (currentSong < songs.length - 1) {

        playSong(currentSong + 1);

        return;

    }


    // RESTART THE COLLECTION

    if (repeatMode === "all") {

        playedSongs.clear();

        playSong(0);

    }

});


// INITIALISE PLAYBACK BUTTONS

updatePlaybackButtons();
