const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
const toast = document.querySelector('.toast');
let toastTimer;

menuButton.addEventListener('click', () => nav.classList.toggle('open'));
document.querySelectorAll('.nav-links a').forEach((link) => link.addEventListener('click', () => nav.classList.remove('open')));

document.querySelectorAll('.add-button').forEach((button) => {
  button.addEventListener('click', () => {
    clearTimeout(toastTimer);
    toast.textContent = `你選了「${button.dataset.name}」這句心意 ♡`;
    toast.classList.add('show');
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
  });
});

document.querySelector('#note-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const message = document.querySelector('.form-message');
  message.textContent = '收到你的信了！下一封可可小箋會寄到信箱 ♡';
  event.target.reset();
});

document.querySelectorAll('.quiz-options button').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelector('.quiz-result').textContent = button.dataset.result;
    document.querySelectorAll('.quiz-options button').forEach((item) => item.classList.remove('selected'));
    button.classList.add('selected');
  });
});

const farmTour = document.querySelector('.farm-tour');
if (farmTour) {
  const farmPhotos = [
    {
      image: '作業成果/圖片/20261210_可可農場全景展示.jpg',
      alt: '越南芹苴可可農場，可可果莢長在樹幹上',
      kicker: '停留 01　·　果莢與樹幹',
      title: '可可果，長在樹幹上',
      description: '這張照片呈現可可果莢依附在樹幹上的樣子，也能看見周圍農園的綠意。',
      source: 'https://commons.wikimedia.org/wiki/File:Cacao_farm,_Can_Tho_(45199902095).jpg'
    },
    {
      image: '作業成果/圖片/20261210_可可農場步道視角.jpg',
      alt: '可可農場育苗區，幼苗在遮蔭葉片下生長',
      kicker: '停留 02　·　育苗小站',
      title: '從小苗開始的農園日常',
      description: '育苗區裡的小苗在葉片遮蔭下生長，帶我們看見農園中不同階段的可可植株。',
      source: 'https://commons.wikimedia.org/wiki/File:Cacao_farm,_Can_Tho_(46061398042).jpg'
    },
    {
      image: '作業成果/圖片/20261210_可可農場植株視角.jpg',
      alt: '可可農場展示的可可果、可可豆與加工品',
      kicker: '停留 03　·　果實與原料',
      title: '可可果與可可豆的樣子',
      description: '照片展示可可果莢與可可豆等相關原料，從果實的外觀認識可可的不同樣貌。',
      source: 'https://commons.wikimedia.org/wiki/File:Cacao_farm,_Can_Tho_(45199898435).jpg'
    }
  ];
  const farmImage = farmTour.querySelector('[data-farm-image]');
  const farmCount = farmTour.querySelector('[data-farm-count]');
  const farmKicker = farmTour.querySelector('[data-farm-kicker]');
  const farmTitle = farmTour.querySelector('[data-farm-title]');
  const farmDescription = farmTour.querySelector('[data-farm-description]');
  const farmSource = farmTour.querySelector('[data-farm-source]');
  const farmStops = [...farmTour.querySelectorAll('[data-farm-stop]')];
  let farmIndex = 0;

  const showFarmPhoto = (index) => {
    farmIndex = (index + farmPhotos.length) % farmPhotos.length;
    const photo = farmPhotos[farmIndex];
    farmImage.src = photo.image;
    farmImage.alt = photo.alt;
    farmCount.textContent = `0${farmIndex + 1} / 0${farmPhotos.length}`;
    farmKicker.textContent = photo.kicker;
    farmTitle.textContent = photo.title;
    farmDescription.textContent = photo.description;
    farmSource.href = photo.source;
    farmStops.forEach((stop, stopIndex) => {
      const selected = stopIndex === farmIndex;
      stop.classList.toggle('is-active', selected);
      stop.setAttribute('aria-pressed', String(selected));
    });
  };

  farmTour.querySelector('[data-farm-prev]').addEventListener('click', () => showFarmPhoto(farmIndex - 1));
  farmTour.querySelector('[data-farm-next]').addEventListener('click', () => showFarmPhoto(farmIndex + 1));
  farmStops.forEach((stop) => stop.addEventListener('click', () => showFarmPhoto(Number(stop.dataset.farmStop))));

  const viewer = farmTour.querySelector('[data-farm-viewer]');
  let pointerStartX = null;
  viewer.addEventListener('pointerdown', (event) => { pointerStartX = event.clientX; });
  viewer.addEventListener('pointerup', (event) => {
    if (pointerStartX === null) return;
    const distance = event.clientX - pointerStartX;
    if (Math.abs(distance) > 55) showFarmPhoto(farmIndex + (distance < 0 ? 1 : -1));
    pointerStartX = null;
  });
  viewer.addEventListener('pointercancel', () => { pointerStartX = null; });
}
