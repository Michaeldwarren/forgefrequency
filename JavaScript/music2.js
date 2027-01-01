
// FORGE FREQUENCY - VOLUME TWO MUSIC PLAYER

const songs = [
    {
        title: "Adult Child Mind",
        file: "Music/VolumeTwo/Adult_Child mind.mp3",
        artwork: "Images/VolumeTwo/Adultchildmind.png",
        description: "A deeply personal exploration of how childhood experiences can continue to shape an adult's emotional world, relationships and coping mechanisms. Following a child who finds refuge in digital worlds and later other forms of escape, the song reveals how growing older does not necessarily mean leaving the past behind."
    },
    {
        title: "Blackened Repetition",
        file: "Music/VolumeTwo/BlackenedRepetition.mp3",
        artwork: "Images/VolumeTwo/BlackenedRepetition.png",
        description: "A powerful warning against the destructive cycles that make the future resemble the past, turning temporary victories into familiar defeats. Challenging the illusion that repetition is an unavoidable fate, the song encourages reaching beyond isolation, accepting support and making the changes necessary to break the cycle."
    },
    {
        title: "Blister",
        file: "Music/VolumeTwo/Blister.mp3",
        artwork: "Images/VolumeTwo/Blister.png",
        description: "An intimate reflection on how the wounds of yesterday can cause us to reject the very affection we long to receive. Using a blister as a metaphor for unresolved emotional pain, the song explores how the possibility of new love can awaken old fears rather than create them."
    },
    {
        title: "Flickering Light",
        file: "Music/VolumeTwo/FlickeringLight.mp3",
        artwork: "Images/VolumeTwo/FlickeringLight.png",
        description: "A reflective exploration of searching for a meaningful purpose that can replace destructive habits while battling the negative beliefs inherited from the past. Represented by a fragile but persistent light, the song captures the uncertainty of whether a new goal is another form of escape or a genuine opportunity for change."
    },
    {
        title: "Forest of Hype",
        file: "Music/VolumeTwo/Forestofhype.mp3",
        artwork: "Images/VolumeTwo/ForestofHype.png",
        description: "A defiant examination of herd mentality, social conformity and the influence of popularity and media on individual thought. Using a forest as a metaphor for a society where dominant voices overshadow independent thinkers, the song celebrates the courage to create, question and follow a path of one's own."
    },
    {
        title: "Hermit Hearts Paradise",
        file: "Music/VolumeTwo/HermitHeartsParadise.mp3",
        artwork: "Images/VolumeTwo/HermitHeartsParadise.png",
        description: "An unconventional celebration of chosen solitude as a place of independence, self-reflection and freedom from emotional manipulation. Challenging the assumption that being alone necessarily means being lonely, the song portrays a world where personal goals and inner peace take precedence over the demands and compromises of relationships."
    },
    {
        title: "How Many Faces",
        file: "Music/VolumeTwo/Howmanyfaces.mp3",
        artwork: "Images/VolumeTwo/HowManyFaces.png",
        description: "A confronting exploration of social deception, shifting personalities and the power gained through presenting different faces to different people. The song also questions whether the danger perceived behind those friendly appearances comes from genuine instinct or a wounded sense of trust, while examining the social cost of refusing to conform."
    },
    {
        title: "Spark Me Up",
        file: "Music/VolumeTwo/Sparkmeup.mp3",
        artwork: "Images/VolumeTwo/SparkMeUp.png",
        description: "A raw portrayal of suppressed anger becoming a destructive force that feeds isolation, rejects affection and searches for reasons to ignite itself. Through imagery of fire, demons and a puppet master, the song exposes how the desire for revenge can consume a person until their greatest battle is against the rage within."
    },
    {
        title: "The Seed",
        file: "Music/VolumeTwo/Theseed.mp3",
        artwork: "Images/VolumeTwo/TheSeed.png",
        description: "A hopeful exploration of allowing new possibilities to take root in a mind that has long been shaped by fear and painful experiences. Using the growth of a seed as a metaphor for emotional renewal, the song challenges the belief that yesterday determines tomorrow and embraces the uncertainty necessary for personal growth."
    },
    {
        title: "The Wedge",
        file: "Music/VolumeTwo/Thewedge.mp3",
        artwork: "Images/VolumeTwo/thewedge.png",
        description: "An emotionally charged journey through the lasting consequences of a painful relationship and the protective barriers built in its aftermath. Representing the past as a wedge between oneself and the outside world, the song confronts the painful realisation that the very defences which once enabled survival can eventually become a prison."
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
