// Texto con efecto máquina de escribir
const promoText = "De $50.000 a $500.000 en 5 días";
let i = 0;
function typeWriter() {
  if (i < promoText.length) {
    document.getElementById("promo").textContent += promoText.charAt(i);
    i++;
    setTimeout(typeWriter, 80); // velocidad del tipeo
  }
}
setTimeout(typeWriter, 1500); // comienza tras la animación fadeIn

// Contador dinámico
let count = 82;
let counter = document.getElementById("counter");

function updateCounter() {
  let increase = Math.floor(Math.random() * 3) + 1;
  count += increase;
  counter.innerText = count.toLocaleString();
  let nextUpdate = Math.floor(Math.random() * 3000) + 2000;
  setTimeout(updateCounter, nextUpdate);
}
setTimeout(updateCounter, 3000);
