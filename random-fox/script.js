const themeToggle = document.getElementById('themeToggle');
const foxImage = document.getElementById('foxImage');
const nextBtn = document.getElementById('nextBtn');
const downloadBtn = document.getElementById('downloadBtn');
const skeleton = document.getElementById('skeleton');
const status = document.getElementById('status');

const API_URL = 'https://randomfox.ca/floof/';
const STORAGE_KEY = 'random_fox_theme';

let currentImageUrl = '';

function setTheme(mode) {
  document.documentElement.setAttribute('data-theme', mode);
  localStorage.setItem(STORAGE_KEY, mode);
  themeToggle.checked = mode === 'light';
}

function initTheme() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === 'light' || saved === 'dark') setTheme(saved);
  else setTheme('dark');
}

function downloadImage() {
  if (!currentImageUrl) return;
  const a = document.createElement('a');
  a.href = currentImageUrl;
  a.download = `fox-${Date.now()}.jpg`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

async function fetchFox() {
  nextBtn.disabled = true;
  downloadBtn.disabled = true;
  skeleton.classList.remove('hidden');
  status.hidden = true;
  
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    
    if (!data.image) throw new Error('No image in response');
    
    // Preload image
    const img = new Image();
    img.onload = () => {
      currentImageUrl = data.image;
      foxImage.src = data.image;
      foxImage.classList.add('loaded');
      skeleton.classList.add('hidden');
      nextBtn.disabled = false;
      downloadBtn.disabled = false;
    };
    img.onerror = () => {
      throw new Error('Failed to load image');
    };
    img.src = data.image;
  } catch (err) {
    status.hidden = false;
    status.textContent = `Error: ${err.message}`;
    skeleton.classList.add('hidden');
    nextBtn.disabled = false;
  }
}

themeToggle.addEventListener('change', (e) => {
  setTheme(e.target.checked ? 'light' : 'dark');
});

nextBtn.addEventListener('click', fetchFox);
downloadBtn.addEventListener('click', downloadImage);

// Initialize
initTheme();
fetchFox();