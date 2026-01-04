let index = 0;
const slides = document.getElementById("slides");
const total = document.querySelectorAll(".slide").length;
const visibles = 3;
function scrol(direccion) {
    index += direccion;
    if (index < 0) index = 0;
    if (index > total - visibles) index = total - visibles;
  slides.style.transform = `translateX(${-index * (100 / visibles)}%)`;
}
