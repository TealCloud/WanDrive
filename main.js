const player = document.querySelector('#demo-player');
const videoError = document.querySelector('#video-error');
const scenePicker = document.querySelector('.scene-picker');
const sceneOptions = Array.from(scenePicker.querySelectorAll('.scene-option'));
const sceneStatus = document.querySelector('#scene-status');
const playButton = document.querySelector('#play-demo');
const previousDemo = document.querySelector('#previous-demo');
const nextDemo = document.querySelector('#next-demo');
let sceneIndex = 0;

player.controls = false;
playButton.hidden = false;
scenePicker.hidden = false;
previousDemo.hidden = false;
nextDemo.hidden = false;

function playDemo(moveFocus = false) {
  player.controls = true;
  playButton.hidden = true;
  if (moveFocus) player.focus();

  player.play().catch(() => {
    if (player.error) videoError.hidden = false;
  });
}

playButton.addEventListener('click', () => playDemo(true));

player.addEventListener('error', () => {
  videoError.hidden = false;
});

function selectScene(index) {
  if (index !== sceneIndex || player.error) {
    const option = sceneOptions[index];
    const name = option.getAttribute('aria-label');

    sceneOptions[sceneIndex].setAttribute('aria-pressed', 'false');
    sceneIndex = index;
    option.setAttribute('aria-pressed', 'true');

    videoError.hidden = true;
    sceneStatus.textContent = `${name} (${index + 1} of ${sceneOptions.length})`;
    player.setAttribute('aria-label', `Driving demo: ${name}`);
    player.poster = option.dataset.poster;
    player.src = option.dataset.src;
  }

  player.scrollIntoView({ block: 'nearest' });
  playDemo();
}

sceneOptions.forEach((option, index) => {
  option.addEventListener('click', () => selectScene(index));
});

previousDemo.addEventListener('click', () => {
  selectScene((sceneIndex + sceneOptions.length - 1) % sceneOptions.length);
});

nextDemo.addEventListener('click', () => {
  selectScene((sceneIndex + 1) % sceneOptions.length);
});
