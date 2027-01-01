
 // FORGE FREQUENCY - MUSIC PLAYER

const songs = [
    {
        title: "Attractive Devotee",
        file: "Music/Attractive Devotee.mp3",
        artwork: "Images/AttractiveDevotee.png",
        description: "An intimate reflection on an unexpected connection during a difficult chapter in life, where a woman's teachings of faith become intertwined with romantic attraction. The song questions whether the desire for her return stems from spiritual curiosity, loneliness or a growing affection for the woman behind the message."
    },
    {
        title: "Drama Queen",
        file: "Music/Drama Queen.mp3",
        artwork: "Images/DramaQueen2.png",
        description: "A defiant exploration of emotional manipulation, manufactured conflict and the exploitation of victimhood to gain social attention. Using theatrical imagery, the song exposes how deliberately provoking a reaction can turn someone into a villain, allowing another to claim centre stage at the expense of their reputation."
    },
    {
        title: "Share Your Hands With Me",
        file: "Music/Share Your Hands With Me.mp3",
        artwork: "Images/SYHWM.png",
        description: "A sensual expression of romantic desire, physical intimacy and the vulnerability of placing your trust in another. Through playful references to sin and contrasting imagery of fire and ice, the song celebrates passionate connection and the willingness to embrace a lover through their changing emotional tides."
    },
    {
        title: "When the Ice Is Thin",
        file: "Music/When the Ice Is Thin.mp3",
        artwork: "Images/WIT.png",
        description: "A powerful reflection on emotional fragility and the unintended consequences of well-meaning interference. Using thin ice as a metaphor for inner struggles, the song explores the importance of compassion, personal space and finding strength from within."
    },
    {
        title: "Words to Walls",
        file: "Music/Words to walls.mp3",
        artwork: "Images/WordstoWalls.png",
        description: "An intimate exploration of romantic longing and the emotional barriers built by someone wounded by past love. Moving from subtle hints to an honest declaration of desire, the song captures the uncertainty of whether heartfelt words can reach a guarded heart or disappear against its protective walls."
    },
    {
        title: "Choose you",
        file: "Music/Choose_you.mp3",
        artwork: "Images/ChooseYou.png",
        description: "A heartfelt escape from the pressures and expectations of everyday society into the warmth of human connection. Celebrating intimacy and personal choice, the song explores how a moment of genuine companionship can help us rediscover our humanity."
    },
    {
        title: "Home in my arms",
        file: "Music/HMA.mp3",
        artwork: "Images/HomeInMyArms.png",
        description: "A tender love song about emotional sanctuary, acceptance and the healing power of companionship. Through images of warmth, shelter and new beginnings, it celebrates a love that offers comfort without demanding that every broken piece be repaired."
    },
    {
        title: "Power of the crowd",
        file: "Music/PC.mp3",
        artwork: "Images/PoweroftheCrowd.png",
        description: "An emotionally charged exploration of how outside opinions and social pressure can divide two people who once shared a life. Told through the pain of a fractured relationship, the song questions what happens when private struggles become public judgement."
    },
    {
        title: "One Plus One",
        file: "Music/OPO.mp3",
        artwork: "Images/OnePLusOne.png",
        description: "A deeply introspective examination of loneliness, romantic longing and the cycle of escaping emotional pain through alcohol and imagination. Using a simple mathematical expression as a metaphor, the song explores the complicated relationship between connection, isolation and self-discovery."
    },
    {
        title: "Lost on a beach",
        file: "Music/LB.mp3",
        artwork: "Images/LostonaBeach.png",
        description: "A reflective journey towards freedom, inner peace and release from the pressures of life and self-judgement. Using the beach as both a physical retreat and a metaphor for emotional liberation, the song explores the beauty of losing yourself in a moment where fears, expectations and inner criticism no longer hold you captive."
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


// SHOW THE VOLUME ONE ALBUM COVER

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

    songDescription.textContent = selectedSong.description;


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
