
// FORGE FREQUENCY - ARTWORK AND LYRICS LIGHTBOX


// FIND THE LIGHTBOX ELEMENTS

const lightbox = document.getElementById("art-lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxCaption = document.getElementById("lightbox-caption");
const closeButton = document.getElementById("lightbox-close");


// FIND THE LYRICS ELEMENTS

const lyricsPanel = document.getElementById("lightbox-lyrics");
const lyricsText = document.getElementById("lyrics-text");


// FIND ALL EXPANDABLE ARTWORK

const artworkLinks = document.querySelectorAll(".lightbox-link");


// TRACK THE CURRENT LYRICS REQUEST

let lyricsRequest = null;


// OPEN THE SELECTED ARTWORK

artworkLinks.forEach(link => {

    link.addEventListener("click", async function(event) {

        // PREVENT OPENING A SEPARATE PAGE

        event.preventDefault();


        // FIND THE SELECTED IMAGE AND LYRICS

        const selectedImage = this.querySelector("img");
        const lyricsFile = this.dataset.lyrics;


        // CANCEL ANY PREVIOUS LYRICS REQUEST

        if (lyricsRequest) {

            lyricsRequest.abort();
            lyricsRequest = null;

        }


        // LOAD THE EXPANDED ARTWORK

        lightboxImage.src = this.href;
        lightboxImage.alt = selectedImage.alt;


        // DISPLAY THE ARTWORK CAPTION

        lightboxCaption.textContent = selectedImage.alt;


        // RESET THE LYRICS PANEL

        lyricsText.textContent = "";
        lyricsPanel.hidden = true;
        lightbox.classList.remove("has-lyrics");


        // PREPARE THE LYRICS PANEL IF REQUIRED

        if (lyricsFile) {

            lightbox.classList.add("has-lyrics");
            lyricsPanel.hidden = false;
            lyricsText.textContent = "Loading lyrics...";

        }


        // OPEN THE LIGHTBOX

        lightbox.showModal();

        lightbox.scrollTop = 0;
        lyricsPanel.scrollTop = 0;


        // PREVENT BACKGROUND SCROLLING

        document.body.style.overflowY = "hidden";


        // LOAD THE SONG LYRICS

        if (lyricsFile) {

            const request = new AbortController();
            lyricsRequest = request;

            try {

                const response = await fetch(lyricsFile, {
                    signal: request.signal
                });

                if (!response.ok) {

                    throw new Error("Lyrics file could not be loaded.");

                }

                const lyrics = await response.text();

                if (lyricsRequest === request && lightbox.open) {

                    lyricsText.textContent = lyrics;

                }

            } catch (error) {

                if (
                    error.name !== "AbortError" &&
                    lyricsRequest === request &&
                    lightbox.open
                ) {

                    lyricsText.textContent =
                        "The lyrics are currently unavailable.";

                    console.error("Lyrics loading error:", error);

                }

            } finally {

                if (lyricsRequest === request) {

                    lyricsRequest = null;

                }

            }

        }

    });

});


// CLOSE USING THE CROSS BUTTON

closeButton.addEventListener("click", function() {

    lightbox.close();

});


// CLOSE BY CLICKING OUTSIDE THE LIGHTBOX

lightbox.addEventListener("click", function(event) {

    if (event.target === lightbox) {

        const bounds = lightbox.getBoundingClientRect();

        if (
            event.clientX < bounds.left ||
            event.clientX > bounds.right ||
            event.clientY < bounds.top ||
            event.clientY > bounds.bottom
        ) {

            lightbox.close();

        }

    }

});


// RESTORE THE GALLERY WHEN THE LIGHTBOX CLOSES

lightbox.addEventListener("close", function() {

    document.body.style.removeProperty("overflow-y");


    // CANCEL ANY ACTIVE LYRICS REQUEST

    if (lyricsRequest) {

        lyricsRequest.abort();
        lyricsRequest = null;

    }


    // RESET THE ARTWORK

    lightboxImage.removeAttribute("src");
    lightboxImage.alt = "";
    lightboxCaption.textContent = "";


    // RESET THE LYRICS PANEL

    lyricsText.textContent = "";
    lyricsPanel.hidden = true;
    lightbox.classList.remove("has-lyrics");

});


// =================================
// AUTOMATIC ALBUM COLLECTION SCROLLING
// =================================

const albumCollections = document.querySelectorAll(".album-collection");

albumCollections.forEach(collection => {

    collection.addEventListener("toggle", function() {

        // ONLY SCROLL WHEN A COLLECTION OPENS

        if (!collection.open) return;


        // FIND THE SELECTED ALBUM COVER

        const albumCover = collection.querySelector(".album-cover");

        if (!albumCover) return;


        // RESPECT REDUCED MOTION PREFERENCES

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;


        // WAIT FOR THE GALLERY LAYOUT TO UPDATE

        requestAnimationFrame(() => {

            requestAnimationFrame(() => {

                if (!collection.open) return;

                albumCover.scrollIntoView({

                    behavior: reducedMotion ? "instant" : "smooth",
                    block: "start"

                });

            });

        });

    });

});