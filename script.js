// ══════════════════════════════════════
//  ★ CONFIGURAÇÕES — EDITE AQUI ★
// ══════════════════════════════════════

const CONFIG = {

  // Data de início do relacionamento
  startDate: new Date(2023, 1, 25),

  // URL da música
  musicUrl: '',

  // Linha do tempo
  timeline: [
    {
      date: 'Fevereiro 2023',
      title: 'Nosso primeiro encontro 💫',
      desc: 'O dia em que tudo começou. Eu mal sabia o quanto minha vida ia mudar. Foi no carnaval, com nós dois cheios de vergonha e nervosos para nos ver… mas depois daquele instante,parecia impossível ficar longe um do outro.'
    },
    {
      date: 'Fevereiro 2023',
      title: 'Nosso primeiro beijo 💋',
      desc: 'Foi naquele corredor escuro, com o vento gelado assoprando devagar e uma árvore ao nosso lado, enquanto o mundo parecia parar só para aquele momento acontecer.'
    },
    {
      date: 'Dezembro 2023',
      title: 'Primeiro Natal juntos 🎄',
      desc: 'Você fez o Natal mais especial que já vivi.'
    },
    {
      date: 'Hoje',
      title: 'Feliz Aniversário! 🎂',
      desc: 'Que cada ano seja ainda mais incrível do que o anterior.'
    }
  ]
};

// Petals animation
const petals = ['🌸','💮','🌹','❤️','✨','💕','🌷','💗'];
const container = document.getElementById('particles');

function createPetal() {
  const el = document.createElement('div');

  el.classList.add('petal');

  el.textContent = petals[Math.floor(Math.random() * petals.length)];

  el.style.left = Math.random() * 100 + 'vw';
  el.style.fontSize = (0.6 + Math.random() * 1) + 'rem';
  el.style.animationDuration = (6 + Math.random() * 8) + 's';
  el.style.animationDelay = (Math.random() * 5) + 's';

  container.appendChild(el);

  setTimeout(() => el.remove(), 15000);
}

setInterval(createPetal, 800);

// Counter
function updateCounter() {

  const now = new Date();
  const start = CONFIG.startDate;

  let years = now.getFullYear() - start.getFullYear();
  let months = now.getMonth() - start.getMonth();
  let days = now.getDate() - start.getDate();

  // Corrige dias negativos
  if (days < 0) {

    months--;

    const lastMonth = new Date(
      now.getFullYear(),
      now.getMonth(),
      0
    );

    days += lastMonth.getDate();
  }

  // Corrige meses negativos
  if (months < 0) {
    years--;
    months += 12;
  }

  function animateNum(el, target) {

    let startNum = 0;

    const step = Math.max(1, Math.ceil(target / 40));

    const timer = setInterval(() => {

      startNum = Math.min(startNum + step, target);

      el.textContent = startNum;

      if (startNum >= target) {
        clearInterval(timer);
      }

    }, 40);
  }

  animateNum(document.getElementById('cnt-years'), years);
  animateNum(document.getElementById('cnt-months'), months);
  animateNum(document.getElementById('cnt-days'), days);
}

setTimeout(updateCounter, 500);

// Photo slots

const photos = [
  'img/IMG-1.jpg',
  'img/IMG-2.jpg',
  'img/IMG-4.jpg',
  'img/IMG-5.jpg',
];

const grid = document.getElementById('photos-grid');

photos.forEach((photo, i) => {

  const slot = document.createElement('div');

  slot.className = 'photo-slot';

  slot.innerHTML = `
    <img src="${photo}" alt="foto ${i + 1}" style="display:block;">
  `;

  grid.appendChild(slot);
});

// Timeline
const tlEl = document.getElementById('timeline');

CONFIG.timeline.forEach((item, i) => {

  const div = document.createElement('div');

  div.className = 'timeline-item';

  div.innerHTML = `
    <div class="timeline-dot" style="position:absolute; left:50%; top:0.3rem; transform:translateX(-50%);"></div>

    <div class="timeline-content">
      <p class="timeline-date">${item.date}</p>
      <h3 class="timeline-title">${item.title}</h3>
      <p class="timeline-desc">${item.desc}</p>
    </div>
  `;

  tlEl.appendChild(div);
});

// Reveal animation
const observer = new IntersectionObserver(entries => {

  entries.forEach(e => {

    if (e.isIntersecting) {
      e.target.classList.add('visible');
    }
  });

}, { threshold: 0.1 });

document.querySelectorAll('.reveal, .timeline-item')
  .forEach(el => observer.observe(el));