const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');


if(navToggle){
    navToggle.addEventListener('click', () => {
        navMenu.classList.add('show-menu')
    });
};
if(navClose){
    navClose.addEventListener('click', () => {
        navMenu.classList.remove('show-menu')
    });
};

let currentImageIndex = 2;
const images = ['/image/nike1.webp','/image/nike4.webp','/image/nike3.webp'];

function changeImage(imageSrc){
    document.getElementById('hero-image').src = imageSrc;
    currentImageIndex = images.indexOf(imageSrc);
}

function prevImage(){
    currentImageIndex = (currentImageIndex - 1  + images.length) % images.length;
    document.getElementById('hero-image').src = images[currentImageIndex];
}
function nextImage(){
    currentImageIndex = (currentImageIndex + 1) % images.length;
    document.getElementById('hero-image').src = images[currentImageIndex];
}