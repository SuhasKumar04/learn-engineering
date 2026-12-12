// Lesson progress, stored only in this browser (no accounts).
const KEY = 'le-progress-v1';

export function getDone(): Set<string> {
	try {
		return new Set(JSON.parse(localStorage.getItem(KEY) ?? '[]'));
	} catch {
		return new Set();
	}
}

export function setDone(slug: string, done: boolean) {
	const s = getDone();
	done ? s.add(slug) : s.delete(slug);
	localStorage.setItem(KEY, JSON.stringify([...s]));
	window.dispatchEvent(new CustomEvent('progress-change'));
}

/** Update every progress widget on the page. */
export function render() {
	const done = getDone();
	document.querySelectorAll<HTMLInputElement>('input[data-lesson]').forEach((cb) => {
		cb.checked = done.has(cb.dataset.lesson!);
	});
	document.querySelectorAll<HTMLElement>('[data-progress]').forEach((el) => {
		const slugs = (el.dataset.progress ?? '').split(',').filter(Boolean);
		const n = slugs.filter((s) => done.has(s)).length;
		const pct = slugs.length ? Math.round((n / slugs.length) * 100) : 0;
		el.style.setProperty('--pct', `${pct}%`);
		el.querySelectorAll<HTMLElement>('[data-progress-text]').forEach((t) => (t.textContent = `${n} / ${slugs.length}`));
		el.classList.toggle('complete', slugs.length > 0 && n === slugs.length);
	});
}

export function initProgress() {
	document.addEventListener('change', (e) => {
		const cb = e.target as HTMLInputElement;
		if (cb.matches?.('input[data-lesson]')) setDone(cb.dataset.lesson!, cb.checked);
	});
	window.addEventListener('progress-change', render);
	window.addEventListener('storage', render);
	render();
}
