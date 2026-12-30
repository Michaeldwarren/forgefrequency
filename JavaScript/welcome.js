// FORGE FREQUENCY WELCOME SCREEN

const enterButton = document.getElementById("enter-forge");
const welcomeScreen = document.getElementById("welcome-screen");
const themeSong = document.getElementById("theme-song");


// SKIP WELCOME SCREEN IF ALREADY VISITED

if (sessionStorage.getItem("forge-welcome-seen")) {

    welcomeScreen.classList.add("welcome-hidden");

}


// ENTER THE FORGE

enterButton.addEventListener("click", async function () {

    // Remember that the visitor has entered
    sessionStorage.setItem("forge-welcome-seen", "true");

    // Check if the theme has already played this visit
    if (!sessionStorage.getItem("forge-theme-played")) {

        try {

            // Start the theme music
            themeSong.volume = 0.75;
            await themeSong.play();

            // Remember that the theme has played
            sessionStorage.setItem("forge-theme-played", "true");

        } catch (error) {

            console.log("Theme music could not start:", error);

        }

    }

    // SKIP WELCOME SCREEN IF ALREADY VISITED

if (sessionStorage.getItem("forge-welcome-seen")) {

    welcomeScreen.style.display = "none";

}
});
