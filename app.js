/* ============================================================
 *  App machinery — renders the page from CONFIG + SCHEDULE
 *  (defined in schedule.js, which must load before this file).
 *  No need to edit this to update the schedule.
 * ============================================================ */

// --- timezone-correct instant for a wall-clock time in CONFIG.timeZone ---
function tzOffsetMs(date, tz) {
	const dtf = new Intl.DateTimeFormat('en-US', {
		timeZone: tz, hour12: false,
		year: 'numeric', month: '2-digit', day: '2-digit',
		hour: '2-digit', minute: '2-digit', second: '2-digit'
	});
	const p = dtf.formatToParts(date).reduce((a, x) => (a[x.type] = x.value, a), {});
	const asUTC = Date.UTC(p.year, p.month - 1, p.day, p.hour % 24, p.minute, p.second);
	return asUTC - date.getTime();
}
function zonedInstant(dateStr, timeStr) {
	const [y, m, d] = dateStr.split('-').map(Number);
	const [hh, mm] = (timeStr || CONFIG.defaultTime).split(':').map(Number);
	const guess = Date.UTC(y, m - 1, d, hh, mm);
	const off = tzOffsetMs(new Date(guess), CONFIG.timeZone);
	return new Date(guess - off);
}
function timeOf(item) { return item.time || CONFIG.defaultTime; }

const fmtDate = new Intl.DateTimeFormat('en-US', {
	timeZone: CONFIG.timeZone, weekday: 'short', month: 'short', day: 'numeric'
});
const fmtDateLong = new Intl.DateTimeFormat('en-US', {
	timeZone: CONFIG.timeZone, weekday: 'long', month: 'long', day: 'numeric'
});
function fmtTime(inst) {
	const parts = new Intl.DateTimeFormat('en-US', {
		timeZone: CONFIG.timeZone, hour: 'numeric', minute: '2-digit', timeZoneName: 'short'
	}).formatToParts(inst);
	const p = parts.reduce((a, x) => (a[x.type] = x.value, a), {});
	return `${p.hour}:${p.minute} ${p.dayPeriod} ${p.timeZoneName}`;
}

const now = new Date();

// --- decorate schedule with computed instants ---
const items = SCHEDULE.map(s => {
	const start = zonedInstant(s.date, timeOf(s));
	const end = new Date(start.getTime() + CONFIG.durationHours * 3600e3);
	return { ...s, start, end, past: end < now };
});

// --- next hosting Sunday = first non-cancelled whose day isn't over ---
const nextItem = items.find(i => !i.cancelled && !i.past);

// ---------- render Next Up card ----------
(function renderNext() {
	const card = document.getElementById('nextcard');
	if (!nextItem) {
		card.hidden = false;
		card.classList.add('done');
		document.querySelector('#nextcard .label').innerHTML = '🏈 Season wrapped';
		document.getElementById('next-date').textContent = "That's a wrap on the 2026 season!";
		document.getElementById('next-time').textContent = 'Thanks for hanging with us — see you next year.';
		return;
	}
	card.hidden = false;
	document.getElementById('next-date').textContent = fmtDateLong.format(nextItem.start);
	document.getElementById('next-time').textContent = nextItem.tbd ? 'Time TBD' : fmtTime(nextItem.start);

	const days = Math.ceil((nextItem.start - now) / 86400e3);
	const cd = document.getElementById('next-countdown');
	cd.hidden = false;
	if (days <= 0) cd.textContent = 'Today! 🎉';
	else if (days === 1) cd.textContent = 'Tomorrow';
	else cd.textContent = `In ${days} days`;

	if (nextItem.note) {
		const n = document.getElementById('next-note');
		n.hidden = false;
		n.textContent = nextItem.note;
	}
})();

// ---------- render schedule ----------
(function renderSchedule() {
	const wrap = document.getElementById('schedule');
	wrap.innerHTML = items.map(i => {
		const classes = ['row'];
		if (i.cancelled) classes.push('off');
		else if (i.past) classes.push('past');
		if (i === nextItem) classes.push('next');

		const badge = i.cancelled
			? '<span class="badge off">Not hosting</span>'
			: (i === nextItem ? '<span class="badge next">Up next</span>'
				: '<span class="badge host">Hosting</span>');

		const time = i.cancelled ? ''
			: `<span class="t"> · ${i.tbd ? 'Time TBD' : fmtTime(i.start)}</span>`;
		const note = i.note ? `<div class="n">${i.note}</div>` : '';
		const chipTop = i.chip ? i.chip.top : 'Wk';
		const chipMain = i.chip ? i.chip.main : i.week;

		return `<div class="${classes.join(' ')}">
			<div class="wk">${chipTop}<b>${chipMain}</b></div>
			<div class="main">
				<span class="d">${fmtDate.format(i.start)}</span>${time}
				${note}
			</div>
			${badge}
		</div>`;
	}).join('');
})();

// ---------- calendar subscribe links ----------
// Subscribing (not importing a copy) means any edit you make in Google Calendar
// — new times, cancellations, notes — syncs to everyone automatically.
(function subscribeLinks() {
	const id = CONFIG.googleCalendarId;
	const enc = encodeURIComponent(id);
	// cid is the base64 of the calendar's address (Google's "add by URL" format).
	const cid = btoa(id).replace(/=+$/, '');
	document.getElementById('btn-google').href =
		'https://calendar.google.com/calendar/render?cid=' + encodeURIComponent(cid);
	// webcal:// makes Apple Calendar / Outlook subscribe and keep it in sync.
	const apple = document.getElementById('btn-apple');
	apple.href = 'webcal://calendar.google.com/calendar/ical/' + enc + '/public/basic.ics';
	apple.removeAttribute('download');
})();

document.getElementById('year').textContent = new Date().getFullYear();
