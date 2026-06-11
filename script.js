const button = document.getElementById('loveButton');
const messageSection = document.getElementById('messageSection');
const audio = document.getElementById('bgMusic');


/* 💌 BOTÃO */

button.addEventListener('click', () => {

  // 🎵 inicia música
  audio.play();

  // mostra mensagem
  messageSection.classList.remove('hidden');
  messageSection.classList.add('show');

  // corações
  createHearts();

});


/* 💖 CORAÇÕES */

function createHearts() {

  for (let i = 0; i < 30; i++) {

    const heart = document.createElement('div');

    heart.classList.add('heart');
    heart.innerHTML = '💖';

    heart.style.left =
      Math.random() * window.innerWidth + 'px';

    heart.style.top =
      window.innerHeight + 'px';

    heart.style.fontSize =
      Math.random() * 30 + 10 + 'px';


    document.body.appendChild(heart);


    setTimeout(() => {

      heart.remove();

    }, 4000);

  }

}


/* ⏳ CONTADOR */

const startDate = new Date('2026-02-05');


function updateCounter() {

  const now = new Date();

  const diff = now - startDate;


  const days =
    Math.floor(diff / (1000 * 60 * 60 * 24));


  const hours =
    Math.floor((diff / (1000 * 60 * 60)) % 24);


  const minutes =
    Math.floor((diff / (1000 * 60)) % 60);


  const seconds =
    Math.floor((diff / 1000) % 60);



  document.getElementById('counter').innerHTML =
    `${days} dias, ${hours} horas, ${minutes} minutos e ${seconds} segundos ❤️`;

}


setInterval(updateCounter, 1000);

updateCounter();