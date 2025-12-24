const display = document.getElementById('display');
const keys = document.querySelectorAll('.key');

let input = '';
let justEvaluated = false;

function sanitize(expr) {
	return expr
		.replace(/×/g, '*')
		.replace(/÷/g, '/')
		.replace(/−/g, '-')
		.replace(/[^0-9+\-*/%.(). ]/g, '');
}

function updateDisplay(value) {
	display.textContent = value || '0';
}

function compute(expr) {
	try {
		const sanitized = sanitize(expr);
		// Disallow dangerous sequences
		if (/\.{2,}|\*{2,}|\/{2,}|-{3,}/.test(sanitized)) throw new Error('Invalid');
		// eslint-disable-next-line no-eval
		const result = eval(sanitized);
		if (typeof result === 'number' && isFinite(result)) {
			return String(result);
		}
		throw new Error('Invalid');
	} catch {
		return 'Error';
	}
}

keys.forEach((btn) => {
	const action = btn.getAttribute('data-action');
	const val = btn.getAttribute('data-value');

	btn.addEventListener('click', () => {
		if (action === 'clear') {
			input = '';
			justEvaluated = false;
			updateDisplay(input);
			return;
		}
		if (action === 'del') {
			input = input.slice(0, -1);
			updateDisplay(input);
			return;
		}
		if (action === 'equals') {
			const res = compute(input);
			updateDisplay(res);
			input = res === 'Error' ? '' : res;
			justEvaluated = true;
			return;
		}

		if (!val) return;

		// If last action was equals and next is a number, start new input
		if (justEvaluated && /[0-9.]/.test(val)) {
			input = '';
			justEvaluated = false;
		} else {
			justEvaluated = false;
		}

		input += val;
		updateDisplay(input);
	});
});

// Keyboard support
window.addEventListener('keydown', (e) => {
	const map = {
		'/': '÷', '*': '×', '-': '−', '+': '+', '.': '.', '%': '%',
	};
	if (e.key === 'Enter') {
		const res = compute(input);
		updateDisplay(res);
		input = res === 'Error' ? '' : res;
		justEvaluated = true;
		e.preventDefault();
		return;
	}
	if (e.key === 'Backspace') {
		input = input.slice(0, -1);
		updateDisplay(input);
		e.preventDefault();
		return;
	}
	if (/^[0-9]$/.test(e.key) || map[e.key]) {
		const val = /^[0-9]$/.test(e.key) ? e.key : map[e.key];
		if (justEvaluated && /[0-9.]/.test(val)) {
			input = '';
			justEvaluated = false;
		}
		input += val;
		updateDisplay(input);
		e.preventDefault();
	}
});
