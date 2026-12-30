// FORGE FREQUENCY - ART GALLERY LIGHTBOX


// FIND THE LIGHTBOX ELEMENTS

const lightbox = document.getElementById("art-lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxCaption = document.getElementById("lightbox-caption");
const closeButton = document.getElementById("lightbox-close");


// FIND ALL EXPANDABLE ARTWORK

const artworkLinks = document.querySelectorAll(".lightbox-link");


// OPEN THE SELECTED ARTWORK

artworkLinks.forEach(link => {

    link.addEventListener("click", function(event) {

        // PREVENT OPENING A SEPARATE PAGE

        event.preventDefault();


        // FIND THE SELECTED IMAGE

        const selectedImage = this.querySelector("img");


        // LOAD THE EXPANDED ARTWORK

        lightboxImage.src = this.href;
        lightboxImage.alt = selectedImage.alt;


        // DISPLAY THE ARTWORK CAPTION

        lightboxCaption.textContent = selectedImage.alt;


        // OPEN THE LIGHTBOX

        lightbox.showModal();


        // PREVENT BACKGROUND SCROLLING

        document.body.style.overflowY = "hidden";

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

    lightboxImage.removeAttribute("src");
    lightboxImage.alt = "";
    lightboxCaption.textContent = "";

});