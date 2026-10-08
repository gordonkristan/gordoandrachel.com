/* ============================================================
 *  EDIT HERE — this is the only file you need to touch.
 *  (Loaded before app.js, which reads CONFIG and SCHEDULE.)
 * ============================================================ */

const CONFIG = {
	timeZone: "America/Chicago",       // Central time — used for all date/time display
	defaultTime: "12:00",              // 24h — time shown for a week that has no `time` of its own
	durationHours: 4,                  // how long a Sunday stays "current" before rolling to the next

	// Shared Google calendar people SUBSCRIBE to (the "Add to calendar" buttons point here).
	// Because they subscribe rather than import a copy, any change you make in Google Calendar
	// — times, cancellations, notes — syncs to everyone automatically.
	// This is the "Gordo and Rachel Public Events" calendar's ID.
	googleCalendarId: "ebc12e40446089a13de6137bed840dc086cce63534d5e765ce2fcea0e8cfdc76@group.calendar.google.com"
};

/*  THE SCHEDULE
 *  Each entry is one Sunday:
 *    - date:      "YYYY-MM-DD" (must be a Sunday)
 *    - week:      week number shown in the chip (regular season)
 *    - chip:      { top, main } to override the chip text (used for playoffs)
 *    - time:      "HH:MM" 24h — omit to use CONFIG.defaultTime
 *    - tbd:       true -> shows "Time TBD" instead of a time
 *    - cancelled: true -> shown crossed out as "Not hosting"
 *    - note:      any text shown under the date
 *
 *  To CANCEL a week, add `cancelled: true` and a note, e.g.:
 *    { week: 12, date: "2026-11-29", cancelled: true, note: "Away for Thanksgiving weekend" },
 *
 *  To set a specific TIME for a week, add `time` and remove `tbd`, e.g.:
 *    { chip: { top: "NFL", main: "SB" }, date: "2027-02-14", time: "17:30", note: "Super Bowl LXI 🏆" },
 */
const SCHEDULE = [
	{ week: 1,  date: "2026-09-13", note: "Season opener — first Sunday of the year!" },
	{ week: 2,  date: "2026-09-20", note: "" },
	{ week: 3,  date: "2026-09-27", note: "" },
	{ week: 4,  date: "2026-10-04", cancelled: true, note: "Tailgating at the game instead! See you in a couple of weeks!" },
	{ week: 5,  date: "2026-10-11", cancelled: true, note: "Headed to Vegas!" },
	{ week: 6,  date: "2026-10-18", cancelled: true, note: "Late flight back from Vegas, have to cancel again!" },
	{ week: 7,  date: "2026-10-25", note: "" },
	{ week: 8,  date: "2026-11-01", note: "" },
	{ week: 9,  date: "2026-11-08", note: "" },
	{ week: 10, date: "2026-11-15", note: "" },
	{ week: 11, date: "2026-11-22", note: "" },
	{ week: 12, date: "2026-11-29", note: "" },
	{ week: 13, date: "2026-12-06", note: "" },
	{ week: 14, date: "2026-12-13", note: "" },
	{ week: 15, date: "2026-12-20", note: "" },
	{ week: 16, date: "2026-12-27", note: "" },
	{ week: 17, date: "2027-01-03", note: "" },
	{ week: 18, date: "2027-01-10", note: "Regular-season finale" },
	// ---- Playoffs (times TBD until brackets are set) ----
	{ chip: { top: "NFL", main: "WC" },   date: "2027-01-17", tbd: true, note: "Wild Card Sunday" },
	{ chip: { top: "NFL", main: "DIV" },  date: "2027-01-24", tbd: true, note: "Divisional Round" },
	{ chip: { top: "NFL", main: "CONF" }, date: "2027-01-31", tbd: true, note: "Conference Championships" },
	// (Feb 7 is the off-Sunday before the Super Bowl — no games.)
	{ chip: { top: "NFL", main: "SB" },   date: "2027-02-14", tbd: true, note: "Super Bowl LXI 🏆" }
];
