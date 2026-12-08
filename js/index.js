const phrases = {
    morning: [
        'Доброго времени суток!',
        'Приветики-пистолетики',
        'Утречка!',
        'Охаёшечки!',
        'Эй, хоть кто-то выспался?',
        'Доброе утро!'
    ],
    day: [
        'Доброго времени суток!',
        'Приветики-пистолетики',
        'Дня!',
        'Привет! Как проходит день?',
        'Здравствуйте... ого, какие люди',
        'День добрый!'
    ],
    evening: [
        'Доброго времени суток!',
        'Приветики-пистолетики',
        'Вечерочка!',
        'Привет, как прошел день?',
        'Вечер добрый!'
    ],
    night: [
        'Доброго времени суток!',
        'Приветики-пистолетики',
        'Привет! Спишь?',
        'Совы рулят!',
        'Сладких снов... ой, стой, не уходи!',
        'Доброй ночи!',
        'Самим не спится, и остальным не даете)'
    ]
};

const hours = new Date().getHours();
let timeOfDay = 'night';

if (hours >= 6 && hours < 12) {
    timeOfDay = 'morning';
} else if (hours >= 12 && hours < 18) {
    timeOfDay = 'day';
} else if (hours >= 18 && hours < 24) {
    timeOfDay = 'evening';
}

const currentList = phrases[timeOfDay];
const randomIndex = Math.floor(Math.random() * currentList.length);

document.getElementById('greeting').textContent = currentList[randomIndex];



const bgContainer = document.querySelector('main');

const strength = 20; 

window.addEventListener('mousemove', (e) => {
  const x = (e.clientX / window.innerWidth) - 0.5;
  const y = (e.clientY / window.innerHeight) - 0.5;

  const moveX = -x * strength;
  const moveY = -y * strength;

  requestAnimationFrame(() => {
    bgContainer.style.setProperty('--x', `${moveX}px`);
    bgContainer.style.setProperty('--y', `${moveY}px`);
  });
});
