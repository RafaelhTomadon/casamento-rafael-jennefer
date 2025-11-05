// Countdown para a data do casamento: 28/11/2026 16h00
const countDownDate = new Date("November 28, 2026 16:00:00").getTime();

const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

function updateCountdown() {
  const now = new Date().getTime();
  const distance = countDownDate - now;

  if (distance < 0) {
    daysEl.innerText = "0";
    hoursEl.innerText = "0";
    minutesEl.innerText = "0";
    secondsEl.innerText = "0";
    clearInterval(interval);
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  daysEl.innerText = days;
  hoursEl.innerText = hours;
  minutesEl.innerText = minutes;
  secondsEl.innerText = seconds;
}

let interval = setInterval(updateCountdown, 1000);
updateCountdown();

// Efeito confete no envio do formulário RSVP
document.getElementById("rsvp-form").addEventListener("submit", function (e) {
  e.preventDefault();

  const mensagem = document.getElementById("mensagem");
  mensagem.textContent = "Obrigado! Sua presença foi confirmada com amor — prepare-se para a festa! 🎉";
  mensagem.style.color = "#8e7d5a";

  const confetesContainer = document.getElementById("confetes");
  for (let i = 0; i < 50; i++) {
    const confete = document.createElement("div");
    confete.classList.add("confete");
    confete.style.left = Math.random() * 100 + "vw";
    confete.style.animationDelay = Math.random() * 3 + "s";
    confete.style.backgroundColor = `hsl(${Math.random() * 60 + 30}, 70%, 60%)`; // tons dourados
    confetesContainer.appendChild(confete);

    setTimeout(() => {
      confete.remove();
    }, 3000);
  }

  this.reset();
});