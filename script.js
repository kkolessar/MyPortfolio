// Synthesized Console Sound Effects
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playTone(freq, type, duration, vol = 0.08) {
  if (audioCtx.state === 'suspended') audioCtx.resume();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
  gain.gain.setValueAtTime(vol, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + duration);
}

function playHoverSound() {
  playTone(950, 'sine', 0.05, 0.04);
}

function playSelectSound() {
  playTone(660, 'sine', 0.12, 0.08);
  setTimeout(() => playTone(990, 'sine', 0.25, 0.08), 70);
}

function playBackSound() {
  playTone(520, 'sine', 0.15, 0.07);
}

// Custom Cursor Movement and Hover Logic
const customCursor = document.getElementById('customCursor') || document.querySelector('.custom-cursor');

document.addEventListener('mousemove', (e) => {
  if (customCursor) {
    customCursor.style.left = `${e.clientX}px`;
    customCursor.style.top = `${e.clientY}px`;
  }
});

document.addEventListener('mouseover', (e) => {
  if (e.target.closest('button, .channel:not(.empty), .page-arrow')) {
    customCursor?.classList.add('hover-state');
  }
});

document.addEventListener('mouseout', (e) => {
  if (e.target.closest('button, .channel:not(.empty), .page-arrow')) {
    customCursor?.classList.remove('hover-state');
  }
});

// Live Clock & Date
function updateClock() {
  const now = new Date();
  let hours = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12 || 12;

  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  document.getElementById('time').textContent = `${hours}:${minutes} ${ampm}`;
  document.getElementById('date').textContent = `${days[now.getDay()]} ${now.getMonth() + 1}/${now.getDate()}`;
}
setInterval(updateClock, 1000);
updateClock();

// Multi-Page Carousel Navigation
let currentPage = 0;
const totalPages = 2;
const track = document.getElementById('pages-track');
const prevBtn = document.getElementById('prev-page');
const nextBtn = document.getElementById('next-page');
const dots = document.querySelectorAll('.dot');

function updatePage() {
  track.style.transform = `translateX(-${currentPage * 50}%)`;
  prevBtn.classList.toggle('hidden', currentPage === 0);
  nextBtn.classList.toggle('hidden', currentPage === totalPages - 1);
  dots.forEach((dot, idx) => dot.classList.toggle('active', idx === currentPage));
  playTone(420, 'triangle', 0.14, 0.06);
}

prevBtn.addEventListener('click', () => {
  if (currentPage > 0) {
    currentPage--;
    updatePage();
  }
});

nextBtn.addEventListener('click', () => {
  if (currentPage < totalPages - 1) {
    currentPage++;
    updatePage();
  }
});

prevBtn.classList.add('hidden');

// Hover Sounds on Interactive Elements
const interactiveItems = document.querySelectorAll('.channel:not(.empty), .round-btn, .page-arrow, .pill-btn');
interactiveItems.forEach(item => {
  item.addEventListener('mouseenter', playHoverSound);
});

// Channel Zoom Modal Logic
const channels = document.querySelectorAll('.channel:not(.empty)');
const modal = document.getElementById('channel-modal');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-desc');
const modalIcon = document.getElementById('modal-icon');
const startBtn = document.getElementById('start-channel');

let selectedChannelName = '';
let selectedChannelUrl = '';

channels.forEach(channel => {
  channel.addEventListener('click', () => {
    playSelectSound();
    selectedChannelName = channel.getAttribute('data-title');
    selectedChannelUrl = channel.getAttribute('data-url') || '';
    modalTitle.textContent = selectedChannelName;
    modalDesc.textContent = channel.getAttribute('data-desc');
    modalIcon.textContent = channel.getAttribute('data-icon');
    startBtn.textContent = channel.getAttribute('data-action') || 'Start';
    modal.classList.add('active');
  });
});

document.getElementById('close-modal').addEventListener('click', () => {
  playBackSound();
  modal.classList.remove('active');
});

startBtn.addEventListener('click', () => {
  playSelectSound();
  const targetUrl = selectedChannelUrl || (selectedChannelName === 'About Me' ? 'about.html' : '');
  if (targetUrl) {
    setTimeout(() => {
      window.location.href = targetUrl;
    }, 180);
  } else {
    alert(`Opening ${selectedChannelName}...`);
    modal.classList.remove('active');
  }
});

modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    playBackSound();
    modal.classList.remove('active');
  }
});

// Dock Button Actions
document.getElementById('settings-btn').addEventListener('click', () => {
  playSelectSound();
  selectedChannelName = 'System Options';
  selectedChannelUrl = '';
  modalTitle.textContent = 'System Options';
  modalDesc.textContent = 'Adjust theme preferences, sound effects, or view portfolio site details.';
  modalIcon.textContent = '⚙️';
  startBtn.textContent = 'Close';
  modal.classList.add('active');
});

document.getElementById('mail-btn').addEventListener('click', () => {
  playSelectSound();
  selectedChannelName = 'Message Board';
  selectedChannelUrl = '';
  modalTitle.textContent = 'Message Board';
  modalDesc.textContent = 'Check recent updates, announcements, or reach out directly.';
  modalIcon.textContent = '✉️';
  startBtn.textContent = 'Compose';
  modal.classList.add('active');
});
