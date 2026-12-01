// Add as many photos as you like – put them in the images folder.
const photos = ["images/IMG-20250225-WA0016.jpg" , "images/JO.JPG"];
let current = 0;

const img = document.getElementById("profilePhoto");

function show(index) {
  current = (index + photos.length) % photos.length;
  img.classList.add("fade");                 // quick fade-out
  setTimeout(() => {
    img.src = photos[current];
    img.classList.remove("fade");            // fade-in
  }, 200);
}

document.getElementById("nextBtn").addEventListener("click", () => show(current + 1));
document.getElementById("prevBtn").addEventListener("click", () => show(current - 1));
img.addEventListener("click", () => show(current + 1));
