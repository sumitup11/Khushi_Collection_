// Click a product to browse its photos. Arrow keys and swipes work too.
let currentProduct;
let photoIndex = 0;
const viewer = $("photoDialog");

function openGallery(id) {
    currentProduct = productById(id);
    if (!currentProduct) return;
    $("photoTitle").textContent = currentProduct.name;
    $("source").href = currentProduct.source;
    $("thumbs").replaceChildren();
    currentProduct.photos.forEach((file, index) => {
        const button = document.createElement("button");
        const image = new Image();
        image.src = file;
        image.alt = "View photo " + (index + 1);
        button.append(image);
        button.onclick = () => showPhoto(index);
        $("thumbs").append(button);
    });
    showPhoto(0);
    viewer.showModal();
}

function showPhoto(index) {
    const photos = currentProduct.photos;
    photoIndex = (index + photos.length) % photos.length;
    document.querySelector(".frame").scrollTo(0,0);
    $("bigphoto").src = photos[photoIndex];
    $("bigphoto").alt = currentProduct.name;
    $("bigphoto").classList.remove("zoom");
    $("position").textContent = (photoIndex + 1) + " / " + photos.length;
    Array.from($("thumbs").children).forEach((button, i) => {
        button.setAttribute("aria-pressed", i === photoIndex);
    });
}

$("next").onclick = () => showPhoto(photoIndex + 1);
$("prev").onclick = () => showPhoto(photoIndex - 1);
$("bigphoto").onclick = () => $("bigphoto").classList.toggle("zoom");
viewer.onkeydown = event => {
    if (event.key === "ArrowRight") showPhoto(photoIndex + 1);
    if (event.key === "ArrowLeft") showPhoto(photoIndex - 1);
};
let startX;
$("bigphoto").ontouchstart = event => startX = event.touches[0].clientX;
$("bigphoto").ontouchend = event => {
    const distance = startX - event.changedTouches[0].clientX;
    if (Math.abs(distance) > 45 && !$("bigphoto").classList.contains("zoom")) {
        showPhoto(photoIndex + (distance > 0 ? 1 : -1));
    }
};

// Keep the original source link available if a remote photo is unavailable.
document.addEventListener("error", event => {
  const image = event.target;
  if (image.tagName !== "IMG" || !image.src.startsWith("https://assets.myntassets.com/")) return;
  image.src = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="320" height="400"><rect width="320" height="400" fill="#f5e7df"/><text x="160" y="200" text-anchor="middle" fill="#59142e">Photo unavailable</text></svg>');
}, true);
