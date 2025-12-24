const timeEl = document.getElementById('time');
const startBtn = document.getElementById('start');
const stopBtn = document.getElementById('stop');
const resetBtn = document.getElementById('reset');

let startTime = 0;
let elapsed = 0;
let running = false;
let rafId = null;

function format(ms) {
	const totalMs = Math.max(ms, 0);
	const hours = Math.floor(totalMs / 3600000);
	const minutes = Math.floor((totalMs % 3600000) / 60000);
	const seconds = Math.floor((totalMs % 60000) / 1000);
	const millis = Math.floor(totalMs % 1000);
	return `${String(hours).padStart(2,'0')}:${String(minutes).padStart(2,'0')}:${String(seconds).padStart(2,'0')}.${String(millis).padStart(3,'0')}`;
}

function render() { timeEl.textContent = format(elapsed); }

function tick() {
	if (!running) return;
	const now = performance.now();
	elapsed = now - startTime;
	render();
	rafId = requestAnimationFrame(tick);
}

startBtn.addEventListener('click', () => {
	if (running) return;
	running = true;
	resetBtn.disabled = true;
	startTime = performance.now() - elapsed;
	rafId = requestAnimationFrame(tick);
});

stopBtn.addEventListener('click', () => {
	if (!running) return;
	running = false;
	resetBtn.disabled = false;
	if (rafId) cancelAnimationFrame(rafId);
});

resetBtn.addEventListener('click', () => {
	running = false;
	resetBtn.disabled = false;
	if (rafId) cancelAnimationFrame(rafId);
	elapsed = 0;
	render();
});

render();
