
const filterButtons = document.querySelectorAll(".filter-btn");
const galleryItems = [...document.querySelectorAll(".gallery-item")];

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxTitle = document.getElementById("lightboxTitle");
const imageCounter = document.getElementById("imageCounter");

const closeBtn = document.getElementById("closeBtn");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

const navLinks = document.querySelectorAll(".nav-link");

let currentImages = [...galleryItems];
let currentIndex = 0;
let touchStartX = 0;

// FILTER GALLERY

filterButtons.forEach(button => {

  button.addEventListener("click", () => {

    filterButtons.forEach(btn =>
      btn.classList.remove("active")
    );

    button.classList.add("active");

    const category = button.dataset.filter;

    currentImages = galleryItems.filter(item => {

      const matches =
        category === "all" ||
        item.dataset.category === category;

      item.classList.toggle("hide", !matches);

      return matches;

    });

  });

});

// OPEN LIGHTBOX

function openLightbox(index) {

  if (!currentImages.length) return;

  currentIndex = index;

  updateLightbox();

  lightbox.classList.add("active");

  document.body.style.overflow = "hidden";

  closeBtn.focus();

}

// UPDATE LIGHTBOX

function updateLightbox() {

  const selectedItem = currentImages[currentIndex];

  const image = selectedItem.querySelector("img");
  const title = selectedItem.querySelector("h3");

  lightboxImg.src = image.src;
  lightboxImg.alt = image.alt;

  lightboxTitle.textContent = title.textContent;

  imageCounter.textContent =
    `${currentIndex + 1} / ${currentImages.length}`;

}

// IMAGE CLICK

galleryItems.forEach(item => {

  item.addEventListener("click", () => {

    const index = currentImages.indexOf(item);

    if (index !== -1) {
      openLightbox(index);
    }

  });

});

// NEXT IMAGE

function nextImage() {

  if (!currentImages.length) return;

  currentIndex =
    (currentIndex + 1) % currentImages.length;

  updateLightbox();

}

// PREVIOUS IMAGE

function previousImage() {

  if (!currentImages.length) return;

  currentIndex =
    (currentIndex - 1 + currentImages.length) %
    currentImages.length;

  updateLightbox();

}

nextBtn.addEventListener("click", nextImage);
prevBtn.addEventListener("click", previousImage);

// CLOSE LIGHTBOX

function closeLightbox() {

  lightbox.classList.remove("active");

  lightboxImg.src = "";

  document.body.style.overflow = "";

}

closeBtn.addEventListener("click", closeLightbox);

// CLOSE ON BACKGROUND CLICK

lightbox.addEventListener("click", event => {

  if (event.target === lightbox) {
    closeLightbox();
  }

});

// KEYBOARD CONTROLS

document.addEventListener("keydown", event => {

  if (!lightbox.classList.contains("active")) return;

  if (event.key === "ArrowRight") {
    nextImage();
  }

  if (event.key === "ArrowLeft") {
    previousImage();
  }

  if (event.key === "Escape") {
    closeLightbox();
  }

});

// NAVIGATION ACTIVE LINK

navLinks.forEach(link => {

  link.addEventListener("click", () => {

    navLinks.forEach(item =>
      item.classList.remove("active")
    );

    link.classList.add("active");

  });

});

// MOBILE SWIPE

lightbox.addEventListener("touchstart", event => {

  touchStartX = event.changedTouches[0].screenX;

}, { passive: true });

lightbox.addEventListener("touchend", event => {

  const touchEndX = event.changedTouches[0].screenX;

  const difference = touchEndX - touchStartX;

  if (Math.abs(difference) < 50) return;

  if (difference < 0) {
    nextImage();
  } else {
    previousImage();
  }

}, { passive: true });
