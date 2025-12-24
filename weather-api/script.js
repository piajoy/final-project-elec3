const themeToggle = document.getElementById('themeToggle');

const searchForm = document.getElementById('searchForm');
const cityInput = document.getElementById('cityInput');
const statusEl = document.getElementById('status');
const resultEl = document.getElementById('result');

const cityNameEl = document.getElementById('cityName');
const iconEl = document.getElementById('icon');
const descEl = document.getElementById('desc');
const tempEl = document.getElementById('temp');
const feelsEl = document.getElementById('feels');
const humidityEl = document.getElementById('humidity');
const windEl = document.getElementById('wind');


const STORAGE = {
	theme: 'weather_theme'
};

function setTheme(mode) {
	document.documentElement.setAttribute('data-theme', mode);
	localStorage.setItem(STORAGE.theme, mode);
	themeToggle.checked = mode === 'light';
}

function initTheme() {
	const saved = localStorage.getItem(STORAGE.theme);
	if (saved === 'light' || saved === 'dark') setTheme(saved);
	else setTheme('dark');
}


// Use the provided API key directly
const OPENWEATHER_API_KEY = '8cc47c8b166d24a33b8a16caa475d02e';

function showStatus(msg, isError = false) {
	statusEl.hidden = false;
	statusEl.textContent = msg;
	statusEl.style.color = isError ? '#ff6b6b' : '';
}

function hideStatus() {
	statusEl.hidden = true;
	statusEl.textContent = '';
}

async function fetchWeather(city) {
	const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${OPENWEATHER_API_KEY}&units=metric`;
	const res = await fetch(url);
	if (!res.ok) {
		const data = await res.json().catch(() => ({}));
		const msg = data?.message ? `Error: ${data.message}` : `HTTP ${res.status}`;
		throw new Error(msg);
	}
	return res.json();
}

function renderWeather(data) {
	const city = `${data.name}, ${data.sys?.country ?? ''}`;
	const temp = `${Math.round(data.main.temp)}°C`;
	const feels = `${Math.round(data.main.feels_like)}°C`;
	const humidity = `${data.main.humidity}%`;
	const wind = `${Math.round(data.wind.speed)} m/s`;
	const weather = data.weather?.[0];
	const icon = weather?.icon;
	const desc = weather?.description ?? '';

	cityNameEl.textContent = city;
	tempEl.textContent = temp;
	feelsEl.textContent = feels;
	humidityEl.textContent = humidity;
	windEl.textContent = wind;
	descEl.textContent = desc;
	iconEl.src = icon ? `https://openweathermap.org/img/wn/${icon}@2x.png` : '';
	iconEl.hidden = !icon;

	resultEl.hidden = false;
}

// Theme toggle
themeToggle.addEventListener('change', (e) => {
	setTheme(e.target.checked ? 'light' : 'dark');
});


// Removed API key dialog and input logic

// Search form
searchForm.addEventListener('submit', async (e) => {
	e.preventDefault();
	const city = cityInput.value.trim();
	if (!city) return;
	hideStatus();
	showStatus('Loading…');
	try {
		const data = await fetchWeather(city);
		renderWeather(data);
		hideStatus();
	} catch (err) {
		showStatus(err.message || 'Request failed', true);
	}
});

// Initialize
initTheme();
