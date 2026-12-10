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
    },
    {
      image: '作業成果/圖片/20261210_可可農場果莢近景.jpg',
      alt: '可可農場裡成熟果莢與剖開果莢的近距離照片',
      label: '果莢近景',
      kicker: '停留 04　·　果莢近景',
      title: '近距離看看可可果莢',
      description: '近拍照片呈現果莢與剖開果莢的外觀細節，帶你從不同距離觀察可可。',
      source: 'https://commons.wikimedia.org/wiki/File:Cacao_farm,_Can_Tho_(45387550274).jpg'
    }
  ];
  const viewer = farmTour.querySelector('[data-farm-viewer]');
  const fallbackImage = farmTour.querySelector('[data-farm-image]');
  const sceneTrack = document.createElement('div');
  sceneTrack.className = 'farm-scene-track';
  sceneTrack.setAttribute('aria-hidden', 'false');
  const sceneCards = farmPhotos.map((photo, index) => {
    const card = document.createElement('figure');
    card.className = 'farm-scene-card';
    card.style.setProperty('--scene-angle', `${index * 90}deg`);
    card.setAttribute('aria-hidden', String(index !== 0));
    const image = document.createElement('img');
    image.src = photo.image;
    image.alt = photo.alt;
    image.loading = 'eager';
    image.draggable = false;
    const caption = document.createElement('figcaption');
    caption.textContent = photo.label || '可可農場';
    card.append(image, caption);
    sceneTrack.append(card);
    return card;
  });
  fallbackImage.replaceWith(sceneTrack);
  const farmCount = farmTour.querySelector('[data-farm-count]');
  const farmKicker = farmTour.querySelector('[data-farm-kicker]');
  const farmTitle = farmTour.querySelector('[data-farm-title]');
  const farmDescription = farmTour.querySelector('[data-farm-description]');
  const farmSource = farmTour.querySelector('[data-farm-source]');
  const farmStops = [...farmTour.querySelectorAll('[data-farm-stop]')];
  let farmIndex = 0;
  let rotation = 0;
  let dragState = null;

  const setRadius = () => viewer.style.setProperty('--farm-radius', `${Math.round(viewer.clientWidth * 0.34)}px`);
  setRadius();
  if ('ResizeObserver' in window) new ResizeObserver(setRadius).observe(viewer);
  else window.addEventListener('resize', setRadius);

  const updatePhotoInfo = () => {
    const photo = farmPhotos[farmIndex];
    farmCount.textContent = `0${farmIndex + 1} / 0${farmPhotos.length}`;
    farmKicker.textContent = photo.kicker;
    farmTitle.textContent = photo.title;
    farmDescription.textContent = photo.description;
    farmSource.href = photo.source;
    sceneCards.forEach((card, index) => card.setAttribute('aria-hidden', String(index !== farmIndex)));
    farmStops.forEach((stop, stopIndex) => {
      const selected = stopIndex === farmIndex;
      stop.classList.toggle('is-active', selected);
      stop.setAttribute('aria-pressed', String(selected));
    });
  };

  const showFarmPhoto = (index) => {
    farmIndex = (index + farmPhotos.length) % farmPhotos.length;
    rotation = -farmIndex * 90;
    sceneTrack.style.transform = `rotateY(${rotation}deg)`;
    updatePhotoInfo();
  };

  farmTour.querySelector('[data-farm-prev]').addEventListener('click', () => showFarmPhoto(farmIndex - 1));
  farmTour.querySelector('[data-farm-next]').addEventListener('click', () => showFarmPhoto(farmIndex + 1));
  farmStops.forEach((stop) => stop.addEventListener('click', () => showFarmPhoto(Number(stop.dataset.farmStop))));

  viewer.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 || event.target.closest('button')) return;
    dragState = { pointerId: event.pointerId, startX: event.clientX, startRotation: rotation };
    viewer.classList.add('is-dragging');
    viewer.setPointerCapture(event.pointerId);
  });
  viewer.addEventListener('pointermove', (event) => {
    if (!dragState || event.pointerId !== dragState.pointerId) return;
    rotation = dragState.startRotation + ((event.clientX - dragState.startX) / viewer.clientWidth) * 90;
    sceneTrack.style.transition = 'none';
    sceneTrack.style.transform = `rotateY(${rotation}deg)`;
  });
  const finishDrag = (event) => {
    if (!dragState || (event && event.pointerId !== dragState.pointerId)) return;
    const nearestStop = Math.round(-rotation / 90);
    dragState = null;
    viewer.classList.remove('is-dragging');
    sceneTrack.style.transition = '';
    showFarmPhoto(nearestStop);
  };
  viewer.addEventListener('pointerup', finishDrag);
  viewer.addEventListener('pointercancel', finishDrag);
  viewer.addEventListener('lostpointercapture', finishDrag);
  viewer.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') showFarmPhoto(farmIndex - 1);
    if (event.key === 'ArrowRight') showFarmPhoto(farmIndex + 1);
  });
}
