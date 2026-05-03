const messages = [
  "No me puedo sacar de la mente el dia que te vi por primera vez en mi trabajo te veias muuuy hermosa y yo me nerviose JAJAJAJ" ,
  "Tu forma de ser al hablar me encanta. No me siento raro cuando platico contigo, al contrario, se siente tan bien, tienes esa esencia que ufff, me fascina.😻 ",
  "Eres por mucho mi todo que ver mi rovi 💖. ",
  "No me agradan los que no se bañan pero tuy eres la excepción JJSJSJSJ",
  "Tus ojos son tan hermosos que me hacen desear que fueran lo primero que vea al despertar",
  "Te quiero mucho mi terreneitor ❤️ ",
  "Quiero que dures lo suficiente al punto de no poder imaginarme una vida sin ti 💫",
  "Desde que llegaste, todo se siente más ligero, como si la rutina se hubiera vuelto menos rutina y más una aventura contigo. 💫💖",
"No sé si eres casualidad o destino, pero contigo hasta lo más simple se siente especial, y yo quiero descubrir más de eso contigo. ✨❤️",
];
function createTextBubble() {
  // Creamos un nuevo elemento <div>
  const bubble = document.createElement("div");

  // Le asignamos la clase CSS "text-bubble" (debes definirla en tu CSS)
  bubble.className = "text-bubble";

  // Seleccionamos un mensaje aleatorio del arreglo
  bubble.innerText = messages[Math.floor(Math.random() * messages.length)];

  // Calculamos una posición aleatoria dentro de la pantalla (entre 10% y 90%)
  const left = Math.random() * 80 + 10;
  const top = Math.random() * 80 + 10;

  // Establecemos la posición absoluta y aplicamos las coordenadas calculadas
  bubble.style.position = "absolute";
  bubble.style.left = left + "vw"; // vw = porcentaje del ancho de la ventana
  bubble.style.top = top + "vh";   // vh = porcentaje del alto de la ventana

  // Buscamos el contenedor con ID "bubbles-text" y añadimos la burbuja
  const container = document.getElementById("bubbles-text");
  container.appendChild(bubble);

  // Esperamos un momento (10ms) para asegurarnos de que se renderizó
  setTimeout(() => {
    const rect = bubble.getBoundingClientRect(); // Obtenemos las coordenadas reales del div

    // Si la burbuja se sale por la derecha, la ajustamos hacia la izquierda
    if (rect.right > window.innerWidth) {
      const newLeft = window.innerWidth - rect.width - 10;
      bubble.style.left = `${newLeft}px`;
    }

    // Si la burbuja se sale por la parte inferior, la subimos
    if (rect.bottom > window.innerHeight) {
      const newTop = window.innerHeight - rect.height - 10;
      bubble.style.top = `${newTop}px`;
    }

    // Si se va muy a la izquierda, la traemos hacia adentro
    if (rect.left < 0) {
      bubble.style.left = "10px";
    }

    // Si se va muy arriba, la bajamos un poco
    if (rect.top < 0) {
      bubble.style.top = "10px";
    }
  }, 10);

  // Eliminamos la burbuja automáticamente después de 8 segundos
  setTimeout(() => {
    bubble.remove();
  }, 8000);
}

// Llamamos a la función createTextBubble cada 500 milisegundos (0.5 segundos)
setInterval(createTextBubble, 500);